import { APIRequestContext, expect } from "@playwright/test";
import * as ApiConstants from "@support/api-path-constants";
import { fetchBearerToken } from "@support/user-api-service";
import * as DateHelpers from "@support/date-helpers";
import { VillagePreference, WorksiteStatusType } from "@enums/worksites";
import { createRandomTextWithLength } from "@support/basic-helpers";
import { INewWorksite } from "@fixtures/interfaces/reference-data";
import logger from "@support/logger";
import { getRandomVillage } from "@support/villages-api-service";
import { ActiveAreaType, SourceType } from "@enums/admin-enum";

export const searchWorksites = async (
  request: APIRequestContext,
  activeStatus: number,
  expectedStatus: number = 200,
) => {
  const response = await request.get(
    ApiConstants.SearchWorksites(1, activeStatus),
    { headers: { Authorization: process.env.TOKEN } },
  );
  expect(response.status()).toEqual(expectedStatus);
  return response.json();
};

export const worksiteComparer = (
  worksite1: INewWorksite,
  worksite2: INewWorksite,
): boolean => {
  return (
    worksite1.regionId === worksite2.regionId &&
    worksite1.name === worksite2.name &&
    worksite1.isUsedByTab === worksite2.isUsedByTab &&
    worksite1.isUsedByTap === worksite2.isUsedByTap
  );
};

export const getWorksiteWithVillages = async (request: APIRequestContext) => {
  const response = await request.get(
    `${ApiConstants.QueryWorksitesWithVillages}/1`,
    {
      headers: { Authorization: `${process.env.TOKEN}` },
    },
  );
  return response;
};

export const getRandomWorksiteVillageForTap = async (
  request: APIRequestContext,
): Promise<{
  worksiteId: number;
  worksiteName: string;
  villageId: number;
  villageName: string;
}> => {
  const response = await getWorksiteWithVillages(request);
  const responseBody = await response.json();
  const worksitesUsedByTap = responseBody.filter(
    (worksite) =>
      worksite.isUsedByTap &&
      worksite.villages.some((village) => village.isUsedByTap),
  );
  const worksiteSelected =
    worksitesUsedByTap[Math.floor(Math.random() * worksitesUsedByTap.length)];
  const villagesUsedByTap = worksiteSelected.villages.filter(
    (village) => village.isUsedByTap === true,
  );
  const villageSelected =
    villagesUsedByTap[Math.floor(Math.random() * villagesUsedByTap.length)];
  const villageSelectedName =
    villageSelected.villageSuffix !== undefined
      ? `${villageSelected.name} ${villageSelected.villageSuffix}`
      : villageSelected.name;
  logger.info(
    `Using worksite: ${worksiteSelected.name} and village: ${villageSelectedName}`,
  );
  return {
    worksiteId: worksiteSelected.id,
    worksiteName: worksiteSelected.name,
    villageId: villageSelected.id,
    villageName: villageSelectedName,
  };
};

export const getRandomActiveWorksite = async (
  request: APIRequestContext,
): Promise<{
  worksiteId: number;
  worksiteName: string;
  worksitePrefix: string;
}> => {
  const response = await request.get(`${ApiConstants.SearchWorksites(1, 0)}`);
  expect(response.ok()).toBeTruthy();
  const responseBody = await response.json();
  const randomWorksite =
    responseBody[Math.floor(Math.random() * responseBody.length)];
  return {
    worksiteId: Number(randomWorksite.id),
    worksiteName: randomWorksite.name,
    worksitePrefix: randomWorksite.prefix,
  };
};

export const getRandomWorksiteIdForTab = async (
  request: APIRequestContext,
): Promise<{
  worksiteId: number;
  worksiteName: string;
  worksitePrefix: string;
}> => {
  const response = await queryWorksitesByRegion(request, 1);
  const responseBody = await response.json();
  const worksitesUsedByTab = responseBody.filter(
    (worksite) => worksite.isUsedByTab === true,
  );
  const randomWorksite =
    worksitesUsedByTab[Math.floor(Math.random() * worksitesUsedByTab.length)];
  return {
    worksiteId: Number(randomWorksite.id),
    worksiteName: randomWorksite.name,
    worksitePrefix: randomWorksite.prefix,
  };
};

export const getWorksiteByName = async (
  request: APIRequestContext,
  name: string = "",
): Promise<{
  worksiteId: number;
  worksiteName: string;
  worksitePrefix: string;
}> => {
  const response = await queryWorksitesByRegion(request, 1);
  const responseBody = await response.json();
  if (name === "") {
    const randomWorksite =
      responseBody[Math.floor(Math.random() * responseBody.length)];
    return {
      worksiteId: Number(randomWorksite.id),
      worksiteName: randomWorksite.name,
      worksitePrefix: randomWorksite.prefix,
    };
  } else {
    const worksiteByName = responseBody.find(
      (worksite) => worksite.name === name,
    );
    return {
      worksiteId: Number(worksiteByName.id),
      worksiteName: worksiteByName.name,
      worksitePrefix: worksiteByName.prefix,
    };
  }
};

export const queryWorksitesByRegion = async (
  request: APIRequestContext,
  regionId: number,
) => {
  // line 89 onwards is cut off in the screenshot
};
