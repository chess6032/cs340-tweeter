import { Presenter, View } from "./Presenter";

export interface PagedItemView<T> extends View {
  addItems: (items: T[]) => void;
}

export abstract class PagedItemPresenter<T> extends Presenter<PagedItemView<T>> {
  
}