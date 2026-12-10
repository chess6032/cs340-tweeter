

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

})