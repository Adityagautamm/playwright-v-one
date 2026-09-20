import { random } from "lodash";
import { Locator, Page, expect } from "@playwright/test";
import { faker } from "@faker-js/faker";

import logger from "@/src/support/logger";
import TravelRequestOfficerSummaryPage from "@pages/travel-officer-summary-page";
import TravelRequestRequestorSummaryPage from "@pages/travel-requestor-summary-page";
import {
  TABRequestActions,
  TABRequestStatus,
  TABRequestType,
} from "@enums/tab-travel-request";
import * as UserQueries from "@queries/user-queries";
import * as BasicHelpers from "@support/basic-helpers";
import * as DateHelpers from "@src/support/date-helpers";
import * as Pages from "@src/pages/page-index";
import { getPageClassName } from "@/src/support/pages-mapping";
import { PageUrls } from "@/src/support/enums/page-urls";

export function range(start: number, end: number): number[] {
  return Array.from({ length: end - start + 1 }, (_, index) => start + index);
}

export function generateValidAustralianMobileNumber(): string {
  let number = "+61 41";
  for (let i = 0; i < 7; i++) {
    number += Math.floor(Math.random() * 10).toString();
  }
  return number;
}

export async function waitForDataGridToLoad(
  page,
  table: Locator,
): Promise<number> {
  await page.waitForLoadState("domcontentloaded", { timeout: 5000 });
  let rowCount = 1;
  let attempt = 0;
  const maxRetries = 3;
  while (attempt < maxRetries) {
    await page.waitForTimeout(100);
    rowCount = Number(await table.getAttribute("aria-rowcount"));
    if (rowCount > 1) break;

    attempt++;
    if (attempt >= maxRetries) {
      logger.warn(
        `Data grid failed to load data after ${maxRetries} attempts. RowCount remains: ${rowCount}. Continuing with execution.`,
      );
      break;
    }
  }
  return rowCount;
}

export function pickRandomGenderAtBirth(): string {
  const options = [
    "Agender",
    "Bigender",
    "Female",
    "Male",
    "Non-binary",
    "Polygender",
    "Genderfluid",
  ];
  const index = Math.floor(Math.random() * options.length);
  return options[index];
}

export function pickRandomSalutation(): string {
  const options = ["Mr", "Mrs", "Ms", "Miss"];
  // line 55 onwards is cut off in the screenshot
  const index = Math.floor(Math.random() * options.length);
  return options[index];
}
