import { Eraser, LoaderCircle } from "lucide-react";
import ResultMeter from "./ResultMeter.jsx";
import { samples } from "../data/project.js";

export default function Detector({ text, setText, result, error, loading }) {
  return (
    <div className="border-2 border-ink bg-white">
      <label htmlFor="input" className="sr-only">Text to check</label>
      <textarea
        id="input" dir="auto" rows={4} maxLength={5000} value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Write here / یہاں لکھیں"
        className="block w-full resize-y p-5 text-2xl leading-loose placeholder:text-muted/60"
        style={{ fontFamily: "var(--font-sans), var(--font-urdu)" }}
      />
      <div className="flex items-center justify-between border-t border-line px-5 py-2 text-sm text-muted">
        <span className="flex items-center gap-2">
          {text.length} / 5000
          {loading && <LoaderCircle aria-label="Checking" className="size-4 animate-spin" />}
        </span>
        <button onClick={() => setText("")} disabled={!text}
                className="flex items-center gap-1.5 py-1 hover:text-ink disabled:opacity-40">
          <Eraser aria-hidden className="size-4" /> Clear
        </button>
      </div>

      <ResultMeter result={result} error={error} />

      <div className="flex flex-wrap gap-2 border-t border-line p-4">
        <span className="w-full text-sm text-muted">Try a sentence</span>
        {samples.map((sample) => (
          <button key={sample.text} dir={sample.dir} onClick={() => setText(sample.text)}
                  className={`rounded-full border border-line px-4 py-1.5 text-left transition-colors hover:border-ink ${
                    sample.dir === "rtl" ? "font-urdu leading-loose" : ""
                  }`}>
            {sample.text}
          </button>
        ))}
      </div>
    </div>
  );
}
