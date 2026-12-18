## Overview

Design tokens extracted from CSSOM frequency analysis without LLM interpretation.

## Colors
- **Color-1** (#17304d): Frequency rank #1 (157 occurrences)
- **Color-2** (#5f6f7f): Frequency rank #2 (20 occurrences)
- **Color-3** (#fffcf7): Frequency rank #3 (14 occurrences)
- **Color-4** (#d75c2e): Frequency rank #4 (10 occurrences)
- **Color-5** (#fff8ef): Frequency rank #5 (6 occurrences)
- **Color-6** (#000000): Frequency rank #6 (6 occurrences)
- **Color-7** (#9d968e): Frequency rank #7 (2 occurrences)
- **Color-8** (#0000ee): Frequency rank #8 (2 occurrences)

## Typography

Mixes Avenir Next and Arial for visual contrast. Weight range spans regular, bold. Sizes range from 13.3333px to 16px.

## Elevation

This design uses no shadows. Depth is conveyed through border contrast and surface color variation.

## Components

(none detected)

## Do's and Don'ts
- Do maintain consistent spacing using the base grid
- Do use the primary color only for the single most important action per screen
- Don't mix rounded and sharp corners in the same view
- Do maintain WCAG AA contrast ratios (4.5:1 for normal text)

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
