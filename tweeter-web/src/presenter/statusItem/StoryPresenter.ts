import { AuthToken, Status } from "tweeter-shared";
import { StatusItemPresenter } from "./StatusItemPresenter";
import { PAGE_SIZE } from "../PagedItemPresenter";

export class StoryPresenter extends StatusItemPresenter{
  protected override itemDescription(): string {
    return "story items";
  }

  protected override async fetchMoreItems(
    authToken: AuthToken, 
    userAlias: string
  ): Promise<[Status[], boolean]> {
    return await this.service.loadMoreStories(
      authToken,
      userAlias,
      PAGE_SIZE,
      this.lastItem
    );
  }
}