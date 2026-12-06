import { AuthToken, User } from "tweeter-shared";
import UserService from "../model.service/UserService";
import { Presenter, View } from "./Presenter";

export interface PagedItemView<T> extends View {
  addItems: (items: T[]) => void;
}

export abstract class PagedItemPresenter<T> extends Presenter<PagedItemView<T>> {
  private userService: UserService = new UserService();
  private _hasMoreItems: boolean = true;
  private _lastItem: T | null = null;

  protected constructor(view: PagedItemView<T>) {
    super(view);
  }

  public get hasMoreItems() { return this._hasMoreItems; }
  protected get lastItem()  { return this._lastItem;     }
  
  protected set hasMoreItems(value: boolean) { this._hasMoreItems = value; }
  protected set lastItem(value: T | null) { this._lastItem = value;     }

  public reset() {
    this._lastItem = null;
    this._hasMoreItems = true;
  }

  public async getUser(
    authToken: AuthToken,
    alias: string
  ): Promise<User | null> {
    // Future milestone: Replace with the result of calling server
    return await this.userService.getUser(authToken, alias);
  }

  public abstract loadMoreItems(authToken: AuthToken, userAlias: string): void;
}