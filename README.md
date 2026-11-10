# Pawsitive Pet Academy

**WEDE5020 Final Portfolio of Evidence — Higher Certificate in Mobile and Web Development**  
**Prepared by:** Glen Mudau  
**Project:** Pawsitive Pet Academy

This project is a responsive, multi-page website concept for an organisation offering dog training and pet education. It is built with HTML5, CSS3 and plain JavaScript. Programme details are stored in JSON. There is no build step or external JavaScript framework.

> **Project-content note:** The academy’s real address, email, phone number, operating hours, trainer credentials, confirmed prices, VAT status, booking/payment arrangements and client approvals were not supplied. The website does not invent these facts. Prices and discount rules are clearly illustrative; contact details and location are marked as unconfirmed. Example testimonials are labelled as illustrative, not customer evidence.

## 1. Project introduction

The website introduces Pawsitive Pet Academy and provides a place for prospective dog owners to explore puppy training, obedience, behaviour support and socialisation options. It includes a fee estimate, front-end enquiry/contact demonstrations, FAQs and supporting project documentation.

## 2. Project objectives

- Present the academy concept in a clear, professional and consistent way.
- Make five training programme descriptions easy to browse, search and compare.
- Let a visitor calculate an indicative fee before making an enquiry.
- Demonstrate accessible navigation, interactive content and form validation using core web technologies.
- Provide page metadata, internal links and search-engine files as a foundation for a later live website.

## 3. Client organisation profile

Pawsitive Pet Academy is described in this POE as a dog-training and pet-education organisation. The site’s proposed approach is reward-based and welfare-aware. The brief did not include a verified organisational history, staff profiles, qualifications, location or contact details, so no founder biography, trainer credentials or physical address is claimed.

## 4. Problem statement

Dog owners may need practical information about training choices, duration and cost before they can decide what support is suitable. A website with disconnected information or no fee guidance can make that first step harder. This project brings programme details, an indicative calculator and enquiry guidance together in one responsive interface.

## 5. Purpose of the website

The website is intended to explain the academy concept, present the five programme options, help visitors estimate possible fees, answer common questions and demonstrate how an owner could submit an enquiry. Enquiry and contact forms are front-end demonstrations only; they do not send or store information.

## 6. Target audience

- New puppy owners looking for early foundations.
- Dog owners interested in everyday obedience or advanced skills.
- Owners looking for initial behaviour guidance or structured socialisation.
- People comparing training options and indicative costs.

## 7. Website requirements

The website uses semantic HTML, responsive CSS and plain JavaScript. It includes seven pages, shared navigation and footer links, local dog photographs, a JSON programme catalogue, search and filters, an accessible detail dialog and photo lightbox, an FAQ accordion, form validation, a fees calculator, basic SEO metadata and launch/testing documentation.

## 8. Website structure

```text
Pawsitive-Pet-Academy/  (suggested folder name for hand-in)
├── index.html
├── about.html
├── programmes.html
├── fees.html
├── enquiry.html
├── contact.html
├── faq.html
├── css/
│   └── style.css
├── js/
│   ├── main.js
│   ├── validation.js
│   └── fees.js
├── images/
│   ├── paw-print.svg
│   └── training-session.svg
├── assets/
│   ├── programmes.json
│   └── images/  (existing local dog photographs)
├── robots.txt
├── sitemap.xml
├── README.md
├── CHANGELOG.md
└── TESTING.md
```

The supplied workspace folder is named `XHAW FINAL POE`; the files above are at its root. If your submission requires the named project directory, rename that folder to `Pawsitive-Pet-Academy` after copying it.

## 9. Design decisions

The visual direction is warm, calm and nature-inspired. Large serif headings pair with a clean sans-serif body face. Rounded cards, generous spacing, clear buttons and repeated layouts help visitors recognise the site’s patterns. The layout prioritises readable content and an obvious next action on each page.

## 10. Colour palette

