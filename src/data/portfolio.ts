/**
 * Central Portfolio Configuration
 * -------------------------------
 * Edit this file to update personal info, bio, skills, S&AI open-source
 * contributions, projects, achievements, education, and contact details
 * without modifying any UI components.
 */

export interface NavItem {
  id: string;
  label: string;
  number: string;
}

export interface PersonalInfo {
  name: string;
  initials: string;
  role: string;
  degree: string;
  academicTimeline: string;
  location: string;
  availability: {
    status: string;
    active: boolean;
  };
  email: string;
  githubUsername: string;
  githubUrl: string;
  linkedinUrl: string;
}

export interface HeroContent {
  eyebrow: string;
  headlineLines: string[];
  accentWord: string;
  intro: string;
  primaryCta: string;
  secondaryCta: string;
}

export interface AboutContent {
  sectionNumber: string;
  title: string;
  leadStatement: string;
  paragraphs: string[];
  focusAreas: { label: string; detail: string }[];
}

export type SkillLevel = 'Building with' | 'Practicing' | 'Exploring' | 'Familiar with';

export interface SkillEvidence {
  label: string;
  url: string;
  type: 'Repository' | 'Pull Request' | 'Code & Tests';
}

export interface SkillItem {
  name: string;
  level: SkillLevel;
  context: string;
  evidence: SkillEvidence;
}

export interface SkillCategory {
  id: string;
  category: string;
  description: string;
  skills: SkillItem[];
}

export type PRStatus = 'open' | 'merged' | 'closed';

export interface SaiContribution {
  taskId: string;
  prNumber: number;
  title: string;
  exercise: string;
  repository: string;
  status: PRStatus;
  submittedDate: string;
  prUrl: string;
  branchUrl?: string;
  problemAddressed: string;
  whatModified: string[];
  filesChanged: string[];
  technicalRationale: string;
  verificationSummary: string;
  skillsDemonstrated: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: string;
  status: 'Verified Repository' | 'Open-Source Engineering' | 'Concept / In Exploration';
  year: string;
  problemStatement: string;
  solutionOverview: string;
  architectureWorkflow: string[];
  techStack: string[];
  role: string;
  individualContribution: string;
  challenges: string;
  learned: string;
  repoUrl?: string;
  liveDemoUrl?: string;
  previewHighlights: string[];
}

export interface EducationEntry {
  degree: string;
  field: string;
  timeline: string;
}

export interface ContactContent {
  headline: string;
  subtext: string;
}

export const navItems: NavItem[] = [
  { id: 'home', label: 'Home', number: '00' },
  { id: 'about', label: 'About', number: '01' },
  { id: 'skills', label: 'Skills', number: '02' },
  { id: 'contributions', label: 'Contributions', number: '03' },
  { id: 'projects', label: 'Projects', number: '04' },
  { id: 'achievements', label: 'Achievements', number: '05' },
  { id: 'education', label: 'Education', number: '06' },
  { id: 'contact', label: 'Contact', number: '07' },
];

export const personalInfo: PersonalInfo = {
  name: 'Fajal Shaikh',
  initials: 'FS',
  role: 'Student Developer / Aspiring Software Engineer',
  degree: 'B.Tech in Artificial Intelligence & Machine Learning',
  academicTimeline: '2026–2030',
  location: 'Pune, India',
  availability: {
    status: 'Open to internships, hackathons & open-source',
    active: true,
  },
  email: 'fajalshaikh156@gmail.com',
  githubUsername: 'fajalshaikh15',
  githubUrl: 'https://github.com/fajalshaikh15',
  linkedinUrl: 'https://www.linkedin.com/in/fajal-shaikh-6bb38042b/',
};

export const heroContent: HeroContent = {
  eyebrow: 'PORTFOLIO — 2026 / PUNE, INDIA',
  headlineLines: ['I build things to', 'understand how', 'things'],
  accentWord: 'work.',
  intro:
    'B.Tech AI & ML student (2026–2030) crafting web applications, automated verification tooling, and open-source contributions.',
  primaryCta: 'Explore My Work',
  secondaryCta: "Let's Connect",
};

