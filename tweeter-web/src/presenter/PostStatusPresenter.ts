import { AuthToken, Status, User } from "tweeter-shared";
import { PostStatusService } from "../model.service/PostStatusService";
import { MessageView, Presenter } from "./Presenter";

export interface PostStatusView extends MessageView {
  setPost: (val: string) => void;
  setIsLoading: (val: boolean) => void;
}

export class PostStatusPresenter extends Presenter<PostStatusView> {
  private service: PostStatusService = new PostStatusService();

  public constructor(view: PostStatusView) {
    super(view);
  }

  private async postStatus (
    authToken: AuthToken,
    newStatus: Status,
  ): Promise<void> {
    this.service.postStatus(authToken, newStatus);
  }

  public async submitPost(
    authToken: AuthToken,
    currentUser: User,
    post: string
  ) {
    var postingStatusToastId = "";

    try {
      this.view.setIsLoading(true);
      postingStatusToastId = this.view.displayInfoMessage(
        "Posting status...",
        0,
      );

      const status = new Status(post, currentUser, Date.now());

      await this.postStatus(authToken, status);

      this.view.setPost("");
      this.view.displayInfoMessage("Status posted!", 2000);
    } catch (error) {
      this.view.displayErrorMessage(`Failed to post the status because of exception: ${error}`);
    } finally {
      this.view.deleteMessage(postingStatusToastId);
      this.view.setIsLoading(false);
    }
  }

  public clearPost() {
    this.view.setPost("");
  }
}