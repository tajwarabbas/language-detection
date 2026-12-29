import Detector from "./Detector.jsx";

export default function Hero(props) {
  return (
    <section id="detect" className="mx-auto max-w-6xl scroll-mt-16 px-5 pb-20 pt-12 sm:pt-16">
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-2">
        <h1 className="text-5xl font-extrabold leading-none tracking-tight text-english sm:text-7xl">
          English?
        </h1>
        <p lang="ur" dir="rtl" className="ml-auto font-urdu text-5xl font-bold leading-[2] text-urdu sm:text-7xl sm:leading-[2]">
          یا اردو؟
        </p>
      </div>
      <p className="mb-8 mt-2 max-w-xl text-lg text-muted">
        Type or paste a sentence. The model reads its letter patterns and tells you which language it is.
      </p>
      <Detector {...props} />
    </section>
  );
}
