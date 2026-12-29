"""Load the trained model and detect the language of one input."""
from pathlib import Path

import joblib

from preprocess import clean_text, tokenize

MODEL_FILE = Path(__file__).resolve().parents[1] / "models" / "model.pkl"
_model = None


def detect(text):
    """Return the prediction with its intermediate steps, or None if there are no letters."""
    global _model
    if _model is None:
        if not MODEL_FILE.exists():
            raise FileNotFoundError("Model not found. Run: python src/train.py")
        _model = joblib.load(MODEL_FILE)

    cleaned = clean_text(text)
    if not cleaned:
        return None

    probabilities = dict(zip(_model.classes_, _model.predict_proba([cleaned])[0].tolist()))
    language = max(probabilities, key=probabilities.get)
    return {
        "language": language,
        "confidence": probabilities[language],
        "probabilities": probabilities,
        "cleaned": cleaned,
        "tokens": tokenize(text),
    }
