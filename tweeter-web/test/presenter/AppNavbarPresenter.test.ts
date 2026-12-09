import { anything, instance, mock, verify } from "@typestrong/ts-mockito"
import { AuthToken } from "tweeter-shared";
import { AppNavbarPresenter, AppNavbarView } from "../../src/presenter/AppNavbarPresenter"

describe("AppNavbarPresenter", () => {
  let mockAppNavbarPresenterView: AppNavbarView;
  let appNavbarPresenter: AppNavbarPresenter;

  const dummyAuthToken = new AuthToken("skibidirizz", Date.now()); // dummy data, so authtoken doesn't matter.

  beforeEach(() => {
    // executed once before every test
    mockAppNavbarPresenterView = mock<AppNavbarView>();
    const mockAppNavbarPresenterViewInstance = instance(mockAppNavbarPresenterView);

    appNavbarPresenter = new AppNavbarPresenter(mockAppNavbarPresenterViewInstance);
                                              // ^ it's really important you pass an *instance* from the mock,
                                              //   not the mock itself.
  })
  it("tells the view to display a logging message", async () => {
    await appNavbarPresenter.logOut(dummyAuthToken);
    verify(mockAppNavbarPresenterView.displayInfoMessage("Logging Out...", 0)).once();
  }) // it() is an alias for test()
})