class V1::UsersController < ApplicationController
  def index
    render inertia: true
  end
end
