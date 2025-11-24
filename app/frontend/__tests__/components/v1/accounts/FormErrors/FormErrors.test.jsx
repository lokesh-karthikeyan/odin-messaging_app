import { render, screen } from "@testing-library/react";
import FormErrors from "../../../../../components/v1/accounts/FormErrors/FormErrors";

describe('FormErrors Component', () => {
  it('renders nothing when the error is null', () => {
    const { container } = render(<FormErrors errors={null} />)
    expect(container.firstChild).toBeNull();
  })

  it('renders nothing when the error is an empty object', () => {
    const { container } = render(<FormErrors errors={{}} />)
    expect(container.firstChild).toBeNull();
  })

  it('renders errors as a list when there are errors', () => {
    const errors = {
      name: 'Name must not be blank',
      email: 'Email address should be present'
    }

    render(<FormErrors errors={errors} />)

    expect(screen.getByRole('list')).toBeInTheDocument();
    expect(screen.getByText('Name must not be blank')).toBeInTheDocument();
    expect(screen.getByText('Email address should be present')).toBeInTheDocument();
  })
})
