require 'rails_helper'

RSpec.describe "V1::Auths", type: :request do
  describe "GET /callback" do
    it "returns http success" do
      get callback_path
      expect(response).to have_http_status(:success)
    end
  end

  describe "POST /google" do
    it "returns http success" do
      post google_auth_path
      expect(response).to have_http_status(:success)
    end
  end

end
