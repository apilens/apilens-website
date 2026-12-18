import "./merge-flow.css";
import { PullRequest } from "./product";

/**
 * C5 · You review, you merge. The same pull request page as the step before (product.tsx), a few
 * minutes on: every check passed and you approved. Only the merge plays: your named cursor clicks
 * Merge pull request, and it turns Merged. Only you merge, never the bot. What happens next
 * (errors falling, the team told) is the next step, incident-chart.tsx.
 */
export function MergeFlow() {
  return <PullRequest merge />;
}
