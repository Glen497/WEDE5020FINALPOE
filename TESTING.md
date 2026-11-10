# Testing checklist

Run the site through Visual Studio Code Live Server so `assets/programmes.json` can be fetched. This is a checklist for recording real test results, not a claim that every manual check has already been completed.

## Browser and responsive checks

- [ ] Open each of `index.html`, `about.html`, `programmes.html`, `fees.html`, `enquiry.html`, `contact.html` and `faq.html` from the site navigation.
- [ ] Check the desktop layout at approximately 1440 × 900.
- [ ] Check tablet layout at approximately 768 × 1024.
- [ ] Check a narrow phone layout at approximately 375 × 812; confirm there is no horizontal page overflow.
- [ ] Open and close the mobile navigation with mouse, keyboard and Escape.
- [ ] Use Tab and Shift+Tab to reach navigation, links, controls, dialogs and buttons; confirm focus remains visible.
- [ ] Enable reduced motion in the operating system/browser and confirm transitions do not interfere.

## Content and assets

- [ ] Confirm programme cards load from `assets/programmes.json`.
- [ ] Confirm all referenced photographs and the SVG favicon load.
- [ ] Confirm every image has suitable alternative text.
- [ ] Confirm internal links and page anchors open their intended destinations.
- [ ] Confirm `robots.txt` and `sitemap.xml` are present; replace the sitemap domain before deployment.

## Interactions

- [ ] Search programmes by name and by a skill phrase.
- [ ] Filter programmes by category and combine the filter with search.
- [ ] Open and close programme details using the Learn more button, close button and Escape.
- [ ] Open and close each gallery image in the lightbox using the button, close button and Escape.
- [ ] Expand FAQ entries; confirm only one answer remains open.
- [ ] Open an enquiry link from a programme and confirm that programme is selected in the form.

## Calculator arithmetic

- [ ] Choose Puppy Training, 4 weeks, 1 dog, no extras and VAT off: programme cost and total should be R1,200.00; discount and VAT should be R0.00.
- [ ] Choose Basic Obedience, 8 weeks, 2 dogs and no extras: programme cost/subtotal R7,200.00; sample discount R360.00; amount before VAT/final estimate R6,840.00 with VAT off.
- [ ] For that second case, enable VAT at 15%: VAT should be R1,026.00 and final estimate R7,866.00.
- [ ] Add an optional service and confirm it is included in subtotal and the duration discount base.
- [ ] Set number of dogs below 1, above 5 or to a fraction; confirm an error is displayed and no invalid estimate is presented.
- [ ] Set VAT outside 0–100% while enabled; confirm the calculator reports an error.
- [ ] Turn VAT off; confirm VAT returns to zero and the rate control is disabled.

## Form validation

- [ ] Submit each form empty; confirm required-field messages appear and focus moves to the first invalid control.
- [ ] Enter an invalid email address and confirm it is rejected.
- [ ] Enter a phone number with invalid characters, too few digits and too many digits; confirm rejection.
- [ ] Enter valid sample values in each required field; confirm a demonstration success message appears.
- [ ] Confirm the success message states that information was not sent or stored.

## Record actual results

| Date and browser | Test area | Result and notes |
|---|---|---|
| 11 Nov 2026 · content review | Fictional demonstration details | Confirmed sample address, `.example` email, inactive phone, operating hours, trainer profiles/credentials, programme rates, booking/payment examples and home quotes are explicitly identified as fictional. Confirmed no client approval, real VAT status or real booking/payment function is claimed. |
| 10 Nov 2026 · integrated browser | Page rendering and programme data | Opened all seven pages individually; five programme records populated from JSON in the browser. |
| 10 Nov 2026 · integrated browser | Programme images | All five programme-card images loaded successfully and reported non-zero natural image widths. |
| 10 Nov 2026 · integrated browser | Mobile, search and modal | At 375 px, the programmes page had no horizontal overflow; the mobile menu and More dropdown opened. Searching “recall” showed 3 results, the puppy filter showed 1, and the programme detail dialog opened. |
| 10 Nov 2026 · integrated browser | Calculator | Basic Obedience, 8 weeks, 2 dogs: subtotal R7,200.00; discount R360.00; VAT off total R6,840.00; at 15% VAT, R1,026.00 and R7,866.00 total. Puppy Training, 12 weeks, 1 dog and R350 extra: subtotal R3,950.00; discount R395.00; pre-VAT R3,555.00; VAT R533.25; total R4,088.25. Zero dogs and a blank enabled VAT rate displayed errors. |
| 10 Nov 2026 · integrated browser | Forms and FAQ | Empty enquiry showed validation; valid sample details showed the demonstration success notice. Contact rejected an invalid email and phone, then showed the success notice for valid sample values. Opening a second FAQ answer closed the first. |
| 10 Nov 2026 · workspace diagnostics | Source diagnostics | No diagnostics were reported for the seven HTML pages, CSS, JavaScript or programme JSON. |

These checks were performed in the integrated browser using local workspace pages and browser automation. They are not a substitute for opening the project with Live Server on the student’s own Visual Studio Code installation. The 768 px/tablet layout and a full keyboard-only/manual screen-reader pass still need to be checked by the student before final submission.
