import { GITHUB_URL, SIGNUP_URL } from "@/lib/links";
import { Eagle } from "./brand";

/** The last word: the next failure, and who finds it. */
export function Closing() {
  return (
    <section className="relative overflow-hidden bg-paper-2">
      <div className="wrap relative grid min-h-[min(92svh,860px)] items-center py-[clamp(90px,12vw,180px)]">
        <div className="pointer-events-none absolute bottom-[-10%] right-[-16%] w-[min(88vw,600px)] opacity-25 sm:opacity-100 lg:right-[-4%] lg:w-[min(46vw,640px)]"
        >
          <Eagle on="light" size={640} className="h-auto w-full select-none" />
        </div>
        <div className="relative max-w-[820px]">
          <h2 className="head text-[clamp(48px,7.6vw,124px)]">
            Your next 500 is coming. <em>See it first.</em>
          </h2>
          <p className="body-lg mt-7 max-w-[500px]">Two lines of code and about two minutes, and the next failure shows up here with its cause attached. A million captured requests a month are free, no card.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={SIGNUP_URL} className="btn btn-ink">
              Start free <span className="arr">→</span>
            </a>
            <a href={GITHUB_URL} className="btn btn-line bg-paper-2">
              Host it yourself
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
