# Notes

## M2C

- CONVENTION: The test for a file `src/X/Y/foo.ts` is placed in `tests/X/Y/foo.test.ts`.
  - (This convention is specified in `"jest":"testMatch"` in `package.json`.)
- Jest's `it()` is an alias for `test()` that makes things read more English-ly.
- Make a mock when stubbing and verifying. Use an *instance* of the mock in all other cases.
- TODO: mocks vs. spies.
- You can use a spy for private members in a class (or something idk). Make the private member accessible by a getter, then have a spy (or mock? idk) override this getter to return a mock instance.
  - (Use `when().thenReturn()`)
- GOOD PRACTICE: **Each bug should cause a *specific* test failure**. Each test should be designed to **pinpoint a *specific* problem**. For this reason, we usually keep tests small.
- Some components must be rendered from a router, because they get some of their functionality from the router (e.g., `Login`'s navigation would fail if it weren't rendered in a router). But in a test, `<BrowserRouter>` is the wrong thing to use, because you're not using a browser. Instead, use `<MemoryRouter>`, which puts the URL history right in memory.
- Use `screen` (from the React Testing Library) to get elements.


## M2A

TODO: add notes on *why* to move to a MVP model.


### Tips

- In the Follower/Followees pages, as you scroll you load more items onto the page and thus the scrollbar gets smaller (because the page gets larger). In these pages, **make sure that, when you select another user, the scrollbar resets to its original length**. When you click on a user, it must reload items for that user. If the scrollbar isn't resetting, then you're not actually loading the new users' items.
- Many of the functionality you need to move uses fake data, so look our for references to the `FakeData` class.
  - Every reference to `FakeData` is something that needs to be refactored, but not everything that needs to be refactored references `FakeData`.
    - (e.g., `PostStatus`'s `postStatus()` function doesn't reference fake data, but it needs to be refactored.)

### Notes

- Each view only has *one* presenter. That one presenter may interact with *many* services.
- Since it's hard to tell immediately where something should go, start by moving down layer by layer. That is, move it to the presenter, and then move it to the service.