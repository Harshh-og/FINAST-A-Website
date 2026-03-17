# Content Map

Update website content from this folder.

- `site.ts`: Brand name, theme line, host, and top-level identity text.
- `events.ts`: Event cards, dynamic event pages, hero stats, hero bullets, and highlight image paths.
- `schedule.ts`: Reporting/opening moments, venue-wise schedule, and online event list.
- `sponsors.ts`: Sponsor marks and sponsor tiers.
- `institution.ts`: Homepage and about-page institutional copy.
- `people.ts`: Principal/Chairperson/Convenor notes, organising committee names, portrait paths, and contact directory.
- `bank.ts`: FINSTER BANK story, history, features, mechanics, rules, and star-investment notes.
- `media.ts`: Logo placeholders and homepage event gallery image paths.

Image placeholders live in `public/images/placeholders` and `public/images/gallery`.
Replace those files directly or update the paths inside the content files above.

`lib/data.ts` only re-exports content from this folder so the rest of the app can keep stable imports.
