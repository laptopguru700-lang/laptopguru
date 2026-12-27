import os
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.engine import URL

os.environ.setdefault(
    "DATABASE_URL",
    URL.create("sqlite", database=":memory:").render_as_string(hide_password=False),
)
from app.main import SESSION_COOKIE, app


class LaptopGuruApiTests(unittest.TestCase):
    def setUp(self):
        self.temp_dir = tempfile.TemporaryDirectory()
        self.environment = patch.dict(
            os.environ,
            {
                "ADMIN_USERNAME": "shop-owner",
                "ADMIN_PASSWORD": "a-unique-owner-password-123",
                "COOKIE_SECURE": "false",
                "COOKIE_SAMESITE": "lax",
            },
        )
        self.environment.start()
        self.test_engine = create_engine(
            URL.create(
                "sqlite",
                database=str(Path(self.temp_dir.name) / "test.sqlite3"),
            ),
            connect_args={"check_same_thread": False},
        )
        self.database = patch(
            "app.main.engine",
            self.test_engine,
        )
        self.database.start()
        self.client_context = TestClient(app)
        self.client = self.client_context.__enter__()

    def tearDown(self):
        self.client_context.__exit__(None, None, None)
        self.database.stop()
        self.test_engine.dispose()
        self.environment.stop()
        self.temp_dir.cleanup()

    def test_customer_register_login_and_logout(self):
        registration = self.client.post(
            "/api/auth/register",
            json={
                "name": "Test Customer",
                "phone": "+91 98765 43210",
                "email": "customer@example.com",
                "password": "customer-password-123",
            },
        )
        self.assertEqual(registration.status_code, 201)
        self.assertTrue(registration.cookies.get(SESSION_COOKIE))
        self.assertEqual(registration.json()["user"]["phone"], "919876543210")
        self.assertIn("httponly", registration.headers["set-cookie"].lower())
        self.assertEqual(self.client.get("/api/auth/me").status_code, 200)

        self.assertEqual(
            self.client.post("/api/auth/logout").status_code,
            200,
        )
        self.assertEqual(self.client.get("/api/auth/me").status_code, 401)

        phone_login = self.client.post(
            "/api/auth/login",
            json={
                "identifier": "+91 98765 43210",
                "password": "customer-password-123",
            },
        )
        self.assertEqual(phone_login.status_code, 200)
        self.client.post("/api/auth/logout")

        email_login = self.client.post(
            "/api/auth/login",
            json={
                "identifier": "CUSTOMER@example.com",
                "password": "customer-password-123",
            },
        )
        self.assertEqual(email_login.status_code, 200)
        self.assertTrue(email_login.cookies.get(SESSION_COOKIE))

    def test_duplicate_account_and_wrong_password_are_rejected(self):
        registration = self.client.post(
            "/api/auth/register",
            json={
                "name": "Test Customer",
                "phone": "9876543210",
                "password": "customer-password-123",
            },
        )
        self.assertEqual(registration.status_code, 201)

        duplicate = self.client.post(
            "/api/auth/register",
            json={
                "name": "Another Customer",
                "phone": "9876543210",
                "password": "another-password-123",
            },
        )
        self.assertEqual(duplicate.status_code, 409)

        wrong_password = self.client.post(
            "/api/auth/login",
            json={"identifier": "9876543210", "password": "wrong-password"},
        )
        self.assertEqual(wrong_password.status_code, 401)

    def test_enquiries_and_feedback_are_visible_only_to_owner(self):
        enquiry = self.client.post(
            "/api/enquiries",
            json={
                "name": "Test Customer",
                "phone": "9876543210",
                "laptop_model": "ThinkPad",
                "message": "Laptop is not charging.",
            },
        )
        feedback = self.client.post(
            "/api/feedback",
            json={"rating": 5, "comment": "Helpful service"},
        )
        self.assertEqual(enquiry.status_code, 201)
        self.assertEqual(feedback.status_code, 201)

        denied = self.client.get("/api/admin/submissions")
        self.assertEqual(denied.status_code, 401)

        owner = self.client.get(
            "/api/admin/submissions",
            auth=("shop-owner", "a-unique-owner-password-123"),
        )
        self.assertEqual(owner.status_code, 200)
        self.assertEqual(
            [item["kind"] for item in owner.json()["submissions"]],
            ["feedback", "enquiry"],
        )

    def test_chat_answers_current_shop_details(self):
        services = self.client.get("/api/services")
        faqs = self.client.get("/api/faqs")
        prices = self.client.get("/api/prices")
        hours = self.client.post(
            "/api/chat", json={"question": "What are your opening hours?"}
        )
        charger = self.client.post(
            "/api/chat", json={"question": "New charger kitne ka hai?"}
        )
        self.assertEqual(len(services.json()["services"]), 8)
        self.assertEqual(len(faqs.json()["faqs"]), 6)
        self.assertEqual(prices.json()["prices"][1]["amount"], 400)
        self.assertIn("Monday to Saturday", hours.json()["text"])
        self.assertIn("New charger: ₹400", charger.json()["text"])


if __name__ == "__main__":
    unittest.main()
