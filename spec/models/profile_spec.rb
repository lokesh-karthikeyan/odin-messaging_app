require 'rails_helper'

RSpec.describe Profile, type: :model do
  let(:user) do
    User.create!(
      full_name: "Receiver User",
      email_address: "receiver@example.com",
      password_digest: "password123"
    )
  end

  let(:profile) { Profile.new(user: user) }

  context 'Validations' do
    it 'is invalid without a user' do
      profile.user = nil
      expect(profile).not_to be_valid
      expect(profile.errors[:user]).to include("must exist")
    end

    it 'is invalid if bio is too long' do
      profile.bio = 'a' * 301
      expect(profile).not_to be_valid
      expect(profile.errors[:bio]).to include('is too long (maximum is 300 characters)')
    end
  end

  context 'Validations | File upload' do
    it 'aceepts PNG, JPEG, and SVG' do
      %w[image/png image/jpeg image/svg+xml].each do |mime|
        profile.profile_picture.attach(
          io: File.open(Rails.root.join("spec/fixtures/test.png")),
          filename: "test.png",
          content_type: mime
        )
        expect(profile).to be_valid
      end
    end

    it 'rejects other content types' do
      profile.profile_picture.attach(
        io: File.open(Rails.root.join("spec/fixtures/test.txt")),
        filename: "test.txt",
        content_type: "text/plain"
      )
      expect(profile).not_to be_valid
      expect(profile.errors[:profile_picture].first).to match(/has an invalid content type/)
    end

    it 'rejects files larger than 5 MB' do
      profile.profile_picture.attach(
        io: File.open(Rails.root.join("spec/fixtures/test.png")),
        filename: "test.png",
        content_type: "image/png"
      )
      allow(profile.profile_picture.blob).to receive(:byte_size).and_return(6.megabytes)
      expect(profile).not_to be_valid
      expect(profile.errors[:profile_picture]).to include("is too large (max 5 MB)")
    end
  end

  context 'Callbacks' do
    it "sets a default bio if none is provided" do
      profile.bio = nil
      profile.save!
      expect(profile.bio).to eq("Hey there! I'm using Odin Messenger 🚀")
    end

    it "does not overwrite an existing bio" do
      profile.bio = "Custom bio"
      profile.save!
      expect(profile.bio).to eq("Custom bio")
    end
  end

  context "#image_url" do
    it "returns a monogram data_url" do
      monogram_double = instance_double("Monogram", data_url: "data:image/png;base64,abc123")
      allow(Monogram).to receive(:new).with(name: user.full_name, shape: 'rounded').and_return(monogram_double)

      expect(profile.image_url).to eq("data:image/png;base64,abc123")
    end
  end
end