export const aboutContent: AboutContent = {
  sectionNumber: '01',
  title: 'About Me',
  leadStatement:
    'Learning by building, testing assumptions against real code, and contributing to open-source engineering.',
  paragraphs: [
    "I'm Fajal Shaikh, a B.Tech student in Artificial Intelligence and Machine Learning (2026–2030) exploring software development, web technologies, and practical problem-solving through hands-on projects. I enjoy turning ideas into working digital products and learning new technologies by building, experimenting, and collaborating.",
    "My current focus is strengthening my programming fundamentals, contributing verified test harnesses and documentation to open-source repositories like S-AI-Projects/jq, and developing full-stack web applications. I'm working toward internship and engineering opportunities where I can contribute to real-world systems and grow as a disciplined builder.",
  ],
  focusAreas: [
    { label: 'Degree', detail: 'B.Tech in AI & ML' },
    { label: 'Academic Timeline', detail: '2026 – 2030' },
    { label: 'Current Focus', detail: 'Software Engineering & Open Source' },
    { label: 'Based In', detail: 'Pune, India' },
  ],
};

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    category: 'Programming Languages',
    description: 'Core languages used across open-source verification, web apps, and foundational coursework.',
    skills: [
      {
        name: 'Python',
        level: 'Building with',
        context: 'Automated isolated test harnesses, subprocess validators, TOML/JSON evidence pipelines',
        evidence: {
          label: 'S-AI-Projects/jq PR #106',
          url: 'https://github.com/S-AI-Projects/jq/pull/106',
          type: 'Pull Request',
        },
      },
      {
        name: 'TypeScript',
        level: 'Practicing',
        context: 'Type-safe frontend routes, UI components, and full-stack web app structure',
        evidence: {
          label: 'fajalshaikh15/Hacktober',
          url: 'https://github.com/fajalshaikh15/Hacktober',
          type: 'Repository',
        },
      },
      {
        name: 'jq',
        level: 'Practicing',
        context: 'Functional JSON transformations, alternative operators, regex & character pipelines',
        evidence: {
          label: 'S-AI-Projects/jq PR #113',
          url: 'https://github.com/S-AI-Projects/jq/pull/113',
          type: 'Pull Request',
        },
      },
      {
        name: 'C',
        level: 'Familiar with',
        context: 'Foundational programming, memory logic, and competitive problem solving',
        evidence: {
          label: 'GitHub Profile',
          url: 'https://github.com/fajalshaikh15',
          type: 'Repository',
        },
      },
    ],
  },
  {
    id: 'web',
    category: 'Web Development',
    description: 'Modern frontend and backend-as-a-service stack explored through project work.',
    skills: [
      {
        name: 'React & TanStack Router',
        level: 'Practicing',
        context: 'Component-driven interfaces, multi-route farmer and buyer portals',
        evidence: {
          label: 'Hacktober / src/routes',
          url: 'https://github.com/fajalshaikh15/Hacktober/tree/main/src/routes',
          type: 'Repository',
        },
      },
      {
        name: 'Tailwind CSS',
        level: 'Building with',
        context: 'Responsive layouts, editorial design systems, and utility-first styling',
        evidence: {
          label: 'Hacktober / styles.css',
          url: 'https://github.com/fajalshaikh15/Hacktober/blob/main/src/styles.css',
          type: 'Code & Tests',
        },
      },
      {
        name: 'Supabase',
        level: 'Exploring',
        context: 'Edge functions, secret API key integration, and marketplace data workflows',
        evidence: {
          label: 'Hacktober / supabase',
          url: 'https://github.com/fajalshaikh15/Hacktober/tree/main/supabase',
          type: 'Repository',
        },
      },
    ],
  },
  {
    id: 'tools',
    category: 'Tools & Testing',
    description: 'Version control, CLI testing frameworks, and reproducible engineering workflows.',
    skills: [
      {
        name: 'Git & GitHub',
        level: 'Building with',
        context: 'Forking, feature branches, clean diffs, pull request workflows, and code review',
        evidence: {
          label: 'S-AI-Projects PRs',
          url: 'https://github.com/S-AI-Projects/jq/pulls?q=is%3Apr+author%3Afajalshaikh15',
          type: 'Pull Request',
        },
      },
      {
        name: 'Bats & TAP Testing',
        level: 'Practicing',
        context: 'Bash Automated Testing System validation, exit code & assertion counting',
        evidence: {
          label: 'S-AI-Projects/jq PR #105',
          url: 'https://github.com/S-AI-Projects/jq/pull/105',
          type: 'Pull Request',
        },
      },
      {
        name: 'Vitest',
        level: 'Exploring',
        context: 'Frontend unit testing configuration and DOM test setup',
        evidence: {
          label: 'Hacktober / vitest.config.ts',
          url: 'https://github.com/fajalshaikh15/Hacktober/blob/main/vitest.config.ts',
          type: 'Code & Tests',
        },
      },
    ],
  },
  {
    id: 'concepts',
    category: 'Software Engineering Concepts',
    description: 'Core engineering practices applied directly in S&AI open-source tasks.',
    skills: [
      {
        name: 'Mutation & Contract Testing',
        level: 'Practicing',
        context: 'Verifying test suite strength by introducing controlled mutants (anagram self-match)',
        evidence: {
          label: 'S-AI-Projects/jq PR #109',
          url: 'https://github.com/S-AI-Projects/jq/pull/109',
          type: 'Pull Request',
        },
      },
      {
        name: 'Algorithmic Cost Analysis',
        level: 'Exploring',
        context: 'Analyzing linear passes, sorting overhead, and timing samples across input sizes',
        evidence: {
          label: 'S-AI-Projects/jq PR #112',
          url: 'https://github.com/S-AI-Projects/jq/pull/112',
          type: 'Pull Request',
        },
      },
      {
        name: 'Metadata & Path Validation',
        level: 'Building with',
        context: 'Guarding against path traversal, missing fixtures, and zero-test false positives',
        evidence: {
          label: 'S-AI-Projects/jq PR #106',
          url: 'https://github.com/S-AI-Projects/jq/pull/106',
          type: 'Pull Request',
        },
      },
    ],
  },
];

