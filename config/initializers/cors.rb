Rails.application.config.middleware.insert_before 0, Rack::Cors do
  allow do
    origins '*'  # change to 'http://localhost:3001' for Next.js frontend

    resource '*',
      headers: :any,
      methods: [:get, :post, :patch, :put, :delete, :options, :head],
      expose: ['Authorization']
  end
end

