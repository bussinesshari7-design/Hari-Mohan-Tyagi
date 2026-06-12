import os
import pytest
import requests

BASE = os.environ.get("REACT_APP_BACKEND_URL", "https://office-automation-4.preview.emergentagent.com").rstrip("/")
API = f"{BASE}/api"


# -------- root ----------
def test_root():
    r = requests.get(f"{API}/", timeout=20)
    assert r.status_code == 200
    data = r.json()
    assert data["experience_years"] == 23
    assert "Shefali" in data["company"]


# -------- company ----------
def test_company():
    r = requests.get(f"{API}/company", timeout=20)
    assert r.status_code == 200
    d = r.json()
    assert d["name"] == "Shefali Business System"
    assert d["owner"] == "Vishnu Sharma"
    assert d["gstin"] == "09AXBPS8087R1Z9"
    assert len(d["phones"]) == 4
    assert len(d["brands"]) == 6
    for b in ["RISO", "Konica Minolta", "Kyocera", "Vivitek", "BenQ", "Epson"]:
        assert b in d["brands"]
    assert "@" in d["email"]


# -------- inquiry create + persistence ----------
def test_create_inquiry_and_persist():
    payload = {
        "name": "TEST_AutoTester",
        "email": "test_auto@example.com",
        "phone": "+919999999999",
        "subject": "TEST subject",
        "message": "This is an automated test inquiry message.",
        "product_interest": "Photocopiers",
    }
    r = requests.post(f"{API}/inquiries", json=payload, timeout=20)
    assert r.status_code == 200, r.text
    body = r.json()
    assert body["name"] == payload["name"]
    assert body["email"] == payload["email"]
    assert "id" in body and len(body["id"]) > 10
    assert "created_at" in body
    new_id = body["id"]

    # GET list — must contain our new id
    g = requests.get(f"{API}/inquiries", timeout=20)
    assert g.status_code == 200
    ids = [i["id"] for i in g.json()]
    assert new_id in ids


# -------- validation ----------
def test_invalid_email_rejected():
    r = requests.post(f"{API}/inquiries", json={
        "name": "Bob", "email": "not-an-email", "phone": "+919999999999",
        "message": "Long enough message body"
    }, timeout=20)
    assert r.status_code in (400, 422)


def test_short_message_rejected():
    r = requests.post(f"{API}/inquiries", json={
        "name": "Bob", "email": "bob@example.com", "phone": "+919999999999",
        "message": "hi"
    }, timeout=20)
    assert r.status_code in (400, 422)


def test_inquiries_sorted_desc():
    r = requests.get(f"{API}/inquiries", timeout=20)
    assert r.status_code == 200
    arr = r.json()
    if len(arr) >= 2:
        # created_at returned as ISO datetime string
        ts = [i["created_at"] for i in arr]
        assert ts == sorted(ts, reverse=True)
