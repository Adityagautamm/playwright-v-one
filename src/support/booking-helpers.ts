import { Locator, Page, expect } from "@playwright/test";
import logger from "@/src/support/logger";
import * as TabEnums from "@support/enums/tab-travel-request";
import * as TabInterface from "@fixtures/interfaces/tab";
import {
  BookingStatus,
  BookingStatusString,
} from "@fixtures/interfaces/integration";
import { rosterMetadata } from "@fixtures/reference-data/roster-metadata-expected";
import * as BasicHelpers from "@support/basic-helpers";
import * as BookingsQueries from "@src/database-queries/bookings-queries";
import * as CosmosQueries from "@src/database-queries/cosmos-queries";
import * as DateHelpers from "@src/support/date-helpers";
import * as UserQueries from "@queries/user-queries";
import * as UiConstants from "@support/ui-constants";
import * as TabApiService from "@support/tab-api-service";
import { TABRequestType } from "@/src/support/enums/tab-travel-request";
import {
  flightInterface,
  accommodationInterface,
  carHireInterface,
  RostereSetupDetailsInterface,
  RostereBuilderInterface,
} from "@/tests/ui/steps/global-steps";
import TravelRequestRequestorSummaryPage from "../pages/travel-requestor-summary-page";

export function getRosterTravelTypeCode(id: number): string | undefined {
  const travelType = rosterMetadata.travelType.find(
    (type: { id: number; travelTypeCode: string }) => type.id === id,
  );
  return travelType?.travelTypeCode;
}

export function getRosterCycleName(id: number): string | undefined {
  const cycleName = rosterMetadata.rosterCycle.find(
    (type: { id: number; rosterCycleName: string }) => type.id === id,
  );
  return cycleName?.rosterCycleName;
}

export function getRosterReasonText(
  bookingType: number,
  requestType: number,
): string {
  if (bookingType === TabEnums.BookingType.RosteredTravel) {
    if (requestType === TabEnums.RequestType.New) {
      return "Roster Setup";
    } else if (requestType === TabEnums.RequestType.Change) {
      return "Roster Change";
    }
  }
  return "";
}

export function getShiftTypeName(id: number): string | undefined {
  const shiftType = rosterMetadata.shiftType.find(
    (type: { id: number; shiftTypeDescription: string }) => type.id === id,
  );
  return shiftType ? shiftType.shiftTypeDescription : "-";
}

export function getDirectionName(id: number): string | undefined {
  const directionName = rosterMetadata.direction.find(
    (type: { id: number; directionName: string }) => type.id === id,
  );
  return directionName ? directionName.directionName : "-";
}

// line 55 onwards is cut off in the screenshot:
// export async function selectAccommodationPreferences(page: Page, accomm: accommodationInterface, preferenceIndex?: string[]): Promise<...>
