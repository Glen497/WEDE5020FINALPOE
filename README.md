# Pawsitive Pet Academy

**WEDE5020 Final Portfolio of Evidence — Higher Certificate in Mobile and Web Development**  
**Prepared by:** Glen Mudau  
**Project:** Pawsitive Pet Academy

This is a responsive, multi-page student website concept for an organisation providing dog training and pet education. It is built with HTML5, CSS3, plain JavaScript and a JSON programme catalogue. There is no build step or external JavaScript framework.

> **Fictional demo content:** The owner requested complete sample information. The address, email, telephone number, opening hours, staff profiles and credentials, price list, VAT example, booking/payment policies and testimonials in this version are fictional demonstrations created for the POE. They are not verified facts, real contacts, real qualifications, actual client feedback, or approved business terms. The reserved `.example` email address is non-deliverable. No client approval is claimed. Replace all demo content with verified information and obtain permission before public launch. The enquiry forms still do not send or store information.

## 1. Project introduction

The website introduces Pawsitive Pet Academy and lets dog owners explore puppy training, obedience, behaviour support and socialisation options. It includes a fee estimate, front-end enquiry/contact demonstrations, FAQs and supporting POE documentation.

## 2. Project objectives

- Present the academy concept in a clear, professional and consistent way.
- Make five training programme descriptions easy to browse, search and compare.
- Let a visitor calculate an indicative fee before making an enquiry.
- Demonstrate accessible navigation, interactive content and form validation using core web technologies.
- Provide page metadata, internal links and search-engine files as a foundation for a later live website.

## 3. Client organisation profile

For this fictional demonstration, Pawsitive Pet Academy is presented as a dog-training and pet-education centre in central Cape Town. Its proposed approach is reward-based and welfare-aware. The address, contact details, operating hours, trainer profiles and credentials on the Contact and About pages are invented examples, not real academy information. No client approval or endorsement is represented.

## 4. Problem statement

Dog owners may need practical information about training choices, duration and cost before deciding what support is suitable. A website with disconnected information or no fee guidance can make that first step harder. This project brings programme details, an indicative calculator and enquiry guidance together in one responsive interface.

## 5. Purpose of the website

The website explains the academy concept, presents five programme options, helps visitors estimate possible fees, answers common questions and demonstrates how an owner could submit an enquiry. The sample booking and payment policies are fictional explanatory content only. Enquiry and contact forms are front-end demonstrations; they do not send or store information and cannot book a real place or accept payment.

## 6. Target audience

- New puppy owners looking for early foundations.
- Dog owners interested in everyday obedience or advanced skills.
- Owners looking for initial behaviour guidance or structured socialisation.
- People comparing training options and indicative costs.

## 7. Website requirements

The website uses semantic HTML, responsive CSS and plain JavaScript. It includes seven pages, shared navigation and footer links, local dog photographs, a JSON programme catalogue, search and filters, an accessible detail dialog and photo lightbox, an FAQ accordion, form validation, a fees calculator, basic SEO metadata and launch/testing documentation.

## 8. Website structure

```text
Pawsitive-Pet-Academy/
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
│   └── images/  (local dog photographs supplied in the workspace)
├── robots.txt
├── sitemap.xml
├── README.md
├── CHANGELOG.md
└── TESTING.md
```

In the supplied workspace, the project files are at the root of `XHAW FINAL POE`. If the hand-in requires a folder with the name above, rename or copy the project folder to `Pawsitive-Pet-Academy`.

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

Every page uses the same primary navigation and footer. The current page is identified with `aria-current`. At narrower widths a button toggles the navigation and updates `aria-expanded`; Escape closes it. A native `details`/`summary` control provides the More dropdown. A skip link helps keyboard users jump to page content.

## 12. HTML implementation

Each document uses HTML5 landmarks such as `header`, `nav`, `main`, `section` and `footer`, a page-level heading, descriptive titles, labelled form controls and meaningful image alternatives. Native `details` elements are used for FAQ disclosures and the accessible dialog element is used for programme and image previews.

## 13. CSS implementation

`css/style.css` defines design tokens, reusable components and desktop/tablet/mobile layouts. CSS Grid and Flexbox support card layouts and forms. A reduced-motion media query limits animation where requested. The stylesheet includes visible focus styles and image sizing to prevent layout overflow.

## 14. JavaScript implementation

`js/main.js` handles the mobile menu, smooth in-page links, FAQ disclosure behaviour, modal/lightbox controls, programme JSON loading and programme filtering. `js/validation.js` performs client-side input checks. `js/fees.js` fills programme dropdowns, supports programme deep links and calculates the fee estimate. Scripts use plain browser APIs and report programme-data loading errors in the page and developer console.

## 15. Form validation

The enquiry and contact forms check required fields, a basic email format, phone-number characters and a 7–15 digit phone length. Name/message lengths and dog-age bounds are checked where applicable. Invalid controls receive a visible message and `aria-invalid`; focus moves to the first invalid field. A successful front-end demonstration displays an on-page status message.

## 16. Error handling

If programme JSON cannot be loaded or is incomplete, the programme list displays an error and programme-dependent controls are disabled rather than pretending data loaded. Calculator inputs are checked before calculating. Forms prevent invalid submissions and do not claim a message was transmitted. A production version needs server-side validation, secure data handling, a privacy notice and a real delivery/booking service.

## 17. Dropdown and filtering functionality

The main-navigation dropdown uses native HTML disclosure behaviour. Programme choices in the calculator and enquiry form are populated from JSON. The programmes page provides a search field and a category filter; both can be combined and the visible result count updates as the visitor types or selects a category.

