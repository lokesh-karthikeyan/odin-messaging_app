import { render, screen } from "@testing-library/react";
import Field from "../../../../../components/v1/accounts/Field/Field";
import userEvent from '@testing-library/user-event';
import { useState } from 'react'

vi.mock('../../../../../components/v1/accounts/Field/Field.module.css', () => ({
  default: {
    inputContainer: 'inputContainer',
    inputField: 'inputField',
    inactive: 'inactive',
    correct: 'correct',
    incorrect: 'incorrect',
    validationError: 'validationError',
  },
}))

const FieldWrapper = (props) => {
  const [value, setValue] = useState('')
  const setData = (_, newVal) => setValue(newVal)
  return <Field {...props} value={value} setData={setData} />
}

describe('Field Component', () => {
  it('renders label & input', () => {
    const setData = vi.fn()
    render(
      <Field
        label="Email"
        name="email"
        type="email"
        placeholder="Enter email"
        value=""
        setData={setData}
      />
    )

    expect(screen.getByLabelText('Email')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Enter email')).toBeInTheDocument();
  })

  it('shows validation error when value is invalid', async () => {
    const user = userEvent.setup()
    const validate = (val) => val.includes('@')

    render(
      <FieldWrapper
        label="Email"
        name="email"
        type="text"
        placeholder="Enter email"
        validate={validate}
        patternMessage="Must contain @"
      />
    )

    const input = screen.getByPlaceholderText('Enter email');
    await user.type(input, 'invalid');

    expect(screen.getByText('Must contain @')).toBeInTheDocument();
  })

  it('does not shows validation errors when value is valid', async () => {
    const user = userEvent.setup()
    const validate = (val) => val.includes('@')

    render(
      <FieldWrapper
        label="Email"
        name="email"
        type="text"
        placeholder="Enter email"
        validate={validate}
        patternMessage="Must contain @"
      />
    )

    const input = screen.getByPlaceholderText('Enter email');
    await user.type(input, 'joe@example.com');

    expect(screen.queryByText(/not in the correct format/i)).not.toBeInTheDocument()
  })
})
