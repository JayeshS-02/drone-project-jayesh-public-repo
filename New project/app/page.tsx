export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 px-5 py-10 text-slate-100">
      <section className="mx-auto flex max-w-5xl flex-col gap-6">
        <header>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-300">
            Original Python drone show · 7,000 lights
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Your photo, formed in light
          </h1>
          <p className="mt-3 text-slate-300">
            Watch the show rendered by the Python program.
          </p>
        </header>
        <video
          autoPlay
          controls
          muted
          playsInline
          preload="metadata"
          className="mx-auto max-h-[75vh] w-full rounded-xl border border-slate-800 bg-black object-contain"
        >
          <source src="/drone-show-share.mp4" type="video/mp4" />
          Your browser does not support video playback.
        </video>
        <a
          className="w-fit text-sm text-cyan-300 underline underline-offset-4"
          href="/drone-show-share.mp4"
          download="drone-show.mp4"
        >
          Download the video
        </a>
      </section>
    </main>
  );
}
