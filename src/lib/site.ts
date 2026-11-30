export const site = {
  name: "blankpage",
  domain: "blankpage.in",
  url: "https://blankpage.in",
  title: "blankpage — make what's next",
  description:
    "Blankpage is an independent digital studio in Bhubaneswar. We turn ambitious ideas into digital products through strategy, design and engineering.",
  email: "hello@blankpage.in",
  location: "Bhubaneswar / India",
} as const;

export type Chapter = {
  key: string;
  title: string;
  paragraphs: string[];
};

export type Project = {
  number: string;
  slug: string;
  title: string;
  lede: string;
  year: string;
  date: string;
  disciplines: string[];
  annotation: string;
  figure: "discover" | "challenge";
  summary: string;
  chapters: Chapter[];
};

export const projects: Project[] = [];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export type Note = {
  number: string;
  slug: string;
  title: string;
  date: string;
  standfirst: string;
  paragraphs: string[];
};

export const notes: Note[] = [
  {
    number: "01",
    slug: "a-blank-page-is-not-empty",
    title: "A blank page is not empty.",
    date: "SEP / 2026",
    standfirst: "It is possibility. The rest of the work is deciding what deserves to land on it.",
    paragraphs: [
      "People treat an empty page as a problem to solve quickly. Fill it. Cover it. Look busy. The anxiety is understandable. Emptiness looks like you have not started.",
      "We think the opposite. A blank page is the most honest state a product can be in. Nothing has been faked yet. No one has decorated a weak idea.",
      "The discipline is what you allow onto the page, and in which order. A thought. Then a structure. Then a thing someone can use. Skip a step and you get a polished surface with nothing underneath, which is most of the internet.",
      "This is not an argument for slowness as a personality. It is an argument for sequence. Strategy before interface. Interface before the stack you happen to like this year. The stack will change. The page, if it was thought through, can survive that.",
      "When we begin with a team, we would rather hear an unfinished sentence than a deck. Unfinished means there is still room. A finished presentation is often just a page that got scared.",
    ],
  },
  {
    number: "02",
    slug: "start-with-the-problem",
    title: "Start with the problem.",
    date: "SEP / 2026",
    standfirst: "Technology changes. Frameworks change. Interfaces change. Good thinking survives all three.",
    paragraphs: [
      "There is a kind of project that begins with a tool. The team has chosen the model, the framework, the platform. They would like someone to make it look inevitable.",
      "We ask a plainer question. What is actually stuck? Who feels it? What would be true if it were unstuck?",
      "The answers are rarely technical. They are about a decision nobody can make, a step that should not exist, a thing customers cannot see. The technology is how you answer. It is a poor place to start the sentence.",
      "This is also why we do not describe the studio as a transformation practice. Nothing is transformed by vocabulary. A product is either more useful than it was, or it is not.",
      "If you are early, bring the problem in the state you have it. If you are late, bring the thing that is not working. Both are a blank page. One of them just has old ink on it.",
    ],
  },
  {
    number: "03",
    slug: "build-then-stay",
    title: "Build, then stay.",
    date: "SEP / 2026",
    standfirst: "Launch is a mark on the page. It is not the last mark.",
    paragraphs: [
      "A launch feels like an ending because the calendar says so. The people using the product have not read your calendar.",
      "The first version teaches you where you were wrong. That is the useful part. A studio that leaves at the announcement has only done the portion of the work that photographs well.",
      "We stay through the awkward middle. The flow that looked obvious in a prototype and is not. The sentence in the interface that nobody understands. The engineering that needs to be quieter so the product can get louder later.",
      "Beyond is not a retainer dressed up as a philosophy. It is the admission that a digital product is a practice. You keep making it, or it starts to unmake itself.",
      "If you want a team that ships and disappears, there are many. If you want the page to keep getting better after it is no longer blank, start here.",
    ],
  },
];

export function getNote(slug: string) {
  return notes.find((note) => note.slug === slug);
}

export const capabilities = [
  {
    word: "Think.",
    items: ["Strategy", "Product discovery", "Research", "Architecture"],
  },
  {
    word: "Design.",
    items: ["Brand", "UX / UI", "Design systems", "Prototyping"],
  },
  {
    word: "Build.",
    items: ["Web", "Mobile", "Platforms", "Commerce", "AI"],
  },
  {
    word: "Evolve.",
    items: ["Optimization", "Automation", "Infrastructure", "Product growth"],
  },
] as const;

export const prompts = [
  { id: "idea", label: "an idea", response: "Good place to start." },
  { id: "problem", label: "a problem", response: "Even better." },
  { id: "sketch", label: "a sketch", response: "Show us the rough version." },
  {
    id: "old",
    label: "an old product",
    response: "We can start from what is already there.",
  },
  { id: "nothing", label: "nothing yet", response: "That is our favourite kind." },
] as const;

export const stages = [
  {
    number: "01",
    title: "Blank",
    body: "What are we actually solving? We clear the page before we add to it.",
  },
  {
    number: "02",
    title: "Think",
    body: "Research. Question. Challenge. Define. The interesting part is usually the question nobody wrote down.",
  },
  {
    number: "03",
    title: "Shape",
    body: "Prototype the possibilities. Enough form to react to. Not so much that the idea gets trapped in it.",
  },
  {
    number: "04",
    title: "Build",
    body: "Design and engineering become one. The interface and the system are the same decision.",
  },
  {
    number: "05",
    title: "Beyond",
    body: "Launch is not the finish line. We watch what people do, and we keep making.",
  },
] as const;

export const nav = [
  { href: "/government", label: "Government IT" },
  { href: "/work", label: "Work" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/about", label: "About" },
  { href: "/thinking", label: "Thinking" },
] as const;
