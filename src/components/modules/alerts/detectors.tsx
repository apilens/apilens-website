import { Chapter } from "@/components/incident";
import { PlayOnView } from "@/components/play-on-view";

/**
 * Section 1: you hear first, without writing a rule. The built-in Detectors table as the Alert
 * rules page lists it (apps/ui components/alerts/rules.tsx: Detector, Watches, Notifies, Status),
 * with each "Watches" written for someone who has never set up monitoring. The seven names are
 * the real ones (internal/alerts/detect/detect.go). On view, the rows switch on one by one.
 */

const DETECTORS: [name: string, watches: string][] = [
  ["Error burn", "Server errors climbing fast enough to hurt, on any endpoint"],
  ["Latency regression", "An endpoint getting slower than it usually is"],
  ["Traffic drop", "Requests falling far below what is normal for this hour"],
  ["Client error burst", "A sudden wave of 4xx answers, like a broken form or app"],
  ["New Issue", "An error your app has never thrown before"],
  ["Issue escalation", "A known error suddenly happening a lot more"],
  ["Release check", "A new release failing more than the one before it"],
];

export function Detectors() {
  return (
    <Chapter
      id="first"
      tone="bg-paper-2"
      title={
        <>
          You hear first, <em>not your customer.</em>
        </>
      }
      lede="Seven checks watch every endpoint from the start. The ones that compare with normal learn your first day of traffic. No rules to write."
    >
      <PlayOnView className="alx-det marks mx-auto w-full max-w-[980px]">
        <table className="alx-det__table">
          <caption className="sr-only">Built-in Detectors</caption>
          <thead>
            <tr>
              <th scope="col">Detector</th>
              <th scope="col">Watches</th>
              <th scope="col" className="max-sm:hidden">
                Notifies
              </th>
              <th scope="col">Status</th>
            </tr>
          </thead>
          <tbody>
            {DETECTORS.map(([name, watches], i) => (
              <tr key={name} style={{ "--i": i } as React.CSSProperties}>
                <th scope="row">{name}</th>
                <td className="text-ink/65">{watches}</td>
                <td className="text-ink/55 max-sm:hidden">All channels</td>
                <td>
                  <span className="alx-on">On</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </PlayOnView>
    </Chapter>
  );
}
