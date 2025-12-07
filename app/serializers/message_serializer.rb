class MessageSerializer < Blueprinter::Base
  attributes :id, :body, :created_at, :user_id
end
