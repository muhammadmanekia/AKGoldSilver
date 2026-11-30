# AK Gold & Silver

## Who
AK Gold & Silver, Carrollton TX: the shop owner and the customers (local sellers of gold, silver, bullion and watches) who visit https://www.akgoldandsilvertx.com/. Rebuild is owner-authorized.

## Core job
A faithful replica of the live site: same look, same behavior, same URL paths. The shop buys gold jewelry, precious metals and bullion, sterling silver sets, and luxury watches.

## v1 features
a. Pages (exact URL paths): Home, About, Recent Work, /check-ins/gold-exchange-in-carrollton, /gold-jewelry, /precious-metals---bullion, /sterling-silver-sets, /luxury-watches, /contact, /privacy-policy.
b. 10 /service-areas/<city> pages from one template: carrollton, coppell, denton, euless, frisco, highland-village, lewisville, little-elm, north-richland-hills, plano.
c. Contact/appointment form: Name, Phone, Email, service dropdown, preferred date, preferred time, description. Posts to a Next.js API route that validates and emails the shop; console-logs until an email key exists. Use the site's exact success and error copy.
d. Interactions: Services nav dropdown, FAQ accordion, count-up stats, tel/mailto links, responsive layout.

## Out of scope
E-commerce, live metal prices, booking system, CMS.

## Open questions
- Email provider
- Hosting and DNS
- Image licensing for stock photos
- Exact colors and fonts (capture from the live site via browser)
