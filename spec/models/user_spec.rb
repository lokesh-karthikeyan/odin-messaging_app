require 'rails_helper'

RSpec.describe User, type: :model do
  describe 'validations' do
    before do
      @user = User.new(
        full_name: 'John Doe',
        email_address: 'john@example.com',
        password: 'superSecret',
        password_confirmation: 'superSecret'
      )
    end

    it 'returns false when full_name is empty' do
      @user.full_name = ''
      expect(@user).not_to be_valid
    end

    it 'returns false when email_address is empty' do
      @user.email_address = ''
      expect(@user).not_to be_valid
    end

    it 'returns false when the email_address is not unique' do
      @user.save!

      another_user = User.new(
        full_name: 'Jane Doe',
        email_address: 'john@example.com',
        password: 'anotherSecret',
        password_confirmation: 'anotherSecret'
      )
      expect(another_user).not_to be_valid
      expect(another_user.errors[:email_address]).to include("has already been taken")
    end
  end
end
