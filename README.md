# vinay_firstversion

A React + Bootstrap recreation of the Nians "Digital Marketing" landing page
(https://marketing.nians.com/digital-marketing/), including layout, fonts,
colors, and the GSAP/Swiper scroll animations from the original.

## Stack

- React 19 + Vite
- Bootstrap 5 (grid + base styles)
- GSAP + ScrollTrigger (scroll-driven animations: pinned service tabs,
  testimonial stacking, animated bar chart, case-study bubble reveal, CTA
  gradient fill, etc.)
- Swiper (mobile carousels: brand logos, case studies, footer partner logos)
- @lottiefiles/dotlottie-wc (Lottie animation player, loaded as a web
  component in index.html)

## Setup

    npm install
    node scripts/download-assets.js   # one-time: downloads all images + lottie files
    npm run dev

### Why the separate download step?

All original images and .lottie animation files are hosted on
nians.com. They're listed in src/assets/assetsManifest.js with their
target local filenames. Running `node scripts/download-assets.js` fetches
every one of them into:

- src/assets/images/  — all webp/jpg/png images
- public/lottie/      — all .lottie animation files
- public/favicon.png  — site favicon

Until you run that script, the project ships with auto-generated PLACEHOLDER
images (light grey boxes labeled with the filename) and empty .lottie files,
so it builds and runs out of the box — just without the real visuals. Swap
them in by running the script once you have network access to nians.com.

If a few files fail to download (some CDNs rate-limit or block hot-linking),
re-run the script — it's safe to run multiple times — or manually save the
failed URL into the matching path/filename shown in the error output.

## Build

    npm run build

Output goes to dist/.

## Project structure

    src/
      assets/
        assetsManifest.js     # list of every remote asset + its local filename
        images/                # downloaded (or placeholder) images
      components/
        Header.jsx             # logo + phone number + sticky mobile CTA
        Banner.jsx              # hero section with animated gradient bg + lead form
        TrustedBrands.jsx       # "trusted by global brands" logo strip
        CreativeAgency.jsx      # "We are a creative bold agency" + stats
        DataInsight.jsx         # "Data That Turns Insight Into Real Revenue"
        ServicesTabs.jsx        # Paid Ads / SEO / SMM pinned accordion (GSAP)
        CaseStudy.jsx           # case study cards with bubble color-reveal
        GhostBalls.jsx          # accordion-to-case-study ball transition (desktop + mobile)
        Integrate.jsx           # "Stop Juggling Channels" pipe diagram section
        OurProcess.jsx          # 3-stage process with sticky number indicator
        WhyChooseUs.jsx         # animated 3D bar chart + copy
        Testimonials.jsx        # stacking scroll testimonial cards
        CTA.jsx                 # bottom call-to-action with gradient fill-in
        Footer.jsx               # locations, socials, partner logo carousel
      styles/
        global.css              # fonts, header, banner, brands, agency, data sections
        sections.css             # services tabs, case study, integrate, process,
                                  # stats, testimonials, CTA, footer
      App.jsx
      main.jsx
    scripts/
      download-assets.js        # the one-time asset downloader described above

## Notes on the lead form

The hero form (Banner.jsx) is a plain controlled React form with local
state and a console.log on submit — it's frontend-only by design (no
WordPress/Gravity Forms backend). Wire handleSubmit up to your own
endpoint, form service (e.g. Formspree, your API), or email service when
ready.

## Notes on animations

Every GSAP ScrollTrigger animation from the original page has been
reimplemented inside useEffect hooks (scoped with gsap.context so they
clean up properly on unmount):

- Hero background gradient: pure CSS @keyframes, no JS needed
- Service tabs (Paid Ads / SEO / SMM): pinned scroll accordion with balls
  dropping into dotted slots, content height/opacity animations
- Mobile service accordion: its own scroll-driven GSAP timeline (balls
  drop in, then each block's list/visual opens and closes in sequence as
  you scroll), matching the desktop behaviour instead of a plain CSS
  accordion
- "20+" circle to center logo merge: a bubble grows out of the circle,
  morphs into a square, and merges into the Nians logo in the Data
  Insight section as you scroll past it (CreativeAgency.jsx)
- Ghost balls (desktop): three colored balls fly from each accordion
  header to the matching case-study brand logo as you scroll out of the
  pinned services section (GhostBalls.jsx)
- Ghost balls (mobile): same effect, bridging the mobile accordion blocks
  to the mobile case-study swiper slides (GhostBalls.jsx)
- Case study cards: clip-path "bubble" reveal driven by a CSS custom
  property (--bubble-size) animated via GSAP
- "Our Process": sticky number indicator (1/2/3) that slides as you scroll
  through each stage
- Bar chart ("Why Choose Us"): three bars grow from 0 height on scroll
- Testimonials: cards scale/fade based on scroll position to create a
  stacking effect
- CTA section: orange gradient overlay fades in + button reveals on scroll

Intentionally not reimplemented (not visual / not relevant to a frontend
clone): WordPress Gravity Forms backend wiring, UTM/cookie tracking
scripts, Google Tag Manager, LiveChat widget, and the document
speculation-rules prefetch hints.
