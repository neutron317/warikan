require "test_helper"

class Api::MembersControllerTest < ActionDispatch::IntegrationTest
  test "メンバー一覧を取得できる" do
    group = Group.create!(name: "旅行", total_amount: 50000)
    Member.create!(name: "田中", group: group)
    get "/api/groups/#{group.id}/members"
    assert_response :success
    json = JSON.parse(response.body)
    assert json.any? { |m| m["name"] == "田中" }
  end

  test "メンバーを作成できる" do
    group = Group.create!(name: "旅行", total_amount: 50000)
    post "/api/groups/#{group.id}/members",
      params: { member: { name: "田中" } },
      as: :json
    assert_response :created
    json = JSON.parse(response.body)
    assert_equal "田中", json["name"]
  end

  test "weightを指定してメンバーを作成できる" do
    group = Group.create!(name: "旅行", total_amount: 50000)
    post "/api/groups/#{group.id}/members",
      params: { member: { name: "田中", weight: 2 } },
      as: :json
    assert_response :created
    json = JSON.parse(response.body)
    assert_equal "2.0", json["weight"]
  end

  test "レスポンスにamount_dueが含まれる" do
    group = Group.create!(name: "旅行", total_amount: 30000)
    Member.create!(name: "田中", group: group)
    Member.create!(name: "鈴木", group: group)
    get "/api/groups/#{group.id}/members"
    assert_response :success
    json = JSON.parse(response.body)
    assert json.all? { |m| m.key?("amount_due") }
    assert json.any? { |m| m["amount_due"].to_f == 15000.0 }
  end

  test "名前が空なら作成できない" do
    group = Group.create!(name: "旅行", total_amount: 50000)
    post "/api/groups/#{group.id}/members",
      params: { member: { name: "" } },
      as: :json
    assert_response :unprocessable_entity
    json = JSON.parse(response.body)
    assert json["errors"].present?
  end

  test "メンバーを更新できる" do
    group  = Group.create!(name: "旅行", total_amount: 30000)
    member = Member.create!(name: "田中", group: group, weight: 1)
    patch "/api/groups/#{group.id}/members/#{member.id}",
      params: { member: { name: "佐藤", weight: 2 } },
      as: :json
    assert_response :success
    json = JSON.parse(response.body)
    assert_equal "佐藤", json["name"]
    assert_equal "2.0", json["weight"]
  end

  test "名前を空にすると更新できない" do
    group  = Group.create!(name: "旅行", total_amount: 30000)
    member = Member.create!(name: "田中", group: group)
    patch "/api/groups/#{group.id}/members/#{member.id}",
      params: { member: { name: "" } },
      as: :json
    assert_response :unprocessable_entity
    json = JSON.parse(response.body)
    assert json["errors"].present?
  end

  test "メンバーを削除できる" do
    group  = Group.create!(name: "旅行", total_amount: 30000)
    member = Member.create!(name: "田中", group: group)
    delete "/api/groups/#{group.id}/members/#{member.id}"
    assert_response :no_content
    assert_not Member.exists?(member.id)
  end
end
