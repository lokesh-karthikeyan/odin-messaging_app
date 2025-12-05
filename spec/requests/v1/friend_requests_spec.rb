require 'rails_helper'

RSpec.describe "V1::FriendRequests", type: :request do
  describe "GET /add" do
    it "returns http success" do
      get "/v1/friend_requests/add"
      expect(response).to have_http_status(:success)
    end
  end

  describe "GET /accept" do
    it "returns http success" do
      get "/v1/friend_requests/accept"
      expect(response).to have_http_status(:success)
    end
  end

  describe "GET /reject" do
    it "returns http success" do
      get "/v1/friend_requests/reject"
      expect(response).to have_http_status(:success)
    end
  end

end
