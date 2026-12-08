import "./App.css";
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import Login from "./components/authentication/login/Login";
import Register from "./components/authentication/register/Register";
import MainLayout from "./components/mainLayout/MainLayout";
import Toaster from "./components/toaster/Toaster";
// import UserItemScroller from "./components/mainLayout/UserItemScroller";
// import StatusItemScroller from "./components/mainLayout/StatusItemScroller";
import { useUserInfo } from "./components/userInfo/UserInfoHooks";
// import { UserItemView } from "./presenter/userItem/UserItemPresenter";
import { FolloweePresenter } from "./presenter/userItem/FolloweePresenter";
import { FollowerPresenter } from "./presenter/userItem/FollowerPresenter";
// import { StatusItemView } from "./presenter/statusItem/StatusItemPresenter";
import { StoryPresenter } from "./presenter/statusItem/StoryPresenter";
import { FeedPresenter } from "./presenter/statusItem/FeedPresenter";
import { ItemScroller } from "./components/mainLayout/ItemScroller";
import { Status, User } from "tweeter-shared";
import StatusService from "./model.service/StatusService";
import { PagedItemView } from "./presenter/PagedItemPresenter";
import StatusItem from "./components/statusItem/StatusItem";
import UserItem from "./components/userItem/UserItem";
import { FollowService } from "./model.service/FollowService";

const App = () => {
  const { currentUser, authToken } = useUserInfo();

  const isAuthenticated = (): boolean => {
    return !!currentUser && !!authToken;
  };

  return (
    <div>
      <Toaster position="top-right" />
      <BrowserRouter>
        {isAuthenticated() ? (
          <AuthenticatedRoutes />
        ) : (
          <UnauthenticatedRoutes />
        )}
      </BrowserRouter>
    </div>
  );
};

const AuthenticatedRoutes = () => {
  const { displayedUser } = useUserInfo();

  const statusItemFactory = (item: Status, featurePath: string): JSX.Element => {
    return <StatusItem status={item} featurePath={featurePath} />
  }

  const userItemFactory = (item: User, featurePath: string): JSX.Element => {
    return <UserItem user={item} featurePath={featurePath} />
  }

  // FIXME: is it bad that App has to import StatusService and FollowService, from the view layer?
  // FIXME: I don't like that these scrollers need to know the service used by the presenter created by the presenter factory.

  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Navigate to={`/feed/${displayedUser!.alias}`} />} />
        <Route 
          key={`feed-${displayedUser!.alias}`}
          path="feed/:displayedUser" 
          element={
            <ItemScroller<Status, StatusService>
              featurePath="/feed"
              presenterFactory={(view: PagedItemView<Status>) => new FeedPresenter(view)}
              itemFactory={statusItemFactory}
            />
          } 
        />
        <Route 
          key={`story-${displayedUser!.alias}`}
          path="story/:displayedUser" 
          element={
            <ItemScroller<Status, StatusService> 
              featurePath="/story"
              presenterFactory={(view: PagedItemView<Status>) => new StoryPresenter(view)} 
              itemFactory={statusItemFactory}
            />
          }
        />
        <Route 
          path="followees/:displayedUser" 
          element={
            <ItemScroller<User, FollowService>
              key={`followees-${displayedUser!.alias}`}
              featurePath="/followees"
              presenterFactory={(view: PagedItemView<User>) => new FolloweePresenter(view)}
              itemFactory={userItemFactory}
            />
          } 
        />
        <Route 
          path="followers/:displayedUser"
          element={
            <ItemScroller<User, FollowService>
              key={`followers-${displayedUser!.alias}`}
              featurePath="/followers"
              presenterFactory={(view: PagedItemView<User>) => new FollowerPresenter(view) }
              itemFactory={userItemFactory}
            />
          } 
        />
        <Route path="logout" element={<Navigate to="/login" />} />
        <Route path="*" element={<Navigate to={`/feed/${displayedUser!.alias}`} />} />
      </Route>
    </Routes>
  );
};

const UnauthenticatedRoutes = () => {
  const location = useLocation();

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="*" element={<Login originalUrl={location.pathname} />} />
    </Routes>
  );
};

export default App;
