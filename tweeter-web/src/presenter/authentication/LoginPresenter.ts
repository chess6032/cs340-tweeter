import { User } from "tweeter-shared";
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

  protected override postAuthenticationNavigateTo(user: User): void {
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
    await this.doAuthenticationOperation(async () => {
      return await this.service.login(
        alias, 
        password,
      )
    });
  }
}