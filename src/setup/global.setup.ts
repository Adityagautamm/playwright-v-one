import apiSetup from "@setup/api.setup";
import DbSingleton from "@setup/database.setup";
const dotenv = require("dotenv");

async function globalSetup() {
  if (process.env.environment) {
    dotenv.config({
      path: `.env.${process.env.environment}`,
      override: true,
    });
  }
  await apiSetup();
  DbSingleton.getCosmosInstance();
}

export default globalSetup;
