# frozen_string_literal: true

class InertiaController < ApplicationController
  inertia_share do
    shared = {
      flash:           flash.to_hash,
      routes:          frontend_routes,
      authenticated:   authenticated?,
    }

    shared
  end

  private

  def frontend_routes
    Rails.cache.fetch('frontend_routes', expires_in: 1.hour, skip_nil: true) do
      generate_routes_hash
    end
  end

  def generate_routes_hash
    routes = {}

    Rails.application.routes.named_routes.each do |name, route|
      route_name = name.to_s
      next if route_name.match?(/_rails_|turbo_|cable|action_/)

      path_spec = route.path.spec.to_s
      path_spec = path_spec.gsub(/\(\..*?\)/, '')

      all_params = path_spec.scan(/:(\w+)/).flatten

      routes[route_name.camelize(:lower)] = {
        template: path_spec,
        params:   all_params
      }
    end

    routes
  end
end
