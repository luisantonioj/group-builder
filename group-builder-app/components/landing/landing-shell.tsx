import type { ReactNode } from "react";
import "./landing.css";

type Member = { name: string; g: "m" | "f" | "you"; flag?: boolean };
type Group = { label: string; leader: string; tilt: string; members: Member[] };

export type LandingVariant = "login" | "register" | "join";

// Sample boards shown beside each form. Names are placeholders.
const filledGroups: Group[] = [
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

const emptyGroups: Group[] = [
  {
    label: "Group 1",
    leader: "Kuya Migs",
    tilt: "-2deg",
    members: [{ name: "Bea", g: "f" }, { name: "Paolo", g: "m" }],
  },
  { label: "Group 2", leader: "Ate Joy", tilt: "1.5deg", members: [{ name: "Gab", g: "m" }] },
  { label: "Group 3", leader: "leader?", tilt: "-1deg", members: [] },
];

const joinGroups: Group[] = filledGroups.map((g, i) =>
  i === 2
    ? { ...g, members: [...g.members, { name: "You", g: "you" }] }
    : { ...g, members: g.members.map((m) => ({ ...m, flag: false })) },
);

const content: Record<LandingVariant, {
  headline: [string, string, string];
  body: string;
  groups: Group[];
  note: [string, string];
  steps: [string, string, string];
}> = {
  login: {
    headline: ["Everyone gets a group. ", "Nobody", " gets left out."],
    body:
      "Sort your encounter list into balanced groups and rooms. Friends who signed up together get split up on purpose, so every participant ends the weekend knowing someone new.",
    groups: filledGroups,
    note: ["Sam & Lia came together.", "Moving Sam to Group 3"],
    steps: ["Build the masterlist", "Form the groups", "Assign the rooms"],
  },
  register: {
    headline: ["Start a ", "fresh", " board for your community."],
    body:
      "Register your ministry or community once. Your service team works from the same masterlist, groups and rooms, on any device, even when the retreat house wifi drops.",
    groups: emptyGroups,
    note: ["Start with empty sheets.", "Fill them from your masterlist"],
    steps: ["Name your community", "Invite your service team", "Set up your first event"],
  },
  join: {
    headline: ["Your team already saved you a ", "seat", "."],
    body:
      "Get your organization's slug from your admin, make your account, and you'll see the same groups and rooms the rest of the service team is working on.",
    groups: joinGroups,
    note: ["That's you.", "Welcome to the team"],
    steps: ["Get the slug from your admin", "Make your account", "Start grouping"],
  },
};

export function LandingShell({
  variant = "login",
  children,
}: {
  variant?: LandingVariant;
  children: ReactNode;
}) {
  const c = content[variant];
  const [before, mark, after] = c.headline;

  return (
    <main className={`landing landing-${variant}`}>
      <section className="landing-story" aria-labelledby="landing-headline">
        <p className="landing-kicker">
          <span>Youth Encounter</span>
          <span aria-hidden="true">/</span>
          <span>BLD Lipa Youth Ministry</span>
        </p>

        <div className="landing-copy">
          <h1 id="landing-headline">
            {before}
            <span className="landing-underline">
              {mark}
              <svg viewBox="0 0 220 18" preserveAspectRatio="none" aria-hidden="true">
                <path d="M3 12 C 50 4, 110 3, 217 9" />
              </svg>
            </span>
            {after}
          </h1>
          <p>{c.body}</p>
        </div>

        <SampleBoard groups={c.groups} note={c.note} />

        <ol className="landing-steps">
          {c.steps.map((step, i) => (
            <li key={step}><b>0{i + 1}</b> {step}</li>
          ))}
        </ol>

        <p className="landing-footnote">
          Built for our youth encounter. Open to any community forming groups for an event.
        </p>
      </section>

      <section className="landing-form">{children}</section>
    </main>
  );
}

function SampleBoard({ groups, note }: { groups: Group[]; note: [string, string] }) {
  return (
    <div className="landing-board" aria-hidden="true">
      {groups.map((group, i) => (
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
              <li
                key={m.name}
                className={m.flag ? "is-flagged" : m.g === "you" ? "is-you" : undefined}
              >
                <i className={`dot-${m.g}`} />
                {m.name}
              </li>
            ))}
            {Array.from({ length: Math.max(0, 4 - group.members.length) }, (_, k) => (
              <li className="landing-slot" key={`slot-${k}`}>open slot</li>
            ))}
          </ul>
        </div>
      ))}

      <p className="landing-note">
        {note[0]}
        <br />
        {note[1]}
        <svg viewBox="0 0 60 40" aria-hidden="true">
          <path d="M4 6 C 22 6, 40 14, 52 32" />
          <path d="M44 30 L 52 33 L 54 24" />
        </svg>
      </p>
    </div>
  );
}
