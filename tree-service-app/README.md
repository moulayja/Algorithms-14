# Tree Crew Desk

A one-page office app for a tree removal company. Open `index.html` in a browser; no build step.

- **Today**: the day's run sheet with start times, crews, power-line warnings and safety-check progress, plus booked value per day for the week and a follow-up list (new leads, quotes with no answer after 5 days, finished jobs not yet paid).
- **Jobs**: a board by status (Lead, Quoted, Scheduled, Done/unpaid, Paid) with search.
- **New quote / job**: list each tree (species, height, trunk diameter, hazard, stump) and the price updates as you type. You can copy the quote or invoice as text to send to the customer. Each job also has a schedule, crew assignment, notes and a job-site safety checklist.
- **Rates**: per-foot and per-inch removal rates, stump grinding, haul-away, crane, minimum charge, tax and crew names.

Pricing: removal = (height × $/ft + trunk inches × $/in) × hazard factor (near a building ×1.3, near power lines ×1.6) × access factor, then stumps, haul-away, crane, adjustments, the minimum charge and tax.

Opened as a local file, data is saved in the browser's localStorage. Published as a Claude artifact, jobs are shared live with everyone the page is shared with.
