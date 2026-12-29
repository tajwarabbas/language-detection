"""Build data/dataset.csv from the Universal Dependencies treebanks.

You only need this to rebuild the dataset; a ready CSV is already included.
Usage: python src/prepare_data.py
"""
from pathlib import Path
from urllib.request import urlopen

import pandas as pd

DATA_FILE = Path(__file__).resolve().parents[1] / "data" / "dataset.csv"
BASE = "https://raw.githubusercontent.com/UniversalDependencies"
SOURCES = {
    "English": [f"{BASE}/UD_English-EWT/master/en_ewt-ud-{part}.conllu" for part in ("train", "dev", "test")],
    "Urdu": [f"{BASE}/UD_Urdu-UDTB/master/ur_udtb-ud-{part}.conllu" for part in ("train", "dev", "test")],
}


def read_sentences(url):
    """Each sentence in a .conllu file has a line starting with '# text = '."""
    with urlopen(url) as response:
        lines = response.read().decode("utf-8").splitlines()
    return [line[len("# text = "):].strip() for line in lines if line.startswith("# text = ")]


def main():
    frames = []
    for language, urls in SOURCES.items():
        sentences = [s for url in urls for s in read_sentences(url)]
        frames.append(pd.DataFrame({"text": sentences, "language": language}).drop_duplicates("text"))

    # Balance both classes to the size of the smaller one
    size = min(len(frame) for frame in frames)
    dataset = pd.concat([frame.sample(size, random_state=42) for frame in frames])
    dataset = dataset.sample(frac=1, random_state=42)

    DATA_FILE.parent.mkdir(exist_ok=True)
    dataset.to_csv(DATA_FILE, index=False)
    print(f"Saved {len(dataset)} sentences ({size} per language) to {DATA_FILE}")


if __name__ == "__main__":
    main()
