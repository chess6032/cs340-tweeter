import { AuthToken, User } from "tweeter-shared";
import UserService from "../model.service/UserService";
import { Presenter, View } from "./Presenter";
import { Service } from "../model.service/Service";

export const PAGE_SIZE = 10;

export interface PagedItemPresenter {
  hasMoreItems: boolean;
  reset: () => void;
  getUser: (authToken: AuthToken, alias: string) => Promise<User | null>;
  loadMoreItems: (authToken: AuthToken, alias: string) => void;
}

export interface PagedItemView<T> extends View {
  addItems: (items: T[]) => void;
}

export abstract class PagedItemPresenterBase<T, U extends Service> extends Presenter<PagedItemView<T>> implements PagedItemPresenter {
  private _hasMoreItems: boolean = true;
  private _lastItem: T | null = null;
  
  private userService: UserService = new UserService();
  private _service: U = this.serviceFactory(); // ig you can't just say `service = new U();` :/

  public constructor(view: PagedItemView<T>) {
    super(view);
  }

  public get hasMoreItems() { return this._hasMoreItems; }
  protected get lastItem()  { return this._lastItem;     }
  protected get service() {return this._service; }
  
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
    return await this.userService.getUser(authToken, alias);
  }

  public async loadMoreItems(
    authToken: AuthToken, 
    userAlias: string,
  ) {
    await this.doFailureReportingOperation(async () => {
      const [newItems, hasMore] = await this.fetchMoreItems(
        authToken,
        userAlias,
      );

      this.hasMoreItems = hasMore;
      this.lastItem = newItems.length > 0
        ? newItems[newItems.length - 1]
        : null;
      this.view.addItems(newItems);
    }, `load ${this.itemDescription()}`);
  }

  protected abstract itemDescription(): string;
  protected abstract serviceFactory(): U;
  protected abstract fetchMoreItems(authToken: AuthToken, userAlias: string): Promise<[T[], boolean]>;
}

