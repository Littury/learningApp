# The Odin Project, Pro Git, GitHub Skills, LearnGitBranching: lesson and practice design

Method note: theodinproject.com and dev.to could not be reached from this session (DNS blocked). TOP facts below were verified by cloning the public repos (`TheOdinProject/curriculum` at commit 84c2a92, 2026-12-16; `TheOdinProject/javascript-exercises`; `progit/progit2`; `progit/progit2-ru`; `skills/introduction-to-github`; `pcottle/learnGitBranching`) and reading files directly. Word and link counts are my own measurements with `wc -w` / grep on the Markdown source (they include code blocks and Markdown syntax, so they are approximate).

## 1. The Odin Project (TOP): lesson template, content model, projects, exercises, philosophy

### Takeaway
A TOP lesson is short original framing text plus an "Assignment" of curated external readings and exercise repos; projects are spec-style lists of requirements with extra credit and hints, and there is no automatic checking of projects. The "Knowledge check" section the brief mentions **no longer exists**: TOP removed it from every lesson and from the template in September 2026, citing accessibility problems and the risk of wrong expectations about what learners should "know".

### Cited findings

**Lesson template (current)**
- The current lesson template has: `### Introduction` → `### Lesson overview` ("This section contains a general overview of topics that you will learn in this lesson." + bullets) → `### CUSTOM SECTION HEADING` (one or more) → note-box variants → `### Assignment` inside `<div class="lesson-content__panel">` (numbered "RESOURCE ITEM" / "PRACTICE ITEM" with sub-bullets for instructions). The template contains no Knowledge check — [templates/lesson-template.md](https://github.com/TheOdinProject/curriculum/blob/main/templates/lesson-template.md)
- LAYOUT_STYLE_GUIDE adds an optional `### Additional resources` section ("It isn't required, so consider it supplemental"). It must be omitted when there are no resources — [LAYOUT_STYLE_GUIDE.md](https://github.com/TheOdinProject/curriculum/blob/main/LAYOUT_STYLE_GUIDE.md)
- Introduction = "A brief summary on what the lesson is about and/or why the topics or concepts it covers are important" — [LAYOUT_STYLE_GUIDE.md](https://github.com/TheOdinProject/curriculum/blob/main/LAYOUT_STYLE_GUIDE.md)
- Lesson overview items should be "general, higher level statements" that a learner is expected to *learn about*. Ideally there are no more than 7 — [LAYOUT_STYLE_GUIDE.md](https://github.com/TheOdinProject/curriculum/blob/main/LAYOUT_STYLE_GUIDE.md)
- The Assignment is "a numbered list of external resources the user must read or watch, or practical exercises the user must complete (such as our exercise repos)". Ideally it has 3–5 items. Each item needs "brief text that further informs the user on why it is included", plus explicit instructions such as which sections to read or skip — [LAYOUT_STYLE_GUIDE.md](https://github.com/TheOdinProject/curriculum/blob/main/LAYOUT_STYLE_GUIDE.md)
- Headings must be descriptive for accessibility, never generic like "Note", "Remember" or "Warning". They use sentence case, contain no code, and are H3 for sections and H4 for sub-sections. The structure is enforced by custom markdownlint rules (TOP003, TOP004 lesson-headings, TOP009, TOP013) — [LAYOUT_STYLE_GUIDE.md](https://github.com/TheOdinProject/curriculum/blob/main/LAYOUT_STYLE_GUIDE.md), [markdownlint/](https://github.com/TheOdinProject/curriculum/tree/main/markdownlint)
- Note boxes come in three variants: `lesson-note`, `lesson-note--tip` and `lesson-note--critical`. Each requires an H4 title — [templates/lesson-template.md](https://github.com/TheOdinProject/curriculum/blob/main/templates/lesson-template.md)
- Lessons can embed CodePen (forked to the TOP account) and Mermaid diagrams — [LAYOUT_STYLE_GUIDE.md](https://github.com/TheOdinProject/curriculum/blob/main/LAYOUT_STYLE_GUIDE.md)
- There is a separate "Guide" layout (`### Guide: TITLE`) for reference material such as OS installs. Guides are linked from lessons and are not lessons themselves — [LAYOUT_STYLE_GUIDE.md](https://github.com/TheOdinProject/curriculum/blob/main/LAYOUT_STYLE_GUIDE.md)

**Knowledge checks: format and removal (verified in git history)**
- Old format: the section opened with "The following questions are an opportunity to reflect on key topics in this lesson. If you can't answer a question, click on it to review the material, but keep in mind you are not expected to memorize or master this knowledge." Then came a bulleted list of questions. Each question was a link either to an anchor in the lesson (an H3/H4 or a `<span id>`) or to a resource already linked in the lesson. The guide said "ideally no more than 7" — removed text in [commit 7a32f72e4 (#31411)](https://github.com/TheOdinProject/curriculum/commit/7a32f72e4)
- Example from before removal (Loops and arrays): "[What are loops useful for?](MDN anchor)", "[What is the break statement?]", "[How do you access or change an array element?](javascript.info/array)". So each question linked to an answer, and there was no self-grading — [loops_and_arrays.md at 208be7ef9^](https://github.com/TheOdinProject/curriculum/blob/208be7ef9%5E/foundations/javascript_basics/loops_and_arrays.md)
- 2026-09-22: "Lesson structure: Remove Knowledge Check requirements (#31411)" changed the style guide, template and lint rules. 2026-09-23: "All Lessons: Remove Knowledge Check section (#31412)" changed the lessons. 2026-10-01 (#31437) removed the remaining references in "How this course will work" — [commit 208be7ef9](https://github.com/TheOdinProject/curriculum/commit/208be7ef9), [commit 347540d10](https://github.com/TheOdinProject/curriculum/commit/347540d10)
- PR rationale: the section "is removed from all the lessons in the curriculum due to certain a11y issues" and "might cause learners to have incorrect expectations with regards to what they should 'know' upon finishing a lesson" — [PR #31411](https://github.com/TheOdinProject/curriculum/pull/31411) (references issue #31390)
- Today the string "Knowledge check" appears only under `archive/` in the repo (my grep).

**Original vs external content**
- In TOP's own words: "This curriculum works by aggregating the best content from across the internet… In each lesson, we'll introduce the topic and try to provide some useful context before pointing you to external resources made by others." And: "If there are no good resources, we write our own." — [how_this_course_will_work.md](https://github.com/TheOdinProject/curriculum/blob/main/foundations/introduction/how_this_course_will_work.md)
- Measured sizes (words / total external links / links inside Assignment):
  - Foundations: function_basics 1071/8/7, object_basics 1011/10/7, loops_and_arrays 2340/10/3 — [foundations/javascript_basics](https://github.com/TheOdinProject/curriculum/tree/main/foundations/javascript_basics)
  - React: react_components 771/2/1, what_is_jsx 912/6/2, introduction_to_state 902/6/3, more_on_state 1390/6/3, how_to_deal_with_side_effects 1534/4/3, keys_in_react 1359/3/2 — [react/](https://github.com/TheOdinProject/curriculum/tree/main/react)
  - JS: classes 493/8/8 (nearly all external), json 188/3/3, factory_functions 3333/6/3, webpack 3297/9/2 — [javascript/organizing_your_javascript_code](https://github.com/TheOdinProject/curriculum/tree/main/javascript/organizing_your_javascript_code)
  - Pattern: newer or rewritten lessons (React, webpack, factory functions) carry 1–3k words of original prose. Older ones (classes, json) are thin wrappers around external reading.
- Example Assignment item: "Go to the array methods exercises… at the end of the JavaScript.info array methods article and do the following exercises only:" followed by a bulleted list of 7 named tasks. A second item points to the TOP exercise repo folder — [loops_and_arrays.md](https://github.com/TheOdinProject/curriculum/blob/main/foundations/javascript_basics/loops_and_arrays.md)

**Projects**
- Project template: `### Introduction` → optional pre-assignment section → `### Assignment` (a numbered "REQUIREMENT/USER STORY" list) → `#### Extra credit` (optional add-ons) → optional post-assignment section — [templates/project-template.md](https://github.com/TheOdinProject/curriculum/blob/main/templates/project-template.md), [LAYOUT_STYLE_GUIDE.md](https://github.com/TheOdinProject/curriculum/blob/main/LAYOUT_STYLE_GUIDE.md)
- Project frequency, from files named `project_*.md`:
  - Foundations has 5 projects: Recipes, Landing Page, Rock Paper Scissors, Etch-a-Sketch, Calculator. JavaScript Basics alone has about 9 lessons plus 3 projects, and RPS is revisited in a separate lesson (revisiting_rock_paper_scissors).
  - The JS course has Library, Tic Tac Toe, Restaurant Page, Todo List (all in "Organizing your JS code"), Weather App, Testing Practice, Battleship, and CS projects (Recursion, Linked Lists, HashMap, BST, Knights Travails).
  - React has CV Application, Memory Card, Shopping Cart, Where's Waldo, Messaging App.
  - Sources: [repo tree](https://github.com/TheOdinProject/curriculum), [javascript/](https://github.com/TheOdinProject/curriculum/tree/main/javascript), [react/](https://github.com/TheOdinProject/curriculum/tree/main/react)
- Rock Paper Scissors (961 words) is a step-by-step scaffold of 6 steps:
  - Step 1 sets up the repo. Steps 2–6 build `getComputerChoice`, `getHumanChoice`, the score variables, `playRound(humanChoice, computerChoice)` and `playGame` (5 rounds).
  - Exact function names are given, with **Hint**/**Note** bullets (e.g. Math.random). Arrays are explicitly not needed ("they'll be covered later").
  - Every step ends with "Test that your function returns what you expect using console.log". The game is console-only, with no GUI.
  - It opens with "Plan or pseudocode → Write the code → Test" and has a "Focus on the task at hand" note against adding features.
  - Source: [project_rock_paper_scissors.md](https://github.com/TheOdinProject/curriculum/blob/main/foundations/javascript_basics/project_rock_paper_scissors.md)
- Etch-a-Sketch (696 words):
  - "This project should *not* be easy. You'll probably have to Google frequently… in fact, that's the point!"
  - Requirements: a 16x16 grid of divs created with JS, using Flexbox ("do not be tempted to research or use CSS Grid"); a hover trail; a button with a prompt for size (max 100) that regenerates the grid in the same total space.
  - It includes an inline debugging checklist ("OMG, why isn't my grid being created???" → check the console, the Elements panel, add console.log).
  - Extra credit: random RGB and progressive darkening by 10% per interaction.
  - Source: [project_etch_a_sketch.md](https://github.com/TheOdinProject/curriculum/blob/main/foundations/javascript_basics/project_etch_a_sketch.md)
- Calculator: warns against `eval()`, requires `operate()`, and lists "Gotchas: watch out for and fix these bugs", for example evaluating only one pair at a time and showing "a snarky error message" when dividing by 0 — [project_calculator.md](https://github.com/TheOdinProject/curriculum/blob/main/foundations/javascript_basics/project_calculator.md)
- Todo List requires separate projects/lists, a default project, separation of app logic from DOM modules, date-fns, and localStorage persistence. Its hints include "make sure your app doesn't crash if the data… isn't there" and "you cannot store functions in JSON" — [project_todo_list.md](https://github.com/TheOdinProject/curriculum/blob/main/javascript/organizing_your_javascript_code/project_todo_list.md)
- Submissions:
  - Learners publish to GitHub Pages and "submit a solution below". A "Community submissions" section is rendered under each project by the TOP Rails app.
  - Learners are told to view others' solutions "after you've completed your project" and to "Focus on meeting the project requirements rather than comparing yourself to others".
  - Sources: [project_recipes.md](https://github.com/TheOdinProject/curriculum/blob/main/foundations/html_css/html_foundations/project_recipes.md), [mocking_callbacks_and_components.md](https://github.com/TheOdinProject/curriculum/blob/main/react/react_testing/mocking_callbacks_and_components.md) (which describes the submissions-list React component)
- Feedback and peer review come through the Discord community, not through grading. Learners are told to share their work there and ask for help after researching. I found no formal, structured peer-review process in the curriculum text — [join_the_odin_community.md](https://github.com/TheOdinProject/curriculum/blob/main/foundations/introduction/join_the_odin_community.md)

**javascript-exercises repo (test-driven practice)**
- Workflow: fork and clone, run `npm install` (installs Jest), `cd` into the exercise folder, run `npm test exerciseName.spec.js`. "When you run a test for the first time, it will fail. This is by design!" — [README.md](https://github.com/TheOdinProject/javascript-exercises/blob/main/README.md)
- Staged tests: after the first test, specs use `test.skip`. Learners unskip one at a time until all pass, and "you should not have any instances of `test.skip`" at the end — [README.md](https://github.com/TheOdinProject/javascript-exercises/blob/main/README.md)
- Solutions now live in a per-exercise `solution/` folder (e.g. `addNumbers-solution.js` plus a spec with all tests unskipped), **not a solutions branch**.
  - "You should not be checking the solution for an exercise until you finish it!"
  - "If your solution differs from TOP's solution… that is completely fine."
  - Learners must not open PRs with their solutions.
  - Sources: [README.md](https://github.com/TheOdinProject/javascript-exercises/blob/main/README.md), [02_addNumbers](https://github.com/TheOdinProject/javascript-exercises/tree/main/foundations/data_types_and_conditionals/02_addNumbers)
- Folders:
  - `foundations/data_types_and_conditionals` (01_helloWorld … 05_joinStrings)
  - `loops_and_arrays` (repeatString, reverseString, removeFromArray, sumAll, leapYears, tempConversion)
  - `object_basics` (calculator, palindromes, fibonacci, getTheTitles, findTheOldest)
  - plus `computer_science`
  - Jest ^30. Exercises are scaffolded with a `plop` generator.
  - Source: [repo](https://github.com/TheOdinProject/javascript-exercises), [package.json](https://github.com/TheOdinProject/javascript-exercises/blob/main/package.json)
- Exercise types in use:
  - **Bugfix**: addNumbers says "Troubleshoot and modify the existing function so that it returns the digit 2. Avoid 'hard coding'". The stub has `result = "a" + "b"; // <------ EDIT THIS LINE` and the hint "You only need to edit the strings on line 7" — [02_addNumbers](https://github.com/TheOdinProject/javascript-exercises/tree/main/foundations/data_types_and_conditionals/02_addNumbers)
  - **Write to pass**, with anti-cheat tests. repeatString includes a randomized-count test ("ensures your function is 'generic'… not completed by hardcoding") and a `jest.spyOn(String.prototype, 'repeat')` test that forbids the built-in, so the learner must practise loops. It also tests edge cases (0 times, negative → 'ERROR') — [repeatString.spec.js](https://github.com/TheOdinProject/javascript-exercises/blob/main/foundations/loops_and_arrays/01_repeatString/repeatString.spec.js)
- The README also teaches debugging the tests in the VS Code JavaScript Debug Terminal with breakpoints — [README.md](https://github.com/TheOdinProject/javascript-exercises/blob/main/README.md)

**Philosophy**
- "Try not to think of The Odin Project… as a class in school… You, yourself, are a snowball." And "**The projects are not tests of what you have memorized so far.**" — [how_this_course_will_work.md](https://github.com/TheOdinProject/curriculum/blob/main/foundations/introduction/how_this_course_will_work.md)
- "The main idea is to teach you the *why* and change the way you think." The goal is to be able to "jump straight into the documentation". "**DO NOT SKIP ANYTHING!**" Additional resources are the only optional part — [how_this_course_will_work.md](https://github.com/TheOdinProject/curriculum/blob/main/foundations/introduction/how_this_course_will_work.md)
- English only: the maintainers say they are "not able or expected to translate it for you". They recommend seeking native-language resources and using a translation dictionary — [how_this_course_will_work.md](https://github.com/TheOdinProject/curriculum/blob/main/foundations/introduction/how_this_course_will_work.md)
- Productive struggle:
  - It describes focus mode vs. diffuse mode: "put effort into solving the problem first and then take a break".
  - "Understand it, practice it, and finally teach it."
  - It gives a stuck-flowchart (Do the lesson → Practice → Researched and experimented? → Asked for guidance? → …).
  - Source: [motivation_and_mindset.md](https://github.com/TheOdinProject/curriculum/blob/main/foundations/introduction/motivation_and_mindset.md)
- AI: "We do not recommend using AI tools for your learning". The 7 listed reasons include missing the chance to discover how things work, not developing question-asking skills, and being unable to judge AI output — [motivation_and_mindset.md](https://github.com/TheOdinProject/curriculum/blob/main/foundations/introduction/motivation_and_mindset.md)
- Other pitfalls: rabbit holes ("Stick to the path"), comparing yourself to others, and "Counterproductive note-taking". TOP advises against heavy notes; learners should write notes as "prompts for further research" — [motivation_and_mindset.md](https://github.com/TheOdinProject/curriculum/blob/main/foundations/introduction/motivation_and_mindset.md)
- Asking for help:
  - "Always provide your code and the surrounding context."
  - "Ask about the problem at hand, not the solution itself". The bad example is "How do I complete Step 5 of the Rock Paper Scissors Assignment?" and the good one names the function, the error and the line.
  - Share pseudocode if stuck.
  - The assignment links dontasktoask.com and xyproblem.info.
  - Source: [asking_for_help.md](https://github.com/TheOdinProject/curriculum/blob/main/foundations/introduction/asking_for_help.md)
- A problem-solving lesson teaches Understand → Plan → Pseudocode → Divide and conquer before the first JS project — [problem_solving.md](https://github.com/TheOdinProject/curriculum/blob/main/foundations/javascript_basics/problem_solving.md)

**Criticisms (weakly sourced)**
- A curriculum issue reported that most external links in one lesson failed to load. A third-party review says the quality of external materials "can vary" and may be outdated — summarized by WebSearch over [TOP curriculum issues](https://github.com/TheOdinProject/curriculum/issues) and [clrn.org review](https://www.clrn.org/?p=71512). I could not fetch these pages myself, so treat them as low confidence.
- Dropout: no official completion or dropout rate exists. A 2021 Reddit thread (secondhand) says staff track attrition but did not share it. A MentorCruise blog asserts a high dropout rate from the "sink-or-swim" style without data, and estimates 6–12 months at 20–30 h/week — [r/learnprogramming thread](https://redlib.hbubli.cc/r/learnprogramming/comments/qtlqba/the_odin_project_is_phenomenal/hklk5pw/?context=3), [MentorCruise](https://mentorcruise.com/blog/the-odin-project-vs-freecodecamp-which-one-actually-gets-you-hired-31a00/). Not verified directly.
- A learner reported finishing Foundations in about 111 days and 440 hours — [HackerNoon (bn translation)](https://hackernoon.com/lang/bn/the-odin-project-my-111-day-experience-with-it) (via search snippet only)

### Inferences
- TOP's design puts curation and real-world practice (Git, a local Node/Jest setup, GitHub Pages) ahead of in-app checking. The only automated feedback is Jest in the exercise repos. Projects get community, not automated, feedback.
- The knowledge-check removal is directly relevant to the app's "concept" MCQs. TOP's checks were unanswerable link-lists, and the maintainers felt they implied mastery. Our MCQs with per-option explanations give real feedback, so they avoid the "link to answer" weakness. They should still be framed as practice, not as a mastery gate.
- Patterns worth borrowing:
  - The "why is this here" line for each assigned item
  - A cap of 7 overview items and 3–5 assignments
  - Descriptive headings, lint-enforced structure, and note-box variants (tip/critical)
  - Bugfix stubs with an `EDIT THIS LINE` pointer
  - Staged `test.skip` unlocking, and anti-hardcode tests (random inputs, spying on forbidden built-ins)
  - Projects that list "Gotchas" bugs to check for
  - Per-step "test with console.log before advancing"
  - Viewing others' solutions only after you finish
- What not to borrow:
  - Heavy reliance on external English links. It is a poor fit for a Russian app, where link rot and the language barrier compound.
  - Sink-or-swim project difficulty without in-app hints.
  - Discord-dependent feedback, which a small app cannot staff.

### Gaps
- I could not read theodinproject.com (FAQ, project submission UI, Discord review channel conventions) because the DNS was blocked. I did not see the full text of the issue #31390 comment.
- There is no reliable completion or dropout statistic.
- The "solutions branch" in the brief may describe an older layout of javascript-exercises. I did not check the history; the current layout uses `solution/` folders.

## 2. Pro Git (progit2) and the Russian translation

### Takeaway
Pro Git is a reference-style book. It runs from a conceptual model (snapshots, three states) to commands, uses heavy sequences of commit-graph diagrams, ends every chapter with a short prose "Summary", and has no exercises. A near-complete official Russian translation is published at git-scm.com/book/ru/v2.

### Cited findings
- Chapters, in order: Getting Started; Git Basics; Git Branching; Git on the Server; Distributed Git; GitHub; Git Tools; Customizing Git; Git and Other Systems; Git Internals; plus appendices A (Git in Other Environments), B (Embedding Git) and C (Git Commands) — [progit2 repo root ch*.asc](https://github.com/progit/progit2)
- Chapter 1 sections: About Version Control, A Short History, What is Git?, The Command Line, Installing, First-Time Setup, Getting Help. Chapter 2: Getting a Repository, Recording Changes, Viewing History, Undoing, Remotes, Tagging, Aliases — [ch01-getting-started.asc](https://github.com/progit/progit2/blob/main/ch01-getting-started.asc), [ch02-git-basics-chapter.asc](https://github.com/progit/progit2/blob/main/ch02-git-basics-chapter.asc)
- Every one of the 10 chapters ends with `=== Summary`. Example (ch3): "We've covered basic branching and merging… You should feel comfortable creating and switching to new branches… Next, we'll cover…" These are recap-and-preview, not questions — [ch03-git-branching.asc](https://github.com/progit/progit2/blob/main/ch03-git-branching.asc)
- Concept-first framing in "What is Git?":
  - The "Snapshots, Not Differences" subsection says Git "basically takes a picture of what all your files look like at that moment" and works like "a stream of snapshots… a mini filesystem".
  - "The Three States" covers modified, staged and committed.
  - Source: [what-is-git.asc](https://github.com/progit/progit2/blob/main/book/01-introduction/sections/what-is-git.asc)
- Branching is explained through pointers, each step with a diagram:
  - "A branch in Git is simply a lightweight movable pointer to one of these commits."
  - HEAD is "a pointer to the local branch you're currently on". The book notes this "is a lot different than the concept of HEAD in other VCSs".
  - Diagrams: head-to-master, head-to-testing, advance-testing, checkout-master.
  - The `git log --decorate` output `(HEAD -> master, testing)` ties the picture to real output.
  - Source: [nutshell.asc](https://github.com/progit/progit2/blob/main/book/03-git-branching/sections/nutshell.asc)
- Diagram density: nutshell.asc has 9 images, basic-branching-and-merging 8, rebasing 14, remote-branches 5. The repo ships about 300 image files, with SVG sources in `diagram-source` — [book/03-git-branching/sections](https://github.com/progit/progit2/tree/main/book/03-git-branching/sections), [images/](https://github.com/progit/progit2/tree/main/images)
- Command walkthroughs use `[source,console]` blocks with real output, e.g. 27 in recording-changes.asc and 16 in tagging.asc — [book/02-git-basics/sections](https://github.com/progit/progit2/tree/main/book/02-git-basics/sections)
- No exercises: a grep for "exercise", "try it" and "your turn" across chapters 1–3 returned nothing — [progit2 book/](https://github.com/progit/progit2/tree/main/book)
- License: Creative Commons ("open source under a Creative Commons license") — [README.asc](https://github.com/progit/progit2/blob/main/README.asc)
- Russian:
  - `progit/progit2-ru` is published at https://git-scm.com/book/ru/v2. Its status.json lists 100 files with an average of 99.3% translated (minimum 90%). The last commit was 2026-10-13.
  - Its README says the translation "профессиональные редакторы не просматривали" (was not reviewed by professional editors).
  - Terms used: "указатель", "снимок (snapshot)", "О ветвлении в двух словах", "Заключение" for Summary.
  - Sources: [progit2-ru README.asc](https://github.com/progit/progit2-ru/blob/master/README.asc), [status.json](https://github.com/progit/progit2-ru/blob/master/status.json), [nutshell.asc (ru)](https://github.com/progit/progit2-ru/blob/master/book/03-git-branching/sections/nutshell.asc)

### Inferences
- The model to borrow is the "picture sequence": one diagram per command showing pointer movement (commit, branch, checkout, merge) with the real terminal output beside it. This maps well onto the app's step-by-step walkthroughs and "trace" exercises (predict where HEAD/main point after the commands).
- Pro Git's analogies are light: "takes a picture", "mini filesystem", "pointer". It does not state where they break, which is a gap the app's "where it breaks" field fills. For example, "snapshot" breaks because Git deduplicates unchanged files by linking to the previous identical file.
- The Russian translation can be linked as "deep dive" reading for the Git module. The app should reuse its established Russian terms (указатель, снимок, индекс/область подготовленных файлов) for glossary consistency. I did not check the exact Russian term for "staging area".

### Gaps
- I did not verify the exact Russian rendering of "staging area" or "three states" in progit2-ru.
- I did not check whether Pro Git's diagrams are explicitly licensed for reuse beyond the book's CC license (CC BY-NC-SA 3.0 per my training knowledge, not verified this session).

## 3. GitHub Skills (interactive courses) and how practice is checked

### Takeaway
A GitHub Skills course is a template repository. The learner copies it, a GitHub Actions workflow opens an issue, and the learner works in a real repo. Each learner action (push, PR) triggers a step workflow that checks it, sometimes with keyphrase checks. The workflow then posts the next step's Markdown as an issue comment and enables the next step's workflow.

### Cited findings
- "Introduction to GitHub": "Get started using GitHub in less than an hour". It states "Who is this for", "What you'll learn", "What you'll build" (a profile README), "Prerequisites: None" and "How long". It has 4 steps: create a branch, commit a file, open a pull request, merge. Learners start via the "Copy Exercise" (template) button and then "refresh the page" after about 20 s — [README.md](https://github.com/skills/introduction-to-github/blob/main/README.md)
- Mechanics:
  - `0-start-exercise.yml` runs on push to main when not a template. It calls `skills/exercise-toolkit/.github/workflows/start-exercise.yml`, which creates the exercise issue, posts step 1 content and a "watching for progress" comment, then runs `gh workflow enable "Step 1"`.
  - Source: [0-start-exercise.yml](https://github.com/skills/introduction-to-github/blob/main/.github/workflows/0-start-exercise.yml)
- Step 2 check:
  - It is triggered by `push` to branch `my-first-branch` with `paths: PROFILE.md`. The trigger itself is the check.
  - It posts "step finished", then the step 3 content, then disables its own workflow and enables "Step 3".
  - Source: [2-commit-a-file.yml](https://github.com/skills/introduction-to-github/blob/main/.github/workflows/2-commit-a-file.yml)
- Step 3 check:
  - It runs on `pull_request` to main and replaces a comment with "checking work".
  - It uses `skills/action-keyphrase-checker@v1` to check the PR title and description, then posts a results table ("Pull Request title matches", …). On failure it reports the result instead of advancing.
  - Source: [3-open-a-pull-request.yml](https://github.com/skills/introduction-to-github/blob/main/.github/workflows/3-open-a-pull-request.yml)
- Step content style:
  - The step opens with an emoji celebration ("_You created a branch! :tada:_") and a bold term definition with a docs link ("**What is a commit?**").
  - It continues with an "Activity" section of numbered UI steps with screenshots and exact text to type (`Add PROFILE.md`), ending with "Mona should already be busy checking your work".
  - A collapsible "Having trouble? 🤷" lists the checks to make.
  - Source: [steps/2-commit-a-file.md](https://github.com/skills/introduction-to-github/blob/main/.github/steps/2-commit-a-file.md)
- There is a final `x-review.md` recap step — [.github/steps](https://github.com/skills/introduction-to-github/tree/main/.github/steps)

### Inferences
- Borrow the per-step structure: a celebration of the last step, a one-paragraph definition plus a docs link, numbered actions with exact inputs, a collapsible "Having trouble?" listing what the checker looks at, and automatic progression on success. It maps well onto the app's exercise feedback.
- Its checking is coarse: event plus path or keyphrase, not semantic. The app's test-based checks are stronger. "What the checker looks at" should still be visible to learners, as in "Having trouble?".
- It requires a GitHub account and Actions minutes, so it can only be an external link for a PWA. It is not embeddable.

### Gaps
- I did not enumerate the full catalog of skills.github.com courses (the gh API was blocked for that org). I did not read the exercise-toolkit templates themselves.

## 4. LearnGitBranching (learngitbranching.js.org)

### Takeaway
LearnGitBranching is a client-side visual sandbox. Levels define a start tree, a goal tree and a reference solution. A level is solved when the learner's commit tree matches the goal tree, not when they type specific commands. It has Russian strings.

### Cited findings
- It is browser-only JavaScript with no backend and an MIT license. It has a sandbox mode with `undo` and `reset`, a `levels` command, level tabs per concept, "git golf" (it counts commands against the reference solution), and `build level` / `import level` for sharing levels as JSON — [README](https://github.com/pcottle/learnGitBranching)
- Level sequences:
  - intro: commits, branching, merging, rebasing
  - rampup: detachedHead, relativeRefs, relativeRefs2, reversingChanges
  - move: cherryPick, interactiveRebase, workingDir/staging, workingDir/restore
  - mixed: and so on
  - plus `advanced` and `remote` folders
  - Source: [src/levels/index.js](https://github.com/pcottle/learnGitBranching/blob/main/src/levels/index.js)
- Level format, e.g. intro/commits:
  - `goalTreeString` (JSON of the target tree), `solutionCommand: "git commit;git commit"`, a localized `hint`, and `startDialog`.
  - It includes `ru_RU` strings, e.g. "Знакомство с Git Commit" and hint "Попробуй дважды выполнить команду 'git commit' ;)".
  - Source: [src/levels/intro/commits.js](https://github.com/pcottle/learnGitBranching/blob/main/src/levels/intro/commits.js)
- Completion is checked by `TreeCompare.dispatchFromLevel(this.level, current)` comparing the current tree to the goal, after which `levelSolved()` runs — [src/js/level/index.js](https://github.com/pcottle/learnGitBranching/blob/main/src/js/level/index.js)

### Inferences
- "Match the goal state" checking lets learners take any valid path. That is a good model for the app's trace and playground Git tasks: show the start and goal graphs and accept any command sequence that reaches the goal.
- Since the app links to LGB, it can point to specific levels by concept (intro → rampup) after the matching lesson, instead of rebuilding a Git simulator.

### Gaps
- I did not verify how complete the Russian locale is across all levels (only intro/commits was checked), or the exact URL format for deep-linking a level.
