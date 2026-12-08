const collegeYears = [
  {
    slug: "starting-from-zero",
    label: "1st Year",
    title: "Starting from Zero",
    summary:
      "First programs, first work shifts, and the awkward feeling of being new to everything.",
    topics: ["Programming Fundamentals", "Intro to Computing", "Flowcharts"],
    story: [
      "In my first year, I was more comfortable getting through a shift at work than opening a code editor. We started with variables, conditions, and loops in Programming Fundamentals. In Intro to Computing, we drew flowcharts. That was the first time it clicked for me that I could figure out what a program should do on paper before writing a single line of code.",
      "One of my first assignments was a simple grade calculator. It worked when I entered a valid grade, but I hadn't accounted for typos. After a shift, I sat down and tried different inputs one at a time, writing down what I expected the program to do. That got me further than changing random lines and hoping the error would go away.",
      "Some nights I could only finish one exercise. Instead of waiting for a whole day off, I set aside twenty minutes for one task I could clearly define. The course still felt unfamiliar, but at least I knew where to pick up the next evening.",
    ],
    takeaway: "It's easier to fix a program when you can explain what you expected it to do.",
  },
  {
    slug: "finding-my-rhythm",
    label: "2nd Year",
    title: "Finding My Rhythm",
    summary: "Data structures, group work, and a routine that finally fit around my shifts.",
    topics: ["Data Structures", "Object-Oriented Programming", "Discrete Math"],
    story: [
      "In my second year, I had to start explaining why I'd written something a certain way, not just showing that it ran. I kept mixing up stacks and queues in Data Structures until I pictured the line at work: the first person in line gets served first. In Object-Oriented Programming, I learned to decide what data each class should hold and what it should be responsible for.",
      "I built the search and update features for our group's inventory tracker. During testing, we found that it could subtract stock even when the quantity was already zero. Before changing the logic, I wrote tests for an empty list, a duplicate item, and a quantity of zero. Discrete Math came in handy, too. I paid a lot more attention to whether I meant “and” or “or” in a condition.",
      "My shifts still overlapped with some group meetings. I started telling my teammates when I'd be available and leaving a short update about what I'd finished and where I was stuck. That way, no one had to guess whether they were still waiting on a file from me.",
    ],
    takeaway: "A good routine is one you can stick to and your teammates can plan around.",
  },
  {
    slug: "building-with-purpose",
    label: "3rd Year",
    title: "Building with Purpose",
    summary:
      "Databases and web development made me think less about the feature and more about the person using it.",
    topics: ["Database Systems", "Web Development", "Software Engineering"],
    story: [
      "In my third year, subjects that had felt separate started to connect. SQL joins in Database Systems showed me how to pull related records together. In Web Development, I followed a form submission all the way to the database. Software Engineering made us step back and agree on what problem we were solving before we started building.",
      "We made a small appointment tracker. The prototype looked finished until someone tried it and couldn't figure out how to reschedule. We also discovered it would let people book the same time slot twice. Instead of adding more features to the dashboard, we clarified the labels and added a check for conflicting bookings.",
      "I was still working, so I broke my part of the project into things I could finish between shifts: one query, one form, or one test. I didn't always stick to the schedule, but I got better at speaking up when we needed to cut a feature instead of scrambling to finish it the night before the demo.",
    ],
    takeaway:
      "A feature can make sense to the person who built it and still confuse someone using it for the first time. Watch a real user try it.",
  },
  {
    slug: "finishing-what-i-started",
    label: "4th Year",
    title: "Finishing What I Started",
    summary:
      "Capstone revisions, work shifts, and learning to make something I could stand behind.",
    topics: ["Capstone", "Software Testing", "Technical Documentation"],
    story: [
      "By my fourth year, finding enough time was harder than learning the material. I had regular shifts, capstone meetings, and on-the-job training to prepare for. My capstone team built a request tracker, and I helped test and document it. Filling out the same form over and over wasn't exciting, but it exposed problems we hadn't thought about while building it.",
      "During a dry run, we noticed the form cleared everything when just one field was wrong. We fixed the validation and added an error message that explained what to correct. We also documented what the prototype couldn't do yet. At the defense, being able to explain those limits was more useful than pretending we'd finished everything.",
      "Some days there was no way to fit both work and school into the schedule I'd made. I learned to prepare before a shift, ask specific questions when I needed help, and stop for the night when I kept rereading the same paragraph. I still wasn't comfortable with every part of the course, but I understood how to keep learning when I was under pressure.",
    ],
    takeaway:
      "Testing and documentation aren't the most visible parts of a project, but they're what let you explain how well it actually works.",
  },
];

