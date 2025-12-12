require 'rails_helper'

RSpec.describe "V1::Friendships", type: :request do
  describe "GET /unfriend" do
    it "returns http success" do
      get "/v1/friendships/unfriend"
      expect(response).to have_http_status(:success)
    end
  end

end
