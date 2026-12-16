# MDN Learn web development (+ MDN Curriculum) and web.dev Learn courses: lesson anatomy, presentation, practice

Method note: MDN facts come from the `mdn/content` repo, a shallow clone at commit e410d71 (15 Dec 2026), and the `mdn/curriculum` repo (last commit 11 Dec 2026). web.dev facts come from the archived `GoogleChrome/web.dev` repo, whose last commit is 29 Oct 2023. developer.mozilla.org and web.dev could not be fetched directly: the proxy and auto-mode blocked them. So statements about the *current live* web.dev pages (Learn JavaScript, Learn Performance, and anything after Oct 2023) rely only on search snippets. Word counts are my own rough measurements: prose only, with fenced code blocks and macros removed.

Abbreviations used for sources:
- MDN-src = https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/
- WD-src = https://github.com/GoogleChrome/web.dev/blob/main/src/site/content/en/learn/

---

## 1. Lesson anatomy (block order, length)

### Takeaway
**MDN.** Each lesson follows a fixed order:
1. Previous/Menu/Next nav macro.
2. A 1–2 sentence intro.
3. A table with **Prerequisites** and **Learning outcomes** (bulleted).
4. H2 sections, each with prose, then a code block, then an embedded live sample.
5. Inline "reader exercises", with solutions hidden in `<details>`.
6. A very short **Summary**, which points to the next page.
7. Nav again.

Since August 2025 a mandatory **"Test your skills"** page follows most lessons in the linear flow. A **"Challenge"** mini-project comes every 3–8 lessons. Lessons are long: about 2,500–3,900 prose words, plus 25–35 code blocks.

**web.dev.** Lessons have no prerequisites or outcomes box. They open straight into an example or scenario, then H2 sections with many CodePen embeds and "Aside" callouts. They end with an **Assessment** quiz widget and a Resources list. Lessons are shorter, about 700–1,800 prose words.

### Cited Findings — MDN
- The Variables lesson starts with `{{PreviousMenuNext(... "What_went_wrong", "Test_your_skills/Variables", "Scripting")}}`. A one-paragraph intro follows, then an HTML table with rows "Prerequisites:" and "Learning outcomes:". The outcomes are 6 bullets, e.g. "Declaring variables with `let`…", "Variable naming best practices". — [MDN-src core/scripting/variables/index.md](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/core/scripting/variables/index.md)
- Section sequence in Variables:
  - Tools you need
  - What is a variable? (Variable example / Without a variable, each with EmbedLiveSample)
  - Declaring
  - Initializing
  - A note about var
  - Updating (+ naming rules aside)
  - Variable types (Numbers/Strings/Booleans/Arrays/Objects)
  - Dynamic typing
  - Constants
  - When to use const vs let
  - Summary

  The page has 68 code-fence markers, i.e. about 34 code blocks. — [same file](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/core/scripting/variables/index.md)
- The Summary is minimal: "By now you should know a reasonable amount about JavaScript variables… In the next article, we'll give you some tests that you can use to check how well you've understood and retained this information." It is not a recap of key points. — [same file](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/core/scripting/variables/index.md)
- Measured prose length (code excluded):

  | Lesson | Prose words | Code blocks |
  |---|---|---|
  | Variables | ~2,500 | ~34 |
  | Box model | ~2,900 | ~24 (11 live samples) |
  | Creating links | ~3,900 | ~25 |
  | Conditionals | ~2,900 | ~32 |

  — [variables](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/core/scripting/variables/index.md), [box_model](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/core/styling_basics/box_model/index.md), [creating_links](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/core/structuring_content/creating_links/index.md), [conditionals](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/core/scripting/conditionals/index.md)
- Navigation chain example: Variables → Test your skills: Variables → Math. Conditionals' "previous" link is the Silly story generator Challenge. So TYS pages and Challenges sit inline in the prev/next chain. — [variables](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/core/scripting/variables/index.md), [conditionals](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/core/scripting/conditionals/index.md)
- Module landing pages (e.g. "Dynamic scripting with JavaScript") contain:
  - a Prerequisites section;
  - a note suggesting CodePen/JSFiddle if you can't create files;
  - an annotated "Tutorials and challenges" list, with Challenges flagged by `<sup>Challenge</sup>`.

  JS Core has 3 challenges among about 20 lessons: Silly story generator after Arrays, Image gallery after Events, House data UI after JSON. — [MDN-src core/scripting/index.md](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/core/scripting/index.md)
