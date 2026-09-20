import { Locator, Page } from "@playwright/test";

export default class BasePage {
  protected page: Page;
  readonly navigationMenuBurger: Locator;
  readonly sideBarList: Locator;
  readonly sideBarItems: Locator;
  readonly sideBarHome: Locator;
  readonly profileAvatarIcon: Locator;
  readonly portalSwapper: Locator;
  readonly navigationAdmin: Locator;
  readonly sideBarManageRoles: Locator;
  readonly sideBarProfileSearch: Locator;
  readonly searchButton: Locator;
  readonly searchInput: Locator;
  readonly palmsOnlyToggle: Locator;
  readonly snackBar: Locator;
  readonly dialog: Locator;
  readonly sideBarRequestQueue: Locator;
  readonly leaveGuardDialog: Locator;
  readonly headersList: Locator;
  readonly tableColumn: (column: string) => Locator;

  //Fuzzy Search
  readonly fuzzySearchListItem: Locator;

  constructor(page: Page) {
    this.page = page;
    this.navigationMenuBurger = page.getByTestId("sidebar-expand-button");
    this.sideBarList = page.getByTestId("sidebar-routes-list");
    this.sideBarItems = page.locator("//*[contains(@data-testid,'sidebar-')]");
    this.sideBarHome = page.getByTestId("sidebar-Home");
    this.profileAvatarIcon = page.getByTestId("appbar-dropdown-menu-button");
    this.portalSwapper = page.getByTestId("appbar-profile-popper-switch-view");
    this.navigationAdmin = page.getByTestId("sidebar-Administration");
    this.sideBarManageRoles = page.getByTestId("sidebar-ManageRoles");
    this.sideBarProfileSearch = page.getByTestId("sidebar-SearchCustomerProfile");
    this.searchButton = page.getByTestId("search-fuzzy-search-text-button");
    this.searchInput = page.locator("//div[@data-testid='fuzzy-search-input-base']/input");
    this.palmsOnlyToggle = page.getByTestId("palms-only-switch");
    this.snackBar = page.getByTestId("snackbar");
    this.dialog = page.locator("//div[contains(@class,'MuiDialog') and @role='dialog']");
    this.sideBarRequestQueue = page.getByTestId("sidebar-TapRequestQueue");
    this.leaveGuardDialog = page.getByTestId("blocker-dialog-title");
    this.headersList = this.page.locator("//*[contains(@class,'MuiDataGrid-columnHeaderTitle')]");
    this.tableColumn = (column: string) =>
      this.page.locator(`//div[contains(@class,'MuiDataGrid-columnHeader--sortable') and @data-field='${column}']`);

    //Fuzzy Search
    this.fuzzySearchListItem = page.getByTestId(/fuzzy-predictive-search-li-/);
  }
  async init(): Promise<this> {
    // implementation goes here
    return this;
  }

  async errorMessage(message: string) {
    return this.page.locator(`//p[contains(@class,'Mui-error') and text()='${message}']`);
  }
  async helperMessage(message: string) {
    return this.page.locator(`//p[contains(@class,'MuiFormHelperText') and text()='${message}']`);
  }
  async alertMessage(message: string) {
    return this.page.locator(`//p[contains(@class,'MuiAlert-message') and text()='${message}']`);
  }

  async pageValidationError(message: string) {
    return this.page.locator(`//div[contains(@class,'MuiAlert-message')]//h6[text()='${message}']`);
  }

  async waitForProgressBar() {
    // NOTE: line cut off at right edge of screenshot — timeout value not visible (looked like 25000)
    await this.page.locator("//div[contains(@class,'MuiDialog') and @role='dialog']").waitFor({ state: "hidden", timeout: ... });
  }

  async searchProfile(searchKey: string): Promise<void> {
    await this.searchInput.click();
    await this.searchInput.fill(searchKey);
    await this.searchButton.click();
    await this.waitForProgressBar();
  }

  async dialogModal() {
    return this.page.locator("//div[contains(@class,'MuiDialog') and @role='dialog']");
  }

  async clickFuzzySearchListItem(index: number) {
    await this.fuzzySearchListItem.nth(index).click();
  }
}