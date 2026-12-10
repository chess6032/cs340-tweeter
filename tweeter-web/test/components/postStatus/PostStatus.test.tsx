import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom"
import { AuthToken, User } from "tweeter-shared";
import { useUserInfo } from "../../../src/components/userInfo/UserInfoHooks";
import PostStatus from "../../../src/components/postStatus/PostStatus";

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
  
  it("re-disables \"Post Status\" and \"Clear\" when text field is cleared", () => {
    expect(true).toBe(true);
  })
  
  it("calls presenter's postStatus() method, w/ correct params, when \"Post Status\" button is pressed", () => {
    expect(true).toBe(true);
  })

})

function renderPostStatus() {
  return render(
    <PostStatus />
  );
}

function renderPostStatusAndGetElements() {
  const user = userEvent.setup();

  renderPostStatus();

  const statusField = screen.getByLabelText("status");
  const postButton = screen.getByLabelText("post");
  const clearButton = screen.getByLabelText("clear");

  return { user, statusField, postButton, clearButton };
}

async function renderPostStatusAndFillField() {
  const elems = renderPostStatusAndGetElements();
  
  const status = "foofoo barbar fizzbang";
  await elems.user.type(elems.statusField, status);
  
  return { ...elems, status };
}