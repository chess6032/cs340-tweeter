import { AuthToken } from "tweeter-shared";
import { AuthenticationService } from "../model.service/AuthenticationService";
import { MessageView, Presenter } from "./Presenter";

export interface AppNavbarView extends MessageView {
  clearUserInfo: () => void;

  navigateTo: (path: string) => void;
}

export class AppNavbarPresenter extends Presenter<AppNavbarView> {
  private service: AuthenticationService = new AuthenticationService();

  public constructor(view: AppNavbarView) {
    super(view);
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