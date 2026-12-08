import { User } from "tweeter-shared";
import { PagedItemPresenterBase, PagedItemView } from "../PagedItemPresenter";
import { FollowService } from "../../model.service/FollowService";

export type UserItemView = PagedItemView<User>;

export abstract class UserItemPresenter extends PagedItemPresenterBase<User, FollowService> {
  protected override serviceFactory(): FollowService {
    return new FollowService();
  }
}