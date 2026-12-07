import { User, AuthToken } from "tweeter-shared";
import { AuthenticationPresenter, AuthenticationView } from "./AuthenticationPresenter";

export class LoginPresenter extends AuthenticationPresenter<AuthenticationView> {
  private originalUrl: string | undefined;
  
  public constructor(view: AuthenticationView, originalUrl: string | undefined) {
    super(view);
    this.originalUrl = originalUrl;
  }

  protected override actionDescription(): string {
    return "log in";
  }

  protected override async authenticateWithServer(alias: string, password: string): Promise<[User, AuthToken]> {
    return await this.service.login(
      alias,
      password,
    );
  }

  protected override navigationAfterAuthentication(user: User): void {
    if (this.originalUrl != null) {
      this.view.navigateTo(this.originalUrl);
    } else {
      this.view.navigateTo(`/feed/${user.alias}`);
    }
  }

  public async login(
    alias: string,
    password: string
  ) {
    await this.authenticateUser(alias, password);
  }

  // public async login(
  //   alias: string, 
  //   password: string
  // ) {
  //   await this.doFailureReportingOperation(
  //     async () => {
  //       this.view.setIsLoading(true);

  //       const [user, authToken] = await this.service.login(
  //         alias, 
  //         password,
  //       );

  //       this.view.updateUserInfo(user, user, authToken, this.rememberMe);

  //       if (this.originalUrl != null) {
  //         this.view.navigateTo(this.originalUrl);
  //       } else {
  //         this.view.navigateTo(`/feed/${user.alias}`);
  //       }
  //     },
  //     "log user in",
  //     () => {
  //       this.view.setIsLoading(false);
  //     }
  //   );
  // }
}