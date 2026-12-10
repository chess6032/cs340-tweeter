import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom"
import { anything, capture, instance, mock, verify } from "@typestrong/ts-mockito";
import { AuthToken, Status, User } from "tweeter-shared";
import { useUserInfo } from "../../../src/components/userInfo/UserInfoHooks";
import PostStatus from "../../../src/components/postStatus/PostStatus";
import { PostStatusPresenter } from "../../../src/presenter/PostStatusPresenter";

// userInfoHook mock
jest.mock("../../../src/components/userInfo/UserInfoHooks", () => ({
  ...jest.requireActual("../../../src/components/userInfo/UserInfoHooks"),
  __esModule: true,
  useUserInfo: jest.fn()
}));

describe("PostStatus Component", () => {
  const dummyAuthToken: AuthToken = new AuthToken("skibidi", Date.now());
  const dummyUser = new User("foo", "bar", "@foobar", "xyz");

  beforeAll(() => {
    (useUserInfo as jest.Mock).mockReturnValue({
      currentUser: dummyUser,
      authToken: dummyAuthToken
    })
  })

  it("starts w/ \"Post Status\" and \"Clear\" buttons disabled", () => {
    const { postButton, clearButton } = renderPostStatusAndGetElements();
    expect(postButton).toBeDisabled();
    expect(clearButton).toBeDisabled();
  })
  
  it("enables both \"Post Status\" and \"Clear\" buttons when text field has text", async () => {
    const { postButton, clearButton } = await renderPostStatusAndFillField();
    expect(postButton).toBeEnabled();
    expect(clearButton).toBeEnabled();
  })
  
  it("re-disables \"Post Status\" and \"Clear\" when text field is cleared", async () => {
    const { user, statusField, postButton, clearButton } = await renderPostStatusAndFillField();
    // TODO: should I double-check that the buttons are disabled here?
    //       or should I expressly not do that, since test 1 covers that?
    expect(postButton).toBeEnabled();
    expect(clearButton).toBeEnabled();

    // User clears field manually:
    await user.clear(statusField);
    expect(postButton).toBeDisabled();
    expect(clearButton).toBeDisabled();
    
    // (Re-populate text field)
    await user.type(statusField, "Imma click the button");
    expect(postButton).toBeEnabled();
    expect(clearButton).toBeEnabled();

    // User clears field w/ button:
    await user.click(clearButton);
    expect(postButton).toBeDisabled();
    expect(clearButton).toBeDisabled();
  })
  
  it("calls presenter's postStatus() method, w/ correct params, when \"Post Status\" button is pressed", async () => {
    const mockPresenter = mock<PostStatusPresenter>();
    const mockPresenterInstance = instance(mockPresenter);

    const { user, postButton, status}
      = await renderPostStatusAndFillField(mockPresenterInstance);
    
    await user.click(postButton);
    
    // verify correct auth & user
    verify(mockPresenter.submitPost(dummyAuthToken, dummyUser, anything())).once();

    // verify correct status
    const [,, captured] = capture(mockPresenter.submitPost).last();
    const capturedStatus: string = captured;
    expect(capturedStatus).toBe(status);
  })

})

function renderPostStatus(presenter?: PostStatusPresenter) {
  return render
  (<>
    { !!presenter ? (
        <PostStatus presenter={presenter} />
      ) : (
        <PostStatus />
      )
    }
  </>);
}

function renderPostStatusAndGetElements(presenter?: PostStatusPresenter) {
  const user = userEvent.setup();

  renderPostStatus(presenter);

  const statusField = screen.getByLabelText("status");
  const postButton = screen.getByLabelText("post");
  const clearButton = screen.getByLabelText("clear");

  return { user, statusField, postButton, clearButton };
}

async function renderPostStatusAndFillField(presenter?: PostStatusPresenter) {
  const elems = renderPostStatusAndGetElements(presenter);
  
  const status = "foofoo barbar fizzbang";
  await elems.user.type(elems.statusField, status);
  
  return { ...elems, status };
}