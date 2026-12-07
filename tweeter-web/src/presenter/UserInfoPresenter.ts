import { AuthToken, User } from "tweeter-shared";
import { FollowService } from "../model.service/FollowService";
import { MessageView, NavigatorView, Presenter } from "./Presenter";

export interface UserInfoView extends MessageView, NavigatorView {
  setIsFollower: (value: boolean) => void;
  setFolloweeCount: (value: number) => void;
  setFollowerCount: (value: number) => void;
  setIsLoading: (value: boolean) => void;
  setDisplayedUser: (user: User) => void;
}

export class UserInfoPresenter extends Presenter<UserInfoView> {
  private service: FollowService = new FollowService();

  public constructor(view: UserInfoView) {
    super(view);
  }

  private async setCount(
    authToken: AuthToken,
    displayedUser: User,
    viewCountSetter: (value: number) => void,
    serviceCountGetter: (authToken: AuthToken, user: User) => Promise<number>,
    item: string
  ) {
    await this.doFailureReportingOperation(async () => {
      viewCountSetter(await serviceCountGetter(authToken, displayedUser));
    }, `get ${item} count`);
  }

  public async setIsFollowerStatus(
    authToken: AuthToken,
    currentUser: User,
    displayedUser: User,
  ) {
    await this.doFailureReportingOperation(async () => {
      if (displayedUser.equals(currentUser)) {
        this.view.setIsFollower(false);
      } else {
        this.view.setIsFollower(
          await this.service.getIsFollowerStatus(authToken!, currentUser!, displayedUser!),
        );
      }
    }, "determine follower status");
  }

  public async setNumbFollowees(
    authToken: AuthToken,
    displayedUser: User,
  ) {
    await this.setCount(
      authToken,
      displayedUser,
      this.view.setFolloweeCount,
      this.service.getFolloweeCount,
      "followees"
    );

    // await this.doFailureReportingOperation(async () => {
    //   this.view.setFolloweeCount(await this.service.getFolloweeCount(authToken, displayedUser));
    // }, "get followees count");
  }

  public async setNumbFollowers (
    authToken: AuthToken,
    displayedUser: User,
  ) {
    await this.setCount(
      authToken,
      displayedUser,
      this.view.setFollowerCount,
      this.service.getFollowerCount,
      "followers"
    );

    // await this.doFailureReportingOperation(async () => {
    //   this.view.setFollowerCount(await this.service.getFollowerCount(authToken, displayedUser));
    // }, "get followers count");
  }

  public async followDisplayedUser(
    authToken: AuthToken,
    displayedUser: User
  ) {
    var followingUserToast: string = "";

    await this.doFailureReportingOperation(
      async () => {
        this.view.setIsLoading(true);
        followingUserToast = this.view.displayInfoMessage(
          `Following ${displayedUser.name}...`,
          0
        );

        const [followerCount, followeeCount] = await this.service.follow(
          authToken!,
          displayedUser!,
        );

        this.view.setIsFollower(true);
        this.view.setFollowerCount(followerCount);
        this.view.setFolloweeCount(followeeCount);
      },
      "follow user",
      () => {
        this.view.deleteMessage(followingUserToast);
        this.view.setIsLoading(false);
      }
    );
  }

  public async unfollowDisplayedUser(authToken: AuthToken, displayedUser: User) {
    var unfollowingUserToast = "";

    await this.doFailureReportingOperation(
      async () => {
        this.view.setIsLoading(true);
        unfollowingUserToast = this.view.displayInfoMessage(
          `Unfollowing ${displayedUser!.name}...`,
          0,
        );

        const [followerCount, followeeCount] = await this.service.unfollow(
          authToken!,
          displayedUser!,
        );

        this.view.setIsFollower(false);
        this.view.setFollowerCount(followerCount);
        this.view.setFolloweeCount(followeeCount);
      },
      "unfollow user",
      () => {
        this.view.deleteMessage(unfollowingUserToast);
        this.view.setIsLoading(false);
      }
    );
  }

  /** pathname: location.pathname */
  public switchToLoggedInUser(currentUser: User, pathname: string) {
    this.view.setDisplayedUser(currentUser);
    this.view.navigateTo(`${this.getBaseUrl(pathname)}/${currentUser.alias}`);
  }

  public getBaseUrl(pathname: string): string {
    const segments = pathname.split("/@");
    return segments.length > 1 ? segments[0] : "/";
  };
}