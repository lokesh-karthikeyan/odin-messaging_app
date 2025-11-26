import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SignInForm from "../../../../../components/v1/accounts/SignInForm/SignInForm";

vi.mock('../../../../../hooks/useRoutes', () => ({
  default: () => ({
    session: () => '/session',
    signIn: () => '/accounts/sign_in',
    signUp: () => '/accounts/sign_up',
  }),
}));

let postMock;
let data;

vi.mock('@inertiajs/react', () => ({
  useForm: () => ({
    data,
    setData: (name, value) => {
      data = { ...data, [name]: value };
    },
    post: (...args) => postMock(...args),
    errors: {},
  }),
}));

describe('SignInForm Component', () => {
  beforeEach(() => {
    postMock = vi.fn();
    data = { email_address: '', password: '' };
    render(<SignInForm />);
  });

  it('renders Email field & Password field correctly', () => {
    expect(screen.getByLabelText(/Email Address:/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Password:/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Sign In$/i })).toBeInTheDocument();
  });

  it('does not submit when inputs are invalid', async () => {
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: /^Sign In$/i }));
    expect(postMock).not.toHaveBeenCalled();
  });
});

