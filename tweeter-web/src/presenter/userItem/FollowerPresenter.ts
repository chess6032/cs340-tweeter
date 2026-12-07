import { AuthToken, User } from "tweeter-shared";
import { UserItemPresenter } from "./UserItemPresenter";
import { PAGE_SIZE } from "../PagedItemPresenter";

export class FollowerPresenter extends UserItemPresenter {
  protected override itemDescription(): string {
    return "followers";
  }

  protected override async fetchMoreItems(
    authToken: AuthToken, 
    userAlias: string
  ): Promise<[User[], boolean]> {
    return await this.service.loadMoreFollowers(
      authToken,
      userAlias,
      PAGE_SIZE,
      this.lastItem
    );
  }
}