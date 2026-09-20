import DbSingleton from "@setup/database.setup";
import logger from "@src/support/logger";
import { getRandomIndex } from "@support/basic-helpers";
import ENV from "../setup/env";
import * as TabEnums from "@support/enums/tab-travel-request";

export async function getTabRequestIdsByRequestor(sapId: string, tabRequestStatusEnum): Promise<string[]> {
  const client = DbSingleton.getCosmosInstance();
  const databaseId = DbSingleton.getCosmosDatabaseId();
  const today = new Date().toISOString();
  if (!tabRequestStatusEnum) {
    tabRequestStatusEnum = TabEnums.RequestStatus.Submitted; // Default to "Submitted" status if not provided
  }
  const query = {
    query: `SELECT c.bookingRequest.requestDetails.requestId as TabRequestId
            FROM c
            WHERE c.bookingRequest.requestDetails.requestor.sapId = @userId
            AND c.bookingRequest.requestTravelEvents.requestBaseData.startDateTime > @today
            AND NOT c.isDeleted
            AND c.bookingRequest.requestDetails.currentStatus.requestStatus=@status`,
    parameters: [
      { name: "@userId", value: sapId },
      { name: "@today", value: today },
      { name: "@status", value: tabRequestStatusEnum },
    ],
  };
  const database = client.database(databaseId);
  const container = database.container(ENV.COSMOS_CONTAINER_BOOKING);
  const { resources } = await container.items.query(query).fetchAll();
  if (!resources || resources.length === 0) {
    // NOTE: line cut off at right edge of screenshot — ends with something like ${tabRequestStatusEnum}`);
    logger.error(`Found no TAB requests where user ${sapId} is the requestor, future start date, and status ${tabRequestSt...`);
    return [];
  }
  const tabRequestIds = resources.map((item) => item.TabRequestId);
  // NOTE: line cut off at right edge of screenshot — ends with something like ${tabRequestStatusEnum}`);
  logger.info(`Found ${tabRequestIds.length} TAB requests where user ${sapId} is the requestor with status ${tabRequestStat...`);
  // If there are an excessive number of TAB requests, it will result to timeout in query
  return tabRequestIds.length > 2000 ? tabRequestIds.slice(-2000) : tabRequestIds;
}

export async function getBookingDetailsFromCosmosByTabRequestId(tabRequestId: string) {
  const client = DbSingleton.getCosmosInstance();
  const databaseId = DbSingleton.getCosmosDatabaseId();
  const database = client.database(databaseId);
  const container = database.container(ENV.COSMOS_CONTAINER_BOOKING);
  const querySpec = {
    query: `SELECT c.id, c._etag,
                   c.bookingRequest.requestDetails.bookingType,
                   c.bookingRequest.requestDetails.requestType,
                   c.bookingRequest.requestTravelEvents.travelEvents
            from c
            where c.bookingRequest.requestDetails.requestId= @tabRequestId`,
    parameters: [{ name: "@tabRequestId", value: tabRequestId }],
  };
  const { resources: results } = await container.items.query(querySpec).fetchAll();
  if (results.length === 0) {
    throw new Error(`No Booking found in cosmos db against Tab Request Id: ${tabRequestId}`);
  }
  return results[0];
}

export async function getBookingDetailsFromCosmosByTabId(tabId: string) {
  const client = DbSingleton.getCosmosInstance();
  const databaseId = DbSingleton.getCosmosDatabaseId();
  const database = client.database(databaseId);
  const container = database.container(ENV.COSMOS_CONTAINER_BOOKING);
  const querySpec = {
    query: `SELECT c.id, c._etag,
                   c.bookingRequest.requestDetails.bookingType,
                   c.bookingRequest.requestDetails.requestType,
                   c.bookingRequest.requestDetails.requestId,
                   c.bookingRequest.requestTravelEvents.travelEvents
            from c
            where c.id= @tabId`,
    parameters: [{ name: "@tabId", value: tabId }],
  };
  const { resources: results } = await container.items.query(querySpec).fetchAll();
  if (results.length === 0) {
    throw new Error(`No Booking found in cosmos db against Tab Id: ${tabId}`);
  }
  return results[0];
}
