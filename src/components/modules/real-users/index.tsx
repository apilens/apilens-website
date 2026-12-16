import { Chapter } from "@/components/incident";
import { ModulePage } from "@/components/module-page";
import { CallBehind } from "./call-behind";
import { HeroReplay } from "./hero-replay";
import { PageSpeed } from "./page-speed";
import { PrivateTyping } from "./private-typing";
import "./real-users.css";

/**
 * /product/real-users: real user monitoring and session replay (ADR 0019, 0020, 0022). The hero
 * replays one checkout that broke; then the failed click's API call in both places, how fast each
 * page is for real people, and how what they type stays private.
 */
export function RealUsersPage() {
  return (
    <ModulePage
      slug="real-users"
      lede="Replay what a customer did on your site, click by click, next to the API calls the page made. When someone says checkout is broken, you can watch it break and see why."
      visual={<HeroReplay />}
    >
      <Chapter
        id="the-call"
        tone="bg-paper-2"
        title={
          <>
            The click that failed, <em>and the call behind it.</em>
          </>
        }
        lede="Open the call the click sent: what went out, what came back, and each step it took on your server. Same request, seen from both ends."
      >
        <CallBehind />
      </Chapter>

      <Chapter
        id="speed"
        tone="bg-paper"
        title={
          <>
            How fast each page feels, <em>for real people.</em>
          </>
        }
        lede="Measured in your customers' browsers, on their phones and their Wi-Fi, not on your laptop. The page to fix first is at the top."
      >
        <PageSpeed />
      </Chapter>

      <Chapter
        id="private"
        tone="bg-paper-2"
        title={
          <>
            What they type <em>stays theirs.</em>
          </>
        }
        lede="Typing, page text and images are hidden in the browser, before anything is sent. You still see every click and scroll. Passwords stay hidden whatever you choose."
      >
        <PrivateTyping />
      </Chapter>
    </ModulePage>
  );
}
