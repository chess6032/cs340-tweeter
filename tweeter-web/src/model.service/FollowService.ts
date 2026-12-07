import { AuthToken, User, FakeData } from "tweeter-shared";
import { Service } from "./Service";

export class FollowService implements Service {
  // NOTE: some code duplication exists between loadMoreFollowees()
  // and loadMoreFollowers(), but that's only temporary while we 
  // use dummy data.

  public async loadMoreFollowees (
    authToken: AuthToken,
    userAlias: string,
    pageSize: number,
    lastItem: User | null
  ): Promise<[User[], boolean]> {
    // Future milestone: Replace with the result of calling server
    return FakeData.instance.getPageOfUsers(lastItem, pageSize, userAlias);
   };

  public async loadMoreFollowers (
    authToken: AuthToken,
    userAlias: string,
    pageSize: number,
    lastItem: User | null
  ): Promise<[User[], boolean]> {
    // Future milestone: Replace with the re  sult of calling server
    return FakeData.instance.getPageOfUsers(lastItem, pageSize, userAlias);
  };

  public async getIsFollowerStatus(
    authToken: AuthToken,
    user: User,
    selectedUser: User,
  ): Promise<boolean> {
    // FUTURE MILESTONE: Replace with the result of calling server
    return FakeData.instance.isFollower();
  }

  public async getFolloweeCount(
    authToken: AuthToken,
    user: User,
  ): Promise<number> {
    // FUTURE MILESTONE: Replace with the result of calling server
    return FakeData.instance.getFolloweeCount(user.alias);
  }

  public async getFollowerCount (
    authToken: AuthToken,
    user: User,
  ): Promise<number> {
    // FUTURE MILESTONE: Replace with the result of calling server
    return FakeData.instance.getFollowerCount(user.alias);
  }

  public async follow(
    authToken: AuthToken,
    userToFollow: User,
  ): Promise<[followerCount: number, followeeCount: number]> {
    // Pause so we can see the follow message. Remove when connected to the server
    await new Promise((f) => setTimeout(f, 2000));

    // FUTURE MILESTONE: Call the server

    // (TEMPORARY (FOR DEBUGGING))
    if (authToken === undefined) {
      throw new Error("ohhh sheeet");
    }
    if (userToFollow === undefined) {
      throw new Error("ohhh faaauck");
    }

    const followerCount = await this.getFollowerCount(authToken, userToFollow);
    const followeeCount = await this.getFolloweeCount(authToken, userToFollow);

    return [followerCount, followeeCount];
  }

  public async unfollow(
    authToken: AuthToken,
    userToUnfollow: User,
  ): Promise<[followerCount: number, followeeCount: number]> {
    // Pause so we can see the unfollow message. Remove when connected to the server
    await new Promise((f) => setTimeout(f, 2000));

    // FUTURE MILESTONE: Call the server

    // (TEMPORARY (FOR DEBUGGING))
    if (authToken === undefined) {
      throw new Error("aww sheeet");
    }
    if (userToUnfollow === undefined) {
      throw new Error("aww faaauck");
    }

    const followerCount = await this.getFollowerCount(authToken, userToUnfollow);
    const followeeCount = await this.getFolloweeCount(authToken, userToUnfollow);

    return [followerCount, followeeCount];
  }
}