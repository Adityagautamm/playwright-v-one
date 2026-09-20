import logger from "@support/logger";
import DbSingleton from "@setup/database.setup";
import * as BasicHelpers from "@/src/support/basic-helpers";
import * as TabEnums from "@support/enums/tab-travel-request";

type BookingRecord = {
  BookingId: string;
  TabRequestId: string;
  TravellerId: string;
  createdDateTime: string;
  modifiedDateTime: string;
};

type TravellerRecord = {
  PalmsId: string;
  SapPersonnelNumber?: string;
  FirstName?: string;
  LastName?: string;
  Title?: string;
  TravellerId: string;
  Email?: string;
  MiddleName?: string;
};

export const getBookingRecords = async (query: string) => {
  const sqlClient = await DbSingleton.getSqlInstance("bookings");
  const result = await sqlClient.request().query(query);
  logger.info(query + "\n" + result.recordset);
  return result.recordset;
};

export const getAmexSyncFailedRecordsDuplicates = async () =>
  await getBookingRecords(`
SELECT pnr, count(*) [Count]
FROM [dbo].[AmexSyncFailedRecords]
group by pnr
having count(*) > 1
  `);

export const getGtrFlightBookingDuplicatePNRs = async () =>
  await getBookingRecords(`
SELECT pnr, gtrid
FROM (
    SELECT pnr, gtrid,
    ROW_NUMBER() OVER (
      PARTITION BY pnr, gtrid
      ORDER BY flightbookingid) rowId
    FROM flightbooking where gtrid is not null
) q WHERE rowId > 1
GROUP BY pnr, gtrid
  `);

export const getStatus = async (query: string) => {
  const sqlClient = await DbSingleton.getSqlInstance("bookings");
  const result = await sqlClient.request().query(query);
  const status = result.recordset[0].Status;
  logger.info(query + "\n" + status);
  return status;
};

// NOTE: the line below was cut off at the right edge of the screenshot.
// It ends with something like: order by executedDateTime desc
export const getLastGTRSyncExecStatus = async () =>
  await getStatus(
    `SELECT TOP 1 [WasExecutionSuccessful] Status FROM [dbo].[AmexSyncHistory] order by execute...`,
  );

export async function getFlightBookingStatus(requestId: string) {
  const query = `
select min(fb.Status) as Status
 from FlightBooking  fb
 inner join booking b on fb.BookingId = b.BookingId
 where TabRequestId = '${requestId}';
  `;
  return await getStatus(query);
}

export async function selectBookingsByRequestId(requestId: string) {
  logger.info(`Fetching bookings for request ID: ${requestId}`);
  let bookings: BookingRecord[] = [];
  const sqlClient = await DbSingleton.getSqlInstance("bookings");
  const query = `
    SELECT BookingId, TabRequestId, TravellerId, CreatedDateTime, LastModifiedDateTime
    FROM Booking WHERE TabRequestId = '${requestId}';
  `;
  logger.info(`getBookingsByRequestId query: ${query}`);
  const result = await sqlClient.request().query(query);
  logger.info(`getBookingsByRequestId result: ${JSON.stringify(result)}`);
  if (result.recordset && result.recordset.length > 0) {
    bookings = result.recordset.map((record: any) => ({
      BookingId: record.BookingId,
      TabRequestId: record.TabRequestId,
      TravellerId: record.TravellerId,
      createdDateTime: record.CreatedDateTime,
      modifiedDateTime: record.LastModifiedDateTime,
    }));
  }
  return bookings;
}
