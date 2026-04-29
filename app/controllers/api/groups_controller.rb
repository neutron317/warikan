module Api
  class GroupsController < ApplicationController
    def index
      groups = params[:q].present? ? Group.where("name LIKE ?", "%#{params[:q]}%") : Group.all
      render json: groups.includes(:members).map { |g| g.as_json.merge(members_count: g.members.size) }
    end

    def show
      group = Group.find(params[:id])
      render json: group
    end

    def create
      group = Group.new(group_params)
      if group.save
        render json: group, status: :created
      else
        render json: { errors: group.errors.full_messages }, status: :unprocessable_entity
      end
    end

    def update
      group = Group.find(params[:id])
      if group.update(group_params)
        render json: group
      else
        render json: { errors: group.errors.full_messages }, status: :unprocessable_entity
      end
    end

    def destroy
      group = Group.find(params[:id])
      group.destroy
      head :no_content
    end

    private

    def group_params
      params.require(:group).permit(:name, :total_amount)
    end
  end
end
