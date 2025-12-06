require 'rails_helper'

RSpec.describe Friendship, type: :model do
  let(:user) do
    User.create!(
      full_name: "Receiver User",
      email_address: "receiver@example.com",
      password_digest: "password123"
    )
  end

  let(:friend) do
    User.create!(
      full_name: "Sender User",
      email_address: "sender@example.com",
      password_digest: "password123"
    )
  end

  context "Validations --> user, friend" do
    it 'is invalid without an user' do
      friendship = described_class.new(friend: friend)
      expect(friendship).not_to be_valid
      expect(friendship.errors[:user]).to include("can't be blank")
    end

    it 'is invalid without a friend' do
      friendship = described_class.new(user: user)
      expect(friendship).not_to be_valid
      expect(friendship.errors[:friend]).to include("can't be blank")
    end

    it 'is valid with an user and a friend' do
      friendship = described_class.new(user: user, friend: friend)
      expect(friendship).to be_valid
    end
  end

  context ".create_between" do
    it 'does not create duplicate friendships' do
      Friendship.create!(user: user, friend: friend)
      Friendship.create!(user: friend, friend: user)

      expect {
        Friendship.create_between(user, friend)
      }.not_to change(Friendship, :count)
    end

    it 'does not create when validation fails' do
      allow(Friendship).to receive(:create!).and_raise(ActiveRecord::RecordInvalid.new(Friendship.new))

      expect(Rails.logger).to receive(:error).with(/Friendship creation failed/)
      expect {
        Friendship.create_between(user, friend)
      }.not_to change(Friendship, :count)
    end

    it 'creates reciprocal friendships' do
      expect {
        Friendship.create_between(user, friend)
      }.to change(Friendship, :count).by(2)

      expect(Friendship.exists?(user: user, friend: friend)).to be true
      expect(Friendship.exists?(user: friend, friend: user)).to be true
    end
  end
end
