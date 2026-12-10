import { render, screen } from "@testing-library/react"
import Login from "../../../../src/components/authentication/login/Login"
import { MemoryRouter } from "react-router-dom";
import { userEvent } from "@testing-library/user-event"
import "@testing-library/jest-dom"
import { library } from "@fortawesome/fontawesome-svg-core"
import { fab } from "@fortawesome/free-brands-svg-icons"
import { instance, mock, verify } from "@typestrong/ts-mockito";
import { LoginPresenter } from "../../../../src/presenter/authentication/LoginPresenter";

library.add(fab);

describe("Login Component", () => {
  it("starts w/ sign-in button disabled", () => {
    const { signInButton } = renderLoginAndGetElements("/test1");
    expect(signInButton).toBeDisabled();
  })

  it("enables sign-in button if both alias & password fields have text", async () => {
    const { signInButton } = await renderLoginAndFillFields("/test2");
    expect(signInButton).toBeEnabled();
  })
  
  it("disables sign-in button if either alias or password field is cleared", async () => {
    const { user, signInButton, aliasField, passwordField } = await renderLoginAndFillFields("/test3");
    expect(signInButton).toBeEnabled();

    await user.clear(aliasField);
    expect(signInButton).toBeDisabled();

    await user.type(aliasField, "@foo2");
    expect(signInButton).toBeEnabled();

    await user.clear(passwordField);
    expect(signInButton).toBeDisabled();
  })

  it("calls presenter's login method, w/ correct params, when sign-in button is pressed", async () => {
    const mockPresenter = mock<LoginPresenter>();
    const mockPresenterInstance = instance(mockPresenter);
    
    const originalUrl = "/test4";
    const { user, signInButton, aliasField, passwordField, alias, password } 
      = await renderLoginAndFillFields(originalUrl, mockPresenterInstance);
    
    await user.click(signInButton);

    verify(mockPresenter.login(alias, password)).once();
  })
})

function renderLogin(originalUrl: string, presenter?: LoginPresenter) {
  return render(
    <MemoryRouter>
      { !!presenter ? (
        <Login originalUrl={originalUrl} presenter={presenter} />
        ) : (
        <Login originalUrl={originalUrl} />
        )}
      
    </MemoryRouter>
  );
}

function renderLoginAndGetElements(originalUrl: string, presenter?: LoginPresenter) {
  const user = userEvent.setup(); // user; can interact w/ components.

  renderLogin(originalUrl, presenter);

  const signInButton = screen.getByRole("button", { name: /Sign in/i });
  const aliasField = screen.getByLabelText("alias");
  const passwordField = screen.getByLabelText("password");

  return { user, signInButton, aliasField, passwordField };
}

async function renderLoginAndFillFields(originalUrl: string, presenter?: LoginPresenter) {
  const elems = renderLoginAndGetElements(originalUrl, presenter);

  const alias = "@foo";
  const password = "bar";

  await elems.user.type(elems.aliasField, alias);
  await elems.user.type(elems.passwordField, password);

  return { ...elems, alias, password };
}