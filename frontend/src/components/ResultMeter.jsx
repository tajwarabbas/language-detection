import { motion } from "framer-motion";

// A two-sided bar: the split slides toward whichever language is more likely
export default function ResultMeter({ result, error }) {
  const english = result ? result.probabilities.English : 0.5;
  const percent = result ? `${(result.confidence * 100).toFixed(1)}%` : "";

  let message = "The answer appears here as you type.";
  if (error) message = error;
  else if (result) message = `This looks like ${result.language} (${percent} confidence)`;

  return (
    <div className="border-t-2 border-ink">
      <div className="flex h-4" aria-hidden>
        <motion.div className={result ? "bg-english" : "bg-line"}
                    animate={{ width: `${english * 100}%` }}
                    transition={{ type: "spring", stiffness: 120, damping: 18 }} />
        <div className={`flex-1 ${result ? "bg-urdu" : "bg-line/60"}`} />
      </div>
      <div className="px-5 py-4" aria-live="polite">
        <p className={`text-2xl font-semibold ${error ? "text-red-700" : ""}`}>{message}</p>
        {result && (
          <div className="mt-2 flex justify-between text-sm">
            <span className="text-english">English {(english * 100).toFixed(1)}%</span>
            <span className="text-urdu">Urdu {((1 - english) * 100).toFixed(1)}%</span>
          </div>
        )}
        {result?.language === "English" && (
          <p className="mt-2 text-sm text-muted">
            Urdu typed in English letters (Roman Urdu) is not supported and shows up as English.
          </p>
        )}
      </div>
    </div>
  );
}
