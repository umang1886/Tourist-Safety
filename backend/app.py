# app.py
from flask import Flask, request, jsonify
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash
import time

app = Flask(__name__)
CORS(app)

# In-memory stores (demo)
users = []  # each user: { id, name, username, password_hash, created_at }
sos_list = []  # existing SOS endpoint uses this

# -------------------------
# Auth: Register
# -------------------------
@app.route("/api/auth/register", methods=["POST"])
def register():
    data = request.get_json() or {}
    name = data.get("name")
    username = data.get("username")  # email or phone
    password = data.get("password")

    if not name or not username or not password:
        return jsonify({"error": "Missing required fields"}), 400

    # uniqueness check
    if any(u["username"] == username for u in users):
        return jsonify({"error": "User already exists"}), 400

    user = {
        "id": len(users) + 1,
        "name": name,
        "username": username,
        "password_hash": generate_password_hash(password),
        "created_at": int(time.time() * 1000)
    }
    users.append(user)
    return jsonify({"message": "Registered", "user": {"id": user["id"], "name": user["name"], "username": user["username"]}}), 201

# -------------------------
# Auth: Login
# -------------------------
@app.route("/api/auth/login", methods=["POST"])
def login():
    data = request.get_json() or {}
    username = data.get("username")
    password = data.get("password")

    if not username or not password:
        return jsonify({"error": "Missing credentials"}), 400

    user = next((u for u in users if u["username"] == username), None)
    if not user or not check_password_hash(user["password_hash"], password):
        return jsonify({"error": "Invalid username or password"}), 401

    # Dummy token (for demo only) — replace with JWT for real app
    token = f"demo-token-{user['id']}-{int(time.time())}"
    return jsonify({"token": token, "user": {"id": user["id"], "name": user["name"], "username": user["username"]}}), 200


# --- Keep your existing SOS endpoints (example) ---
@app.route("/api/sos", methods=["POST"])
def add_sos():
    data = request.json
    data["id"] = str(int(time.time() * 1000))
    data["time"] = int(time.time() * 1000)
    sos_list.append(data)
    return jsonify({"status": "ok"}), 201

@app.route("/api/sos", methods=["GET"])
def get_sos():
    return jsonify(sos_list)

# optionally heatmap endpoint (your Dashboard used /api/admin/heatmap)
@app.route("/api/admin/heatmap", methods=["GET"])
def heatmap():
    # return sample structure that Dashboard expects
    points = [
        # sample point format used in Dashboard: p.location.coordinates => [lng, lat]
        {"name": "Tourist A", "tourist_id": "T001", "location": {"coordinates": [92.0, 26.2]}},
        {"name": "Tourist B", "tourist_id": "T002", "location": {"coordinates": [91.75, 26.25]}}
    ]
    return jsonify({"points": points})

if __name__ == "__main__":
    app.run(debug=True)
