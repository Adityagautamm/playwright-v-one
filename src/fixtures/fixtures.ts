import { test as base } from "playwright-bdd";
import * as pages from "@pages/page-index";
import * as components from "@/src/pages/component-index";

type MyFixtures = {
  administratorPortalPage: pages.AdministratorPortalPage;
  assessmentWorkspacePage: pages.AssessmentWorkspacePage;
  attachmentComponent: components.AttachmentComponent;
  adhocTravelRequestPage: pages.AdhocTravelRequestPage;
  basePage: pages.BasePage;
  generalTravelEnquiryPage: pages.GeneralTravelEnquiryPage;
  homePage: pages.HomePage;
  costCodesPage: pages.CostCodesPage;
  localProfilePage: pages.LocalProfilePage;
  loginPage: pages.LoginPage;
  myPlansPage: pages.MyPlansPage;
  myProfilePage: pages.MyProfilePage;
  myTravelPage: pages.MyTravelPage;
  personalProfilePage: pages.PersonalProfilePage;
  profileSearchPage: pages.ProfileSearchPage;
  planRequestPage: pages.PlanRequestPage;
  requestVisualisationPage: pages.RequestVisualisationPage;
  rolePermissionsPage: pages.RolePermissionsPage;
  rolesPage: pages.RolesPage;
  rosterTravelRequestPage: pages.RosterTravelRequestPage;
  rosterTravelTerminationRequestPage: pages.RosterTravelTerminationRequestPage;
  sidebar: components.Sidebar;
  travelSummaryPage: pages.TravelSummaryPage;
  tapRequestLandingPage: pages.TapRequestLandingPage;
  travelRequestOfficerSummaryPage: pages.TravelRequestOfficerSummaryPage;
  travelRequestRequestorSummaryPage: pages.TravelRequestRequestorSummaryPage;
  travelCancellationRequestPage: pages.TravelCancellationRequestPage;
  travellerComponent: components.TravellerComponent;
  userProfileSearchPage: pages.UserProfileSearchPage;
  requestQueuePage: pages.RequestQueuePage;
  userHistoryPage: pages.UserHistoryPage;
  userRolesPage: pages.UserRolesPage;
  villageConstraintPage: pages.VillageConstraintsPage;
  worksitesPage: pages.WorksitesPage;
  villagesPage: pages.VillagesPage;
};

// Extend base test by providing custom page object fixture.
// This new "test" can be used in multiple test files, and each of them will get the fixtures.
// All new pages will need to be added here to be used in the tests.
export const test = base.extend<MyFixtures>({
  administratorPortalPage: async ({ page }, use) => {
    await use(new pages.AdministratorPortalPage(page));
  },
  assessmentWorkspacePage: async ({ page }, use) => {
    await use(new pages.AssessmentWorkspacePage(page));
  },
  adhocTravelRequestPage: async ({ page }, use) => {
    await use(new pages.AdhocTravelRequestPage(page));
  },
  attachmentComponent: async ({ page }, use) => {
    await use(new components.AttachmentComponent(page));
  },
  basePage: async ({ page }, use) => {
    await use(new pages.BasePage(page));
  },
  generalTravelEnquiryPage: async ({ page }, use) => {
    await use(new pages.GeneralTravelEnquiryPage(page));
  },
  homePage: async ({ page }, use) => {
    await use(new pages.HomePage(page));
  },
  // ---- lines 68-91 were not visible in the screenshots ----
  // Reconstructed from the MyFixtures type ordering. Please verify.
  costCodesPage: async ({ page }, use) => {
    await use(new pages.CostCodesPage(page));
  },
  localProfilePage: async ({ page }, use) => {
    await use(new pages.LocalProfilePage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new pages.LoginPage(page));
  },
  myPlansPage: async ({ page }, use) => {
    await use(new pages.MyPlansPage(page));
  },
  myProfilePage: async ({ page }, use) => {
    await use(new pages.MyProfilePage(page));
  },
  myTravelPage: async ({ page }, use) => {
    await use(new pages.MyTravelPage(page));
  },
  personalProfilePage: async ({ page }, use) => {
    await use(new pages.PersonalProfilePage(page));
  },
  profileSearchPage: async ({ page }, use) => {
    await use(new pages.ProfileSearchPage(page));
  },
  // ---- end reconstructed section ----
  planRequestPage: async ({ page }, use) => {
    await use(new pages.PlanRequestPage(page));
  },
  rosterTravelRequestPage: async ({ page }, use) => {
    await use(new pages.RosterTravelRequestPage(page));
  },
  rosterTravelTerminationRequestPage: async ({ page }, use) => {
    await use(new pages.RosterTravelTerminationRequestPage(page));
  },
  requestVisualisationPage: async ({ page }, use) => {
    await use(new pages.RequestVisualisationPage(page));
  },
  rolePermissionsPage: async ({ page }, use) => {
    await use(new pages.RolePermissionsPage(page));
  },
  rolesPage: async ({ page }, use) => {
    await use(new pages.RolesPage(page));
  },
  requestQueuePage: async ({ page }, use) => {
    await use(new pages.RequestQueuePage(page));
  },
  sidebar: async ({ page }, use) => {
    await use(new components.Sidebar(page));
  },
  travellerComponent: async ({ page }, use) => {
    await use(new components.TravellerComponent(page));
  },
  travelSummaryPage: async ({ page }, use) => {
    await use(new pages.TravelSummaryPage(page));
  },
  tapRequestLandingPage: async ({ page }, use) => {
    await use(new pages.TapRequestLandingPage(page));
  },
  travelRequestOfficerSummaryPage: async ({ page }, use) => {
    await use(new pages.TravelRequestOfficerSummaryPage(page));
  },
  travelRequestRequestorSummaryPage: async ({ page }, use) => {
    await use(new pages.TravelRequestRequestorSummaryPage(page));
  },
  travelCancellationRequestPage: async ({ page }, use) => {
    await use(new pages.TravelCancellationRequestPage(page));
  },
  userProfileSearchPage: async ({ page }, use) => {
    await use(new pages.UserProfileSearchPage(page));
  },
  userHistoryPage: async ({ page }, use) => {
    await use(new pages.UserHistoryPage(page));
  },
  userRolesPage: async ({ page }, use) => {
    await use(new pages.UserRolesPage(page));
  },
  villageConstraintPage: async ({ page }, use) => {
    await use(new pages.VillageConstraintsPage(page));
  },
  worksitesPage: async ({ page }, use) => {
    await use(new pages.WorksitesPage(page));
  },
  villagesPage: async ({ page }, use) => {
    await use(new pages.VillagesPage(page));
  },
});

export { expect } from "@playwright/test";
