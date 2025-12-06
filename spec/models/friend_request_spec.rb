require 'rails_helper'

RSpec.describe FriendRequest, type: :model do
  let(:sender) do
    User.create!(
      full_name: "Sender User",
      email_address: "sender@example.com",
      password_digest: "password123"
    )
  end

  let(:receiver) do
    User.create!(
      full_name: "Receiver User",
      email_address: "receiver@example.com",
      password_digest: "password123"
    )
  end

  context "Validations --> sender, receiver" do
    it 'is invalid without a sender' do
      request = described_class.new(receiver: receiver)
      expect(request).not_to be_valid
      expect(request.errors[:sender]).to include("can't be blank")
    end

    it 'is invalid without a receiver' do
      request = described_class.new(sender: sender)
      expect(request).not_to be_valid
      expect(request.errors[:receiver]).to include("can't be blank")
    end

    it 'is invalid if sender & receiver are same' do
      request = described_class.new(sender: sender, receiver: sender)
      expect(request).not_to be_valid
      expect(request.errors[:receiver]).to include("cannot be the same as sender")
    end

    it 'is invalid if duplicate request exists' do
      described_class.create!(sender: sender, receiver: receiver)
      duplicate = described_class.new(sender: sender, receiver: receiver)
      expect(duplicate).not_to be_valid
      expect(duplicate.errors[:receiver]).to include("already requested")
    end

    it 'is valid with a sender & receiver' do
      request = described_class.new(sender: sender, receiver: receiver)
      expect(request).to be_valid
    end
  end

  context "Validations --> status" do
    it "has default status pending" do
      request = described_class.create!(sender: sender, receiver: receiver)
      expect(request.status).to eq("pending")
    end
  end

  context '#can_request?' do
    it 'returns false if rejected less than 10 days ago' do
      request = described_class.create!(sender: sender, receiver: receiver, status: :rejected)
      request.update!(updated_at: 5.days.ago)
      expect(request.can_request?).to eq(false)
    end

    it "returns true if rejected more than 10 days ago" do
      request = described_class.create!(sender: sender, receiver: receiver, status: :rejected)
      request.update!(updated_at: 15.days.ago)
      expect(request.can_request?).to eq(true)
    end

    it "returns true if status is pending" do
      request = described_class.create!(sender: sender, receiver: receiver, status: :pending)
      expect(request.can_request?).to eq(true)
    end

    it "returns true if status is accepted" do
      request = described_class.create!(sender: sender, receiver: receiver, status: :accepted)
      expect(request.can_request?).to eq(true)
    end
  end

  context '#cleanup_opposite_request' do
    it 'does not destroy opposite request if it is still pending' do
      request_a = described_class.create!(sender: sender, receiver: receiver)
      request_b = described_class.create!(sender: receiver, receiver: sender)

      request_a.update(status: :pending)
      expect(FriendRequest.exists?(request_b.id)).to eq(true)
    end

    it 'destroys the opposite request if the status is accepted' do
      request_a = described_class.create!(sender: sender, receiver: receiver)
      request_b = described_class.create!(sender: receiver, receiver: sender)

      request_a.update(status: :accepted)
      expect(FriendRequest.exists?(request_b.id)).to eq(false)
    end

    it 'destroys the opposite request if the status is rejected' do
      request_a = described_class.create!(sender: sender, receiver: receiver)
      request_b = described_class.create!(sender: receiver, receiver: sender)

      request_b.update(status: :rejected)
      expect(FriendRequest.exists?(request_a.id)).to eq(false)
    end
  end

  context '#can_request_in' do
    it 'returns 0 if the status is pending' do
      request = described_class.create!(sender: sender, receiver: receiver, status: :pending)
      expect(request.can_request_in).to be_zero
    end

    it 'returns 0 if the status is accepted' do
      request = described_class.create!(sender: sender, receiver: receiver, status: :accepted)
      expect(request.can_request_in).to be_zero
    end

    it 'returns 0 if the status is rejected & more than 10 days passed' do
      request = described_class.create!(sender: sender, receiver: receiver, status: :rejected)
      request.update(updated_at: 12.days.ago)
      expect(request.can_request_in).to be_zero
    end

    it 'returns correct remaining days' do
      request = described_class.create!(sender: sender, receiver: receiver, status: :rejected)
      request.update(updated_at: 2.days.ago)
      expect(request.can_request_in).not_to be_zero
    end
  end
end
