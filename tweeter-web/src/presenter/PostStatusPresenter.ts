import { AuthToken, Status, User } from "tweeter-shared";
import { PostStatusService } from "../model.service/PostStatusService";
import { MessageView, Presenter } from "./Presenter";

export interface PostStatusView extends MessageView {
  setPost: (val: string) => void;
  setIsLoading: (val: boolean) => void;
}

export class PostStatusPresenter extends Presenter<PostStatusView> {
  private _service: PostStatusService = new PostStatusService();

  public constructor(view: PostStatusView) {
    super(view);
  }

  public get service() { return this._service; }

  private async postStatus (
    authToken: AuthToken,
    newStatus: Status,
  ): Promise<void> {
    await this.service.postStatus(authToken, newStatus);
  }

  public async submitPost(
    authToken: AuthToken,
    currentUser: User,
    post: string
  ) {
    var postingStatusToastId = "";
    
    await this.doFailureReportingOperation(
      async () => {
        this.view.setIsLoading(true);
        postingStatusToastId = this.view.displayInfoMessage(
          "Posting status...",
          0,
        );

        const status = new Status(post, currentUser, Date.now());

        await this.postStatus(authToken, status);

        this.view.setPost("");
        this.view.displayInfoMessage("Status posted!", 2000);
      },
      "post status",
      () => {
        this.view.deleteMessage(postingStatusToastId);
        this.view.setIsLoading(false);
      }
    );
  }

  public clearPost() {
    this.view.setPost("");
  }
}