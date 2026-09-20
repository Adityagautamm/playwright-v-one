export enum TABRequestType {
  AdHocTravelCreate = "AdHocTravel-Create",
  AdHocTravelCancel = "AdHocTravel-Cancel",
  AdHocTravelChange = "AdHocTravel-Change",
  TravelCancellationRequest = "Travel Cancellation Request",
  GeneralTravelEnquiry = "General Travel Enquiry",
  RosteredTravelRequest = "Rostered Travel",
  RosteredTravelTerminationRequest = "Rostered Travel Termination",
}

export enum TABRequestActions {
  Assigned = "Assigned to",
  Edited = "Edited",
  Unassigned = "Unassigned",
  AddedNotes = "Added Notes",
  ContinueAssessing = "Continue Assessing",
  ReopenedWithReason = "Reopened with reason",
}

export enum TABRequestStatus {
  Submitted = "Submitted",
  UnderAssessment = "Under Assessment",
  Approved = "Approved",
  Declined = "Declined",
  AwaitingExternal = "Awaiting External",
  AwaitingRequestor = "Awaiting Requestor",
  AwaitingInternal = "Awaiting Internal",
  Withdrawn = "Withdrawn",
  WithdrawnByOfficer = "Withdrawn By Officer",
  WithdrawnByRequestor = "Withdrawn By Requestor",
  ContinueAssessment = "Continue Assessment",
  Expired = "Expired",
  DueToday = "Due today",
  Ongoing = "Ongoing",
  Locked = "Locked",
  Processing = "Processing",
  Reopened = "Reopened",
}

export enum TabType {
  Open = "Open",
  Closed = "Closed",
  All = "All",
}

export enum BookingType {
  RosteredTravel = 10,
  AdHoc = 20,
  TravelCancellation = 30,
  RosteredTravelTermination = 40,
  GeneralTravelEnquiry = 50,
}

export enum RequestType {
  // line 55 onwards is cut off in the screenshot (first member appears to be Change = 10)
}
