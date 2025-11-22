class V1::AccountsController < ApplicationController
  def sign_in
    render inertia: true
  end

  def sign_up
    render inertia: true
  end
end
