import { User, AuthToken } from "tweeter-shared";
import { AuthenticationService } from "../../model.service/AuthenticationService";
import { NavigatorView, Presenter } from "../Presenter";

export interface AuthenticationView extends NavigatorView {
  setIsLoading: (value: boolean) => void;
  updateUserInfo: (
    currentUser: User,
    displayedUser: User | null,
    authToken: AuthToken,
    remember: boolean
  ) => void;
}

export abstract class AuthenticationPresenter<V extends AuthenticationView> extends Presenter<AuthenticationView> {
  private _service: AuthenticationService = new AuthenticationService();
  private _rememberMe: boolean = false;

  public constructor(view: V) {
    super(view);
  }

  public get rememberMe(): boolean { return this._rememberMe; }
  public set rememberMe(value: boolean) { this._rememberMe = value; }

  protected get service() { return this._service; }

  protected abstract actionDescription(): string;

  protected abstract authenticateWithServer(
    alias: string,
    password: string
  ): Promise<[User, AuthToken]>;

  protected abstract navigationAfterAuthentication(user: User): void;

  public async authenticateUser(
    alias: string,
    password: string
  ) {
    await this.doFailureReportingOperation(
      async () => {
        this.view.setIsLoading(true);

        // call service
        const [user, authToken] = await this.authenticateWithServer(
          alias, 
          password,
        );

        // update user info
        this.view.updateUserInfo(user, user, authToken, this.rememberMe);

        // navigate
        this.navigationAfterAuthentication(user);
      },
      `${this.actionDescription()} user`,
      () => {
        this.view.setIsLoading(false);
      }
    );
  }

}