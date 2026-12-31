export const info = {
  name: "Colin Baillie",
  title: "Sr. Web Software Engineer | Music Producer | Film Enthusiast | Dad",
  locale: "Wakefield, MA",
  email: "domigan16@gmail.com",
  cell: "(339) 927-5951",
};

export const experience = [
  {
    company: "MyAura",
    jobTitle: "Founding Engineer",
    location: "",
    dates: "Jan 2026 – Present",
    website: "https://www.myaura.design",
    details: [
      "Founding engineer solely responsible for the platform's technology.",
      "MyAura is a social media application focused on shared interests, with product recommendations and games.",
    ],
  },
  {
    company: "1up Health",
    jobTitle: "Senior Front-End Software Engineer",
    location: "Boston, MA (Remote)",
    dates: "Oct 2024 – April 2025",
    details: [
      "Contributed to a new console application that allowed users to interact with the FHIR (fast health interoperability resource) API to search patient records.",
    ],
  },
  {
    company: "Cinapse",
    jobTitle: "Senior Software Engineer",
    location: "Los Angeles, CA (Remote)",
    dates: "Jan 2022 – May 2024",
    details: [
      "Built a complex web application for assistant directors and production managers on film and television production sets to schedule their shoots.",
      "Built application mainly in Node.JS with TypeScript, React, Next.js, Prisma, and PostgreSQL.",
      "Contributed to building real-time collaboration within the app, the 'day out of days' scheduling algorithm, and reporting features that allowed the user to print and save custom formatted full-color schedules.",
    ],
  },
  {
    company: "Reggora, Inc.",
    jobTitle: "Senior Software Engineer",
    location: "Boston, MA",
    dates: "Aug 2020 – Dec 2021",
    details: [
      "Contributed new features on multiple platforms used by lenders and appraisers using Python, React, mongoDB.",
      "Participated in a support team for solving real-time issues experienced by clients.",
    ],
  },
  {
    company: "SyncOnSet Technologies",
    jobTitle: "Software Engineer",
    location: "Boston, MA",
    dates: "July 2018 – July 2020",
    details: [
      "Contributed to re-writing software used by major television and motion picture studios on the sets of high-budget productions using Agile development process.",
      "Developed primarily in React, using TypeScript, Redux, Hapi, Node.js, npm, mySQL & Docker.",
      "Worked closely with product owner to develop and implement UX/UI using Zepplin.io.",
      "Maintained legacy budgeting application in PHP using the Yii framework.",
    ],
  },
  {
    company: "EF Go Ahead Tours",
    jobTitle: "Software Engineer",
    location: "Cambridge, MA",
    dates: "June 2016 – June 2018",
    details: [
      "Worked with a team to develop and maintain front-end capabilities for a travel website, primarily using React, Redux, Bootstrap, Node.js & npm libraries.",
      "Contributed to back-end layer in C#, .NET Core, & Elasticsearch, using Mongo and SQL databases.",
    ],
  },
  {
    company: "The Debt Exchange, Inc.",
    jobTitle: "Web Software Developer",
    location: "Boston, MA",
    dates: "July 2014 – July 2016",
    details: [
      "Contributed to develop the company's flagship product using TypeScript, Knockout, Bootstrap, SQL, C#, & HTML5 using Agile development process.",
    ],
  },
];

export const skills = [
  "Native in React, TypeScript, JavaScript, SQL, Node.js, Next.js",
  "Highly skilled with npm, Git, VS Code, Docker, AWS",
  "Previous experience in Java, C/C++, C#, Python, PHP",
  "Highly experienced in relational database modeling, strong grasp of design patterns and best practices, as well as web application modeling and design",
  "Strong understanding of Agile development process and best practices",
  "Strong experience with the Atlassian suite including Jira, Confluence, and Bitbucket",
  "Experience with various design and prototyping tools including Figma & Canva",
  "Experience with various CI/CD tools including Jenkins & CircleCI",
];

export const projects = [
  {
    title: "Discius Music Player",
    description:
      "An ongoing music player project built with React and TypeScript, using the Audius API. Includes search, genre browsing, a play queue, and seek and volume controls.",
    link: "/discius",
    image: "/img/projects/discius.jpg",
  },
  {
    title: "Music Production Home Page",
    description:
      "A home for my music releases and embedded players. Originally a minimal HTML, CSS, and JavaScript project, now rebuilt with React and TypeScript.",
    link: "https://www.domigan.co/lin",
    image: "/img/projects/music.jpg",
  },
  {
    title: "Painting By Pelzer Website",
    description:
      "A website showcasing a family friend's artwork, services, and paintings and sculptures for sale.",
    link: "https://www.paintingbypelzer.com",
    image: "/img/projects/pelzer.jpg",
  },
  {
    title: "The Collect Pond",
    description:
      "A website for a Boston post-punk band, featuring their music and band information. I also made a remix for them.",
    link: "https://www.thecollectpond.com",
    image: "/img/projects/collect-pond.jpg",
  },
];

export const caseStudies = [
  {
    company: "MyAura",
    role: "Founding Engineer · Jan 2026 – Present",
    image: "/img/projects/myaura.jpg",
    link: "https://www.myaura.design",
    points: [
      { label: "Product", text: "A social media application focused on shared interests, with product recommendations and games." },
      { label: "My role", text: "Founding engineer, solely responsible for the platform's technology." },
    ],
    tags: ["Social", "Recommendations", "Games"],
  },
  {
    company: "Cinapse",
    role: "Senior Software Engineer · Jan 2022 – May 2024",
    points: [
      { label: "Problem", text: "Assistant directors and production managers need to schedule film and television shoots." },
      { label: "What we built", text: "A web application for scheduling productions, mainly in Node.js, TypeScript, React, Next.js, Prisma, and PostgreSQL." },
      { label: "My contributions", text: "Real-time collaboration, the “day out of days” scheduling algorithm, and printable full-color schedule reports." },
    ],
    tags: ["TypeScript", "Next.js", "PostgreSQL"],
  },
];
