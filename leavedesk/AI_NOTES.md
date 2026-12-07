# AI usage log

Capstones 1 to 4 were built by our team. We used an AI coding assistant (Claude Code) partially, mainly for some of
the tougher parts where we got stuck, and to review our work against the workshop plan. The normal screens, routes,
rules and most tests were written by us. Another team's public repository (naren2601/leave-capstone) was read for
reference before the start, and the layout of this file follows theirs.

## Our requirements and decisions

These were decided by us. For a few of them we asked the assistant for options and then picked one.

- Follow the workshop plan and keep the code simple
- Annual 24 days with 7 days' notice, sick 12 and 3 days back, casual 10 and one day at a time
- Reason of 3 to 200 characters, account locked for 10 minutes, own waiting times, 8 rows per page
- Own demo people
- Weekends and festival days are not counted, with a free calendar
- Team clash warning for managers, and a days preview for employees
- Long weekend finder, team calendar and a new screen design
- Coming up strip, request history, calendar file and dark mode
- Check the whole project against the plan

## Where the assistant helped

We only went to the assistant for the tough tasks:

1. Stopping the same request from being approved twice at the same time (version check and row locks).
2. The outbox worker and the live notifications with PostgreSQL LISTEN/NOTIFY and server-sent events.
3. Reading the query plans in `PERF.md`, and the partial unique index and keyset paging.
4. Reading Google's holiday calendar file (long lines and two festivals on one day).
5. Fixing Playwright tests that passed even though the dialog bug was still there.
6. Checking the whole project against the workshop PDF at the end.

## Main prompts (shortened)

1. Two managers can approve the same request at once and the days are taken twice. How do we stop this?
2. How do we send notifications after the request is saved, without losing them if the server stops?
3. The history query is slow on 100,000 rows. Explain this query plan.
4. How do we read the holidays from Google's public calendar file?
5. Our E2E test passes but the bug is still there. Why?
6. Read and check everything against the PDF and the rules, and tell us what is missing.

## What was asked and produced

| Step | Ours | Help from the assistant |
|---|---|---|
| Day 1 | `SPEC.md`, `leavedesk/domain/`, `demo.py`, unit tests | reviewed the rules |
| Day 2 | `API_SPEC.md`, `leavedesk/api/`, API tests, Dockerfile and Compose file | double approval fix |
| Day 3 | `SCHEMA.md`, `leavedesk/db/`, migrations | outbox worker, query plans in `PERF.md` |
| Day 4 | `UI_SPEC.md`, `frontend/`, Vitest tests | live notifications, Playwright fixes |
| Extras | team clash warning, days preview, team calendar, request history, calendar file, dark mode | holiday import, long weekend finder |

## Issues found and fixed

1. **The same request could be approved twice at once.** The days were taken twice. Found by a parallel test. Fixed by
   comparing the version before saving.
2. **The example secret was accepted (security).** The app now refuses to start with it.
3. **Very big numbers and a NUL character gave a 500.** They now get a 422.
4. **A person without a manager could apply.** Nobody could approve it. Now refused.
5. **The history query used the wrong index.** Found by reading the plans. Fixed with a partial unique index.
6. **Two holidays on one date lost a name.** Both names are kept.
7. **Back in the dialog still approved, rejected or cancelled the request.** The test looked before the dialog had
   closed, so it passed. Seen in screenshots during the redesign. Fixed, and the test now waits.

Rejected: some of the assistant's suggestions, like the first leave limits and demo people, and in-memory code left
over after Day 3.

## Limits

- Emails are a stub, and one can be sent twice if the server stops between sending and saving.
- Google's holiday dates are general. The company's own list must be checked every year.
- Row-level security and the PWA stretch goals are not done.

