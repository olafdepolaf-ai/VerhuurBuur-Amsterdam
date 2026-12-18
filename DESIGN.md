# VerhuurBuur design

## How we reviewed the interface

We used [Unslop](https://github.com/heydamir/unslop) to review the homepage, address map, results list and neighbourhood statistics one screen at a time. We started with screenshots of the running app and identified specific problems, including clipped search text, invisible search boundaries on phones, empty year boxes and a crowded statistics summary.

We made small changes in separate commits, starting with spacing and readability, then checking interaction and data states. When the permit service stopped responding, the homepage lost its recent activity list. We kept that list visible during refresh and made incomplete map results explicit. The [README](./README.md) describes the fallback data, timeouts and remaining work.

## Visual language

- The [NYC Transit Time Cartogram](https://castrio.me/nyc/) informed the paper and ink palette. Keep the two radial washes over the linen gradient from `#f8f3e8` to `#f4edde`.
- Use ink `#17304d` for text, rust `#d75c2e` for highlights and warm white `#fffcf7` for surfaces. Use darker rust for small text and buttons with white labels. Aim for at least 4.5:1 contrast for normal text.
- Set text in Avenir Next with Avenir and Arial fallbacks. Use tabular figures for counts and dates. Separate surfaces with borders and avoid shadows.

## Checks for future changes

1. Run `npm run check` and `python3 -m unittest scripts.test_statistics` from the project root.
2. Compare the affected screen before and after in Dutch and English. Include a narrow phone, a tablet and a desktop. We used 320, 375, 768 and 1280 CSS pixels across the review.
3. Check keyboard focus, touch targets, wrapping and horizontal scrolling. Verify the selected period fits beside the sticky area name.
4. Test a first visit, a saved list, a delayed update, an invalid response and partial or complete outages. We simulated failures and recovery in a local browser. Treat live service availability as a separate check.

## VerhuurBuur home

- Keep the radar mark, Avenir Next, paper gradients and ink text. Allow 16px side margins on phones and 24px on larger screens.
- Use a short address prompt and a 48px search field on phones, 56px on desktop. Use dark rust behind white button text and an ink outline for focus. Separate suggestions with a border.
- Group recent permits in one list with 48px minimum row height. Let the address wrap and keep the short date on one line. Each address is a keyboard-accessible button.
- Plot monthly counts in rust with a shared baseline and labelled gridlines. Show the year total at rest and the selected month in ink on hover, touch or keyboard input. Keep the whole series in a single tab stop.

## Address map

- Fit the full search radius on phones and desktop when the address or radius changes. Draw the boundary in dashed ink and leave room for attribution.
- The ink pin marks the search centre. Rust dots indicate a current-year record and slate dots indicate earlier years only. Match the legend and result dots to the map. Keep the legend accessible at every width.
- Place area search and year counts in opposite top corners. Keep zoom and legend at the bottom, above attribution. Use solid paper controls with 40px targets, 8px corners and no shadows.

## Address results

- Show only the years with visible registrations, newest first. Each year links to its publication. Use 14px tabular numerals and dark rust for the current year.
- Align counts, addresses and links on a 16px inset. Keep address buttons and publication links separate. Use the ink pin and a paper tint for the selected address.
- Open the filter panel above the mobile results bar and below the desktop toolbar. Keep it scrollable on short screens and preserve the list state when changing filters.

## Recent activity

- Keep three clickable publications directly below the address search, even while the source is slow. Show dates, an external link to more publications and a short status while refreshing or if the update fails.

## Neighbourhood statistics

- Combine the latest complete calendar year and its neighbourhood comparisons in one summary. Keep counts right-aligned, retain the district and show the data date separately from the year being compared.
- Keep the period selector and search directly above the table. Group the two units in one control with an ink background on the active choice. Preserve the sticky area names when scrolling horizontally.
