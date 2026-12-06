import { User } from "tweeter-shared";
import { PagedItemPresenter, PagedItemView } from "../PagedItemPresenter";

export type UserItemView = PagedItemView<User>; // (temporary ...?)

export abstract class UserItemPresenter extends PagedItemPresenter<User> {}