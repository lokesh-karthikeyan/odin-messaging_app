require 'rails_helper'

RSpec.describe "V1::Accounts", type: :request do
  describe "GET /sign_in" do
    it "returns http success" do
      get sign_in_path
      expect(response).to have_http_status(:success)
    end
  end

  describe "GET /sign_up" do
    it "returns http success" do
      get sign_up_path
      expect(response).to have_http_status(:success)
    end
  end

  describe "POST /create" do
    it "returns http success" do
      post accounts_path, params: {
        full_name:     'John Doe',
        email_address: 'john@example.com',
        password:      'secretPassw0r$'
      }

      expect(response).to redirect_to(root_url)
      expect(response).to have_http_status(:found)
    end
  end

end
