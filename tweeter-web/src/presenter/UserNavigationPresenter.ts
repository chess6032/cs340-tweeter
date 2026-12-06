import { AuthToken, User } from "tweeter-shared";
import UserService from "../model.service/UserService";
import { Presenter, View } from "./Presenter";

export interface UserNavigationView extends View {
  navigateTo: (path: string) => void; 
  setDisplayedUser: (user: User) => void;
}

export class UserNavigationPresenter extends Presenter<UserNavigationView> {
  private service = new UserService();
  private featurePath: string;

  public constructor(
    view: UserNavigationView,
    featurePath: string
  ) {
    super(view);
    this.featurePath = featurePath;
  }

  private async getUser (
    authToken: AuthToken,
    alias: string
  ): Promise<User | null> {
    return this.service.getUser(authToken, alias);
  }

  public extractAlias (value: string): string {
    const index = value.indexOf("@");
    return value.substring(index);
  };

  public async navigateToUser(
    displayedUser: User,
    authToken: AuthToken,
    eventTarget: string
  ) {
    try {
      const alias = this.extractAlias(eventTarget);

      const toUser = await this.getUser(authToken, alias);

      if (toUser) {
        if (!toUser.equals(displayedUser)) {
          this.view.setDisplayedUser(toUser);
          this.view.navigateTo(`${this.featurePath}/${toUser.alias}`);
        }
      }
    } catch (error) {
      this.view.displayErrorMessage(`Failed to get user because of exception: ${error}`);
    }
  }
  
}