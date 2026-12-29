"""Text preprocessing shared by training and prediction."""
import re
import unicodedata

# Anything that is not a letter or a space: digits, punctuation (English and Urdu), symbols, emoji
def _keep(char):
    return char.isspace() or unicodedata.category(char)[0] in ("L", "M")


def clean_text(text):
    """Lowercase, drop digits and punctuation, collapse extra spaces."""
    text = unicodedata.normalize("NFKC", str(text)).lower()
    text = "".join(char if _keep(char) else " " for char in text)
    return re.sub(r"\s+", " ", text).strip()


def tokenize(text):
    """Split cleaned text into words."""
    return clean_text(text).split()

# Note: stopwords and stemming are intentionally not applied.
# Words such as "the", "is", "ہے" and "کا" are strong clues for the language.
