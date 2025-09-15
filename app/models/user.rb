class User < ApplicationRecord
  devise :database_authenticatable, :registerable,
         :recoverable, :rememberable, :validatable

  has_many :todos, dependent: :destroy

  after_initialize :set_default_role, if: :new_record?

  private

  def set_default_role
    self.role ||= 'user'
  end
end
