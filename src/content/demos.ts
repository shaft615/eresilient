export type Demo = {
  /** Section heading. */
  heading: string;
  /** One sentence under the heading. */
  intro: string;
  /** Accessible name for the player. */
  label: string;
  src: string;
  poster?: string;
  /**
   * The narration, word for word. Doubles as the text alternative for the
   * video, which carries no captions — keep it in step with the recording.
   */
  transcript: string[];
};

const video = (name: string) => ({
  src: `/videos/riscmanager-${name}.mp4`,
  poster: `/videos/riscmanager-${name}.jpg`,
});

export const demos = {
  bia: {
    heading: "Know what matters most, before you have to.",
    intro:
      "A one-minute look at business impact analysis in riscManager, from the first question to the finished document.",
    label: "Business impact analysis in riscManager, one-minute demo",
    ...video("bia"),
    transcript: [
      "When operations stop, what has to come back first, and how fast? A business impact analysis in riscManager gives you the answer.",
      "Each department has its own analysis, and a guided version walks people through it one section at a time.",
      "For every process, it captures what a stoppage would cost, and the longest you could go without it.",
      "It also records what that work depends on: systems, people, and suppliers.",
      "Then it compares the recovery time you need with what your systems can deliver, so you find the gap before an outage does.",
      "The result is a finished document, and the foundation for your continuity plan.",
      "Know what matters most, before you have to. See it at riscmanager.com.",
    ],
  },
  bcp: {
    heading: "A continuity plan built on facts.",
    intro:
      "A one-minute look at how riscManager turns approved impact analyses into a finished continuity plan.",
    label: "Business continuity planning in riscManager, one-minute demo",
    ...video("bcp"),
    transcript: [
      "Too many continuity plans start as a blank page and end up on a shelf. riscManager builds yours from work you have already done.",
      "Choose the approved impact analyses for a site, and decide how you want the plan organized.",
      "The processes, applications, suppliers, and recovery times come together for you.",
      "Then your team adds the strategy: what to do if you lose a site, a system, your people, or a key supplier.",
      "When the business changes, regenerate the plan from the latest analyses.",
      "And when you need it, you have a complete document, ready to print or share.",
      "A continuity plan built on facts. See it at riscmanager.com.",
    ],
  },
  supplyChain: {
    heading: "Find the weak link before it finds you.",
    intro:
      "A one-minute look at supply chain continuity in riscManager, from supplier map to continuity plan.",
    label: "Supply chain continuity in riscManager, one-minute demo",
    ...video("supply-chain"),
    transcript: [
      "One supplier you rarely think about can stop everything you make. riscManager shows you which one, and what to do about it.",
      "Map each supplier to the work that depends on it, and see where the risk sits.",
      "Compare how long you can last without each item with how long the supplier needs to recover. The difference is your gap.",
      "Give each gap a strategy, an owner, and a cost, then decide what is worth fixing first.",
      "Critical suppliers get their own continuity plan, with clear triggers for when to act.",
      "And one dashboard shows leadership where you are exposed, and what is due next.",
      "Find the weak link before it finds you. See it at riscmanager.com.",
    ],
  },
  crisis: {
    heading: "When it counts, everyone knows their part.",
    intro:
      "A one-minute look at crisis management in riscManager, from the severity matrix to the live console.",
    label: "Crisis management in riscManager, one-minute demo",
    ...video("crisis"),
    transcript: [
      "In a crisis, the hardest question is often who decides. riscManager settles that before the day comes.",
      "A severity matrix helps you judge how serious it is, from people and operations to reputation.",
      "Your crisis team is set out by role, with what each person is responsible for and how to reach them.",
      "A decision matrix makes clear who can approve what, and how quickly.",
      "Holding statements are written ahead of time, not under pressure.",
      "When it happens, the team works from one console, with actions assigned, calls tracked, and decisions logged.",
      "When it counts, everyone knows their part. See it at riscmanager.com.",
    ],
  },
  emergency: {
    heading: "People first, from the first minute.",
    intro:
      "A one-minute look at emergency response in riscManager, from the site plan to the live checklist.",
    label: "Emergency response in riscManager, one-minute demo",
    ...video("emergency"),
    transcript: [
      "In the first minutes of an emergency, people need to know exactly what to do. riscManager puts that in one clear plan for each site.",
      "A built-in checklist follows the OSHA requirements for an emergency action plan, so you can see what is covered.",
      "Roles, assembly points, and headcounts are all spelled out.",
      "Each hazard has its own steps, from fire and severe weather to a medical emergency.",
      "When something happens, pick the hazard and activate. The right actions open as a live checklist.",
      "See who has been reached, log the headcount, and keep a record as it happens.",
      "People first, from the first minute. See it at riscmanager.com.",
    ],
  },
  activation: {
    heading: "From plan to action, in one place.",
    intro:
      "A one-minute look at plan activation in riscManager, from declaring the incident to capturing the lessons.",
    label: "Plan activation in riscManager, one-minute demo",
    ...video("activation"),
    transcript: [
      "A plan only helps if you can put it to work. riscManager turns yours into a live response in a few clicks.",
      "Name the incident, choose the severity, and declare. A copy of the plan is saved exactly as it stands.",
      "Your team can work the way it prefers: a timeline, a command board, or a step-by-step playbook.",
      "Everyone sees what is done, what is moving, and who owns each task.",
      "The call list shows who has been reached, and updates go into a running log.",
      "When it is over, stand down and capture what you learned while it is still fresh.",
      "From plan to action, in one place. See it at riscmanager.com.",
    ],
  },
} satisfies Record<string, Demo>;

const serviceDemos: Record<string, Demo> = {
  "business-continuity-planning": demos.bcp,
  "crisis-management": demos.crisis,
  "emergency-response": demos.emergency,
  "supply-chain-risk": demos.supplyChain,
};

export function getServiceDemo(slug: string): Demo | undefined {
  return serviceDemos[slug];
}
