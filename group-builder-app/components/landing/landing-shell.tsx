import type { ReactNode } from "react";
import "./landing.css";

type Member = { name: string; g: "m" | "f"; flag?: boolean };

// Sample board shown on the landing page. Names are placeholders.
const sampleGroups: Array<{ label: string; leader: string; tilt: string; members: Member[] }> = [
  {
    label: "Group 1",
    leader: "Kuya Migs",
    tilt: "-2.5deg",
    members: [
      { name: "Bea", g: "f" },
      { name: "Paolo", g: "m" },
      { name: "Trish", g: "f" },
      { name: "Enzo", g: "m" },
    ],
  },
  {
    label: "Group 2",
    leader: "Ate Joy",
    tilt: "1.5deg",
    members: [
      { name: "Gab", g: "m" },
      { name: "Lia", g: "f" },
      { name: "Nico", g: "m" },
      { name: "Sam", g: "f", flag: true },
    ],
  },
  {
    label: "Group 3",
    leader: "Kuya Rafa",
    tilt: "-1deg",
    members: [
      { name: "Kyla", g: "f" },
      { name: "Josh", g: "m" },
      { name: "Mika", g: "f" },
    ],
  },
];

export function LandingShell({ children }: { children: ReactNode }) {
  return (
    <main className="landing">
      <section className="landing-story" aria-labelledby="landing-headline">
        <p className="landing-kicker">
          <span>Youth Encounter</span>
          <span aria-hidden="true">/</span>
          <span>BLD Lipa Youth Ministry</span>
        </p>

        <div className="landing-copy">
          <h1 id="landing-headline">
            Everyone gets a group.{" "}
            <span className="landing-underline">
              Nobody
              <svg viewBox="0 0 220 18" preserveAspectRatio="none" aria-hidden="true">
                <path d="M3 12 C 50 4, 110 3, 217 9" />
              </svg>
            </span>{" "}
            gets left out.
          </h1>
          <p>
            Sort your encounter list into balanced groups and rooms. Friends who
            signed up together get split up on purpose, so every participant ends
            the weekend knowing someone new.
          </p>
        </div>

        <SampleBoard />

        <ol className="landing-steps">
          <li><b>01</b> Build the masterlist</li>
          <li><b>02</b> Form the groups</li>
          <li><b>03</b> Assign the rooms</li>
        </ol>

        <p className="landing-footnote">
          Built for our youth encounter. Open to any community forming groups for an event.
        </p>
      </section>

      <section className="landing-form">{children}</section>
    </main>
  );
}

function SampleBoard() {
  return (
    <div className="landing-board" aria-hidden="true">
      {sampleGroups.map((group, i) => (
        <div
          className="landing-sheet"
          key={group.label}
          style={{ ["--tilt" as string]: group.tilt }}
        >
          <span className={`landing-tape landing-tape-${i + 1}`} />
          <header>
            <strong>{group.label}</strong>
            <small>{group.leader}</small>
          </header>
          <ul>
            {group.members.map((m) => (
              <li key={m.name} className={m.flag ? "is-flagged" : undefined}>
                <i className={m.g === "m" ? "dot-m" : "dot-f"} />
                {m.name}
              </li>
            ))}
            {group.members.length < 4 && <li className="landing-slot">open slot</li>}
          </ul>
        </div>
      ))}

      <p className="landing-note">
        Sam &amp; Lia came together.
        <br />
        Moving Sam to Group 3
        <svg viewBox="0 0 60 40" aria-hidden="true">
          <path d="M4 6 C 22 6, 40 14, 52 32" />
          <path d="M44 30 L 52 33 L 54 24" />
        </svg>
      </p>
    </div>
  );
}
