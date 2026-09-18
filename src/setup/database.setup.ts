import { CosmosClient } from "@azure/cosmos";
import * as sql from "mssql";
import * as dotenv from "dotenv";
dotenv.config();
import { DataSource, QueryRunner } from "typeorm";
import logger from "@src/support/logger";

class DbSingleton {
  private static cosmosInstance: CosmosClient | null = null;
  private static sqlInstances: { [key: string]: sql.ConnectionPool } = {};
  private static cosmosDatabaseId: string | null = null;
  private static typeormDataSources: { [key: string]: DataSource } = {};

  private constructor() {}

  static getCosmosInstance(): CosmosClient {
    if (!this.cosmosInstance) {
      const endpoint = process.env.COSMOS_DB_URL;
      const key = process.env.COSMOS_DB_AUTH_KEY || "<enter-cosmos-db-key>";
      const databaseId = "sql-dddasql-001";
      this.cosmosInstance = new CosmosClient({ endpoint, key });
      this.cosmosDatabaseId = databaseId;
    }
    return this.cosmosInstance;
  }

  static getCosmosDatabaseId(): string {
    if (!this.cosmosDatabaseId) {
      throw new Error("Database ID is not initialized");
    }
    return this.cosmosDatabaseId;
  }

  static async getSqlInstance(dbName: string): Promise<sql.ConnectionPool> {
    if (!this.sqlInstances[dbName]) {
      const sqlConnection = process.env[`SQL_DATABASE_${dbName.toUpperCase()}`];
      if (!sqlConnection) {
        throw new Error(`Connection string for ${dbName} is not defined`);
      }
      const config = {
        server: process.env.SQL_SERVER,
        database: sqlConnection,
        options: {
          encrypt: true,
          trustServerCertificate: true,
        },
        authentication: {
          type: "azure-active-directory-default",
          options: {},
        },
      };
      this.sqlInstances[dbName] = await new sql.ConnectionPool(
        config as sql.config,
      ).connect();
    }
    return this.sqlInstances[dbName];
  }

  private static async getTypeORMDataSource(
    dbName: string,
  ): Promise<DataSource> {
    if (this.typeormDataSources[dbName]) {
      logger.info(`TypeORM Datasource ${dbName} exists`);
      return this.typeormDataSources[dbName];
    }

    logger.info(`TypeORM Datasource ${dbName} does not exist, creating one...`);
    const sqlConnection = process.env[`SQL_DATABASE_${dbName.toUpperCase()}`];

    if (!sqlConnection) {
      throw new Error(`Connection string for ${dbName} is not defined`);
    }

    const dataSource = new DataSource({
      type: "mssql",
      host: process.env.SQL_SERVER,
      database: sqlConnection,
      synchronize: false,
      logging: false,
      pool: {
        min: 0,
        max: 10,
      },
      options: {
        encrypt: true,
        trustServerCertificate: true,
      },
      authentication: {
        type: "azure-active-directory-default",
        options: {},
      },
    });

    await dataSource.initialize();
    logger.info(
      `TypeORM Datasource ${dbName} is initialized: ${dataSource.isInitialized}`,
    );
    this.typeormDataSources[dbName] = dataSource;
    return this.typeormDataSources[dbName];
  }

  static async getDisposableMSSQLQueryBuilder(
    dbName: string,
  ): Promise<{
    queryRunner: QueryRunner;
    [Symbol.asyncDispose]: () => Promise<void>;
  }> {
    const dataSource = await this.getTypeORMDataSource(dbName);
    const queryRunner = dataSource.createQueryRunner();
    await queryRunner.connect();
    return {
      queryRunner,
      [Symbol.asyncDispose]: async () => {
        await queryRunner.release();
      },
    };
  }
}

export default DbSingleton;
