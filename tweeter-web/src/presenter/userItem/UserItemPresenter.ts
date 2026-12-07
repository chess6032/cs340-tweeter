import { User } from "tweeter-shared";
import { PagedItemPresenter, PagedItemView } from "../PagedItemPresenter";
import { FollowService } from "../../model.service/FollowService";

export type UserItemView = PagedItemView<User>;

export abstract class UserItemPresenter extends PagedItemPresenter<User, FollowService> {
  protected override serviceFactory(): FollowService {
    return new FollowService();
  }
}