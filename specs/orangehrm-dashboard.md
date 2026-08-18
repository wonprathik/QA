# Test Plan: OrangeHRM Dashboard

**Target:** `https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index`
**Seed:** `Test/seed.spec.ts`
**Preconditions (all scenarios):** Fresh browser context, no prior session/cookies. Valid demo credentials available (`Admin` / `admin123`).

**Known environment quirk:** `opensource-demo.orangehrmlive.com` is a shared public instance. Its display language is a server-side/admin-configurable setting, not driven by browser locale or `Accept-Language` — it has been observed switching between English and Chinese between test runs, presumably because other visitors share and can reconfigure this instance. Locators in the generated specs are therefore built on language-independent attributes (`input[name=...]`, `href`, stable CSS classes) rather than visible text wherever the DOM allows it. Widget header text (e.g. "Time at Work") and alert text (e.g. "Invalid credentials") were verified to be hardcoded/untranslated in this app and are safe to match literally.

## OrangeHRM Dashboard

### 1. Successful Login Redirects to Dashboard
**Steps:**
1. Navigate to the login page
2. Enter valid username and password
3. Click "Login"

**Expected:** URL changes to `.../dashboard/index`; page header reads "Dashboard"; no error banner present.
**Success criteria:** Dashboard header visible within timeout; failure if still on login page or an error is shown.

### 2. Invalid Credentials Are Rejected
**Steps:**
1. Navigate to the login page
2. Enter an invalid username and password
3. Click "Login"

**Expected:** Stays on login page; error alert "Invalid credentials" is displayed; dashboard is never reached.
**Success criteria:** Error message visible; URL still contains `/auth/login`.

### 3. Core Dashboard Widgets Render
**Steps:**
1. Log in with valid credentials
2. Land on the dashboard

**Expected:** The following widgets are visible: "Time at Work", "My Actions", "Quick Launch", "Buzz Latest Posts", "Employees on Leave Today", "Employee Distribution by Sub Unit", "Employee Distribution by Location".
**Success criteria:** All 7 widget headers present; failure if any is missing or the dashboard shows a loading/error state.

### 4. Sidebar Navigation Menu Is Present and Functional
**Steps:**
1. From the dashboard, verify the left sidebar lists top-level modules (Admin, PIM, Leave, Time, Recruitment, My Info, Performance, Dashboard, Directory, Maintenance, Claim, Buzz)
2. Click "PIM"
3. Verify navigation
4. Click "Dashboard" to return

**Expected:** Each menu item is visible; clicking navigates to the corresponding module URL; returning to Dashboard restores the widgets.
**Success criteria:** URL and page heading match the target module after each click.

### 5. Quick Launch Widget Shortcuts Navigate Correctly
**Steps:**
1. On the dashboard, locate the "Quick Launch" widget
2. Click the "Assign Leave" tile
3. Verify navigation to the Leave Assign page

**Expected:** The tile navigates to its corresponding page.
**Success criteria:** Correct page heading/URL loads; failure if navigation stalls or the wrong page loads.

### 6. User Dropdown Menu and Logout Flow
**Steps:**
1. Click the top-right user avatar/name dropdown
2. Verify options ("About", "Support", "Change Password", "Logout") are visible
3. Click "Logout"

**Expected:** Dropdown opens with expected options; logout returns the user to the login page and invalidates the session.
**Success criteria:** Redirected to `/auth/login`; navigating back does not show dashboard content.
