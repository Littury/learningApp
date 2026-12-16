# Secondary sources (docs as teaching material) and research evidence on exercise types

Scope: (A) how the docs/games a junior-frontend course links to teach, and what to borrow; (B) research evidence for the app's exercise types (code / bugfix / trace / review / playground / concept MCQ incl. predict-output / parsons / walk) and PRIMM lessons, each with a concrete author rule.

Verification note: webaim.org, developer.chrome.com, frontendinterviewhandbook.com, data.jsdelivr.com and api.crossref.org were unreachable from this session (proxy/DNS); `gh api` was refused for third-party repos. Docs below were read from raw.githubusercontent.com where possible; papers were verified via search-result abstracts and repository records, not full texts, unless noted.

## Part A — Docs and games as teaching material

### Takeaway
The best-structured docs teach through a "first runnable thing in minutes → one concept per page → explicit prev/next path" pattern (Vitest, Vite, Playwright), and through a stated principle that orders choices (Testing Library's query priority). The games work through tight goal → type-code → instant visual result loops with short levels and a sandbox. Borrow: explicit learning outcomes, priority lists as decision rules, online "try it" without install, immediate visual feedback, undo/reset, levels with optional "golf" challenges.

### Cited Findings

**vitest.dev guide**
- Getting Started page has front-matter navigation `next: Writing Tests → /guide/learn/writing-tests`; sections: Overview, Trying Vitest Online, Adding Vitest to Your Project, Writing Tests, Configuring Vitest, IDE Integrations, Examples, Community — [vitest docs/guide/index.md](https://raw.githubusercontent.com/vitest-dev/vitest/main/docs/guide/index.md)
- Offers "try Vitest online on StackBlitz (vitest.new)… doesn't require installing anything" — [same](https://raw.githubusercontent.com/vitest-dev/vitest/main/docs/guide/index.md)
- A sequential "learn" track exists: Writing Tests (prev: Getting Started, next: Using Matchers). It starts with a definition ("A test verifies that a piece of code produces the expected result"), a minimal runnable example (`Math.sqrt` tests), collapsible `::: details` asides for side questions ("Use `test` or `it`?"), then grows complexity (`describe` grouping) — [docs/guide/learn/writing-tests.md](https://raw.githubusercontent.com/vitest-dev/vitest/main/docs/guide/learn/writing-tests.md)
- Borrow: linear prev/next lesson chain; side questions collapsed so they don't break flow; tiny self-contained test examples that can be pasted into a `code` exercise.

**testing-library.com — Guiding Principles and query priority**
- Core principle: "The more your tests resemble the way your software is used, the more confidence they can give you." Utilities should deal with DOM nodes rather than component instances and test components "the way the user would use it" — [guiding-principles.mdx](https://raw.githubusercontent.com/testing-library/testing-library-docs/main/docs/guiding-principles.mdx)
- Priority: (1) Queries accessible to everyone — `getByRole` ("should be your top preference for just about everything… if you can't, it's possible your UI is inaccessible"), `getByLabelText`, `getByPlaceholderText` ("A placeholder is not a substitute for a label"), `getByText`, `getByDisplayValue`; (2) Semantic — `getByAltText`, `getByTitle`; (3) Test IDs — `getByTestId` only when you can't match by role or text. Using `screen` is recommended — [queries/about.mdx](https://raw.githubusercontent.com/testing-library/testing-library-docs/main/docs/queries/about.mdx)
- Borrow: an explicit ranked decision rule with one-line reason per rank is ideal material for `concept` MCQs ("which query?") and `review` exercises (click the `getByTestId` line where `getByRole` was possible). It also connects testing to accessibility.

**playwright.dev — Getting started and codegen**
- Intro (installation) page sections: Introduction, Installing Playwright (npm/yarn/pnpm; VS Code Extension), What's Installed, Running the Example Test, HTML Test Reports, Running the Example Test in UI Mode, Updating Playwright, System requirements, What's next — [intro-js.md](https://raw.githubusercontent.com/microsoft/playwright/main/docs/src/intro-js.md)
- Codegen page opens with a "**You will learn**" list (record a test; generate locators). Codegen "opens a browser window for interaction and the Playwright Inspector"; it "analyzes the rendered page and recommends the best locator, prioritizing role, [text and test id locators]"; you can record actions and assertions ('assert visibility', 'assert text', 'assert value'); screenshots per language — [codegen-intro.md](https://raw.githubusercontent.com/microsoft/playwright/main/docs/src/codegen-intro.md)
- Borrow: "You will learn" outcomes at lesson top; "record then read the generated code" is a PRIMM Run→Investigate pattern (generate code, then ask learner to explain/modify it).

**vite.dev guide**
- Getting Started sections: Overview, Browser Support, Trying Vite Online, Scaffolding Your First Vite Project, Community Templates, Manual Installation, `index.html` and Project Root, Command Line Interface, Using Unreleased Commits, Community — [vite docs/guide/index.md](https://raw.githubusercontent.com/vitejs/vite/main/docs/guide/index.md)
- Borrow: "try online" before install; scaffold-first (working project before explanation of internals).

**techinterviewhandbook.org / frontendinterviewhandbook.com**
- Front End Interview Handbook says front-end interviews have "less emphasis on algorithms and … more questions on intricate knowledge and expertise about the domain"; contents: interview formats by company, front-end system design, "Front end trivia questions — answers to the h5bp Front-end Developer Interview Questions", coding questions (JavaScript utility functions, DOM, algorithms), questions by company. Hands-on practice is delegated to GreatFrontEnd (study plans, focus areas, "preparation by stage… from quiz to…") — [front-end-interview-handbook README](https://raw.githubusercontent.com/yangshun/front-end-interview-handbook/main/README.md)
- Tech Interview Handbook positions itself as concise ("I don't want to bore you with too many words. I tell you the minimum") and covering "domain-specific and non-technical questions" beyond algorithms — [tech-interview-handbook README](https://raw.githubusercontent.com/yangshun/tech-interview-handbook/main/README.md)
- Borrow: question list + model answer format maps to `concept` cards; "trivia → coding → system design" stage ladder. Note: both handbooks are commercially linked (GreatFrontEnd, affiliate links) — treat as secondary.

**webaim.org and Chrome DevTools docs**
- Not verifiable in this session (hosts unreachable). Gap — see below.

**Games: Flexbox Froggy, Grid Garden, Learn Git Branching**
- Flexbox Froggy: "help the frogs get to their lilypads by writing CSS code"; split interface with code/instructions pane and result pane; inspired by Frogger; MIT-licensed, many community translations — [thomaspark/flexboxfroggy README](https://raw.githubusercontent.com/thomaspark/flexboxfroggy/gh-pages/README.md); [search summary incl. codepip](https://codepip.com/games/flexbox-froggy/); author background post: [thomaspark.co](https://thomaspark.co/2015/11/learning-css-layout-with-flexbox-froggy/)
- Grid Garden is the sequel for CSS grid, same principle; reported 28 levels — [thomaspark.co Grid Garden post](https://thomaspark.co/2017/04/learning-css-grid-with-grid-garden/); [hongkiat](https://hongkiat.com/blog/learn-css-grid-layout). (Level counts for Froggy — commonly 24 — not verified from an official source.)
- Learn Git Branching: "git repository visualizer, sandbox, and a series of educational tutorials and challenges"; the commit tree "dynamically update[s] to reflect the effects of each command"; sandbox with `undo`, `reset`; `levels` grouped into worlds; "git golf" counts commands vs. record; level builder; shareable permalinks — [learnGitBranching README](https://raw.githubusercontent.com/pcottle/learnGitBranching/main/README.md)

### Inferences
- Common effective mechanics: (1) one-property-per-level narrow goal, (2) immediate visual feedback of the learner's own code, (3) target state shown up front (lilypads, goal tree) so success is self-checkable, (4) safe undo/reset, (5) optional mastery challenge (golf). These map to our `playground` (sandbox + reset), `walk` (state visualisation) and `code` (target-state tests) types.
- Testing Library + Playwright both rank locators role-first — a consistent rule a course can teach once and reuse across unit and e2e lessons.

### Gaps
- WebAIM (articles, WCAG checklist, WAVE) and developer.chrome.com DevTools tutorials could not be fetched (hosts blocked); their structure is not verified here.
- frontendinterviewhandbook.com site pages (quiz format of answers) not fetched; only README.
- No research found evaluating these specific games' learning effect.

## Part B — Research evidence on exercise types

### Takeaway
Evidence consistently supports: reading/tracing before writing; worked examples with subgoal labels for novices (faded as expertise grows); Parsons problems as an efficient practice step (distractors: mixed evidence — use sparingly); Peer-Instruction concept questions; retrieval practice spaced over time; and elaborated (explain-why) feedback. Productive failure helps for some conceptual targets but not for all learners.

### Cited Findings

**PRIMM (Sentance, Waite & Kallia 2019)**
- Journal paper: "Teaching computer programming with PRIMM: a sociocultural perspective", Computer Science Education 29(2–3):136–176, DOI 10.1080/08993408.2019.1608781 — [QMUL repository](https://qmro.qmul.ac.uk/xmlui/handle/123456789/57800); conference paper "Teachers' Experiences of using PRIMM to Teach Programming in School", SIGCSE 2019 pp. 476–482, DOI 10.1145/3287324.3287477 — [researchr](https://researchr.org/publication/SentanceWK19)
- A later citing paper reports PRIMM worked well for small single-statement problems but pupils found the Make step very difficult (secondary, not verified against original) — [search summary; core.ac.uk](https://core.ac.uk/download/237088209.pdf)
- Overview slides by Raspberry Pi Foundation — [Teaching_Programming_with_PRIMM.pdf](https://www.raspberrypi.org/app/uploads/2022/08/Teaching_Programming_with_PRIMM-1.pdf)
- Rule: every lesson starts with a Predict item (our `concept` with `run:true`) before code is run; scaffold Make heavily (starter code, tests, Parsons step before free writing) because Make is the hardest step.

**Parsons problems**
- Harms, Chen & Kelleher (ICER 2016): distractors increased cognitive load, decreased success completing Parsons problems by 26%, increased time on task by 14%; no difference on transfer — "distractors decrease learning efficiency" for young novices — [WUSTL profile](https://profiles.wustl.edu/en/publications/distractors-in-parsons-problems-decrease-learning-efficiency-for-/); [slides](https://kharms.infosci.cornell.edu/downloads/harmsk-icer-2016-slides.pdf)
- Ericson et al. (adaptive Parsons, 2018): solving intra- and inter-problem adaptive Parsons problems is a more efficient but just as effective form of practice as writing the equivalent code; inter-problem adaptation makes the next problem harder by adding distractors; Parsons less effective when the solution is unusual — [NSF PAR copy](https://par.nsf.gov/servlets/purl/10432947); [Ericson slides](https://www.it.uu.se/research/group/upcerg/events/CompetenciesAI/EricsonSlides.pdf)
- Hou, Ericson & Wang (ICER 2022): Parsons problems as on-demand scaffolding during write-code tasks reduced solving time — [ICER22 PDF](https://web.eecs.umich.edu/~xwanghci/papers/ICER22.pdf)
- Weinman, Fox & Hearst (CHI 2021) "Faded Parsons Problems" (partial code blanks + reordering), classroom study with 237 students; outcomes reported as positive in author's dissertation but not verified here — [CHI21 PDF](https://acelab.berkeley.edu/wp-content/papercite-data/pdf/parsons-chi2021.pdf)
- Later work: distractors reported as essential in formative contexts (2024) vs little value/possible harm in exam use (2023) — mixed — [unpaywall 10.1145/3632620.3671114](https://unpaywall.org/10.1145%2F3632620.3671114); [unpaywall 10.1145/3587102.3588819](https://unpaywall.org/10.1145%2F3587102.3588819)
- Original: Parsons & Haden 2006 ("Parson's programming puzzles") — not verified in this session.
- Rules: first Parsons of a topic — no traps; later — 1–2 traps, each a real misconception (e.g. `=` vs `===`, missing `await`, mutating state), paired visibly with its correct twin; avoid unusual solutions with multiple valid orders unless the checker accepts them; offer Parsons as a hint/fallback for a failed `code` exercise.

**Tracing before writing**
- Lister et al. 2004 (ITiCSE WG, SIGCSE Bulletin 36(4):119–150, DOI 10.1145/1041624.1041673): students from seven countries were tested on predicting output of short code and choosing the correct completion of near-complete code; many were weak, indicating a fragile grasp of prerequisite skills for problem solving — [UTS OPUS](https://opus.lib.uts.edu.au/handle/10453/4126); [paper PDF](https://www.cs.auckland.ac.nz/~j-hamer/ITiCSE04-wg.pdf)
- Lopez, Whalley, Robbins & Lister (ICER 2008, pp. 101–111): tracing performance correlated with code writing; "explain in plain English" also correlated with writing; proposed hierarchy — knowledge of constructs at bottom, explain-in-English, Parsons and tracing iterative code as intermediate levels, writing on top — [UTS OPUS](https://opus.lib.uts.edu.au/handle/10453/10806); caveat: correlational, methodological concerns raised in a 2022 replication — [arXiv 2410.12967](https://arxiv.org/pdf/2410.12967); [NSF PAR](https://par.nsf.gov/biblio/10340072)
- Xie et al. 2019, "A theory of instruction for introductory programming skills", CSE 29(2–3):205–253, DOI 10.1080/08993408.2019.1565235: four skills taught incrementally — tracing, writing syntax, comprehending templates, writing with templates; incremental instruction improved practice completion, reduced errors, improved post-test understanding — [UW PDF](https://faculty.washington.edu/ajko/papers/Xie2019IntroCSTheoryOfInstruction.pdf); [ADS abstract](https://ui.adsabs.harvard.edu/abs/2019CSEd...29..205X/abstract). Related: Nelson, Xie & Ko 2017 PLTutor "Comprehension First", DOI 10.1145/3105726.3106178 — [PDF](https://faculty.washington.edu/ajko/papers/Nelson2017PLTutor.pdf)
- Rule: for each new construct, order exercises `walk` → `trace` → `concept`(predict) → `parsons` → `code`; a `trace` table should require state at each loop iteration (iteration tracing is the intermediate level in the hierarchy).

**Worked examples and subgoal labels**
- Morrison, Margulieux & Guzdial (ICER 2015), DOI 10.1145/2787622.2787733: compared no subgoal labels vs given labels vs learner-generated labels in an intro programming task — [GSU ScholarWorks](https://scholarworks.gsu.edu/server/api/core/bitstreams/f40a79f2-edaf-49fb-b0cb-05451bd21bac/content) (outcome details not extracted here)
- Margulieux, Morrison & Decker (2020), "Reducing withdrawal and failure rates in introductory programming with subgoal labeled worked examples", IJ STEM Education, DOI 10.1186/s40594-020-00222-7 (open access) — [Springer PDF](https://link.springer.com/content/pdf/10.1186/s40594-020-00222-7.pdf)
- Expertise reversal effect: techniques highly effective for novices "can lose their effectiveness and even have negative consequences when used with more experienced learners" — Kalyuga, Ayres, Chandler & Sweller 2003, Educational Psychologist 38(1):23–31 — [UOW record](https://ro.uow.edu.au/edupapers/136); implication: adjust methods as expertise grows — [Kalyuga 2007, EPR](https://www.uky.edu/~gmswan3/EDC608/Kalyuga2007_Article_ExpertiseReversalEffectAndItsI.pdf)
- Sweller & Cooper 1985 original worked-example study: not verified in this session.
- Rule: `walk` exercises should carry short subgoal labels (e.g. «1. Объявить состояние», «2. Обработать событие», «3. Обновить состояние») reused verbatim across examples; fade walks (fewer annotated steps, then blanks) in later lessons so advanced learners aren't slowed down.

**Peer Instruction / concept tests**
- Porter, Lee & Simon (SIGCSE 2013), DOI 10.1145/2445196.2445250: 16 PI course instances over 10 years in 4 courses; PI reduced fail rates by 61% on average vs. standard lecture; within-instructor 40–87%, avg 66% — [PDF](https://files.software-carpentry.org/training-course/2012/08/porter-halving-fail-peer-instruction-2013.pdf); [researchr](https://researchr.org/publication/PorterLS13)
- Rule: concept MCQ distractors should be real misconceptions (from learner errors), target ~35–70% first-try correctness — (the target band is an author heuristic from PI practice, not verified in this session); each option's "why" explains why it is tempting.

**Retrieval practice, spacing, interleaving**
- Roediger & Karpicke 2006, Psychological Science 17(3):249–255, DOI 10.1111/j.1467-9280.2006.01693.x: restudy wins on immediate test, but on delayed tests students who took an initial test recalled more — [PubMed](https://pubmed.ncbi.nlm.nih.gov/16507066/); [PDF](https://psychology.ecu.edu/wp-content/pv-uploads/sites/216/2019/03/Roediger-Karpicke-2006.pdf)
- Dunlosky et al. 2013 (Psychological Science in the Public Interest; practice testing and distributed practice rated high utility, interleaved practice moderate) — not verified in this session (search returned nothing; DOI unconfirmed).
- Rule: end each lesson with a short retrieval quiz of items from *earlier* lessons; resurface concept/trace items after days (spaced review queue in the PWA); mix exercise topics in review sets.

**Feedback quality**
- Shute 2008, "Focus on Formative Feedback", Review of Educational Research 78(1):153–189, DOI 10.3102/0034654307313795: reviews feedback research and ends with guidelines for formative feedback — [Shute PDF](https://myweb.fsu.edu/vshute/pdf/shute%202008_b.pdf) (specific guideline wording not extracted here)
- Keuning, Jeuring & Heeren, "A Systematic Literature Review of Automated Feedback Generation for Programming Exercises", ACM TOCE 19(1) art. 3 (2018/2019): 101 tools coded with Narciss' feedback-content categories; most common feedback = knowledge about mistakes; earlier version found tools rarely give feedback on how to fix/next step — [OU portal](https://research.ou.nl/en/publications/a-systematic-literature-review-of-automated-feedback-generation-f/); [UU extended report](https://dspace.library.uu.nl/bitstream/handle/1874/346321/Extended.pdf?sequence=1)
- Rule: never ship "Неверно" alone — a failed test message names the symptom, the likely misconception, and a next step (hint ladder: nudge → pointer to line → partial solution / Parsons fallback). For `bugfix`, give the symptom, not the location.

**Code review / explain-in-plain-English; productive failure**
- Explain-in-plain-English performance correlates with writing (Lopez et al. 2008, above) — [UTS OPUS](https://opus.lib.uts.edu.au/handle/10453/10806)
- Sinha & Kapur 2021, RER 91(5):761–798, DOI 10.3102/00346543211019105: 53 studies / 166 comparisons; problem-solving-before-instruction g = 0.36 [0.20, 0.51]; high-fidelity PF g 0.37–0.58; bias-adjusted 0.87; but favoured instruction-first for younger learners (grades 2–5) and domain-general skills — [x-mol](https://www.x-mol.com/paper/1406031499744456704); [WEF summary](https://www.weforum.org/stories/2021/09/students-who-productively-fail-learn-more/) (abstract-level figures)
- Rule: `review` items should mix real issues with "fine" lines explained (reduces over-flagging); occasionally open a topic with an attempt-first `playground`/`code` task followed by explicit consolidation — but not for absolute beginners' first lessons.

### Inferences
- Exercise-type ladder per concept, supported by tracing hierarchy + Xie + PRIMM: walk (worked example, subgoals) → concept predict → trace → parsons (no traps → traps) → bugfix/review → code (Make) → playground.
- Distractor guidance conflicts across studies; safest for a self-study app: traps off on first exposure, 1–2 traps later, adaptive (add traps only after success).

### Gaps
- Parsons & Haden 2006, Sweller & Cooper 1985, Dunlosky 2013, Simon et al. CS PI papers on misconception distractors: not verified this session.
- Full texts not read; effect sizes for subgoal labels and Shute's specific guidelines not extracted.
- No direct evidence found on "click-the-bad-line" review exercises for novices.
