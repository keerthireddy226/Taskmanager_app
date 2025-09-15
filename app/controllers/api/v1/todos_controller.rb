class Api::V1::TodosController < ApplicationController
  before_action :authorize_request
  before_action :set_todo, only: [:show, :update, :destroy]


  def index
    render json: @current_user ? @current_user.todos : []
  end

  def show
    render json: @todo
  end

  def create
    todo = @current_user.todos.build(todo_params)
    if todo.save
      render json: todo, status: :created
    else
      render json: { errors: todo.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def update
    if @todo.user_id == @current_user.id 
      if @todo.update(todo_params)
        render json: @todo
      else
        render json: { errors: @todo.errors.full_messages }, status: :unprocessable_entity
      end
    else
      render json: { error: "unauthorized" }, status: :unauthorized
    end
  end

  def destroy
    @todo.destroy
    head :no_content
  end

  private

  def set_todo
    @todo = Todo.find_by(id: params[:id])
    render json: { error: 'Not Found' }, status: :not_found unless @todo
  end

  def todo_params
    params.permit(:title, :description)
  end

  
end