| Colour | Hex value | Use |
|---|---|---|
| Forest green | `#234B35` | Main brand colour, buttons and headings |
| Dark green | `#142D20` | Header/footer and dark overlays |
| Cream | `#F8F5EC` | Warm page and card backgrounds |
| White | `#FFFFFF` | Main content and form surfaces |
| Beige | `#E8DDC8` | Soft accent and decorative details |
| Warm orange | `#D99A52` | Small highlights and keyboard-focus outline |

## 11. Navigation implementation

Every page uses the same primary navigation and footer. The current page is identified with `aria-current`. At narrower widths a button toggles the navigation and updates `aria-expanded`; Escape closes it. A native `details`/`summary` control provides the More dropdown. A skip link helps keyboard users jump to the page content.

## 12. HTML implementation

Each document uses HTML5 landmarks such as `header`, `nav`, `main`, `section` and `footer`, a single page-level heading, descriptive titles, labelled form controls and meaningful image alternatives. Native `details` elements are used for FAQ disclosures and the accessible dialog element is used for programme and image previews.

## 13. CSS implementation

`css/style.css` defines design tokens, reusable components and desktop/tablet/mobile layouts. CSS Grid and Flexbox support the card layouts and forms. A reduced-motion media query limits animation where requested by the visitor. The stylesheet includes visible focus styles and image sizing to prevent layout overflow.

## 14. JavaScript implementation

`js/main.js` handles the mobile menu, smooth in-page links, FAQ disclosure behaviour, modal/lightbox controls, programme JSON loading and programme filtering. `js/validation.js` performs client-side input checks. `js/fees.js` fills programme dropdowns, supports programme deep links and calculates the fee estimate. Scripts use plain browser APIs and report programme-data loading errors in the page and developer console.

## 15. Form validation

The enquiry and contact forms check required fields, a basic email format, phone-number characters and a 7–15 digit phone length. Name/message lengths and dog-age bounds are checked where applicable. Invalid controls receive a visible message and `aria-invalid`; focus moves to the first invalid field. A successful front-end demonstration displays an on-page status message.

## 16. Error handling and data limitations

If the programme JSON cannot be loaded or is incomplete, the programme list displays an error and programme-dependent controls are disabled rather than pretending that data loaded. Calculator inputs are checked before calculating. Forms prevent invalid submissions and do not claim that a message was transmitted. A production version needs server-side validation, secure data handling, a privacy notice and a real delivery/booking service.

## 17. Dropdown and filtering functionality

The main-navigation dropdown uses native HTML disclosure behaviour. Programme choices in the calculator and enquiry form are populated from JSON. The programmes page provides a search field and a category filter; both can be combined and the visible result count updates as the visitor types or selects a category.

## 18. Table implementation

The fees page uses a semantic HTML table for the sample duration-discount schedule. Column headings identify duration and the corresponding illustrative discount. It is presented as an estimate policy, not as a confirmed academy offer.

## 19. Fees calculator

The calculator takes a programme, a duration of 4, 8 or 12 weeks, 1–5 dogs and optional additional services. Programme base prices and details live in `assets/programmes.json`; the optional service amounts and discount schedule are demonstration values in the interface and calculator code.

## 20. VAT calculation

VAT is disabled by default. A visitor must explicitly enable the VAT estimate and can edit the percentage. The default 15% is shown only as an editable illustration; the website does not claim that the academy is registered or that VAT is due. Verify status and the current applicable rate before using VAT in a live quote.

## 21. Discount logic

The illustrative calculator applies 0% for 4 weeks, 5% for 8 weeks and 10% for 12 weeks. Programme cost is scaled by duration and dog count, then optional extras are added to form the subtotal. The selected duration’s sample percentage applies to that subtotal. The discount values are configurable demonstration choices, not client-approved pricing.

## 22. SEO implementation

