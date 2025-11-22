class V1::AccountsController < ApplicationController
  allow_unauthenticated_access only: %i[ sign_in sign_up ]

  def sign_in
    render inertia: true
  end

  def sign_up
    render inertia: true
  end
end
