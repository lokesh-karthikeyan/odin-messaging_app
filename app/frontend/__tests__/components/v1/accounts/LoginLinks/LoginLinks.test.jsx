import { render, screen } from "@testing-library/react";
import LoginLinks from "../../../../../components/v1/accounts/LoginLinks/LoginLinks";

vi.mock("../../../../../components/v1/accounts/LoginLinks/LoginLinks.module.css", () => ({
  default: {
    btnContainer: "btnContainer",
    active: "active",
  },
}));

vi.mock('@inertiajs/react', () => ({
  Link: ({ href, children, className }) => (
    <a href={href} className={className}>{children}</a>
  ),
  usePage: vi.fn(),
}));

vi.mock('../../../../../hooks/useRoutes', () => ({
  default: vi.fn(),
}));

import { usePage } from "@inertiajs/react";
import useRoutes from "../../../../../hooks/useRoutes";

describe('LoginLinks Component', () => {
  beforeEach(() => {
    vi.resetAllMocks();

    useRoutes.mockReturnValue({
      signIn: () => "/accounts/sign_in",
      signUp: () => "/accounts/sign_up",
    });
  });

  it("marks Sign In as active when on the sign_in page", () => {
    usePage.mockReturnValue({ url: "/accounts/sign_in" });

    render(<LoginLinks />);

    const signInLink = screen.getByText("Sign In");
    const signUpLink = screen.getByText("Sign Up");

    expect(signInLink).toHaveClass("active");
    expect(signUpLink).not.toHaveClass("active");
  })

  it("marks Sign Up as active when on the sign_up page", () => {
    usePage.mockReturnValue({ url: "/accounts/sign_up" });

    render(<LoginLinks />);

    const signInLink = screen.getByText("Sign In");
    const signUpLink = screen.getByText("Sign Up");

    expect(signUpLink).toHaveClass("active");
    expect(signInLink).not.toHaveClass("active");
  })

  it("renders links correctly", () => {
    usePage.mockReturnValue({ url: "/unknown" });

    render(<LoginLinks />);

    const signInLink = screen.getByText("Sign In");
    const signUpLink = screen.getByText("Sign Up");

    expect(signInLink.getAttribute("href")).toBe("/accounts/sign_in");
    expect(signUpLink.getAttribute("href")).toBe("/accounts/sign_up");
  })
})
