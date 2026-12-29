import { useEffect, useState } from "react";

const columns = ["accuracy", "precision", "recall", "f1"];

export default function Results() {
  const [metrics, setMetrics] = useState(null);

  useEffect(() => {
    fetch("/api/metrics")
      .then((response) => (response.ok ? response.json() : null))
      .then(setMetrics)
      .catch(() => setMetrics(null));
  }, []);

  return (
    <section id="results" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-20">
      <h2 className="text-4xl font-extrabold tracking-tight">Model results</h2>
      {!metrics ? (
        <p className="mt-4 text-muted">Start the backend to load the scores.</p>
      ) : (
        <>
          <p className="mt-3 max-w-2xl text-muted">
            Trained on {metrics.train_size.toLocaleString()} sentences and tested on{" "}
            {metrics.test_size.toLocaleString()} it had not seen. Scores are very high because English
            and Urdu use different alphabets.
          </p>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[34rem] text-left">
              <thead>
                <tr className="border-b-2 border-ink">
                  <th className="py-3">Model</th>
                  {columns.map((column) => (
                    <th key={column} className="py-3 capitalize">{column === "f1" ? "F1-score" : column}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {Object.entries(metrics.scores).map(([name, score]) => (
                  <tr key={name} className="border-b border-line">
                    <th className="py-4 font-semibold">
                      {name}{name === metrics.best_model && " (in use)"}
                    </th>
                    {columns.map((column) => (
                      <td key={column} className="py-4 tabular-nums">{(score[column] * 100).toFixed(2)}%</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </section>
  );
}
