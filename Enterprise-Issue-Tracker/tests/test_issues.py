def test_create_and_count(client, auth):
    res = client.post("/api/issues", json={"type": "bug", "title": "Crash"}, headers=auth)
    assert res.status_code == 201
    assert client.get("/api/dashboard", headers=auth).get_json() == {"pending": 1, "completed": 0}

def test_developer_cannot_delete(client, auth):
    assert client.delete("/api/issues/1", headers=auth).status_code == 403
