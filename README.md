# Language Detection (English vs Urdu)

## Run

Needs Python 3.10+ and Node.js 20.19+ (or 22.12+).

**Terminal 1, backend**

    cd backend
    pip install -r requirements.txt
    python src/train.py
    python app.py

**Terminal 2, frontend**

    cd frontend
    npm install
    npm run dev

Open http://localhost:5173

Command line only: `python src/predict.py` (inside `backend`).

## Structure

    backend/
      app.py              API
      data/dataset.csv    sentences and labels
      models/             saved model
      results/            metrics and confusion matrix
      src/                preprocess, prepare_data, train, detector, predict
    frontend/
      src/components/     Navbar, Hero, Detector, ResultMeter, HowItWorks, Results, Footer
      src/hooks/          useDetection
      src/data/           names and sample sentences

Add your names and roll numbers in `frontend/src/data/project.js`.

## Dataset

- UD English EWT (CC BY-SA 4.0): https://github.com/UniversalDependencies/UD_English-EWT
- UD Urdu UDTB (CC BY-NC-SA 4.0, non-commercial): https://github.com/UniversalDependencies/UD_Urdu-UDTB

## Limitations

- Roman Urdu is detected as English.
- Other languages are forced into one of the two classes (for example Arabic as Urdu).
- Mixed sentences get only one label.
