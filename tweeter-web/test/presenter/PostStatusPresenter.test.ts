import { AuthToken, Status, User } from "tweeter-shared";
import { PostStatusPresenter, PostStatusView } from "../../src/presenter/PostStatusPresenter";
import { instance, mock, verify } from "@typestrong/ts-mockito";

describe("PostStatusPresenter", () => {
  let mockPresenterView: PostStatusView;
  let presenter: PostStatusPresenter;

  const dummyAuthToken: AuthToken = new AuthToken("skibidi", Date.now());
  const dummyUser = new User("foo", "bar", "@foobar", "xyz");
  // const dummyStatus: Status = new Status("sigma", , Date.now());

  beforeEach(() => {
    mockPresenterView = mock<PostStatusView>();
    const mockPresenterViewInstance = instance(mockPresenterView);
    presenter = new PostStatusPresenter(mockPresenterViewInstance);
  })

  it("tells the view to display a posting status message", async () => {
    await presenter.submitPost(dummyAuthToken, dummyUser, "test 1");
    verify(mockPresenterView.displayInfoMessage("Posting status...", 0)).once();
  })

  it("calls postStatus on the post status service with the correct status string and auth token", async () => {
    
  })

  it("tells the view to clear the info message that was displayed previously, " +
    "clear the post, and display a status posted message", 
    async () => {

    }
  )

  it("tells the view to clear the info message and display an error message but " + 
    "does not tell it to clear the post or display a status posted message", 
    async () => {

    }
  )
})

