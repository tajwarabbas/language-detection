
"""Flask API used by the React frontend. Usage: python app.py"""
import json
import sys
from pathlib import Path

from flask import Flask, jsonify, request  # pyright: ignore[reportMissingImports]

ROOT = Path(__file__).resolve().parent
sys.path.insert(0, str(ROOT / "src"))
from detector import detect  # pyright: ignore[reportMissingImports]  # noqa: E402

app = Flask(__name__)


@app.post("/api/detect")
def detect_route():
    body = request.get_json(silent=True) or {}
    text = body.get("text", "")
    if not isinstance(text, str) or len(text) > 5000:
        return jsonify(error="Send text of up to 5000 characters."), 400
    result = detect(text)
    if result is None:
        return jsonify(error="Type some words. Numbers and symbols alone have no language."), 400
    return jsonify(result)


@app.get("/api/metrics")
def metrics_route():
    return jsonify(json.loads((ROOT / "results" / "metrics.json").read_text()))


if __name__ == "__main__":
    app.run(port=5000)
