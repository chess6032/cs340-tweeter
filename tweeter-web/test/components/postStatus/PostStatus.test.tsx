

import { AuthToken, User } from "tweeter-shared";
import { useUserInfo } from "../../../src/components/userInfo/UserInfoHooks";

// userInfoHook mock
jest.mock("../../../src/components/userInfo/UserInfoHooks", () => ({
  ...jest.requireActual("../../../src/components/userInfo/UserInfoHooks"),
  __esModule: true,
  useUserIfno: jest.fn()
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

  })

  it("enables both \"Post Status\" and \"Clear\" buttons when text field has text", () => {

  })

  it("re-disables \"Post Status\" and \"Clear\" when text field is cleared", () => {

  })

  it("calls presenter's postStatus() method, w/ correct params, when \"Post Status\" button is pressed", () => {
    
  })

})