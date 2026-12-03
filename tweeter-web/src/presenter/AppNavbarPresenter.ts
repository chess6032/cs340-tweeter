import { NavigateOptions, To } from "react-router-dom";
import { AuthToken } from "tweeter-shared";
import { AuthenticationService } from "../model.service/AuthenticationService";

export interface AppNavbarView {
  clearUserInfo: () => void;

  navigateTo: (path: string) => void;
  displayErrorMessage: (message: string) => string;
  displayInfoMessage: (message: string, duration: number) => string;
  deleteMessage: (messageId: string) => void;
}

export class AppNavbarPresenter {
  private view: AppNavbarView;
  private service: AuthenticationService = new AuthenticationService();

  public constructor(view: AppNavbarView) {
    this.view = view;
  }

  public async logOut(authToken: AuthToken) {
    const loggingOutToastId = this.view.displayInfoMessage("Logging Out...", 0);

    try {
      await this.logoutService(authToken);

      this.view.deleteMessage(loggingOutToastId);
      this.view.clearUserInfo();
      this.view.navigateTo("/login");
    } catch (error) {
      this.view.displayErrorMessage(`Failed to log user out because of exception: ${error}`,);
    }
  }

  private async logoutService (authToken: AuthToken): Promise<void> {
    this.service.logout(authToken);
  }
}