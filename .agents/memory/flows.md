# Flows

## Browse reports
1. The home page renders sample reports from local page data.
2. Category buttons and text search filter the in-memory report list.

## Submit a report
1. The form validates the destination, details, category, and optional media size/type.
2. A valid report is added to local React state and marked as needing verification.
3. Reports are not sent to a server and do not persist across reloads.
