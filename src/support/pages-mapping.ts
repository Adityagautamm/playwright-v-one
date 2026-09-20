export const getPageClassName = (key: string): string => {
  if (!pageMapping.has(key)) {
    throw new Error(
      `Page name "${key}" does not exist, you have to set the page mapping.`,
    );
  }
  return pageMapping.get(key)!;
};

export const pageMapping = new Map<string, string>([
  ["home page", "HomePage"],
  ["administrator portal", "AdministratorPortalPage"],
  ["login page", "LoginPage"],
  ["role permissions", "RolePermissionsPage"],
  ["my plans", "MyPlansPage"],
  ["assessment workspace", "AssessmentWorkspacePage"],
  ["user roles", "UserRolesPage"],
  ["local profile", "LocalProfilePage"],
  ["personal profile", "PersonalProfilePage"],
  ["my profile", "MyProfilePage"],
  ["profile search", "ProfileSearchPage"],
  ["request visualisation", "RequestVisualisationPage"],
  ["roles", "RolesPage"],
  ["user profile search", "UserProfileSearchPage"],
  ["tap request landing", "TapRequestLandingPage"],
  ["request queue", "RequestQueuePage"],
  ["user history", "UserHistoryPage"],
  ["plan request", "PlanRequestPage"],
  ["adhoc travel request", "AdhocTravelRequestPage"],
  ["village constraints", "VillageConstraintsPage"],
  ["my travel", "MyTravelPage"],
  ["travel request officer summary", "TravelRequestOfficerSummaryPage"],
  ["travel request requestor summary", "TravelRequestRequestorSummaryPage"],
  ["travel cancellation request", "TravelCancellationRequestPage"],
  ["traveller component", "TravellerComponent"],
  ["site person component", "SitePersonComponent"],
  ["cost code component", "CostCodeComponent"],
  ["rostered travel request", "RosterTravelRequestPage"],
  ["rostered travel termination request", "RosterTravelTerminationRequestPage"],
  ["general travel enquiry", "GeneralTravelEnquiryPage"],
  ["cost codes", "CostCodesPage"],
  ["worksites", "WorksitesPage"],
  ["villages", "VillagesPage"],
]);
