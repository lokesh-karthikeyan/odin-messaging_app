class V1::AuthController < ApplicationController
  def callback
    render inertia: true
  end

  def google
    render inertia: true
  end
end
