"""Train two models, compare them and save the better one.

Usage: python src/train.py
"""
import json
from pathlib import Path

import joblib
import matplotlib
matplotlib.use("Agg")  # save charts without opening a window
import matplotlib.pyplot as plt
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import ConfusionMatrixDisplay, accuracy_score, precision_recall_fscore_support
from sklearn.model_selection import train_test_split
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import Pipeline

from preprocess import clean_text

ROOT = Path(__file__).resolve().parents[1]


def main():
    data = pd.read_csv(ROOT / "data" / "dataset.csv")
    data["clean"] = data["text"].map(clean_text)
    data = data[data["clean"] != ""].drop_duplicates("clean")

    x_train, x_test, y_train, y_test = train_test_split(
        data["clean"], data["language"], test_size=0.2, random_state=42, stratify=data["language"]
    )

    scores, trained = {}, {}
    for name, classifier in [("Naive Bayes", MultinomialNB()),
                             ("Logistic Regression", LogisticRegression(max_iter=1000))]:
        model = Pipeline([
            # Character n-grams learn letter patterns, so short text also works
            ("tfidf", TfidfVectorizer(analyzer="char_wb", ngram_range=(1, 3))),
            ("classifier", classifier),
        ])
        model.fit(x_train, y_train)
        predicted = model.predict(x_test)
        precision, recall, f1, _ = precision_recall_fscore_support(y_test, predicted, average="macro")
        scores[name] = {"accuracy": accuracy_score(y_test, predicted),
                        "precision": precision, "recall": recall, "f1": f1}
        trained[name] = (model, predicted)
        print(name, {key: round(value, 4) for key, value in scores[name].items()})

    best = max(scores, key=lambda name: scores[name]["f1"])
    model, predicted = trained[best]

    (ROOT / "models").mkdir(exist_ok=True)
    (ROOT / "results").mkdir(exist_ok=True)
    joblib.dump(model, ROOT / "models" / "model.pkl")

    ConfusionMatrixDisplay.from_predictions(y_test, predicted, cmap="Greens")
    plt.title(f"Confusion matrix: {best}")
    plt.savefig(ROOT / "results" / "confusion_matrix.png", dpi=200, bbox_inches="tight")

    summary = {"best_model": best, "scores": scores,
               "train_size": len(x_train), "test_size": len(x_test)}
    (ROOT / "results" / "metrics.json").write_text(json.dumps(summary, indent=2))
    print("Best model saved:", best)


if __name__ == "__main__":
    main()
