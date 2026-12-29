import { AnimatePresence, motion } from "framer-motion";
import { BrainCircuit, Eraser, Grid3x3, Scissors } from "lucide-react";

const steps = [
  [Eraser, "Clean", "Lowercase the text and remove digits and punctuation."],
  [Scissors, "Tokenize", "Split the cleaned text into words."],
  [Grid3x3, "TF-IDF", "Score groups of 1 to 3 letters by how telling they are."],
  [BrainCircuit, "Classify", "The trained model picks English or Urdu."],
];

export default function HowItWorks({ result }) {
  return (
    <section id="how" className="scroll-mt-16 border-y border-line bg-white">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-4xl font-extrabold tracking-tight">How it works</h2>
        <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([Icon, title, detail], index) => (
            <li key={title} className="border-t-2 border-ink pt-4">
              <Icon aria-hidden className="mb-3 size-7" />
              <h3 className="text-xl font-semibold">{index + 1}. {title}</h3>
              <p className="mt-1 text-muted">{detail}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14">
          <h3 className="text-xl font-semibold">Words from your text</h3>
          {!result && <p className="mt-2 text-muted">Type a sentence above to see it split into words.</p>}
          <ul dir={result?.language === "Urdu" ? "rtl" : "ltr"} className="mt-4 flex flex-wrap gap-2">
            <AnimatePresence>
              {result?.tokens.slice(0, 60).map((token, index) => (
                <motion.li key={`${index}-${token}`} layout
                           initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}
                           exit={{ opacity: 0 }}
                           className={`border border-ink px-3 py-1 ${
                             result.language === "Urdu" ? "font-urdu leading-loose" : ""
                           }`}>
                  {token}
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        </div>
      </div>
    </section>
  );
}
