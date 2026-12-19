# Data model

## Setup
- No persistent data store is configured.

## Reports
- Initial sample reports are defined in `src/app/page.tsx`.
- User-submitted reports are held in React state for the current page session only.
- Optional uploaded media uses browser object URLs and is revoked when the page unmounts.
