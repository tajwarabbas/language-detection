"""Command line version. Usage: python src/predict.py"""
from detector import detect

while True:
    text = input("\nEnter text (or 'exit'): ")
    if text.strip().lower() == "exit":
        break
    result = detect(text)
    if result is None:
        print("Please type some words.")
        continue
    print("Tokens    :", result["tokens"])
    print("Language  :", result["language"])
    print(f"Confidence: {result['confidence']:.2%}")
