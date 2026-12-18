export const posts = [
  {
    slug: "responsive-expense-tracker",
    title: "Building a responsive expense tracker",
    date: "2026-12-18",
    category: "Frontend",
    readTime: "2 min read",
    excerpt: "A practical look at the interface of a daily expense tracker.",
    body: `An expense tracker needs a simple way to enter an amount and review the list. Clear labels and a readable layout make those tasks easier on a small screen.\n\n## Start with the form\n\nKeep the form focused on the details needed for each expense. Give inputs visible labels and keep the submit button easy to find.\n\n## Show the list clearly\n\nA list can adapt to narrow screens by allowing each entry to stack. Consistent spacing helps readers compare amounts and descriptions.`,
  },
  {
    slug: "budget-planner-basics",
    title: "The basics of a budget planner",
    date: "2026-12-17",
    category: "JavaScript",
    readTime: "2 min read",
    excerpt: "How a budget planner can organize income, expenses and the remaining balance.",
    body: `A budget planner brings income and spending into one view. The central calculation is the difference between total income and total expenses.\n\n## Keep values consistent\n\nStore each entry in a predictable shape. Recalculate totals when entries change and show a clear empty state before the first entry is added.`,
  },
  {
    slug: "planning-campus-events",
    title: "Planning a college event platform",
    date: "2026-12-16",
    category: "Web development",
    readTime: "3 min read",
    excerpt: "A few interface considerations for browsing and registering for campus events.",
    body: `A campus event platform helps students find activities and understand how to register. Event cards can show the title, date and location at a glance.\n\n## Separate the main tasks\n\nStudents need a clear path from an event listing to registration. Organizers need a place to manage events and review registrations. Designing those flows separately keeps each screen focused.`,
  },
] as const;
