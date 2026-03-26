# Verizon-Safe Local Dependency Workflow

## Purpose
This document defines the exact process to follow when the app depends on private Verizon packages such as:

- `cds-mui-theme`
- `cds-verizon-fonts`
- `cds-verizon-icons`

and those packages are available locally on the developer machine, but **not installable from public npm**.

The goal is to let development continue locally **without creating handoff, export, or import issues later**.

---

## Core rule

You may temporarily change dependency **source**, but you must not change dependency **behavior**.

That means:

- It is acceptable to temporarily point `package.json` to local copies of the same packages for local development.
- It is **not** acceptable to:
  - modify those packages
  - depend on behavior that exists only in your local copy
  - add custom hacks that only work on your machine

The final codebase must remain compatible with Verizon's expected package setup.

---

## What is safe vs unsafe

### Safe
- Using local copies of the same Verizon packages as a temporary install source
- Keeping the same package names
- Keeping the same package versions
- Treating the local packages as read-only
- Making app-level UX/layout/component changes only
- Restoring `package.json` and `package-lock.json` before handoff

### Unsafe
- Committing `file:` dependencies
- Editing the local CDS packages
- Introducing new dependency versions without approval
- Importing new APIs/components that may not exist in Verizon's actual package version
- Relying on local-only file paths during handoff
- Assuming local environment parity without verification

---

## Key principle

There are two separate layers:

### 1. App code layer
This includes:
- `.jsx`, `.tsx`, `.js`, `.ts`
- MUI component usage
- layout changes
- UX changes
- safe structural styling changes

These do **not** automatically change `package.json`.

### 2. Dependency configuration layer
This includes:
- `package.json`
- `package-lock.json`
- install source
- version resolution
- node_modules contents

This is the risky layer for handoff and portability.

You must keep these two layers mentally separate.

---

## Approved workflow

## Phase 1 - Baseline protection
Before touching anything:

1. Create a clean backup or git commit.
2. Save copies of:
   - `package.json`
   - `package-lock.json`
3. Confirm the current declared versions of the Verizon packages.
4. Record the local paths to your package copies.
5. Verify the local copies are the same intended package versions.

### Required checkpoint
Do not proceed unless you know:
- current package versions
- local package locations
- whether those local packages are read-only

---

## Phase 2 - Temporary local dependency setup
Only if required for local development:

1. Update `package.json` temporarily to local `file:` paths.
2. Do **not** rename packages.
3. Do **not** change versions casually.
4. Do **not** edit the local CDS packages.

### Example temporary change
From:

```json
"cds-mui-theme": "^6.0.2"
```

To:

```json
"cds-mui-theme": "file:../local-path/cds-mui-theme"
```

Repeat only for the packages that are truly blocked.

### Rules during this phase
- Local packages are install sources only.
- They are not a customization surface.
- No direct edits inside those package folders.

---

## Phase 3 - Local install and environment verification
After the temporary dependency source change:

1. Run install.
2. Confirm app starts successfully.
3. Confirm fonts/icons/theme render.
4. Confirm there are no missing imports.
5. Confirm there are no package resolution conflicts.

### Required verification checklist
- App runs locally
- Theme package resolves
- Font package resolves
- Icon package resolves
- No runtime crashes caused by package mismatch

If this fails, stop and correct environment issues before making app changes.

---

## Phase 4 - App development rules
Once local setup works, app changes are allowed.

### Allowed changes
- UX improvements
- layout restructuring
- MUI component cleanup
- alignment fixes
- read-only display corrections
- neutral structural changes

### Not allowed
- editing Verizon packages
- custom patches inside `node_modules`
- theme overrides that exist only to mimic Verizon visuals
- imports from undocumented or uncertain APIs in local CDS packages
- new package additions unless explicitly required

### Critical discipline
All app changes must be written as if the packages were installed normally from Verizon's real environment.

That means:
- use supported APIs only
- do not depend on local-only quirks
- do not introduce machine-specific assumptions

---

## Phase 5 - Drift prevention during development
Environment drift is the real risk.

### Drift means
Your app code starts depending on something unique to your local package copies.

### To prevent drift
- Do not modify local CDS package source
- Do not import new package internals without confirmation
- Do not rely on local build hacks
- Keep a change log of new package-level usage
- Prefer existing app patterns when using CDS/MUI components

### Practical rule
If you are unsure whether something is standard or local-only, do not use it.

---

## Phase 6 - Pre-handoff cleanup
Before handing off to Saketha, Chaitanya, or anyone importing into Verizon:

1. Revert `package.json` to the original version-based references.
2. Revert `package-lock.json` to the original or approved state.
3. Remove local `file:` references completely.
4. Ensure no machine-specific paths remain anywhere in the repo.
5. Ensure no code depends on local-only package behavior.
6. Confirm no temporary install notes are required to run the app in Verizon.

### Mandatory final dependency state
`package.json` must look like the expected Verizon versioned package form, for example:

```json
"cds-mui-theme": "^6.0.2",
"cds-verizon-fonts": "^0.0.5",
"cds-verizon-icons": "^0.0.19"
```

and **not** like this:

```json
"cds-mui-theme": "file:../some-local-path/cds-mui-theme"
```

---

## Phase 7 - Final verification
Before final export/handoff, verify all of the following:

### Dependency verification
- `package.json` reverted correctly
- `package-lock.json` reverted correctly
- no `file:` dependencies remain
- no local machine paths remain

### Code verification
- app code changes are committed cleanly
- no edits were made to local CDS packages
- no local-only APIs are used
- no imports point into private local folders

### Function verification
- app logic still works
- UX changes still work
- no broken imports
- no build blockers

### Handoff verification
- repo is portable
- package manifest is portable
- no machine-specific setup is required from your side

---

## Red flags
If any of these are true, stop and fix them before handoff:

- `package.json` still contains `file:` paths
- `package-lock.json` references local paths
- someone edited the local CDS packages directly
- app imports something that only exists in your local package copy
- the app only runs because of machine-specific paths
- there are unexplained differences between local rendering and Verizon screenshots

---

## Decision rules

### If you need local packages only to install and run
Proceed temporarily, but revert before handoff.

### If you need to edit the local package contents
Do not proceed. That is no longer a safe workaround.

### If UI changes require something that only your local package version supports
Do not use it unless confirmed as part of Verizon's real environment.

### If you are unsure whether a dependency change is portable
Assume it is not portable until proven otherwise.

---

## Minimal working process summary

1. Backup `package.json` and `package-lock.json`
2. Temporarily switch Verizon packages to local `file:` references if needed
3. Install and verify local app works
4. Make only app-level changes
5. Do not edit the local CDS packages
6. Avoid local-only behavior
7. Revert `package.json` and `package-lock.json`
8. Verify no local paths remain
9. Validate app and handoff portability

---

## Final standard
The workaround is acceptable only if:

- it helps you develop locally
- it leaves no trace in the final handoff
- it does not change the intended dependency behavior
- it does not create environment-specific coupling

If those four conditions are not true, the process is not safe.

