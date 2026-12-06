import { AuthToken, User, Status } from "tweeter-shared";
import UserService from "../../model.service/UserService";
import { Presenter, View } from "../Presenter";

export interface StatusItemView extends View {
  addItems: (items: Status[]) => void;
}

export abstract class StatusItemPresenter extends Presenter<StatusItemView> {
  private userService: UserService = new UserService();

  private _hasMoreItems: boolean = true;
  private _lastItem: Status | null = null;

  protected constructor(view: StatusItemView) {
    super(view);
  }

  public get hasMoreItems() { return this._hasMoreItems; }
  public get lastItem()     { return this._lastItem;     }

  public set hasMoreItems(value: boolean)   { this._hasMoreItems = value; }
  public set lastItem(value: Status | null) { this._lastItem = value;     }

  public async getUser(
    authToken: AuthToken,
    alias: string
  ): Promise<User | null> {
    // Future milestone: Replace with the result of calling server
    return await this.userService.getUser(authToken, alias);
  }

  public reset() {
    this._lastItem = null;
    this._hasMoreItems = true;
  }

  public abstract loadMoreItems(authToken: AuthToken, userAlias: string): void;
}