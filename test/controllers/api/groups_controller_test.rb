require "test_helper"

class Api::GroupsControllerTest < ActionDispatch::IntegrationTest
  test "グループ一覧を取得できる" do
    Group.create!(name: "旅行")
    get "/api/groups"
    assert_response :success
    json = JSON.parse(response.body)
    assert json.any? { |g| g["name"] == "旅行" }
  end

  test "グループを作成できる" do
    post "/api/groups",
      params: { group: { name: "飲み会" } },
      as: :json
    assert_response :created
    json = JSON.parse(response.body)
    assert_equal "飲み会", json["name"]
  end

  test "合計金額を指定してグループを作成できる" do
    post "/api/groups",
      params: { group: { name: "飲み会", total_amount: 10000 } },
      as: :json
    assert_response :created
    json = JSON.parse(response.body)
    assert_equal 10000, json["total_amount"]
  end

  test "名前が空なら作成できない" do
    post "/api/groups",
      params: { group: { name: "" } },
      as: :json
    assert_response :unprocessable_entity
    json = JSON.parse(response.body)
    assert json["errors"].present?
  end

  test "IDでグループを取得できる" do
    group = Group.create!(name: "登山")
    get "/api/groups/#{group.id}"
    assert_response :success
    json = JSON.parse(response.body)
    assert_equal "登山", json["name"]
  end

  test "グループを更新できる" do
    group = Group.create!(name: "旅行", total_amount: 10000)
    patch "/api/groups/#{group.id}",
      params: { group: { name: "登山", total_amount: 20000 } },
      as: :json
    assert_response :success
    json = JSON.parse(response.body)
    assert_equal "登山", json["name"]
    assert_equal 20000, json["total_amount"]
  end

  test "名前を空にすると更新できない" do
    group = Group.create!(name: "旅行")
    patch "/api/groups/#{group.id}",
      params: { group: { name: "" } },
      as: :json
    assert_response :unprocessable_entity
    json = JSON.parse(response.body)
    assert json["errors"].present?
  end

  test "グループを削除できる" do
    group = Group.create!(name: "旅行")
    delete "/api/groups/#{group.id}"
    assert_response :no_content
    assert_not Group.exists?(group.id)
  end

  test "名前でグループを検索できる" do
    Group.create!(name: "旅行")
    Group.create!(name: "飲み会")
    get "/api/groups", params: { q: "旅" }
    assert_response :success
    json = JSON.parse(response.body)
    assert_equal 1, json.length
    assert_equal "旅行", json[0]["name"]
  end

  test "グループ一覧にメンバー数が含まれる" do
    group = Group.create!(name: "旅行")
    Member.create!(name: "田中", group: group)
    Member.create!(name: "鈴木", group: group)
    get "/api/groups"
    assert_response :success
    json = JSON.parse(response.body)
    target = json.find { |g| g["id"] == group.id }
    assert_equal 2, target["members_count"]
  end

  test "検索ワードが空のとき全件返す" do
    Group.create!(name: "旅行")
    Group.create!(name: "飲み会")
    get "/api/groups", params: { q: "" }
    assert_response :success
    json = JSON.parse(response.body)
    assert json.length >= 2
  end
end
