class V1::ConversationsController < ApplicationController
  def direct
    render inertia: true
  end

  def group
    render inertia: true
  end
end
