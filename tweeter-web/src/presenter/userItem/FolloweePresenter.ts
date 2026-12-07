import { AuthToken, User } from "tweeter-shared";
import { UserItemPresenter } from "./UserItemPresenter";
import { PAGE_SIZE } from "../PagedItemPresenter";

export class FolloweePresenter extends UserItemPresenter {
  protected override itemDescription(): string {
    return "followees";
  }

  protected override async fetchMoreItems(
    authToken: AuthToken, 
    userAlias: string
  ): Promise<[User[], boolean]> {
    return await this.service.loadMoreFollowees(
      authToken,
      userAlias,
      PAGE_SIZE,
      this.lastItem
    );
  }
}