export const saiRepositoryUrl = 'https://github.com/S-AI-Projects/jq';
export const saiForkUrl = 'https://github.com/fajalshaikh15/jq';

/**
 * All 10 verified open Pull Requests submitted by fajalshaikh15 to S-AI-Projects/jq.
 * Statuses, PR numbers, Task IDs, dates, and code changes are verified directly from GitHub.
 */
export const saiContributions: SaiContribution[] = [
  {
    taskId: 'R07-T027',
    prNumber: 113,
    title: 'Explain jq alternative operator in leap',
    exercise: 'exercises/practice/leap',
    repository: 'S-AI-Projects/jq',
    status: 'open',
    submittedDate: '2026-11-22',
    prUrl: 'https://github.com/S-AI-Projects/jq/pull/113',
    branchUrl: 'https://github.com/fajalshaikh15/jq/blob/R07-T027-submit/work/R07-T027/check.py',
    problemAddressed:
      'Learners needed clear documentation on how jq’s alternative operator (`//`) behaves in the leap year reference without spoiling the full solution.',
    whatModified: [
      'Documented `.year // 0` as jq’s alternative operator, clarifying fallback behavior for both `null` and `false`.',
      'Added two standalone micro-examples contrasting `null` and `false` inputs (`[2024,2024]` and `[false,0]`).',
      'Built `work/R07-T027/check.py` to validate the maintained reference in a temporary copy and assert both micro-examples.',
      'Recorded case results and tool versions (jq 1.7.1, Bats 1.14.0, Bash 5.3.20, Python 3.9.6) in `evidence.json`.',
    ],
    filesChanged: [
      'exercises/practice/leap/.docs/instructions.md',
      'work/R07-T027/check.py',
      'work/R07-T027/evidence.json',
    ],
    technicalRationale:
      'Clarifying that `//` triggers on both `null` and `false` prevents subtle misconceptions about input validation while keeping the learner starter file untouched.',
    verificationSummary: '9/9 enabled Bats cases passed; both micro-examples matched asserted outputs.',
    skillsDemonstrated: ['jq Operators', 'Python', 'Bats', 'Technical Documentation'],
  },
  {
    taskId: 'R07-T025',
    prNumber: 112,
    title: 'Explain isogram reference cost',
    exercise: 'exercises/practice/isogram',
    repository: 'S-AI-Projects/jq',
    status: 'open',
    submittedDate: '2026-11-22',
    prUrl: 'https://github.com/S-AI-Projects/jq/pull/112',
    branchUrl: 'https://github.com/fajalshaikh15/jq/blob/R07-T025/work/R07-T025/check.py',
    problemAddressed:
      'The isogram reference pipeline lacked an explanation of its algorithmic complexity and how subprocess startup time differs from filter execution cost.',
    whatModified: [
      'Documented the reference pipeline’s linear passes, sorting-based `group_by` work, and auxiliary space in isogram instructions.',
      'Created `work/R07-T025/check.py` using a dotfile-inclusive temporary copy to validate all 14 enabled Bats cases.',
      'Collected 5 timing samples across 3 input lengths (16, 256, and 4096 symbols) after correctness verification.',
    ],
    filesChanged: [
      'exercises/practice/isogram/.docs/instructions.md',
      'work/R07-T025/check.py',
      'work/R07-T025/evidence.json',
    ],
    technicalRationale:
      'Separating jq process startup/parsing overhead from algorithmic scaling gives learners an accurate mental model of `group_by` sorting costs.',
    verificationSummary:
      '14/14 enabled cases passed; median timings recorded: 2.524 ms (16), 2.715 ms (256), 7.635 ms (4096).',
    skillsDemonstrated: ['Complexity Analysis', 'Benchmarking', 'Python', 'jq'],
  },
  {
    taskId: 'R07-T022',
    prNumber: 111,
    title: 'Document Bob test generation provenance',
    exercise: 'exercises/practice/bob',
    repository: 'S-AI-Projects/jq',
    status: 'open',
    submittedDate: '2026-11-22',
    prUrl: 'https://github.com/S-AI-Projects/jq/pull/111',
    branchUrl: 'https://github.com/fajalshaikh15/jq/blob/R07-T022/work/R07-T022/check.py',
    problemAddressed:
      'Contributors lacked a documented trace from canonical Exercism problem-specifications through `.meta/tests.toml` and Jinja2 templates to the generated Bats suite.',
    whatModified: [
      'Documented canonical UUIDs for “asking a question,” “forceful question,” and “stating something” alongside the generator command.',
      'Clarified which exercise files are auto-generated versus maintained by hand.',
      'Added `work/R07-T022/check.py` to run two fresh Jinja2 generation copies and a separate reference validation copy.',
    ],
    filesChanged: [
      'exercises/practice/bob/.docs/instructions.md',
      'work/R07-T022/check.py',
      'work/R07-T022/evidence.json',
    ],
    technicalRationale:
      'Verifying that fresh template generation matches the checked-in Bats suite (modulo timestamp) ensures reproducibility for future track maintainers.',
    verificationSummary: '26/26 enabled cases passed; two fresh Jinja2 3.1.6 generations matched checked-in suite.',
    skillsDemonstrated: ['Jinja2 Templates', 'TOML', 'Test Generation', 'Python'],
  },
  {
    taskId: 'R07-T026',
    prNumber: 110,
    title: 'Compare phone-number cleanup approaches',
    exercise: 'exercises/practice/phone-number',
    repository: 'S-AI-Projects/jq',
    status: 'open',
    submittedDate: '2026-11-22',
    prUrl: 'https://github.com/S-AI-Projects/jq/pull/110',
    branchUrl: 'https://github.com/fajalshaikh15/jq/blob/R07-T026/work/R07-T026/check.py',
    problemAddressed:
      'Needed a concrete comparison between the regex-based `gsub` cleanup in `phone-number` and an explicit character-by-character approach.',
    whatModified: [
      'Added a maintenance hint with worked input `223.456   7890` → `2234567890`.',
      'Implemented a scratch `explode`/`reduce` alternative in temporary comparison copies.',
      'Added `work/R07-T026/check.py`, `evidence.json`, and `README.md` comparing both implementations on identical Bats inputs.',
    ],
    filesChanged: [
      'work/R07-T026/check.py',
      'work/R07-T026/evidence.json',
      'work/R07-T026/README.md',
    ],
    technicalRationale:
      'Demonstrates why `gsub` is preferred in production while showing how `explode`/`reduce` makes per-character rules explicit at the cost of extra code-point allocation.',
    verificationSummary: '18/18 enabled Bats cases passed identically on both regex and character-walk implementations.',
    skillsDemonstrated: ['Regex vs Character Walk', 'Trade-off Analysis', 'Python', 'jq'],
  },
  {
    taskId: 'R07-T023',
    prNumber: 109,
    title: 'Verify anagram self-match contract with mutation',
    exercise: 'exercises/practice/anagram',
    repository: 'S-AI-Projects/jq',
    status: 'open',
    submittedDate: '2026-11-22',
    prUrl: 'https://github.com/S-AI-Projects/jq/pull/109',
    branchUrl: 'https://github.com/fajalshaikh15/jq/blob/R07-T023/work/R07-T023/check.py',
    problemAddressed:
      'Needed proof that the existing `anagram` test suite catches regressions if the self-match exclusion rule is accidentally removed.',
    whatModified: [
      'Added a maintenance hint explaining that the target word itself (including case-only variants) is never a valid anagram.',
      'Built `work/R07-T023/check.py` to test both the maintained reference and a temporary mutant without self-match exclusion.',
      'Captured minimal diagnostic input `{"subject":"a","candidates":["a"]}` producing `[]` vs mutant `["a"]`.',
    ],
    filesChanged: [
      'work/R07-T023/check.py',
      'work/R07-T023/evidence.json',
      'work/R07-T023/README.md',
    ],
    technicalRationale:
      'Mutation testing confirms the existing `words are not anagrams of themselves` Bats case already enforces the contract without adding redundant tests.',
    verificationSummary: 'Original: 16/16 passed; Mutant: 16 executed, 4 failed (including exact self-match case).',
    skillsDemonstrated: ['Mutation Testing', 'Contract Verification', 'Python', 'Bats'],
  },
  {
    taskId: 'R07-T021',
    prNumber: 108,
    title: 'Review square-root canonical case behavior',
    exercise: 'exercises/practice/square-root',
    repository: 'S-AI-Projects/jq',
    status: 'open',
    submittedDate: '2026-11-22',
    prUrl: 'https://github.com/S-AI-Projects/jq/pull/108',
    branchUrl: 'https://github.com/fajalshaikh15/jq/blob/R07-T021/work/R07-T021/check.py',
    problemAddressed:
      'Required verifiable documentation of how the `square-root` reference algorithm (`init_b`, `find_root`, `intdiv`) handles canonical test cases and TOML inclusion.',
    whatModified: [
      'Traced three canonical UUIDs (roots of 1, 4, and 25) step-by-step against the reference implementation.',
      'Added `work/R07-T021/check.py` to parse `.meta/tests.toml`, verify 6 included / 0 excluded cases, and guard against zero-test runs.',
      'Saved outputs and learner-stub hash checks in `work/R07-T021/evidence.json`.',
    ],
    filesChanged: [
      'work/R07-T021/check.py',
      'work/R07-T021/evidence.json',
      'work/R07-T021/README.md',
    ],
    technicalRationale:
      'Explicitly guarding against zero executed tests ensures the validator cannot silently pass when cases are accidentally excluded.',
    verificationSummary: '6/6 tests executed, 0 skipped, 0 failed; forced zero-test run rejected as expected.',
    skillsDemonstrated: ['Algorithm Tracing', 'TOML Parsing', 'Test Guards', 'Python'],
  },
  {
    taskId: 'R07-T024',
    prNumber: 107,
    title: 'Clarify resistor color lookup naming',
    exercise: 'exercises/practice/resistor-color',
    repository: 'S-AI-Projects/jq',
    status: 'open',
    submittedDate: '2026-11-22',
    prUrl: 'https://github.com/S-AI-Projects/jq/pull/107',
    branchUrl: 'https://github.com/fajalshaikh15/jq/blob/R07-T024/work/R07-T024/check.py',
    problemAddressed:
      'In `resistor-color`, the local variable `$colors` stored a color-to-number map while the exercise also exposed a `colors` list operation, causing naming ambiguity.',
    whatModified: [
      'Renamed `$colors` to `$color_codes` at both lookup sites in the reference implementation.',
      'Added `work/R07-T024/check.py` to compare pre-change and post-change outputs across all enabled cases.',
      'Documented the readability refactor in `work/R07-T024/README.md` and saved evidence in `evidence.json`.',
    ],
    filesChanged: [
      'exercises/practice/resistor-color/.meta/example.jq',
      'work/R07-T024/check.py',
      'work/R07-T024/evidence.json',
      'work/R07-T024/README.md',
    ],
    technicalRationale:
      'Distinguishing the lookup table (`$color_codes`) from the list operation (`colors`) improves code clarity without altering any public API or behavior.',
    verificationSummary: '4/4 enabled cases (Black, White, Orange, Colors) matched identically before and after refactor.',
    skillsDemonstrated: ['Code Refactoring', 'Equivalence Checking', 'jq', 'Python'],
  },
  {
    taskId: 'R07-T028',
    prNumber: 106,
    title: 'Harden proverb metadata validation checks',
    exercise: 'exercises/practice/proverb',
    repository: 'S-AI-Projects/jq',
    status: 'open',
    submittedDate: '2026-11-22',
    prUrl: 'https://github.com/S-AI-Projects/jq/pull/106',
    branchUrl: 'https://github.com/fajalshaikh15/jq/blob/R07-T028/work/R07-T028/check.py',
    problemAddressed:
      'Exercise `.meta/config.json` path resolution needed strict validation against missing files, path traversal, and zero-test silent passes.',
    whatModified: [
      'Documented learner stub, reference, Bats test path, and helper resolution from `.meta/config.json`.',
      'Implemented metadata validation rejecting absolute, parent-traversal, and out-of-exercise paths.',
      'Added three negative fixtures (missing reference, missing test, outside-exercise) plus an isolated all-skipped run check.',
    ],
    filesChanged: [
      'work/R07-T028/check.py',
      'work/R07-T028/evidence.json',
      'work/R07-T028/README.md',
    ],
    technicalRationale:
      'Validating config paths before running `bin/validate_one_exercise` prevents silent misconfigurations and ensures test harnesses fail loudly on invalid metadata.',
    verificationSummary: '6/6 real reference cases passed; all 3 invalid fixtures and forced zero-test run rejected.',
    skillsDemonstrated: ['Path Security', 'Negative Testing', 'Python', 'Subprocess Validation'],
  },
  {
    taskId: 'R07-T029',
    prNumber: 105,
    title: 'Add isolated diamond reference checks',
    exercise: 'exercises/practice/diamond',
    repository: 'S-AI-Projects/jq',
    status: 'open',
    submittedDate: '2026-11-22',
    prUrl: 'https://github.com/S-AI-Projects/jq/pull/105',
    branchUrl: 'https://github.com/fajalshaikh15/jq/blob/R07-T029/work/R07-T029/check.py',
    problemAddressed:
      'Needed an isolated checker for `diamond` that validates the maintained reference without mutating the unsolved learner starter file.',
    whatModified: [
      'Created `work/R07-T029/check.py` resolving solution, test, and example paths from `.meta/config.json`.',
      'Added three isolated validation runs: maintained reference, deliberately failing reference, and zero-test selection.',
      'Verified TAP counts, child exit codes, temporary directory cleanup, and unchanged learner-file SHA hashes.',
    ],
    filesChanged: [
      'work/R07-T029/check.py',
      'work/R07-T029/evidence.json',
    ],
    technicalRationale:
      'Running `bin/validate_one_exercise` inside ephemeral copies guarantees zero side effects on the repository working tree while verifying both pass and fail paths.',
    verificationSummary: 'Maintained reference: 5/5 passed; failing reference: 5 assertion failures; empty selection rejected.',
    skillsDemonstrated: ['Isolated Test Runners', 'TAP Parsing', 'Hash Verification', 'Python'],
  },
  {
    taskId: 'R07-T030',
    prNumber: 104,
    title: 'Clarify allergy examples and verify reference cases',
    exercise: 'exercises/practice/allergies',
    repository: 'S-AI-Projects/jq',
    status: 'open',
    submittedDate: '2026-11-22',
    prUrl: 'https://github.com/S-AI-Projects/jq/pull/104',
    branchUrl: 'https://github.com/fajalshaikh15/jq/blob/R07-T030/work/R07-T030/check.py',
    problemAddressed:
      'Learners needed clearer explanation of how bitmask allergy scores map to specific eggs-allergy outcomes and out-of-contract inputs.',
    whatModified: [
      'Added a decision table to the allergies instructions covering three eggs-allergy cases (`false`, `true`, `true`).',
      'Built `work/R07-T030/check.py` to substitute the reference in a scratch copy and run the full validator.',
      'Saved test inputs, expected/actual outputs, and 50-case test counts in `work/R07-T030/evidence.json`.',
    ],
    filesChanged: [
      'exercises/practice/allergies/.docs/instructions.md',
      'work/R07-T030/check.py',
      'work/R07-T030/evidence.json',
    ],
    technicalRationale:
      'Grounding the decision table in the bitmask score specification removes ambiguity around combined allergy scores (e.g., eggs + other allergens).',
    verificationSummary: '50/50 enabled Bats tests executed, 0 skipped, 0 failed; all three eggs cases reproduced.',
    skillsDemonstrated: ['Bitmask Logic', 'Technical Writing', 'Python', 'Bats'],
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'mandi-muse-marketplace',
    title: 'Mandi Muse Marketplace',
    tagline: 'Farmer–Buyer Marketplace with live mandi price edge-function integration.',
    category: 'Web Application',
    status: 'Verified Repository',
    year: '2026',
    problemStatement:
      'Farmers and agricultural buyers often lack a unified, transparent interface to view mandi pricing and connect directly across dedicated buyer and seller workflows.',
    solutionOverview:
      'A full-stack TypeScript web application featuring dedicated routes for Marketplace discovery (`/marketplace`) and Farmer operations (`/farmer`), backed by Supabase edge functions for live mandi price lookups.',
    architectureWorkflow: [
      'Type-safe routing with TanStack Start & TanStack Router (`index.tsx`, `marketplace.tsx`, `farmer.tsx`)',
      'Component library built on Radix UI primitives and Tailwind CSS v4',
      'Data visualization via Recharts and form validation with React Hook Form + Zod',
      'Supabase client & Edge Functions using a configured `Mandi_Price_Key` secret',
    ],
    techStack: ['TypeScript', 'React 19', 'TanStack Start', 'Tailwind CSS', 'Supabase', 'Radix UI', 'Recharts', 'Vitest'],
    role: 'Project Creator / Student Developer',
    individualContribution:
      'Designed the Farmer–Buyer marketplace concept, configured the GitHub repository (`fajalshaikh15/Hacktober`), integrated the Supabase Edge Function secret (`Mandi_Price_Key`) for mandi pricing, and iterated on the Lovable-scaffolded TypeScript codebase.',
    challenges:
      'Integrating external mandi price data securely via Supabase Edge Function secrets without exposing API keys in the client bundle.',
    learned:
      'Structuring multi-route TypeScript React applications with TanStack Router, schema validation with Zod, and managing environment secrets in Supabase.',
    repoUrl: 'https://github.com/fajalshaikh15/Hacktober',
    liveDemoUrl: 'https://webpage-muse-maker.lovable.app',
    previewHighlights: ['Farmer Portal (/farmer)', 'Buyer Marketplace (/marketplace)', 'Live Mandi Price Edge Function'],
  },
  {
    id: 'sai-jq-verification-suite',
    title: 'S&AI jq Track Verification & Tooling',
    tagline: 'Isolated Python test harnesses, mutation checks, and documentation across 10 jq exercises.',
    category: 'Open-Source Engineering',
    status: 'Open-Source Engineering',
    year: '2026',
    problemStatement:
      'Validating maintained Exercism `jq` reference implementations against Bats test suites without mutating learner starter files or allowing silent zero-test passes.',
    solutionOverview:
      'Engineered 10 standalone Python 3 verification scripts (`work/R07-T021` through `R07-T030`) that copy exercises into isolated temporary directories, enforce `.meta/config.json` path safety, run `bin/validate_one_exercise`, and output structured `evidence.json` logs.',
    architectureWorkflow: [
      'Parse `.meta/config.json` and `.meta/tests.toml` to resolve solution, test, and reference paths',
      'Reject path traversal, missing fixtures, and zero-executed-test runs',
      'Run Bats/TAP validators in ephemeral temporary directories and verify learner-stub SHA hashes remain unchanged',
      'Execute mutation tests (`anagram`), timing benchmarks (`isogram`), and Jinja2 generation diffs (`bob`)',
    ],
    techStack: ['Python 3', 'jq 1.7.1', 'Bats 1.14.0', 'GNU Bash', 'TOML / JSON', 'Jinja2'],
    role: 'Open-Source Contributor',
    individualContribution:
      'Authored all 10 verification harnesses, negative test fixtures, complexity/benchmarking notes, code refactors (`$colors` → `$color_codes`), and submitted PRs #104–#113 to `S-AI-Projects/jq`.',
    challenges:
      'Ensuring dotfile-inclusive temporary copies (`.meta/`) worked reliably across exercises and isolating jq process startup overhead from algorithmic scaling.',
    learned:
      'Designing reproducible, side-effect-free test harnesses, TAP output parsing, mutation testing, and writing clear technical rationales for upstream reviewers.',
    repoUrl: 'https://github.com/fajalshaikh15/jq',
    liveDemoUrl: 'https://github.com/S-AI-Projects/jq/pulls?q=is%3Apr+author%3Afajalshaikh15',
    previewHighlights: ['10 Open PRs (#104–#113)', 'Zero-Test & Path-Traversal Guards', 'Mutation & Timing Evidence'],
  },
  {
    id: 'look-alike-website-detector',
    title: 'Look-Alike Website Detector',
    tagline: 'Concept exploration for detecting visual and domain-level phishing look-alike websites.',
    category: 'Security & AI Concept',
    status: 'Concept / In Exploration',
    year: '2026',
    problemStatement:
      'Users frequently encounter spoofed or typosquatted domains that visually mimic trusted websites to harvest credentials.',
    solutionOverview:
      'Early-stage project concept exploring domain similarity heuristics and visual/structural page comparison. Currently in design and research phase — no public repository published yet.',
    architectureWorkflow: [
      'Domain lexical & homoglyph similarity analysis (planned)',
      'DOM structure and visual layout comparison (planned)',
      'Risk scoring and user-facing warning summary (planned)',
    ],
    techStack: ['Python (Planned)', 'AI / ML Heuristics (Planned)', 'Web Security'],
    role: 'Concept Author',
    individualContribution:
      'Defined the problem scope and evaluation criteria as a planned AI & ML + security learning project. Repository not yet published.',
    challenges:
      'Balancing false positives on legitimate brand subdomains against catching subtle homoglyph attacks.',
    learned:
      'How domain-level signals and structural page features complement each other in phishing detection.',
    previewHighlights: ['Concept Stage', 'No Public Repo Yet', 'AI & Security Track'],
  },
];

/**
 * STRICT ACHIEVEMENT RULES:
 * Display ONLY these three achievement titles.
 * No descriptions, no dates, no extra details.
 */
export const achievements: string[] = [
  'Hacktoberfest 2026',
  'Mercedes-Benz Workshop',
  'C Language Finalist',
];

/**
 * STRICT EDUCATION RULES:
 * Display ONLY verified degree, field, and timeline.
 */
export const education: EducationEntry = {
  degree: 'B.Tech',
  field: 'Artificial Intelligence & Machine Learning',
  timeline: '2026 — 2030',
};

export const contactContent: ContactContent = {
  headline: "Have an idea? Let's build something.",
  subtext:
    'Open to software engineering internships, hackathons, collaborative student projects, and open-source discussions.',
};