const ojtEntries = [
  {
    slug: "first-days-on-the-job",
    label: "OJT 01",
    title: "First Days on the Job",
    summary: "Getting used to an office workflow and learning when to ask instead of guess.",
    topics: ["Orientation", "Office Workflow", "IT Support"],
    photo: {
      src: "images/ojt-first-days.webp",
      alt: "Three people working around a desktop computer during OJT",
      position: "50% 61%",
    },
    story: [
      "During my first few days of on-the-job training, I did more watching than doing. I paid attention to how people used the shared computer and scanner and where they saved their files afterward. It's easy to think you've got it while someone is showing you the steps. It's different when you're the one at the computer and someone is waiting for the scans.",
      "Before saving a batch, I checked how the files should be named and which folder they belonged in. I saved one scan, reopened it to make sure it was readable, then did the rest. At my regular job I was used to getting started right away. Here, I found that taking a minute to ask could save me from redoing an entire batch.",
    ],
    takeaway:
      "When a team shares equipment and files, learn how they use them before changing the routine.",
  },
  {
    slug: "learning-with-the-team",
    label: "OJT 02",
    title: "Learning with the Team",
    summary: "Shared spreadsheets taught me what a good handoff actually looks like.",
    topics: ["Data Entry", "Spreadsheets", "Teamwork"],
    photo: {
      src: "images/ojt-teamwork.webp",
      alt: "Two OJT trainees comparing paper records with information on their laptops",
      position: "50% 75%",
    },
    story: [
      "Some days we worked with paper records and spreadsheets. While one of us entered the data, the other checked it against the original records. At first it seemed like simple typing. Then I saw how inconsistent date formats or a row with unclear information could slow down the next person opening the file.",
      "We agreed not to guess when an entry was unclear. We'd flag it for follow-up and note the last row we'd checked before handing the file over. That's when the database lessons about consistency and validation felt practical. Even in a spreadsheet, the next person needs to know what's reliable and what still needs checking.",
    ],
    takeaway:
      "A good handoff tells the next person what's done, what's been checked, and what still needs a second look.",
  },
  {
    slug: "getting-comfortable-with-the-work",
    label: "OJT 03",
    title: "Getting Comfortable with the Work",
    summary: "Taking on small tasks independently and leaving notes someone else could follow.",
    topics: ["Troubleshooting", "Quality Checks", "Documentation"],
    photo: {
      src: "images/ojt-confidence.webp",
      alt: "An OJT trainee working at a desktop computer",
      position: "50% 44%",
    },
    story: [
      "As the training went on, I could finish routine tasks without someone walking me through each step. When I ran into a new problem, I wrote down what I expected, what actually happened, and what I'd already tried. That made it easier to ask for help because I could show exactly where I got stuck.",
      "Before the training ended, I made a short checklist for reviewing files: the right filename, the right folder, a file that opens and is readable, and a note about anything still unconfirmed. At school, a rubric tells you when a project is ready to submit. At work, I learned to ask whether the next person could actually use what I'd left them.",
    ],
    takeaway:
      "Working independently means knowing what you can check yourself and when to ask for help.",
  },
];

const reflection = {
  slug: "what-stayed-with-me",
  label: "Final Reflection",
  title: "What Stayed With Me",
  summary:
    "Computer Science was never my comfort zone. Four years later, I know how to work through the parts that still feel unfamiliar.",
  topics: ["Working While Studying", "Learning to Ask", "Looking Back"],
  story: [
    "If I could talk to my first-year self, I wouldn't promise that everything gets easier. Some nights after work, I'd spend all the time I had on one error. I missed group meetings and went over some topics twice before they made sense. The work didn't suddenly get easier. I just got better at finding one specific thing I could do next.",
    "Computer Science taught me to break a problem into pieces, test my assumptions, and explain what I'd done so someone else could follow it. Working while studying taught me to speak up early when I wouldn't have enough time to finish something. On-the-job training brought those lessons together: it wasn't enough to finish my part if the next person couldn't use it.",
    "There are still parts of the course I wouldn't want to do all day. That's okay. I found that I like testing, making a workflow easier to follow, and writing instructions someone else can use. I don't have to pretend the whole course became my comfort zone to say it was worth sticking with. At my next job, I want to keep asking clear questions, checking what I think I know, and leaving my work in a state someone else can pick up.",
  ],
  takeaway:
    "I don't have to feel comfortable before I start learning. I can start with one thing I can figure out today.",
};

const allEntries = [...collegeYears, ...ojtEntries, reflection];
