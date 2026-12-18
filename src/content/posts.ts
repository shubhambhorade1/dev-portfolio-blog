export const posts = [
  {
    slug: "small-things-that-scale",
    title: "The small things that make a system scale",
    date: "2025-05-14",
    category: "Engineering",
    readTime: "6 min read",
    excerpt: "A design system earns its keep in the quiet decisions: names, defaults, and the paths it makes easy.",
    body: `A system rarely breaks because of one dramatic decision. More often, it gets harder to use one tiny exception at a time.\n\nThe useful question is not whether a component can cover every case. It is whether the next person can find the right starting point without asking around.\n\n## Defaults are a form of care\n\nGood defaults make the common path feel obvious. They let a team spend its attention on the work that is actually different, instead of repeatedly solving the same spacing, naming, and accessibility questions.\n\nThat does not mean hiding flexibility. It means making the simplest choice a thoughtful one.\n\n## Make the seams visible\n\nA component library should be honest about where it stops. Clear boundaries are easier to extend than a single abstraction that tries to anticipate every possible future.\n\nThe best systems leave room for judgment. They just make that judgment easier to exercise well.`,
  },
  {
    slug: "notes-from-a-slower-interface",
    title: "Notes from a slower interface",
    date: "2025-03-02",
    category: "Design",
    readTime: "4 min read",
    excerpt: "What happens when an interface gives a little more space to the person using it?",
    body: `Most interfaces are designed to remove every pause. But not every pause is friction. Sometimes it is the moment a person needs to understand what a choice means.\n\n## Space can be useful\n\nA little room around an action can make it feel considered. A sentence that explains what comes next can prevent a surprising transition. These details do not make a product slower; they make it easier to trust.\n\nI have started to treat quiet as a design material. It is not empty space. It is space where the next thing can make sense.`,
  },
  {
    slug: "a-weekend-with-web-audio",
    title: "A weekend with the Web Audio API",
    date: "2024-11-21",
    category: "Experiments",
    readTime: "8 min read",
    excerpt: "A few notes on building a tiny instrument, and learning to enjoy the constraints.",
    body: `I wanted to make something that felt less like a tool and more like a small room you could step into. Three oscillators, a slow filter, and a generous amount of restraint were enough to get started.\n\n## Start with one interesting sound\n\nThe Web Audio API can feel like a deep ocean of nodes and parameters. Keeping the first version to one oscillator and one filter made it possible to hear cause and effect.\n\nThe most useful feature was not a feature at all: it was listening carefully, changing one thing, and listening again.`,
  },
] as const;
