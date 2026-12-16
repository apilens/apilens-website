import "./fixes.css";
import { Chapter } from "@/components/incident";
import { ModulePage } from "@/components/module-page";
import { CauseFirst } from "./cause-first";
import { FixPr } from "./fix-pr";
import { InCharge } from "./in-charge";
import { SmallTested } from "./small-tested";
import { YourModel } from "./your-model";

/**
 * /product/fixes: when something breaks, apiLens finds the cause and sends a small, tested fix to
 * GitHub as a pull request; a person reviews and merges. Told as how it works and what you stay in
 * charge of, in the homepage's words (cause-view, product PullRequest, merge-flow, promises), with
 * one demo story throughout: v2.41.1 broke checkout for buyers who leave the coupon box empty.
 */
export function FixesPage() {
  return (
    <ModulePage
      slug="fixes"
      lede="When something breaks, apiLens finds the cause and sends a small, tested fix to GitHub as a pull request. You read it like a teammate’s work, and you decide."
      visual={<FixPr />}
    >
      <Chapter
        id="cause"
        tone="bg-paper-2"
        title={
          <>
            First the cause, <em>then the fix.</em>
          </>
        }
        lede="It only writes a fix once it knows what broke: the request that failed, the error, and the change that started it. Every fix links back to all three."
      >
        <CauseFirst />
      </Chapter>

      <Chapter
        id="tested"
        tone="bg-paper"
        title={
          <>
            Small and tested, <em>before you see it.</em>
          </>
        }
        lede="It changes as few lines as it can, runs your tests, and sends the failed request again. When a fix would be big, it explains what is wrong and stops."
      >
        <SmallTested />
      </Chapter>

      <Chapter
        id="charge"
        tone="bg-paper-2"
        title={
          <>
            Nothing goes in <em>until you say so.</em>
          </>
        }
        lede="It never changes your code on its own. It can only open a pull request, and with main protected in GitHub, a person has to approve before anything is merged."
      >
        <InCharge />
      </Chapter>

      <Chapter
        id="model"
        tone="bg-paper"
        title={
          <>
            Bring your own AI model, <em>keep your secrets.</em>
          </>
        }
        lede="Use your own AI key, or a model you run yourself. Your code and data are only used to fix your problems, never to train a model."
      >
        <YourModel />
      </Chapter>
    </ModulePage>
  );
}
