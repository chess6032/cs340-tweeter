import { Status } from "tweeter-shared";
import { PagedItemPresenterBase, PagedItemView } from "../PagedItemPresenter";
import StatusService from "../../model.service/StatusService";

export type StatusItemView = PagedItemView<Status>;

export abstract class StatusItemPresenter extends PagedItemPresenterBase<Status, StatusService> {
  protected override serviceFactory(): StatusService {
    return new StatusService();
  }
}