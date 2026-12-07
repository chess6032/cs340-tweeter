import { AuthToken, Status } from "tweeter-shared";
import { StatusItemPresenter, StatusItemView } from "./StatusItemPresenter";
import { PAGE_SIZE } from "../PagedItemPresenter";

export class StoryPresenter extends StatusItemPresenter{
  public constructor(view: StatusItemView) {
    super(view);
  }

  protected itemDescription(): string {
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