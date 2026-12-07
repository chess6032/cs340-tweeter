import { AuthToken, Status } from "tweeter-shared";
import { StatusItemPresenter, StatusItemView } from "./StatusItemPresenter";
import StatusService from "../../model.service/StatusService";
import { PAGE_SIZE } from "../PagedItemPresenter";

export class FeedPresenter extends StatusItemPresenter {
  public constructor(view: StatusItemView) {
    super(view);
  }

  protected itemDescription(): string {
    return "feed items";
  }

  protected override async fetchMoreItems(authToken: AuthToken, userAlias: string): Promise<[Status[], boolean]> {
    return await this.service.loadMoreFeeds(
      authToken,
      userAlias,
      PAGE_SIZE,
      this.lastItem
    );
  }
}