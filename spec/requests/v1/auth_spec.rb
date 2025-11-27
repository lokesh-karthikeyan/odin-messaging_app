require 'rails_helper'

RSpec.describe "V1::Auths", type: :request do
  describe "GET /callback" do
    it "returns http success" do
      get "/v1/auth/callback"
      expect(response).to have_http_status(:success)
    end
  end

  describe "GET /google" do
    it "returns http success" do
      get "/v1/auth/google"
      expect(response).to have_http_status(:success)
    end
  end

end
