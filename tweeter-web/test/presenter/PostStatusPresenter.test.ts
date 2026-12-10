import { AuthToken, Status, User } from "tweeter-shared";
import { PostStatusPresenter, PostStatusView } from "../../src/presenter/PostStatusPresenter";
import { anything, capture, instance, mock, spy, verify, when } from "@typestrong/ts-mockito";
import { PostStatusService } from "../../src/model.service/PostStatusService";

describe("PostStatusPresenter", () => {
  let mockView: PostStatusView;
  let presenter: PostStatusPresenter;
  let mockService: PostStatusService;

  const dummyAuthToken: AuthToken = new AuthToken("skibidi", Date.now());
  const dummyUser = new User("foo", "bar", "@foobar", "xyz");
  // const dummyStatus: Status = new Status("sigma", , Date.now());

  beforeEach(() => {
    mockView = mock<PostStatusView>();
    const mockViewInstance = instance(mockView);
    when(mockView.displayInfoMessage(anything(), 0)).thenReturn('messageIdFoo');

    const presenterSpy = spy(new PostStatusPresenter(mockViewInstance));
    presenter = instance(presenterSpy);

    mockService = mock<PostStatusService>();
    when(presenterSpy.service).thenReturn(instance(mockService));
  })

  it("tells the view to display a posting status message", async () => {
    await presenter.submitPost(dummyAuthToken, dummyUser, "test 1");
    verify(mockView.displayInfoMessage("Posting status...", 0)).once();
  })

  it("calls postStatus on the post status service with the correct status string and auth token", async () => {
    await presenter.submitPost(dummyAuthToken, dummyUser, "test 2");

    const [, status] = capture(mockService.postStatus).last();
    const capturedStatus: Status = status;
    verify(mockService.postStatus(dummyAuthToken, anything())).once(); // verify correct auth token
    expect(capturedStatus.post).toBe("test 2");                        // verify correct status
    
  })

  it("tells the view to clear the info message that was displayed previously, " +
    "clear the post, and display a status posted message if successful", 
    async () => {
      await presenter.submitPost(dummyAuthToken, dummyUser, "test 3");

      // (no error message)
      verify(mockView.displayErrorMessage(anything())).never();

      // cleared info message
      verify(mockView.deleteMessage("messageIdFoo")).once();

      // cleared post
      verify(mockView.setPost("")).once();

      // displayed status message
      verify(mockView.displayInfoMessage("Status posted!", anything())).once();
    }
  )

  it("tells the view to clear the info message and display an error message but " + 
    "does not tell it to clear the post or display a status posted message if unsuccessful",
    async () => {
      let error = new Error("An (intentional) error occured!");
      when(mockService.postStatus(anything(), anything())).thenCall(async () => {
        await new Promise((f) => setTimeout(f, 2000));
        throw error;
        // (I added this await to catch a bug where the presenter misses the error if it 
        //  doesn't await its call to the service. For some reason, throwing the error here
        //  works, but if I use .thenThrow(error), the test fails (even when I manually verify
        //  it's working... ))
      })
      
      await presenter.submitPost(dummyAuthToken, dummyUser, "test 4");

      // (displays info message)
      verify(mockView.displayInfoMessage("Posting status...", anything())).once();

      // cleared info message
      verify(mockView.deleteMessage("messageIdFoo")).once();

      // display error message
      verify(mockView.displayErrorMessage(`Failed to post status because of exception: ${error.message}`)).once();

      // did NOT clear post
      verify(mockView.setPost("")).never();

      // did NOT display "status posted" info message
      verify(mockView.displayInfoMessage("Status posted!", anything())).never();
    }
  )
})