- Page types in front matter: `learn-module` (landing), `learn-module-chapter` (lesson), and `learn-module-assessment` (both TYS pages and Challenges). 58 assessment pages exist across about 326 Learn pages. 16 of them are Core Challenges, e.g. marking_up_a_letter, planet_data_table, fixing_blog_styles, mobile-first_challenge, image_gallery, house_data_ui. — [MDN-src tree](https://github.com/mdn/content/tree/main/files/en-us/learn_web_development/core) (my grep)
- Section structure (Dec 2024 onward): Getting started, Core, Extensions. Getting started covers environment_setup, soft_skills, web_standards and your_first_website. Core covers structuring_content, styling_basics, text_styling, css_layout, scripting, accessibility, design_for_developers, version_control and frameworks_libraries (React). — [MDN-src index](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/index.md), [tree](https://github.com/mdn/content/tree/main/files/en-us/learn_web_development)
- Writing guidelines say "We don't have a strict template for each page". Pages should be written "in a way that leads readers by the hand, through a combination of step-by-step sections and 'Try it out' sections", using a `> [!CALLOUT] **Try it out**` block. — [MDN writing guidelines: Learning content](https://github.com/mdn/content/blob/main/files/en-us/mdn/writing_guidelines/learning_content/index.md)
- **Discrepancy:** despite that guideline, a grep finds the phrase "Try it out" in only 3 Learn files (all in Extensions), and none in Core lessons. Core reader exercises instead use plain H2 headings such as "Implementing a basic calendar". — my grep of [MDN-src](https://github.com/mdn/content/tree/main/files/en-us/learn_web_development)
- Guideline on density: Learn content "is less dense and gentler in its approach… Learn content can omit details to provide a more comfortable learning experience". — [Learning content guidelines](https://github.com/mdn/content/blob/main/files/en-us/mdn/writing_guidelines/learning_content/index.md)
- Guideline on stable learning outcomes: the outcomes at the top "together provide a structured curriculum". Outcomes and content must stay in sync, and changes are logged in a changelog for educators. — [same](https://github.com/mdn/content/blob/main/files/en-us/mdn/writing_guidelines/learning_content/index.md)

### Cited Findings — web.dev
- The Box Model lesson front matter contains:
  - title;
  - a 2-line `description` ("Everything displayed by CSS is a box…");
  - an `audio` block linking the matching CSS Podcast episode;
  - authors and date.

  The body opens directly with a concrete HTML + CSS snippet ("Say you have this bit of HTML…"). It has no prerequisites or outcomes box. — [WD-src css/box-model/index.md](https://github.com/GoogleChrome/web.dev/blob/main/src/site/content/en/learn/css/box-model/index.md)
- Box Model sections: Content and sizing → The areas of the box model → A useful analogy → Debugging the box model (video) → Controlling the box model → `{% Assessment 'box-model' %}` → Resources. About 1,700 prose words. — [same](https://github.com/GoogleChrome/web.dev/blob/main/src/site/content/en/learn/css/box-model/index.md)
- Other measured lessons:

  | Lesson | Prose words | Notes |
  |---|---|---|
  | Learn Accessibility "Color and contrast" | ~1,060 | ~10 CodePens, ends with Assessment |
  | Learn PWA "Service workers" | ~710 | Glitch embeds, "gotchas"/"warning" asides, no quiz |
  | Learn Forms "Autofill" | ~1,000 | ends with Assessment + Resources |
  | Learn HTML "Forms" | ~3,400 | the longest I sampled |

  — [color-contrast](https://github.com/GoogleChrome/web.dev/blob/main/src/site/content/en/learn/accessibility/color-contrast/index.md), [pwa/service-workers](https://github.com/GoogleChrome/web.dev/blob/main/src/site/content/en/learn/pwa/service-workers/index.md), [forms/autofill](https://github.com/GoogleChrome/web.dev/blob/main/src/site/content/en/learn/forms/autofill/index.md), [html/forms](https://github.com/GoogleChrome/web.dev/blob/main/src/site/content/en/learn/html/forms/index.md)
- Course landing pages share a template:
  - "Welcome to Learn X!";
  - audience ("created for beginner and advanced… developers alike");
  - two usage modes ("go through the series from start to finish… or use it as a reference");
  - an auto-generated module list;
  - a "Let's get started" link.

  Learn Accessibility adds: "This is not a complete reference… Each section will have a short assessment to help people confirm their understanding", plus a link to a course glossary. — [WD-src css/index.md](https://github.com/GoogleChrome/web.dev/blob/main/src/site/content/en/learn/css/index.md), [accessibility/index.md](https://github.com/GoogleChrome/web.dev/blob/main/src/site/content/en/learn/accessibility/index.md)
- Courses end with a "Conclusion and next steps" page listing external resources, e.g. WAI, WCAG, MDN and Deque. The page has no final exam. — [accessibility/conclusion](https://github.com/GoogleChrome/web.dev/blob/main/src/site/content/en/learn/accessibility/conclusion/index.md), [css/conclusion](https://github.com/GoogleChrome/web.dev/blob/main/src/site/content/en/learn/css/conclusion/index.md)
- Module counts in the archived repo:

  | Course | Modules |
  |---|---|
  | HTML | 21 |
  | CSS | 29 |
  | Accessibility | 20 |
  | Forms | 23 |
  | PWA | 24 |
  | Images | 16 |
  | Design | 16 |
  | Privacy | 5 |

  Learn JavaScript and Learn Performance are **not** in the archived repo; they postdate the migration. — [WD-src learn/](https://github.com/GoogleChrome/web.dev/tree/main/src/site/content/en/learn)
- The repo README says: "This site is migrated to a new platform and this repository is available in a read-only mode." — [web.dev README](https://github.com/GoogleChrome/web.dev/blob/main/README.md)
- Learn JavaScript was written by Mat Marquis. It is billed as "a deep dive into modern JavaScript" and "can be used as both a sequential learning path and an on-demand reference". Chapters: Introduction, Data types and structures, Comparison operators, Control flow, Functions, Objects, Collections, Classes, Appendix. — [web.dev blog: Introducing Learn JavaScript](https://web.dev/blog/introducing-learn-javascript) (via search snippet; launch date not verified, ~2023–2024)
- Learn Performance launched as an incomplete initial version, with more modules promised. It was written chiefly by Kevin Farrugia; Jeremy Wagner wrote some modules and edited the course. It is aimed at beginners in performance, who are advised to read front to back. Initial modules cover:
  - the critical rendering path;
  - image optimization;
  - video;
  - web fonts;
  - code-splitting;
  - web workers.

  — [web.dev blog: Introducing Learn Performance](https://web.dev/blog/introducing-learn-performance) (search snippet)

### Inferences
- MDN uses an explicit objectives-first design ("learning outcomes" box, reused as curriculum items). web.dev uses a hook-first design (a concrete code snippet or real site in the first lines).
- MDN lessons run about 2–4× longer than web.dev lessons. Both are much longer than a typical mobile micro-lesson. For a phone PWA, a lesson closer to web.dev's ~1,000 words, split into steps, is the realistic upper bound.

### Gaps
- I could not view current live web.dev pages (post-migration DevSite). Whether Learn JavaScript and Learn Performance lessons embed quizzes is **unverified**. A search for "Check your understanding" on web.dev returned only index pages, and that exact heading phrase was not found for web.dev.
- I could not verify whether MDN's live rendering differs from the markdown, e.g. how the outcomes table is styled.

---

## 2. Presentation: tone, analogies, examples, live code, diagrams

### Takeaway
**MDN** is conversational and second-person ("we", "you"), with occasional analogies: variables as "little cardboard boxes" with an illustration. It relies heavily on **EmbedLiveSample** live outputs, and every code block has a **"Play"** button that opens it in the **MDN Playground**. Some pages also embed Scrimba video "scrims".

**web.dev** is also conversational. It uses dedicated "A useful analogy" sections with photos (box model = picture frames), plus CodePen embeds (CSS/HTML/A11y/Forms), Glitch embeds (PWA), videos, the companion CSS Podcast audio, and typed "Aside" callouts (note/warning/gotchas/key-term). Neither course states where its analogy breaks down. MDN comes closest, with a note that extends the box analogy to undefined vs. non-existent.

### Cited Findings — MDN
- Analogy: "Variables aren't the values themselves; they are containers for values. You can think of them being like little cardboard boxes that you can store things in", with an image of 3 boxes holding "Bob", true and 35. A later note reuses the analogy: "not existing would mean there's no box… No value defined would mean that there is a box, but it has no value inside it." — [MDN-src variables](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/core/scripting/variables/index.md)
- The live-sample mechanism: a code block tagged e.g. ` ```html hidden live-sample___conditionals-1 ` is rendered by `{{EmbedLiveSample("conditionals-1", "100%", 550)}}`. Hidden blocks carry boilerplate CSS/HTML so the learner sees only the relevant code. — [MDN-src conditionals](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/core/scripting/conditionals/index.md)
- The Box model lesson embeds 11 live samples, one per concept (block, inline, box-models, margin, margin-collapse, border, padding, inline-box-model, inline-block…). — [MDN-src box_model](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/core/styling_basics/box_model/index.md)
- August 2025 changelog: "all of the old interactive editors have been replaced with live sample exercises that make use of the MDN Playground… The reader exercises in the tutorials have also been modernized, to replace old code editors and make language consistent." — [MDN-src changelog](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/changelog/index.md)
- The Learn landing page explains the workflow: "press the 'Play' button in one of the code blocks to open the example in the MDN Playground… If you make a mistake, you can clear your work using the Reset button". CodePen/JSFiddle remain an option ("copy the code from the MDN Playground"). Full example code is in the `mdn/learning-area` GitHub repo. — [MDN-src index](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/index.md)
- "Tools you need" sections tell the reader to type code into the browser JS console. — [variables](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/core/scripting/variables/index.md)
- Scrimba embeds (`<mdn-scrim-inline>`) appear in 11 Learn files. They are labelled "MDN learning partner". The guidelines justify them as "multimedia learning experiences (videos, slideshows, other interactive content) that MDN content teams don't have the resources to produce" and also as affiliate revenue. They require "a free option is available beside anything that is paywalled." — [Learning content guidelines](https://github.com/mdn/content/blob/main/files/en-us/mdn/writing_guidelines/learning_content/index.md); my grep of [MDN-src](https://github.com/mdn/content/tree/main/files/en-us/learn_web_development)

### Cited Findings — web.dev
- The Box Model has a dedicated "## A useful analogy" section introduced as "let's recap what you've learned with an analogy". It shows a photo of three frames, followed by a mapping list:
  - content = artwork;
  - padding = white matte;
  - border = frame;
  - margin = space between frames;
  - shadow occupies the margin space.

  The analogy comes *after* the technical explanation, as a recap. — [WD-src css/box-model](https://github.com/GoogleChrome/web.dev/blob/main/src/site/content/en/learn/css/box-model/index.md)
- Embed counts by course in the archived repo:

  | Course | CodePen embeds | Glitch embeds |
  |---|---|---|
  | CSS | 302 | 0 |
  | Design | 56 | 0 |
  | Forms | 50 | 1 |
  | HTML | 48 | 0 |
  | Accessibility | 39 | 0 |
  | PWA | 0 | 19 |

  — my grep of [WD-src learn/](https://github.com/GoogleChrome/web.dev/tree/main/src/site/content/en/learn)
- Glitch ended project hosting on 8 July 2025 (announced 22 May 2025). So PWA lessons that relied on `{% Glitch %}` embeds lost their live demos unless they were migrated. That they were broken or migrated is not verified on the live site. — [Glitch blog: Changes are coming](https://blog.glitch.com/post/changes-are-coming-to-glitch/), [The Register](https://www.theregister.com/2025/05/23/glitch_app_hosting_gone)
- Learn CSS lessons each have a companion CSS Podcast episode in front matter. The course intro says "there is an accompanying podcast episode for each topic as another way to learn". — [WD-src css/index.md](https://github.com/GoogleChrome/web.dev/blob/main/src/site/content/en/learn/css/index.md)
- `{% Aside 'key-term' %}` definition callouts exist but are rare (5 occurrences across all courses). — my grep of [WD-src learn/](https://github.com/GoogleChrome/web.dev/tree/main/src/site/content/en/learn)
- Learn Accessibility has a separate glossary page that lessons link to. — [accessibility/index.md](https://github.com/GoogleChrome/web.dev/blob/main/src/site/content/en/learn/accessibility/index.md), [accessibility/glossary](https://github.com/GoogleChrome/web.dev/tree/main/src/site/content/en/learn/accessibility/glossary)
- Learn HTML uses one running example site across modules: "MachineLearningWorkshop.com (MLW)", originally an April-fools joke site. It appears in 11 HTML lessons, e.g. "To create the MachineLearningWorkshop.com (MLW) site, start by including the components…". — [WD-src html/document-structure](https://github.com/GoogleChrome/web.dev/blob/main/src/site/content/en/learn/html/document-structure/index.md), [html/forms](https://github.com/GoogleChrome/web.dev/blob/main/src/site/content/en/learn/html/forms/index.md)
- Tone example (Learn HTML Forms): "Most sites and applications include a web form. Joke sites… may not have a form, but even MachineLearningWorkshop.com… has a form, albeit a fake one." — [html/forms](https://github.com/GoogleChrome/web.dev/blob/main/src/site/content/en/learn/html/forms/index.md)

### Inferences
- Both use analogies sparingly and never with an explicit "limits of the analogy" field. Our mandatory "where it breaks" field goes beyond both. MDN's undefined-vs-non-existent note is a natural precedent.
- Third-party sandboxes are a fragility risk: web.dev depended on Glitch, and MDN's earlier editors were replaced. A self-hosted in-app runner, as MDN did with its Playground, is the robust choice.

### Gaps
- I did not check the live MDN Playground UI, e.g. whether a console panel exists.
- I did not inventory diagrams systematically: how many SVG or PNG diagrams per lesson.

---

## 3. Exercises: "Test your skills", Challenges, web.dev Assessments, checking and solutions

### Takeaway
**MDN exercises are self-checked, never auto-graded.** A task shows:
1. the starting state (live sample);
2. the starting code, with "Don't edit the code above/below here!" fences;
3. the expected finished output (a second live sample);
4. a solution hidden in `<details>`.

Learners edit in the MDN Playground and compare visually. TYS pages have 2–3 small tasks; some open with a Scrimba interactive challenge. Task types include "write a line" and "fix two bugs". Challenges are larger briefs with Starting point → Project brief → Hints and tips → Example (finished live sample + hidden solution). Help comes from community channels.

**web.dev Assessments are auto-checked quiz widgets.** They contain multiple-choice items (single or multi-select) where **every option has a rationale**, plus rare "think-and-check" open questions with a model answer. Feedback flags the selected options Correct/Incorrect and shows their rationale. Learners retry until correct ("Recheck"), then go "Next". There are no coding exercises.

### Cited Findings — MDN "Test your skills"
- Page intro: "The aim of this skill test is to help you assess whether you've understood our … Variables article." A note follows: "To get help, read our Test your skills usage guide. You can also reach out to us using one of our communication channels." — [MDN-src test_your_skills/variables](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/core/scripting/test_your_skills/variables/index.md)
- The "Interactive challenge" section embeds a Scrimba scrim: "complete the task on the timeline (the little ghost icon)… When you are done, you can resume watching the scrim to check how the teacher's solution matches up with yours". — [same](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/core/scripting/test_your_skills/variables/index.md)
- **Task "Variables 1"** (modify) asks: "add a new line to correct the value stored in the existing `myName` variable to your own name". The structure is:
  1. "The starting point of the task looks like this:" with a live sample;
  2. "Here's the underlying code" with `// Don't edit the code above here!` / `// Add your code here` / `// Don't edit the code below here!`;
  3. "The updated output should look like this:" with a live sample of the finished state;
  4. `<details><summary>Click here to show the solution</summary>`.

  — [same](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/core/scripting/test_your_skills/variables/index.md)
- **Task "Variables 2"** is a bugfix: "existing code, which has two errors present in it". The errors are `const` reassigned and `"42"` as a string, so `myAge + 20` concatenates. The solution comments explain each fix: "Turn the const into a let…", "myAge needs to have a number datatype". — [same](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/core/scripting/test_your_skills/variables/index.md)
- A "See also" link at the bottom points to an extra Scrimba practice ("Practice time - Part 3: let and const"), labelled as a partner link. — [same](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/core/scripting/test_your_skills/variables/index.md)
- JS Core TYS pages: variables, math, strings, arrays, conditionals, loops, functions, events, object_basics, json. — [MDN-src test_your_skills dir](https://github.com/mdn/content/tree/main/files/en-us/learn_web_development/core/scripting/test_your_skills)
- Landing-page description of the two types:
  - "'Test your skills' articles occur more frequently, and test your knowledge of a single isolated feature";
  - "'Challenges' occur less frequently, and test your ability to use several features together to create a complete website or program".

  Solutions: "If you get really stuck, you can (usually) view the solution at the bottom of each question section, or reach out for help." Some tasks use downloadable starter files instead of in-page code. — [MDN-src index](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/index.md)
- **Change (Aug 2025):** TYS articles "now appear in the sidebar and in the previous/next links. They are now mandatory articles in the flow, rather than optional resources." Repetitive boilerplate was "consolidated into a single Test your skills help section". — [MDN-src changelog](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/changelog/index.md)
- **In-lesson reader exercise** (Conditionals, "Implementing a basic calendar"):
  - numbered steps ("Click 'Play'… Write a conditional statement… just below the `// ADD CONDITIONAL HERE` comment");
  - "Hints" ("use logical OR to group multiple months… Think about which number of days is the most common, and use that as a default value");
  - Reset advice;
  - a hidden solution in `<details>`.

  — [MDN-src conditionals](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/core/scripting/conditionals/index.md)
- No MCQ or quiz format exists in MDN Learn. A grep for "quiz"/"multiple choice" finds only incidental mentions, in a forms example and in how_the_web_works. — my grep of [MDN-src](https://github.com/mdn/content/tree/main/files/en-us/learn_web_development)

### Cited Findings — MDN Challenges
- The Silly story generator (page-type `learn-module-assessment`) has these sections: intro ("test your knowledge of variables, math, strings, and arrays. Have fun!") → "Starting point" (click Play, open in Playground) → "Project brief" (subsections per function to complete) → "Hints and tips" (e.g. "You don't need to edit the HTML and CSS", a `Math.round()` link, "use the `replace()` method, or some other solution") → "Example" (finished live sample + `<details>` solution). — [MDN-src silly_story_generator](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/core/scripting/silly_story_generator/index.md)
- The same skeleton (Starting point / Project brief / Hints and tips / Example) is used by fixing_blog_styles and forms_challenge. — [fixing_blog_styles](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/core/styling_basics/fixing_blog_styles/index.md), [forms_challenge](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/core/structuring_content/forms_challenge/index.md)
- The guidelines admit challenges "are currently written in a few different styles". — [Learning content guidelines](https://github.com/mdn/content/blob/main/files/en-us/mdn/writing_guidelines/learning_content/index.md)
- No automated marking: the solution is self-revealed. Educators are told to add "your own skill tests/assessments… a combination of exam-based theory testing, and practical real-world projects". — [MDN-src educators](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/educators/index.md)

### Cited Findings — web.dev Assessments
- Data format: a `*.assess.yml` per lesson with `setLeader` ("Test your knowledge of box model size impacting properties") and `questions:`. Each question has:
  - `type: multiple-choice`;
  - an optional `stimulus` (e.g. a CSS snippet);
  - `stem` ("How wide do you think `.my-box` will be?");
  - `cardinality`;
  - `correctAnswers`;
  - `options`, each with `content` and a `rationale`.

  A wrong option's rationale says when it *would* be right: "`200px` would be correct if the box had `box-sizing: border-box`". — [WD-src css/box-model/box-model.assess.yml](https://github.com/GoogleChrome/web.dev/blob/main/src/site/content/en/learn/css/box-model/box-model.assess.yml)
- Archive-wide question counts: about 226 multiple-choice questions and 1 "think-and-check" question across 100 assess files. Cardinality: about 173 single-answer, about 42 "1+", and a few "2", "2+", "3" or "3+". — my grep of [WD-src learn/](https://github.com/GoogleChrome/web.dev/tree/main/src/site/content/en/learn)
- "think-and-check" example: an image stimulus, "What would be the steps to render a background like this against its content?", and a model answer in `rationale` (numbered steps: `background-clip: text`, etc.). This is self-assessed. — [WD-src css/backgrounds/backgrounds.assess.yml](https://github.com/GoogleChrome/web.dev/blob/main/src/site/content/en/learn/css/backgrounds/backgrounds.assess.yml)
- Lessons with an Assessment, by course:

  | Course | Lessons with Assessment |
  |---|---|
  | HTML | 20 of 21 |
  | CSS | 28 of 29 |
  | Accessibility | 15 of 20 |
  | Forms | 15 of 23 |
  | Design | 14 of 16 |
  | PWA | 0 |
  | Images | 0 |
  | Privacy | 0 |

  — my grep of [WD-src learn/](https://github.com/GoogleChrome/web.dev/tree/main/src/site/content/en/learn)
- Widget behaviour (from the component source):
  - the CTA is "Check", disabled while unanswered;
  - on a wrong answer it becomes "Recheck";
  - on a correct answer it becomes "Next", or "Reset quiz" on the last question;
  - each option renders a "Correct"/"Incorrect" flag plus its rationale.

  — [AssessmentQuestion/index.js](https://github.com/GoogleChrome/web.dev/blob/main/src/lib/components/AssessmentQuestion/index.js), [ResponseMultipleChoice/index.js](https://github.com/GoogleChrome/web.dev/blob/main/src/lib/components/ResponseMultipleChoice/index.js)
- When an answer is incorrect, submitted options (right and wrong) are marked `data-submitted` and disabled. Wrong ones are deselected and the rest re-enabled, so learners narrow down by elimination until correct. Once max selections is reached, unselected options are disabled.
- Code comment on scoring: "This considers responses that include all correct options AND some incorrect options as correct — because it's not clear what else we'd do". — [BaseResponseElement/index.js](https://github.com/GoogleChrome/web.dev/blob/main/src/lib/components/BaseResponseElement/index.js)
- The Learn Accessibility intro frames assessments as confirmation: "Each section will have a short assessment to help people confirm their understanding." — [accessibility/index.md](https://github.com/GoogleChrome/web.dev/blob/main/src/site/content/en/learn/accessibility/index.md)

### Inferences
- MDN's TYS matches our "code"/"bugfix" types, but without automated tests: "compare your output with the target output" is the oracle. Our tests-to-pass approach is stricter. MDN's "Don't edit above/below" fences and the start/target live-sample pair are worth copying in UI form.
- web.dev's per-option `rationale` is the direct precedent for our "concept (MCQ with per-option explanation)". Their rule of explaining when a distractor *would* be correct is a good authoring pattern.
- web.dev's retry-until-correct loop lets learners brute-force. With 3–4 options there is little penalty for guessing. Its scoring also accepts "all correct + some incorrect" as correct, which is a known weakness to avoid.
- Neither source has trace tables, Parsons problems or code-review exercises. Those types are our differentiation.

### Gaps
- No public data on completion rates or efficacy for either format.
- Whether current live web.dev pages (post-2023 platform) still use the same Assessment component is unverified.

---

## 4. Practice/projects integration and reinforcement (spaced review)

### Takeaway
**MDN** integrates practice at three levels:
1. inline reader exercises inside lessons;
2. a mandatory TYS page after most lessons (since Aug 2025);
3. module-level Challenges (mini-projects every ~3–8 lessons) that combine several features.

Plus a "Your first website" guided project in Getting started. Its only reinforcement mechanism is cumulative challenges, which reuse earlier topics. There is **no spaced repetition, no progress tracking and no review scheduling** in the content.

**web.dev** has an end-of-lesson quiz only. It has no projects, except a running example site in Learn HTML and Glitch demo apps in Learn PWA. It has no spaced review either.

### Cited Findings
- MDN Challenges explicitly re-test earlier material:
  - Silly story generator: "test your knowledge of variables, math, strings, and arrays";
  - Image gallery: "loops, functions, conditionals and events";
  - House data UI: fetching JSON, filtering and rendering.

  — [MDN-src core/scripting/index.md](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/core/scripting/index.md)
- MDN's Debugging JavaScript lesson explicitly revisits an earlier topic: "we will return to the subject of debugging JavaScript (which we first looked at in What went wrong?)". This is a deliberate spiral, not scheduled review. — [same](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/core/scripting/index.md)
- The JS module's early "A first splash" is a fully practical "Guess the number" build, followed by "What went wrong?" troubleshooting the same game. This is a project-first-then-theory ordering. — [same](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/core/scripting/index.md)
- Getting started → your_first_website has subpages: what_will_your_website_look_like, creating_the_content, styling_the_content, adding_interactivity, publishing_your_website. — [MDN-src getting_started/your_first_website](https://github.com/mdn/content/tree/main/files/en-us/learn_web_development/getting_started/your_first_website)
- Educators are advised to give "regular assessments", combine "exam-based theory testing, and practical real-world projects", and to provide "a repository containing their project work that can be published as a portfolio". — [MDN-src educators](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/educators/index.md)
- Curriculum soft-skills advice to educators: set marking schemes so learners "can still get a reasonable number of marks even if you didn't get the correct result provided the process is well documented", and run retrospectives. — [mdn/curriculum 2-getting-started/1-soft-skills.md](https://github.com/mdn/curriculum/blob/main/curriculum/2-getting-started/1-soft-skills.md)
- web.dev courses are explicitly dual-use ("start to finish… or use it as a reference"). This works against a strict linear practice sequence. — [WD-src css/index.md](https://github.com/GoogleChrome/web.dev/blob/main/src/site/content/en/learn/css/index.md)

### Inferences
- Neither resource does retrieval practice beyond the immediate post-lesson check. A small app can beat both cheaply by resurfacing earlier quiz and trace items (spaced review), because neither platform tracks the learner.
- MDN's ratio of one mandatory skill test per lesson plus one cumulative challenge per 3–8 lessons is a reasonable cadence template.

### Gaps
- I found no evidence of any spaced-review feature in either. This is absence of evidence from the content source, not from the UI.

---

## 5. MDN Curriculum: structure, outcomes, soft skills, Scrimba

### Takeaway
The MDN Curriculum launched in early 2024. It came out of 2023 research with students, new developers, hiring managers and educators. It is a list of modules and topics, each with **"Learning outcomes" bullets and "Resources" links**, split into:
- Getting started (soft skills, environment);
- Core (9 modules);
- Extensions.

In **December 2024 it was merged into Learn web development**: Learn was rearranged to the curriculum pathway, and outcomes were added to the top of each article. The curriculum pages remain as an educator summary, plus a PDF. Scrimba's Frontend Developer Path is the paid "learning partner" complement, reviewed by MDN for conformance, with scrims embedded in some TYS pages.

### Cited Findings
- Research basis: "a research project conducted by the MDN team in early 2023… students, new web developers, technical hiring managers, and web education professionals". Findings:
  - "Students expect more structured guidance on what topics to learn and when";
  - all groups cited a lack of "soft skills (like teamwork, research, and critical thinking) and knowledge of best practices (such as accessibility and privacy)".

  — [mdn/curriculum README](https://github.com/mdn/curriculum/blob/main/README.md)
- Hiring-manager gaps listed on the About page:
  - "Too much of a focus on using frameworks… lack of understanding of the underlying technologies";
  - lack of semantics, accessibility and responsive design;
  - gaps in how browsers work;
  - "Limited problem-solving, teamwork, research, and other vital soft skills".

  — [MDN-src about](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/about/index.md)
- The Learning Area "averages around 10% of MDN page views". — [mdn/curriculum README](https://github.com/mdn/curriculum/blob/main/README.md)
- Core modules:
  1. Web standards model
  2. Semantic HTML
  3. CSS fundamentals
  4. CSS text styling
  5. CSS layout
  6. JavaScript fundamentals (6.1 Variables … 6.15 Debugging)
  7. Accessibility
  8. Version control (Git/GitHub)
  9. Design for developers

  Plus Extensions, e.g. CSS transforms and animation. — [mdn/curriculum TOC.md](https://github.com/mdn/curriculum/blob/main/TOC.md)
- Per-topic format: "Learning outcomes:" bullets, e.g. 6.2 Math: "Basic number operations…", "Understand that numbers are not numbers if they are defined as strings…", "Converting strings to numbers with `Number()`". Then "Resources:" links to the Learn article and the MDN guide. — [mdn/curriculum 3-core/6-javascript-fundamentals.md](https://github.com/mdn/curriculum/blob/main/curriculum/3-core/6-javascript-fundamentals.md)
- Soft skills module topics: 1.1 Constant learning mindset, 1.2 Open to embracing failure, 1.3 Effective research (consult docs first, search effectively, check article dates for obsolete techniques), and more. In Learn the soft skills become Getting started → soft_skills articles: research_and_learning, collaboration_and_teamwork, workflows_and_processes, finding_a_job. — [mdn/curriculum soft skills](https://github.com/mdn/curriculum/blob/main/curriculum/2-getting-started/1-soft-skills.md), [MDN-src getting_started/soft_skills](https://github.com/mdn/content/tree/main/files/en-us/learn_web_development/getting_started/soft_skills)
- The `mdn/curriculum` repo's LAST_MAJOR_REVIEW.txt reads "2024-02-01". The repo is still committed to (Dec 2026). — [mdn/curriculum](https://github.com/mdn/curriculum)
- Merge: "In December 2024… the MDN Curriculum has been merged into Learn web development… rearranged to follow the same learning pathway structure as the Curriculum… Specific learning outcomes have been added to the top of most of the articles". Reason: "users found it confusing having two learning resources on MDN". — [MDN-src changelog](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/changelog/index.md), [MDN-src about](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/about/index.md)
- Learn's goal is "from 'beginner' to 'comfortable' (not 'beginner' to 'expert')". The current Learn index says "Last updated: August 2025". — [MDN-src index](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/index.md)
- The update process is an annual review in Q2, with announcements to known "conforming courses". — [MDN-src about](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/about/index.md)
- Scrimba:
  - MDN "did an extensive review of Scrimba's Frontend Developer Path… Scrimba implemented all of our feedback";
  - data sharing is limited to link navigation;
  - the Learn index has a callout "Try our partner video courses";
  - educators are pointed to the path as "an advanced turnkey solution such as an interactive video course".

  — [MDN-src about](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/about/index.md), [MDN-src index](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/index.md), [MDN-src educators](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/educators/index.md)
- MDN states Scrimba's courses are "not necessary to make use of the MDN Curriculum". A back-to-school post offered a 30% discount. — [MDN blog: MDN + Scrimba partnership](https://developer.mozilla.org/en-US/blog/mdn-scrimba-partnership), [MDN blog: back2school](https://developer.mozilla.org/en-US/blog/mdn-scrimba-back2school) (via search snippets)
- The curriculum is also available as a PDF: `github.com/mdn/curriculum/releases/latest/download/MDN-Curriculum.pdf`. — [MDN-src about](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/about/index.md)

### Inferences
- The "learning outcomes" lists are the most reusable artefact for our app. They are concrete, testable statements per topic, e.g. "Understand that numbers are not numbers if they are defined as strings". They can map 1:1 onto exercises, with every outcome covered by at least one exercise.
- MDN outsources interactive and video practice to a commercial partner. An app should own its practice loop instead.

### Gaps
- I could not read the original launch blog posts in full (blocked). Exact dates come from secondary statements ("early 2024").

---

## 6. Strengths, weaknesses, borrow / don't borrow (for a small Russian React PWA)

### Takeaway
- **Borrow from MDN:**
  - explicit learning outcomes per lesson, which double as an exercise-coverage checklist;
  - start-state / target-state pairs and "don't edit above/below" fences in code tasks;
  - hints before solution;
  - solution behind an explicit reveal;
  - a mandatory short check after each lesson;
  - cumulative mini-projects every few lessons;
  - hidden boilerplate so only relevant code shows;
  - a changelog of outcome changes.
- **Borrow from web.dev:**
  - per-option rationales, including "this distractor would be right if…";
  - analogy as a *recap* after the mechanism;
  - a running example project across lessons;
  - short lessons (~1,000 words);
  - a glossary page.
- **Avoid:**
  - MDN's 2,500–4,000-word pages and its non-summarising "Summary";
  - visual self-checking with no tests;
  - dependence on third-party sandboxes (Glitch's shutdown);
  - web.dev's brute-forceable retry quiz and lenient "all correct + extra wrong = correct" scoring;
  - having no practice beyond MCQ;
  - having no spaced review (neither has any).

### Cited Findings
- MDN's own guideline admits inconsistency: no strict template, and challenges "written in a few different styles". It recommends "Try it out" callouts, which Core lessons do not actually use. — [Learning content guidelines](https://github.com/mdn/content/blob/main/files/en-us/mdn/writing_guidelines/learning_content/index.md); my grep of [MDN-src](https://github.com/mdn/content/tree/main/files/en-us/learn_web_development)
- MDN's Summary sections can be one or two sentences with no recap, e.g. Variables. — [variables](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/core/scripting/variables/index.md)
- MDN solutions are hidden in `<details>`, one click away, and are "(usually)" available. — [MDN-src index](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/index.md)
- MDN's sustained investment shows: the Dec 2024 restructure and Aug 2025 exercise modernization replaced old editors with Playground-based exercises. — [changelog](https://github.com/mdn/content/blob/main/files/en-us/learn_web_development/changelog/index.md)
- web.dev quiz scoring leniency is documented in a code comment. — [BaseResponseElement](https://github.com/GoogleChrome/web.dev/blob/main/src/lib/components/BaseResponseElement/index.js)
- web.dev PWA lessons relied on 19 Glitch embeds, and Glitch hosting ended 8 July 2025. — my grep of [WD-src pwa](https://github.com/GoogleChrome/web.dev/tree/main/src/site/content/en/learn/pwa); [Glitch blog](https://blog.glitch.com/post/changes-are-coming-to-glitch/)
- web.dev's source repo has been archived since Oct 2023, and new issues go to Google's issue tracker. This is less transparent than MDN's open markdown. — [web.dev README](https://github.com/GoogleChrome/web.dev/blob/main/README.md)

### Inferences (mapping to our lesson format)
- "Кратко": neither source has a definition-first block. MDN's first sentence of a section often serves as one ("A variable is a container for a value…"). Keep "Кратко" at 1–3 sentences, the way MDN's first sentences are.
- Analogy footnote with "where it breaks": MDN's "no box vs empty box" note is a ready-made example of extending an analogy to an edge case. web.dev's frame analogy has an obvious break, since margins of adjacent boxes collapse vertically while frames don't. Neither states the breaks, which supports keeping our mandatory field.
- PRIMM mapping:
  - **Predict**: web.dev's "How wide do you think `.my-box` will be?" MCQ.
  - **Run**: MDN's live sample.
  - **Investigate / Modify**: MDN's "Variables 1"/"Variables 2" fenced tasks.
  - **Make**: MDN Challenges.

  Neither source explicitly names PRIMM.
- Exercise types with no precedent in either source: trace tables, Parsons, code review, and test-graded code. Prior art for those must come from other researchers' sources.

### Gaps
- No outcome or efficacy data (completion, learning gains) is published for either resource that I could find.
- I could not verify the current live state of web.dev course pages or whether their quizzes changed after the platform migration.
