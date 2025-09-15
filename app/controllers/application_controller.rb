class ApplicationController < ActionController::API
  before_action :authorize_request  # now it's a real callback

  private

  def authorize_request
    header = request.headers['Authorization']
    token = header.split(' ').last if header.present?
    decoded = JsonWebToken.decode(token)

    if decoded.nil?
      render json: { error: 'unauthorized' }, status: :unauthorized
      return
    end

    @current_user = User.find(decoded[:user_id])
  rescue ActiveRecord::RecordNotFound, JWT::DecodeError
    render json: { error: 'unauthorized' }, status: :unauthorized
  end
end
