import { request } from "@playwright/test";
import * as fs from "fs";
import * as ApiConstants from "@support/api-path-constants";
import playwrightConfig from "../../playwright.config";

export async function fetchToken(sapId: string, name: string = "fake user") {
  const requestContext = await request.newContext();
  const baseUrl = playwrightConfig.use.baseURL;
  const authEndpoint = `${baseUrl}${ApiConstants.FakeIdentityToken}`;
  const email = `test_${sapId}@riotinto.com`;

  const data = {
    claimsToInclude: {
      name: name,
      "http://schemas.xmlsoap.org/ws/2005/05/identity/claims/emailaddress":
        email,
      SAPID: sapId,
    },
  };

  const response = await requestContext.post(authEndpoint, {
    data,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer undefined`,
    },
    ignoreHTTPSErrors: true,
  });
  const token = await response.body();
  await requestContext.dispose();
  return token;
}

async function apiSetup() {
  const sapId = process.env.SAP_ID;
  // Fetch the access token
  const token = await fetchToken(sapId);

  // Store the token in a file or environment variable
  fs.writeFileSync("token.txt", token);
  process.env.TOKEN = `Bearer ${token}`;
}

export default apiSetup;
