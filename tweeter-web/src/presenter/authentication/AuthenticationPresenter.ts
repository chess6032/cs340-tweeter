import { User, AuthToken } from "tweeter-shared";
import { AuthenticationService } from "../../model.service/AuthenticationService";

export interface AuthenticationView {
  setIsLoading: (value: boolean) => void;
  navigateTo: (path: string) => void;
  displayErrorMessage: (message: string) => void;
  updateUserInfo: (
    currentUser: User,
    displayedUser: User | null,
    authToken: AuthToken,
    remember: boolean
  ) => void;
}

export class AuthenticationPresenter {
  private _view: AuthenticationView;
  private _service: AuthenticationService = new AuthenticationService();

  private _rememberMe: boolean = false;

  protected constructor(view: AuthenticationView) {
    this._view = view;
  }

  public get rememberMe(): boolean { return this._rememberMe; }

  public set rememberMe(value: boolean) { this._rememberMe = value; }

  protected get view()       { return this._view; }
  protected get service()    { return this._service; }

}