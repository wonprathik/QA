# To Do Kanban - Automation Framework

Hybrid automation framework (**Page Object Model + Data-Driven**) built with
[Playwright](https://playwright.dev/) + TypeScript for the
[To Do Kanban app](../todo-kanban).

## Framework structure

```
automation-framework/
├── pages/                  # Page Object Model — one class per screen/component
│   ├── BasePage.ts         # shared helpers: navigation, localStorage reset/read
│   ├── BoardPage.ts        # the Kanban board: columns, filters, drag-and-drop
│   └── TaskModalPage.ts    # the create/edit task modal
├── fixtures/
│   └── testFixtures.ts     # extends Playwright's test with boardPage/taskModal
│                           # fixtures; boardPage always starts from a clean board
├── testdata/                # JSON data sets consumed by data-driven specs
│   ├── createTask.data.json
│   ├── addFromColumn.data.json
│   └── priorityFilter.data.json
├── utils/
│   └── dataReader.ts        # loads a JSON file from testdata/
├── Tests/                   # one spec file per test case
│   ├── TC01_BoardDefaultColumns.spec.ts
│   ├── TC02_CreateTask_DataDriven.spec.ts
│   ├── TC03_AddTaskFromEachColumn_DataDriven.spec.ts
│   ├── TC04_EditTask.spec.ts
│   ├── TC05_DeleteTask.spec.ts
│   ├── TC06_DragAndDropBetweenColumns.spec.ts
│   ├── TC07_SearchFilter.spec.ts
│   ├── TC08_PriorityFilter_DataDriven.spec.ts
│   ├── TC09_TagFilter.spec.ts
│   ├── TC10_CombinedFilters.spec.ts
│   ├── TC11_OverdueIndicator.spec.ts
│   ├── TC12_TitleValidation.spec.ts
│   ├── TC13_EscapeKeyClosesModal.spec.ts
│   ├── TC14_CancelDiscardsChanges.spec.ts
│   ├── TC15_DataPersistsAfterReload.spec.ts
│   ├── TC16_DragWhileFiltered_Regression.spec.ts
│   └── BUG001_AddIconAllColumns_Regression.spec.ts
├── playwright.config.ts
├── package.json
└── tsconfig.json
```

## Design decisions

- **Page Object Model** — every locator and interaction with the board or the
  modal lives in `pages/`, never inline in a spec. Specs read like test
  cases, not selector soup.
- **Stable selectors** — locators are built on `data-testid` attributes added
  to the app (`src/components/*.tsx`), not on CSS classes or visible text, so
  a future redesign of the app's styling won't break the suite.
- **Data-driven** — test cases whose steps are identical but whose inputs
  vary (creating tasks with different field combinations, adding from each
  column, filtering by each priority) read their inputs from `testdata/*.json`
  instead of being copy-pasted per data set.
- **Isolated state** — the `boardPage` fixture clears `localStorage` and
  reloads before every test, so tests never depend on execution order.
- **Regression tests** — `TC16` and `BUG001_*` directly encode two real bugs
  found and fixed during development (drag-and-drop corrupting order under
  an active filter, and the "+" icon missing on two of the three columns),
  so a future change that reintroduces either will fail the suite.

## Prerequisites

The app under test must be running locally:

```bash
cd ../todo-kanban
npm install
npm run dev   # serves at http://localhost:5173
```

## Setup

```bash
cd automation-framework
npm install
npx playwright install chromium
```

## Running the tests

```bash
npm test              # headless, all specs
npm run test:headed   # watch it run in a real browser window
npm run test:debug    # Playwright inspector, step through a test
npm run report        # open the last HTML report
```

Run a single spec:

```bash
npx playwright test Tests/TC06_DragAndDropBetweenColumns.spec.ts
```

Point the suite at a different environment:

```bash
BASE_URL=http://localhost:4173 npm test
```
