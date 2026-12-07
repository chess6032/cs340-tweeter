import { AuthenticationPresenter, AuthenticationView } from "./AuthenticationPresenter";

export class LoginPresenter extends AuthenticationPresenter {
  private originalUrl: string | undefined;

  public constructor(view: AuthenticationView, originalUrl: string | undefined) {
    super(view);
    this.originalUrl = originalUrl;
  }

  public async login(
    alias: string, 
    password: string
  ) {
    await this.doFailureReportingOperation(
      async () => {
        this.view.setIsLoading(true);

        const [user, authToken] = await this.service.login(
          alias, 
          password,
        );

        this.view.updateUserInfo(user, user, authToken, this.rememberMe);

        if (this.originalUrl != null) {
          this.view.navigateTo(this.originalUrl);
        } else {
          this.view.navigateTo(`/feed/${user.alias}`);
        }
      },
      "log user in",
      () => {
        this.view.setIsLoading(false);
      }
    );
  }
}