## 18. Table implementation

The fees page uses a semantic HTML table for the sample duration-discount schedule. Column headings identify duration and the corresponding demo discount. It is an example pricing policy, not a confirmed academy offer.

## 19. Fees calculator and sample prices

The calculator takes a programme, a duration of 4, 8 or 12 weeks, 1–5 dogs and optional additional services. The fictional demonstration base prices per four-week period are Puppy Training R1,200, Basic Obedience R1,800, Advanced Obedience R2,400, Behavioural Training R650 and Dog Socialisation R1,400. Optional service amounts and discount rates are also demo values. The configured programme descriptions live in `assets/programmes.json`.

## 20. VAT calculation and demo status

This fictional sample site does not assert an actual VAT registration status. VAT is disabled by default; the calculator’s editable 15% switch is a hypothetical arithmetic demonstration only. Enabling it does not mean VAT is due, does not confirm registration, and does not create a tax invoice. Confirm the real supplier status and applicable rate before using a live calculator or quote.

## 21. Discount logic

The illustrative calculator applies 0% for 4 weeks, 5% for 8 weeks and 10% for 12 weeks. Programme cost is scaled by duration and dog count, then optional extras are added to form the subtotal. The selected duration’s sample percentage applies to that subtotal.

## 22. Booking and payment demonstration

The FAQ gives a sample booking flow and payment policy solely to complete the student demonstration. A form submission is not a booking, a place is not held, and no payment method or payment processing is connected. The sample terms are not actual academy terms and must be approved by a real organisation before publication.

## 23. SEO implementation

Each page has a unique title, description and relevant keywords. Content follows a heading hierarchy, images have descriptive alternative text, and pages link to each other using descriptive text. `robots.txt` allows crawling. `sitemap.xml` uses `example.com` placeholders that must be replaced with a verified production domain before deployment.

## 24. Responsive design and accessibility

Breakpoints adapt navigation, grids, form columns, cards and spacing for tablets and small screens. Forms have explicit labels, errors are exposed to assistive technology, buttons are keyboard operable, dialogs support Escape, and the page has skip navigation and visible focus. The browser’s reduced-motion preference is respected. Verify the final layout at the widths listed in `TESTING.md`.

## 25. Testing and results

`TESTING.md` records browser checks run for the main interactions and gives a manual checklist for remaining checks. It distinguishes automated/integrated-browser results from student testing on a local Live Server installation. Do not present the fictional staff, contact details, client quotes or policies as client evidence or approved business information.

## 26. Improvements made

The previous pet-care course concept was replaced with the requested five dog-training programmes and seven-page navigation. Programme details were centralised in JSON. The calculator includes duration, dog count, extras, discount and an explicitly optional VAT estimate. Fictional contact details, staff profiles, sample terms and sample testimonials are explicitly labelled so they are not confused with verified academy information.

## 27. Challenges encountered

No verified business details or client approvals were supplied. To complete the requested example content, the website uses clearly identified fictional demo information, including a non-deliverable `.example` email. This does not establish a real academy address, staff qualification, VAT status, testimonial or approved policy. JSON data must be served from a local web server because browsers commonly block `fetch()` requests from `file://` pages.

## 28. Conclusion

This project demonstrates a complete multi-page front-end website for the Pawsitive Pet Academy brief. Navigation, programme discovery, the calculator and form demonstrations work locally when served through Live Server. Connecting real enquiries, bookings or payments requires a backend and verified business information.

## 29. References

- MDN Web Docs, HTML: <https://developer.mozilla.org/en-US/docs/Web/HTML>
- MDN Web Docs, CSS: <https://developer.mozilla.org/en-US/docs/Web/CSS>
- MDN Web Docs, JavaScript: <https://developer.mozilla.org/en-US/docs/Web/JavaScript>
- MDN Web Docs, HTML forms and validation: <https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Form_validation>
- MDN Web Docs, `HTMLDialogElement`: <https://developer.mozilla.org/en-US/docs/Web/API/HTMLDialogElement>
- Google Fonts, DM Sans and DM Serif Display: <https://fonts.google.com/>
- Existing local photographs in `assets/images/` were present in the supplied workspace. Their original source and licence were not included; confirm permission and record the correct attribution before public deployment.
- The trainer-and-dog visual in `images/training-session.svg` is an original illustration for this POE, not a photograph of actual staff.

## Opening and running in Visual Studio Code

1. Open the project root folder in Visual Studio Code.
2. Install the **Live Server** extension if it is not already available.
3. In Explorer, right-click `index.html` and choose **Open with Live Server** (or select **Go Live** in the status bar).
4. Browse the local site and open every page from the navigation. Do not use a `file://` URL for the JSON-powered pages.
5. To stop the local server, use the Live Server status-bar control.

## POE screenshots to capture

Capture your own screenshots from the running project; do not present example or generated evidence as a test you did not run.

1. Home page desktop view showing the hero and primary navigation.
2. Home page mobile view showing the hamburger menu open.
3. About page showing mission, vision, values and the fictional demo team profiles.
4. Programmes page showing all five programme cards.
5. Programmes page showing search/filter results and a programme detail modal.
6. Fees page showing the base total, then a second capture with duration, dog count, an extra, discount and VAT enabled.
7. Enquiry form showing a validation error, then the front-end success message after valid sample inputs.
8. Contact page showing the fictional demo contact details, hours and map disclaimer.
9. FAQ page with an expanded question.
10. Optional: browser developer tools console/network after confirming programme JSON loaded without errors.
