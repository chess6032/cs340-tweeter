# TODO

## Milestone 2C

- [X] Install testing packages (Jest, ts-mockito, React Testing Library). ([Guide](https://github.com/BYU-CS-340/softwaredesign/blob/main/tweeter/milestone-2c/tweeter-project-testing-setup-tutorial.md))
- [ ] **PRESENTER TESTS**
  - [X] **Follow [video](https://youtu.be/sZ2ezpJXXQo?t=320)** to create a test for **`AppNavbarPresenter`** to test the following functionalities of its **logout method**:
    - 1. Presenter tells view to display a **"logging out" message**.
    - 2. Presenter **calls logout** on user service w/ **correct auth token**.
    - 3. **When logout succeeds**, presenter tells view to clear previously-displayed info message, clear user info, and navigate to login page. 
    - 4. **When logout fails**, presenter tells view to display an error message (and does *not* tell it to clear previously-displayed info message), and clear user info (or navigate to login page).
  - [X] **On your own**, write a test for **`PostStatusPresenter`** that tests **`postStatus()`**'s functionality:
    - [X] The presenter tells the view to display a posting status message.
    - [X] The presenter calls postStatus on the post status service with the correct status string and auth token.
    - [X] When posting of the status is successful, the presenter tells the view to clear the info message that was displayed previously, clear the post, and display a status posted message.
    - [X] When posting of the status is not successful, the presenter tells the view to clear the info message and display an error message but does not tell it to clear the post or display a status posted message.
- [ ] **COMPONENT TESTS**
  - [ ] **Follow [video](https://youtu.be/ZDRS5fqIemU)** to write a test for the **`Login`** component, which tests the following functionality:
    - 1. When first rendered, the sign-in button is disabled.
    - 2. The sign-in button is enabled when both the alias and password fields have text.
    - 3. The sign-in button is disabled if either the alias or password field is cleared.
    - 4. The presenter's login method is called w/ correct params when the sign-in button is pressed.
  - [ ] **On your own**, write a test for the **`PostStatus`** component, testing the following functionality:
    - [ ] When first rendered, the "Post Status" and "Clear" buttons are both disabled.
    - [ ] Both buttons are enabled when the text field has text.
    - [ ] Both buttons are disabled when the text field is cleared.
    - [ ] Presenter's `postStatus()` method is called w/ correct parameters when the "Post Status" button is pressed.
    - NOTE: You will have to mock the `userInfoHook()`, and [it is recommended](https://github.com/BYU-CS-340/softwaredesign/blob/main/tweeter/milestone-2c/milestone-2c.md#poststatus-component-test) you do so w/ Jest.
- [ ] **Fill out and submit the [Milestone Report](https://github.com/BYU-CS-340/softwaredesign/blob/main/tweeter/milestone-2c/milestone-2c-docs.md)**.
  - (This document may be submitted before or after the passoff.)

## Milestone 2B

### BUGS & PROBLEMS

- ~~When switching between Feed to Story tab (without clicking a user link), the number of items scrolled stays the same.~~
  - *Is this a bug?*
  - *This was a bug. The scroller components for the stories and feeds tabs had the same structure but didn't have their own keys, so React thought they were the same thing.*

### Step 4: Removing duplication in view layer

- [X] De-dupe `UserItemScroller` and `StatusItemScroller`: 
  - [X] Combine into a single `ItemScroller` component w/ a generic.
    - NOTE: `Props` by necessity will have to be generic, too.
    - [X] You will have to create a factory method to resolve how `UserItemScroller` returns a `UserItem` in its JSX while `StatusItemScroller` returns a `StatusItem`.
      - This factory will be passed through `Props` (in `App`).
      - Return type: `JSX.Element`.
  - [X] Replace instances of `UserItemScroller` & `StatusItemScroller` w/ `ItemScroller<User>` & `ItemScroller<Status>`, respectively.
    - (Look in the `App` component.)
      - [X] `Feed`/`Story` and `Follower`/`Followee` will have identical factories. So define the two factory implementations in `App` and then re-use them.
- [X] Fix `ItemScroller` and `Props` to not take require service class as a generic.

> [!TIP]
>
> To add a generic to a React component, make the function a generic:
> 
> ```ts
> const FooComponent = <T>(props: Props) => { /* ... */ };
> ```

### Step 3: Removing rest of duplication in presenters

- [X] Remove all duplication in the presenter layer.
  - [X] `Login` & `Register`: call method on service &rarr; `view.updateUserInfo()` &rarr; navigate somewhere. 
    - TIP: use template method(?), similar to `doFailureReportingOperation()` (`doAuthenticationOperation()`).
  - [X] `UserInfoPresenter`:
    - [X] `followUser()` & `unfollowUser()`
    - [X] `setNumbFollowees()` & `setNumbFollowers()`
  - [X] ~~`PagedItemPresenter` & `UserNavigationPresenter`: `getUser()`~~
    - ~~After looking at it, leaving them as they are rn is definsible:~~
      - ~~One is `private` and the other is `public`. One is a helper, the other is exposing a service method to its view.~~
      - ~~Fixing this with inheritance doesn't make sense: Since one is private and the other is public, the `getUser()` is not evidence of an "is an" relationship.~~
      - ~~Using composition doesn't make sense: Each class would still need a `getUser()` wrapper. So any changes to `UserService.getUser()` would still trickle down to these two presenters anyway.~~
      - ~~TL;DR: while technically duplicate code, any methods to try to remove it would not remove complexity.~~
    - Actually, looking at it once more, it's clear that `getUser()` just doesn't really need to exist as a separate function in `UserNavigationPresenter`.

### Step 2: Paged Presenters

*Following along with the video rn...*

*Finished following along the video. There's nothing more lol.*

### Step 1: Generics

- [X] Refactor presenters to extend `Presenter` base class, and their views to extend the `View` base interface.
  - [X] `AuthenticationPresenter`
  - [X] `StatusItemPresenter`
  - [X] `UserItemPresenter`
  - [X] `AppNavbarPresenter`
  - [X] `PostStatusPresenter`
  - [X] `UserInfoPresenter`
  - [X] `UserNavigationPresenter`
- [X] Refactor all operations that use the "try operation -> report exception when caught" structure to use `Presenter`'s `doFailureReportingOperation()` method.
  - NOTE: calls to this func must be `await`ed. 
  - [X] `LoginPresenter`: `login()`
  - [X] `RegisterPresenter`: `register()`
  - [X] `FeedPresenter`: `loadMoreItems()`
  - [X] `StoryPresenter`: `loadMoreItems()`
  - [X] `FolloweePresenter`: `loadMoreItems()`
  - [X] `FollowerPresenter`: `loadMoreItems()`
  - [X] `AppNavbarPresenter`: `logOut()`
  - [X] `PostStatusPresenter`: `submitPost()`
  - [X] `UserInfoPresenter`:
    - [X] `setIsFollowerStatus()`
    - [X] `setNumbFollowees()`
    - [X] `setNumbFollowers()`
    - [X] `followDisplayedUser()`
    - [X] `unfolloweDisplayedUser()`
  - [X] `UserNavigationPresenter`: `navigateToUser()`

## Milestone 2A

Refactor **every functionality that contacts the server** to use MVP. In total, there are **14** such functionalities: the 12 that use `FakeData`, and then `PostStatus` and `Logout` as well. View layer (React components/hooks) should only contain code that directly interacts with the user (display output/receiving input).

> [!NOTE]
> A presenter's view interface is how it *updates* its view (per observer pattern). 
> 
> Ask: *Is a presenter pushing this out, or pulling it in?* Pushing out goes in the interface. Pulling in goes in a parameter in a function, or the presenter's constructor (if it's something that never changes).

### TODO

#### Passoff

- [X] Make sure presenters call `await` on service calls
- [X] Move `updateUserInfo()` out of `AuthenticationService`

#### Next steps/questions (answered)

- Should `UserInfoComponent` be *completely free* of any `useState()` or other React hooks?
  - (Right now, the state variables *live* in the component, but are *exclusively updated* inside the presenter.)
    - If I were to leave *this* component as it is now, should I modify my *previous* components to more closely follow this?
  - If I were to move those into the `UserInfoPresenter`, how do I guarantee they trigger a re-render when they're modified?
- Should `UserInfoComponent` be decomposed into another class? It's kind of bloated rn.
- I moved everything out of `UserInfoService` into `FollowService` because all the logic was related to following... Is that OK, or is that service now bloated/violating SRP?
- Many of my presenters take a `navigate()` function that has the same signature as that returned by `useNavigate()`. How tf would I structure my code to be completely devoid of this? That is, how would I write page navigation in my presenters so that it would work with theoretically *any* front-end library/framework/API?
  - (Should I even worry about this?)
- A lot of my presenters' view interfaces have identical function signatures for `displayInfoMessage()`, `displayErrorMessage()`, etc. that are also defined in `MessageActions`. This is code duplication. Is there a cleaner way to have these views use those function signatures, perhaps pulling them directly from `MessageActions` ?


##### Answers

- Instead of giving a million setters to a presenter, you can expose getters that the view uses at the point in time the setter is called.
  - `UserInfoComponent` seems fine as is, though. As in, it's an alternate design *choice*, not a requirement.
- The duplicated `MessageActions` signatures will be addressed in M2B. (maybe..?)
- DO refactor to get rid of the Presenter to not use React's sepcific signature for `navigate()` knowledge.
  - Make a wrapper inside the component, then use that wrapper in the `listener` object&mdash;instead of the bare `navigate()` function from React.
- FOR `Logout`: THE COMPONENT IS THE NAVBAR.
  - The logout function itself can be in the `UserService` (or something), and the Navbar presenter can call that.

#### Functionalities to refactor

- Uses `FakeData`:
  - [X] `App`
    - [X] `loadMoreFollowers()` (done in demo video)
    - [X] `loadMoreFollowees()` (done in demo video)
    - [X] `loadMoreFeedItems()`
    - [X] `loadMoreStoryItems()`
  - [X] `Login`
    - [X] `login()`
  - [X] `Register`
    - [X] `register()`
  - [X] `StatusItemScroller`
    - [X] `getUser()`
  - [X] `UserInfoComponent`
    - [X] `getIsFollowerStatus()`
    - [X] `getFolloweeCount()`
    - [X] `getFollowerCount()`
  - [X] `UserNavigationHook` (I think?)
    - [X] `getUser()`
- Others:
  - [X] `PostStatus`
    - [X] `submitPost()` (maybe???)
    - [X] `postStatus()`
  - [X] `AppNavbar`
    - [X] `logout()`
    - [X] `logOut()`
  - [X] `Register`
    - [X] Image manipulation shih

#### Other TODO

- [X] Replace `navigate()` functions in view with a wrapper or something so that the presenters are view library agnostic.
  - [X] `AppNavbarView`
  - [X] `UserInfoView`
  - [X] `UserNavigationView`
  - [X] `AuthenticationView`


### Steps for converting to MVP

1. Create an app logic layer ("service").
    - Cache data, implement algorithms, etc.&mdash;anything needed to realize the program's **non-UI functionality**.
    - **Group related requests into the same service class**. In this program, there are 14 different kinds of requests the client sends to the server, but that does *not* mean you should make 14 different service classes.
2. Create a Presenter layer.
    - For the app's major components, and in some cases its hooks.
    - **One presenter for each component/hook that accesses dummy data or has other non-UI logic.**
      - e.g.:
        - user input *validation* logic
        - page management logic
        - code calling service classes
        - converting an image to a byte string
        - password validation
    - **Each presenter class should define a view interface** that is used by its component/hook. 
      - This is the method through which the presenter will call its view. Hence, the view should have methods for passing data to the view for display, displaying messages to the viewer, enabling/disabling UI controls, etc.
    - The more logic moved into the presenters the better, because presenter code is easier to test than view code.
    - **Presenters should never interact directly with the user.** Should a presenter need to display a message to otherweise change the UI, it should do so through its view using the **observer pattern**.
    - **All visual UI logic should go in the view layer, and all non-visual UI logic should go in the presenter layer.**

> [!TIP]
> You should end with at least **12 presenter classes**.

## Milestone 1

### Part 1

1. Remove code duplication between `StoryScroller.tsx` and `FeedScroller.tsx`.
    - [X] Create `StatusItem` component.
    - [X] Refactor `StoryScroller` and `FeedScroller` to use `StatusItem`.
2. Remove code duplication between `Login.tsx` and `Register.tsx`'s field factories.
    - [X] Create `AuthenticationFields` component.
    - [X] Refactor `Login` and `Register`'s field factories to use `AuthenticationFields`.
3. Refactor `AuthenticationFormLayout.tsx`: Move OAuth button logic into a separate component.
    - [X] Create `OAuth` component.
    - [X] Refactor `AuthenticationFormLayout` to use `OAuth`.

### Part 2

- [X] Create `StatusItemScroller` component (to replace `FeedScroller` and `StoryScroller`).
- [X] Refactor `App` to use `StatusItemScroller`.
- [X] Delete `FeedScroller` and `StoryScroller`.

### Part 3

1. [X] replace all instances of `displayToast()` with a func from the `useMessageActions()` hook.
    - `displayToast(ToastType.Info)`: replace with `displayInfoMessage()`.
    - `displayToast(ToastType.Error)`: replace with `displayErrorMessage()`.
    - NOTE: You won't be able to remove `displayToast()` instances in `MessageHooks.ts`, `ToastContext.ts`, nor `ToastInfoProvider.tsx`. Don't worry about these.
2. Hide `userInfoContext` and `userInfoActionContext` behind `useUserInfo()`/`useUserInfoAction()` hooks.
    - [X] create `useUserInfo()` and `useUserInfoAction()` hooks.
        - (You don't have to change the parameters used, so these hooks will be one-liners, like the `useMessageList()` hook showed in the video.)
    - [X] replace all instances of `userInfoContext` and `userInfoActionContext` with `useUserInfo()` and `useUserInfoAction()` respectively.
3. Remove duplicated `navigateToUser()` functions by replacing them with `useUserNavigation()` hook.
    - [X] Move the logic for `navigateToUser()` and the function it calls into a new `useUserNavigation()` hook. (The hook returns `navigateToUser()`.)
        - You must find a way to let users of this hook modify the `featurePath` it uses. You can do this by either:
            - (1) Adding another parameter to the hook, so that it takes in an event *and* a string (featurePath).
                - *(I opted for this one)*
            - (2) When the event is converted to a string (`event.target.toString()`), it *is* the URL. So you could use RegEx to extract the featurePath out of that.
    - [X] Replace instances of `navigateToUser()` with the hook.
