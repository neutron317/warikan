Rails.application.routes.draw do
  get "up" => "rails/health#show", as: :rails_health_check

  namespace :api do
    resources :groups, only: [ :index, :create, :show, :update, :destroy ] do
      resources :members, only: [ :index, :create, :update, :destroy ]
      resources :payments, only: [ :index, :create, :update, :destroy ]
      resources :settlements, only: [ :index ]
    end
  end
end
