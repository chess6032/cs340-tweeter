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

export class AuthenticationPresenter extends Presenter<AuthenticationView> {
  private _service: AuthenticationService = new AuthenticationService();

  private _rememberMe: boolean = false;

  protected constructor(view: AuthenticationView) {
    super(view);
  }

  public get rememberMe(): boolean { return this._rememberMe; }
  public set rememberMe(value: boolean) { this._rememberMe = value; }

  protected get service()    { return this._service; }

}