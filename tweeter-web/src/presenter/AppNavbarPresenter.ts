import { AuthToken } from "tweeter-shared";
import { AuthenticationService } from "../model.service/AuthenticationService";
import { MessageView, NavigatorView, Presenter } from "./Presenter";

export interface AppNavbarView extends MessageView, NavigatorView {
  clearUserInfo: () => void;
}

export class AppNavbarPresenter extends Presenter<AppNavbarView> {
  private _service: AuthenticationService = new AuthenticationService();

  public constructor(view: AppNavbarView) {
    super(view);
  }

  public get service() {
    return this._service;
  }

  public async logOut(authToken: AuthToken) {
    const loggingOutToastId = this.view.displayInfoMessage("Logging Out...", 0);
    
    await this.doFailureReportingOperation(async () => {
      await this.logoutService(authToken);

      this.view.deleteMessage(loggingOutToastId);
      this.view.clearUserInfo();
      this.view.navigateTo("/login");
    }, "log user out");
  }

  private async logoutService (authToken: AuthToken): Promise<void> {
    await this.service.logout(authToken);
  }
}