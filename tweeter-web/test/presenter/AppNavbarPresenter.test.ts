import { anything, capture, instance, mock, spy, verify, when } from "@typestrong/ts-mockito"
import { AuthToken } from "tweeter-shared";
import { AppNavbarPresenter, AppNavbarView } from "../../src/presenter/AppNavbarPresenter"
import { AuthenticationService } from "../../src/model.service/AuthenticationService";

describe("AppNavbarPresenter", () => {
  let mockAppNavbarPresenterView: AppNavbarView;
  let appNavbarPresenter: AppNavbarPresenter;
  let mockService: AuthenticationService;

  const dummyAuthToken = new AuthToken("skibidirizz", Date.now()); // dummy data, so authtoken doesn't matter.

  beforeEach(() => {
    // executed once before every test
    mockAppNavbarPresenterView = mock<AppNavbarView>();
    const mockAppNavbarPresenterViewInstance = instance(mockAppNavbarPresenterView);
    when(mockAppNavbarPresenterView.displayInfoMessage(anything(), 0)).thenReturn('messageIdFoo');

    const appNavbarPresenterSpy = spy(new AppNavbarPresenter(mockAppNavbarPresenterViewInstance));
                                                  // ^ it's really important you pass an *instance* from the mock,
                                                  //   not the mock itself.
    appNavbarPresenter = instance(appNavbarPresenterSpy);

    mockService = mock<AuthenticationService>();

    when(appNavbarPresenterSpy.service).thenReturn(instance(mockService)) // overriding
  })

  it("tells the view to display a logging out message", async () => {
    await appNavbarPresenter.logOut(dummyAuthToken);
    verify(mockAppNavbarPresenterView.displayInfoMessage("Logging Out...", 0)).once();
  }) 

  it("calls logout on the user service with the correct auth token", async () => {
    await appNavbarPresenter.logOut(dummyAuthToken);
    verify(mockService.logout(dummyAuthToken)).once();

    // -- Demonstration: Catching params passed into a func --
    // (not needed in this case, since we verified w/ a specific )
    let [capturedAuthToken] = capture(mockService.logout).last();
    expect(capturedAuthToken).toEqual(dummyAuthToken);
  })

  it("tells the view to clear the info message that was displayed previously, " +
    "clears the user info, and navigates to the login page when successful",
    async () => {
      await appNavbarPresenter.logOut(dummyAuthToken);

      // (no error message displayed)
      verify(mockAppNavbarPresenterView.displayErrorMessage(anything())).never();
      // info message was cleared
      verify(mockAppNavbarPresenterView.deleteMessage('messageIdFoo')).once();
      // user info was cleared
      verify(mockAppNavbarPresenterView.clearUserInfo()).once();
      // navigated to login page
      verify(mockAppNavbarPresenterView.navigateTo("/login")).once();
    }
  )

  it("the presenter tells the view to display an error message and does not tell it to clear " +
    "the info message, clear the user info or navigate to the login page when unsuccessful",
    async () => {
      let error = new Error("An (intentional) error occured. :O");
      when(mockService.logout(anything())).thenThrow(error);

      await appNavbarPresenter.logOut(dummyAuthToken);
      // ^ intervenes to throw error instead of doing normal service behavior
      
      // displays error message
      verify(mockAppNavbarPresenterView.displayErrorMessage(`Failed to log user out because of exception: ${error.message}`)).once();
      // does NOT clear info message
      verify(mockAppNavbarPresenterView.deleteMessage('messageIdFoo')).never();
      // does NOT clear user info
      verify(mockAppNavbarPresenterView.clearUserInfo()).never();
      // does NOT navigate to login page
      verify(mockAppNavbarPresenterView.navigateTo("/login")).never();
    }
  )
})