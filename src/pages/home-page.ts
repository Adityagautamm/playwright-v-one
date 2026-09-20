import { Page, Locator } from "@playwright/test";
import BasePage from "@pages/base.page";
import { PageUrls } from "../support/enums/page-urls";

export default class HomePage extends BasePage {
  readonly page: Page;
  readonly titleIcon: Locator;
  static readonly url: string = PageUrls.HomePage;
  readonly sideBar: Locator;
  readonly tiles: Locator;
  readonly myProfile: Locator;
  readonly adhocRequestLink: Locator;
  readonly travelCancellationLink: Locator;
  readonly assessementWorkspaceIcon: Locator;
  readonly myTravelLink: Locator;
  readonly createRosterLink: Locator;
  readonly createRosterTerminationLink: Locator;
  readonly generalTravelEnquiryLink: Locator;
  readonly confirmTravelFormHeader: Locator;
  readonly mobileNumberTextBox: Locator;
  readonly virginVelocityTextbox: Locator;
  readonly selectCountryButton: Locator;
  readonly emailPersonalTextBox: Locator;
  readonly saveButtonConfirmTravelPage: Locator;
  readonly privacyNoticeCheckBox: Locator;
  readonly travelDetailsSaveMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.page = page;
    this.titleIcon = page.getByTestId("appbar-title");
    this.sideBar = page.getByTestId("sidebar-routes-list");
    this.tiles = page.locator(
      "//*[contains(@data-testid,'user-portal-card-')]",
    );
    this.myProfile = page.getByTestId("appbar-profile-popper-view-account");
    this.adhocRequestLink = page.getByTestId(
      "user-portal-quick-actions-ad-hoc",
    );
    this.travelCancellationLink = page.getByTestId(
      "user-portal-quick-actions-cancel-tab-request",
    );
    this.assessementWorkspaceIcon = page.getByTestId(
      "sidebar-OfficerWorkspace",
    );
    this.myTravelLink = page.getByTestId("sidebar-MyTravelPlans");
    this.createRosterLink = page.getByTestId(
      "user-portal-quick-actions-tab-rostered",
    );
    this.createRosterTerminationLink = page.getByTestId(
      "user-portal-quick-actions-tab-roster-termination",
    );
    this.generalTravelEnquiryLink = page.getByTestId(
      "user-portal-quick-actions-tab-general-travel-enquiry",
    );
    this.confirmTravelFormHeader = this.page.locator(
      "//h2[@data-testid='user-portal-travel-confirmation-edit-dialog-title']",
    );
    this.mobileNumberTextBox = this.page.getByTestId(
      "new-user-profile-contact-personal-mobile-number-inner",
    );
    this.saveButtonConfirmTravelPage = this.page.getByTestId(
      "user-portal-travel-confirmation-edit-dialog-actions-save-button",
    );
    this.virginVelocityTextbox = this.page.getByTestId(
      "new-user-profile-frequent_flyer-virgin-input-inner",
    );
    this.selectCountryButton = this.page.locator(
      "//button[contains(@aria-label,'Open flags menu')]",
    );
    this.emailPersonalTextBox = this.page.getByTestId(
      "new-user-profile-contact-personal-email-address-input-inner",
    );
    this.privacyNoticeCheckBox = this.page.getByTestId(
      "new-user-profile-terms-details-checkbox",
    );
    this.travelDetailsSaveMessage = this.page.locator(
      "//*[contains(text(), 'Saving details')]",
    );
  }
  async init(): Promise<this> {
    return this;
  }

  async getNumberOfTiles(): Promise<number> {
    const tilesNum = await this.tiles.count();
    return tilesNum;
  }

  async getTilesName(): Promise<string[]> {
    const tilesList = await this.tiles.allTextContents();
    let tilesArray: string[] = [];
    tilesList.forEach((tile) => {
      tile = tile.replace(/(\r\n|\n|\r)/gm, " ");
      tilesArray.push(tile);
    });
    return tilesArray;
  }

  async checkPrivacyNoticeIfNeed(): Promise<void> {
    if (await this.privacyNoticeCheckBox.isVisible()) {
      await this.privacyNoticeCheckBox.check();
    }
  }
}
