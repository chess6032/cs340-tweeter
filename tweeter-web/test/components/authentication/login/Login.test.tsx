import { render, screen } from "@testing-library/react"
import Login from "../../../../src/components/authentication/login/Login"
import { MemoryRouter } from "react-router-dom";
import { userEvent } from "@testing-library/user-event"
import "@testing-library/jest-dom"
import { library } from "@fortawesome/fontawesome-svg-core"
import { fab } from "@fortawesome/free-brands-svg-icons"

library.add(fab);

describe("Login Component", () => {
  it("starts w/ sign-in button disabled", () => {
    const { signInButton } = renderLoginAndGetElements("/test1");
    expect(signInButton).toBeDisabled();
  })
})

function renderLogin(originalUrl: string) {
  return render(
    <MemoryRouter>
      <Login originalUrl={originalUrl} />
    </MemoryRouter>
  );
}

function renderLoginAndGetElements(originalUrl: string) {
  const user = userEvent.setup(); // user; can interact w/ components.

  renderLogin(originalUrl);

  const signInButton = screen.getByRole("button", { name: /Sign in/i });
  const aliasField = screen.getByLabelText("alias");
  const passwordField = screen.getByLabelText("password");

  return { user, signInButton, aliasField, passwordField };
}