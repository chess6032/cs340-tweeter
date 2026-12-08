import { useState, useEffect, useRef } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import { useParams } from "react-router-dom";
import { useMessageActions } from "../toaster/MessageHooks";
import { useUserInfo, useUserInfoActions } from "../userInfo/UserInfoHooks";
import { PagedItemView } from "../../presenter/PagedItemPresenter";
import { PagedItemPresenter } from "../../presenter/PagedItemPresenter";
import { Service } from "../../model.service/Service";

// FIXME: is it bad for view to have dependency on service layer?
interface Props<T, U extends Service> {
  featurePath: string;
  presenterFactory: (listener: PagedItemView<T>) => PagedItemPresenter<T, U>;
  itemFactory: (item: T, featurePath: string) => JSX.Element;
}

export const ItemScroller = <T, U extends Service>(props: Props<T, U>) => {
  const { displayErrorMessage } = useMessageActions();
  const [items, setItems] = useState<T[]>([]);

  const { displayedUser, authToken } = useUserInfo();
  const { setDisplayedUser } = useUserInfoActions();
  const { displayedUser: displayedUserAliasParam } = useParams();

  const listener: PagedItemView<T> = { // observer: listens for changes in the presenter
    addItems: (newItems: T[]) => 
      setItems((previousItems) => [...previousItems, ...newItems]),
    displayErrorMessage
  };

  const presenterRef = useRef<PagedItemPresenter<T, U> | null>(null);
  if (!presenterRef.current) {
    presenterRef.current = props.presenterFactory(listener);
  }
  // ^ Whatever's inside the parameters for useRef() is evaluated each time the hook 
  //   is invoked---that is, whenever the component re-renders. Hence, if we were to pass in
  //   a call to `props.presenterFactory()` into useRef(), that factory would be invoked each 
  //   re-render---even though its return would be thrown out.
  //   TL;DR: Passing in `null` is an optimization. We'd get the same result if we passed
  //   `props.presenterFactory()` into useRef(), but that wouldn't be as efficient.

  // Update the displayed user context variable whenever the displayedUser url parameter changes. This allows browser forward and back buttons to work correctly.
  useEffect(() => {
    if (
      authToken &&
      displayedUserAliasParam &&
      displayedUserAliasParam !== displayedUser!.alias
    ) {
      presenterRef.current!.getUser(authToken!, displayedUserAliasParam!).then((toUser) => {
        if (toUser) {
          setDisplayedUser(toUser);
        }
      });
    }
  }, [displayedUserAliasParam]);

  // Initialize the component whenever the displayed user changes
  // (That is, whenever a different user is clicked.)
  useEffect(() => {
    // reset
    setItems(() => []);
    presenterRef.current!.reset();
    // initialize
    loadMoreItems();
  }, [displayedUser]);

  const loadMoreItems = async () => {
    presenterRef.current!.loadMoreItems(authToken!, displayedUserAliasParam!);
  }

  return (
    <div className="container px-0 overflow-visible vh-100">
      <InfiniteScroll
        className="pr-0 mr-0"
        dataLength={items.length}
        next={loadMoreItems}
        hasMore={presenterRef.current!.hasMoreItems}
        loader={<h4>Loading...</h4>}
      >
        {items.map((item, index) => (
          <div
            key={index}
            className="row mb-3 mx-0 px-0 border rounded bg-white"
          >
          {props.itemFactory(item, `${props.featurePath}`)}
          </div>
        ))}
      </InfiniteScroll>
    </div>
  );
}