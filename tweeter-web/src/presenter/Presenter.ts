// Base class for presenters

const PAGE_SIZE = 10;

export interface View {
  displayErrorMessage: (message: string) => void;
}

export interface MessageView extends View {
  displayInfoMessage: (message: string, duration: number) => string;
  deleteMessage: (messageId: string) => void;
}

export interface NavigatorView extends View {
  navigateTo: (path: string) => void;
}

export abstract class Presenter<V extends View> {
  private _view: V;

  protected constructor(view: V) {
    this._view = view;
  }

  protected get view(): V {
    return this._view;
  }

  protected async doFailureReportingOperation(
    operation: () => Promise<void>,
    operationDescription: string,
    postOperation: () => void = () => {},
    printStrackTrace: boolean = false
  ) {
    // NOTE: all calls to this func should be awaited
    try {
      await operation();
    } catch (error: unknown) {
      const errMsg: string = error instanceof Error ? error.message : `${error}`;
      this.view.displayErrorMessage(
        `Failed to ${operationDescription} because of exception: ${errMsg}`,
      );
      if (printStrackTrace) {
        if (error instanceof Error) {
          console.log(error.stack);
        } else {
          console.log(`(Object thrown was not error (it was ${typeof error}); cannot print stack trace`);
        }
      }
    } finally {
      postOperation();
    }
  }
}