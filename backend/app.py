from flask_cors import CORS
from flask import Flask, jsonify
from anomaly_engine import log_pos_event, check_drawer_open

app = Flask(__name__)
CORS(app)

@app.route("/")
def home():
    return jsonify({"message": "RetailGuard AI Backend Running"})


@app.route("/pos-event", methods=["POST"])
def pos_event():
    result = log_pos_event()
    return jsonify(result)


@app.route("/drawer-open", methods=["POST"])
def drawer_open():
    result = check_drawer_open()
    return jsonify(result)


if __name__ == "__main__":
    app.run(debug=True)