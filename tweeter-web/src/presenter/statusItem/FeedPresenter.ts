import { AuthToken, Status } from "tweeter-shared";
import { StatusItemPresenter } from "./StatusItemPresenter";
import { PAGE_SIZE } from "../PagedItemPresenter";

export class FeedPresenter extends StatusItemPresenter {
  protected override itemDescription(): string {
    return "feed items";
  }

  protected override async fetchMoreItems(
    authToken: AuthToken, 
    userAlias: string
  ): Promise<[Status[], boolean]> {
    return await this.service.loadMoreFeeds(
      authToken,
      userAlias,
      PAGE_SIZE,
      this.lastItem
    );
  }
}