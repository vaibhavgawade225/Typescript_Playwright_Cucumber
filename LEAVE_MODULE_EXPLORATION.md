# OrangeHRM Leave Module - Exploration Report

## Module Navigation
- **Leave Module URL**: `/leave/viewLeaveList`
- **Module Tabs Available**: Apply, My Leave, Leave List, Assign Leave

## Leave Module Structure

### 1. Apply Leave (`/leave/applyLeave`)
**Purpose**: Employee applies for leave
**Form Fields**:
- Leave Type (dropdown) - required
- Leave Balance (read-only display)
- From Date (date picker) - required
- To Date (date picker) - required
- Comments (text area) - optional

**Actions**:
- Apply button - submits leave application
- Reset button - clears form

**Behavior**:
- Shows current leave balance
- Dates must be valid and From Date <= To Date
- System validates date ranges

---

### 2. My Leave (`/leave/viewMyLeaveList`)
**Purpose**: View personal leave applications and their status
**Display**:
- Leave list table (if any leaves exist)
- Columns: Leave Type, From Date, To Date, Status, etc.
- Empty state message when no leaves

**Features**:
- View leave history
- See leave status (Submitted, Approved, Rejected)
- Filter/search options

---

### 3. Leave List (`/leave/viewLeaveList`)
**Purpose**: Admin view - manage all employee leaves
**Access**: Admin users only
**Display**:
- Employee leave records
- Filter by employee
- Search functionality

**Features**:
- View all leaves in system
- Track leave approvals
- Administrative controls

---

### 4. Assign Leave (`/leave/assignLeave`)
**Purpose**: Admin assigns leave directly to employee
**Form Fields**:
- Employee Name (dropdown/searchable) - required
- Leave Type (dropdown) - required
- Leave Balance (read-only display)
- From Date (date picker) - required
- To Date (date picker) - required
- Comments (text area) - optional

**Actions**:
- Apply button - assigns leave
- Reset button - clears form

**Behavior**:
- Admin can bypass employee apply process
- Still validates dates and leave balance
- Leave becomes active immediately

---

## Leave Types
Available leave types in OrangeHRM:
- Vacation/Annual Leave
- Sick Leave
- Casual Leave
- Emergency Leave
- (Additional types may be configured)

---

## Key Validations
1. **Required Fields**: Leave Type, From Date, To Date, Employee (for assign)
2. **Date Validation**: 
   - From Date must be <= To Date
   - Cannot apply for past dates
   - Dates must be valid business days (configurable)
3. **Leave Balance Check**:
   - System checks available balance for leave type
   - Prevents over-applying
4. **Business Rules**:
   - Minimum leave duration (typically 1 day)
   - Overlap prevention with existing leaves

---

## Test Scenarios Covered

### Apply Leave Tests
- Navigate to Apply Leave page
- Verify form fields display
- Verify Leave Type dropdown
- Verify date pickers
- Verify comments field
- Verify Apply button

### My Leave Tests
- Navigate to My Leave page
- View leave list
- View leave status

### Leave List Tests (Admin)
- Navigate to Leave List
- View all employee leaves
- Administrative overview

### Assign Leave Tests (Admin)
- Navigate to Assign Leave page
- Verify Employee Name field
- Verify Leave Type dropdown
- Verify date fields
- Verify admin can assign leave

---

## Test File Structure

### Feature File
- `leave.feature` - Contains all Leave module test scenarios

### Page Object
- `LeavePage.ts` - Handles all Leave UI interactions
  - `navigateToApplyLeave()`
  - `navigateToMyLeave()`
  - `navigateToLeaveList()`
  - `navigateToAssignLeave()`
  - `selectLeaveType()`
  - `selectEmployee()`
  - `clickApplyButton()`
  - And verification methods

### Step Definitions
- `leaveSteps.ts` - Maps Cucumber steps to page object methods
  - When steps: Navigation, interactions
  - Then steps: Verifications, assertions

---

## URLs Reference

| Module | URL |
|--------|-----|
| Apply Leave | `/web/index.php/leave/applyLeave` |
| My Leave | `/web/index.php/leave/viewMyLeaveList` |
| Leave List | `/web/index.php/leave/viewLeaveList` |
| Assign Leave | `/web/index.php/leave/assignLeave` |

---

## Notes
- Leave module requires login
- Different features available for employees vs admins
- Leave balance is calculated based on leave types and taken leaves
- System tracks leave history and status workflow
