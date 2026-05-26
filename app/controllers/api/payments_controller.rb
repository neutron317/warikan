module Api
  class PaymentsController < ApplicationController
    def index
      group = Group.find(params[:group_id])
      render json: group.payments
    end

    def create
      group   = Group.find(params[:group_id])
      member  = group.members.find(payment_params[:member_id])
      payment = member.build_payment(amount: payment_params[:amount])
      if payment.save
        render json: payment, status: :created
      else
        render json: { errors: payment.errors.full_messages }, status: :unprocessable_entity
      end
    end

    def update
      group   = Group.find(params[:group_id])
      payment = group.payments.find(params[:id])
      if payment.update(amount: payment_params[:amount])
        render json: payment
      else
        render json: { errors: payment.errors.full_messages }, status: :unprocessable_entity
      end
    end

    def destroy
      group   = Group.find(params[:group_id])
      payment = group.payments.find(params[:id])
      payment.destroy
      head :no_content
    end

    private

    def payment_params
      params.require(:payment).permit(:member_id, :amount)
    end
  end
end
