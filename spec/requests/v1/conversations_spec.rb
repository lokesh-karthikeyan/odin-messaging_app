require 'rails_helper'

RSpec.describe "V1::Conversations", type: :request do
  describe "GET /direct" do
    it "returns http success" do
      get "/v1/conversations/direct"
      expect(response).to have_http_status(:success)
    end
  end

  describe "GET /group" do
    it "returns http success" do
      get "/v1/conversations/group"
      expect(response).to have_http_status(:success)
    end
  end

end
