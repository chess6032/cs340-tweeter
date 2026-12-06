// Base class for presenters

const PAGE_SIZE = 10;

export interface View {
  displayErrorMessage: (message: string) => void;
}

export abstract class Presenter {
  private _view: View;

  protected constructor(view: View) {
    this._view = view;
  }

  protected get view() {
    return this._view;
  }

  protected async dofailureReportingOperation(
    operation: () => Promise<void>,
    operationDescription: string
  ) {
    // NOTE: all calls to this func should be awaited
    try {
      await operation();
    } catch (error) {
      this.view.displayErrorMessage(
        `Failed to ${operationDescription} because of exception: ${error}`,
      );
    } // TODO: finally?
  }
}