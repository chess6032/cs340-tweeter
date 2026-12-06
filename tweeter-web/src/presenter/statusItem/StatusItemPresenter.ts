import { Status } from "tweeter-shared";
import { PagedItemPresenter, PagedItemView } from "../PagedItemPresenter";

export type StatusItemView = PagedItemView<Status>; // (temporary ...?)

export abstract class StatusItemPresenter extends PagedItemPresenter<Status> {}