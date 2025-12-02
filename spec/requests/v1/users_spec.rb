require 'rails_helper'

RSpec.describe "V1::Users", type: :request do
  describe "GET /index" do
    it "returns http success" do
      get "/v1/users/index"
      expect(response).to have_http_status(:success)
    end
  end

end
