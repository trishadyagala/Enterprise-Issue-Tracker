def test_new_user_is_developer(client, auth):
    assert client.get("/api/users", headers=auth).get_json()[0]["role"] == "developer"

def test_login_required(client):
    assert client.get("/api/issues").status_code == 401
