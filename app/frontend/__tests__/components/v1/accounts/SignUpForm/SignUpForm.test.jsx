import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SignUpForm from '../../../../../components/v1/accounts/SignUpForm/SignUpForm';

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

describe('SignUpForm Component', () => {
  beforeEach(() => {
    postMock = vi.fn();
    data = { full_name: '', email_address: '', password: '', password_confirmation: '' };
    render(<SignUpForm />);
  })

  it('renders Name, Email, Password, Confirm Password correctly', () => {
    expect(screen.getByLabelText(/Full Name:/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Email Address:/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/^Password:$/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Confirm Password:/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /^Sign Up$/i })).toBeInTheDocument();
  })

  it('does not submit when inputs are invalid', async () => {
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: /Sign Up/i }));
    expect(postMock).not.toHaveBeenCalled();
  });
})