Each page has a unique title, description and relevant keywords. Content follows a heading hierarchy, images have descriptive alternative text, and pages link to each other using descriptive text. `robots.txt` allows crawling. `sitemap.xml` uses `example.com` placeholders that must be replaced with a verified production domain before deployment.

## 23. Responsive design and accessibility

Breakpoints adapt the navigation, grids, form columns, cards and spacing for tablets and small screens. Forms have explicit labels, errors are exposed to assistive technology, buttons are keyboard operable, dialogs support Escape, and the page has skip navigation and visible focus. The browser’s reduced-motion preference is respected. Verify the final layout at the widths listed in `TESTING.md`.

## 24. Testing and results

Use the manual checklist in `TESTING.md` before submission. It covers page loading, links, responsive layouts, images, calculator arithmetic, VAT on/off, validation, filtering and dialogs. A checklist item should be marked as passed only after that check has actually been run in the target browser. Do not treat illustrative content as client evidence or approved pricing.

## 25. Improvements made

The earlier pet-care course concept in the workspace was replaced with the requested five dog-training programmes and seven-page navigation. Programme details were centralised in JSON. The calculator now includes duration, dog count, extras, discount and an explicitly optional VAT estimate. Placeholders and illustrative content are labelled so they are not confused with confirmed organisation information.

## 26. Challenges encountered and decisions

No confirmed academy contact details, address, staff biographies, price list, VAT registration status, class schedule or client testimonials were provided. The project therefore uses transparent placeholders and demonstrative figures instead of presenting unverified facts as true. The JSON file must be served from a local web server because browsers commonly block `fetch()` requests from `file://` pages.

## 27. Conclusion

This project demonstrates a complete multi-page front-end website for the Pawsitive Pet Academy brief. The core navigation, programme discovery, calculator and form demonstration work locally when served through Live Server. Connecting real enquiries, bookings or payments requires additional backend and business information.

## 28. References

- MDN Web Docs, HTML: <https://developer.mozilla.org/en-US/docs/Web/HTML>
- MDN Web Docs, CSS: <https://developer.mozilla.org/en-US/docs/Web/CSS>
- MDN Web Docs, JavaScript: <https://developer.mozilla.org/en-US/docs/Web/JavaScript>
- MDN Web Docs, HTML forms and validation: <https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation>
- MDN Web Docs, `HTMLDialogElement`: <https://developer.mozilla.org/en-US/docs/Web/API/HTMLDialogElement>
- Google Fonts, DM Sans and DM Serif Display: <https://fonts.google.com/>
- Existing local photographs in `assets/images/` were present in the supplied workspace. Their original source and licence were not included; confirm permission and record the correct attribution before public deployment.
- The trainer-and-dog visual in `images/training-session.svg` is an original illustration for this POE, not a photograph of actual staff.

## Opening and running in Visual Studio Code

1. Open this project root folder in Visual Studio Code.
2. Install the **Live Server** extension if it is not already available.
3. In the Explorer, right-click `index.html` and choose **Open with Live Server** (or select **Go Live** in the status bar).
4. Browse the local site and open every page from the navigation. Do not use a `file://` URL for the JSON-powered pages.
5. To stop the local server, use the Live Server status-bar control.

## POE screenshots to capture

Capture your own screenshots from the running project; do not present example or generated evidence as a test you did not run.

1. Home page desktop view showing the hero and primary navigation.
2. Home page mobile view showing the hamburger menu open.
3. About page showing mission, vision and academy values.
4. Programmes page showing all five programme cards.
5. Programmes page showing search/filter results and a programme detail modal.
6. Fees page showing the base total, then a second capture with duration, dog count, an extra, discount and VAT enabled.
7. Enquiry form showing a validation error, then the front-end success message after valid sample inputs.
8. Contact page showing the labelled placeholders and map placeholder.
9. FAQ page with an expanded question.
10. Optional: browser developer tools console/network after confirming programme JSON loaded without errors.
