import { Status } from "tweeter-shared";
import { PagedItemPresenter, PagedItemView } from "../PagedItemPresenter";
import StatusService from "../../model.service/StatusService";

export type StatusItemView = PagedItemView<Status>; // (temporary ...?)

export abstract class StatusItemPresenter extends PagedItemPresenter<Status, StatusService> {
  protected override serviceFactory(): StatusService {
    return new StatusService();
  }
}