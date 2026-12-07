import { AuthToken, User, FakeData } from "tweeter-shared";
import { Service } from "./Service";

export default class UserService implements Service {
  public async getUser (
    authToken: AuthToken,
    alias: string
  ): Promise<User | null> {
    // Future milestone: Replace with the result of calling server
    return FakeData.instance.findUserByAlias(alias);
  };
}