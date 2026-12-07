# HolonIQ – React + TypeScript + Tailwind

```bash
npm install
npm run dev        # development server
npm run build      # type-check + production build
```

## Structure

```
src/
  assets/        images + Gilroy fonts (unchanged from the original)
  components/
    layout/      Header, DesktopNav, MobileDrawer, Footer, ScrollToTop
    sections/    Hero, MacroScreens, Trusted, Collections, Counters, KnowMore,
                 Values, Philosophy, Customers, Insights, Newsletter
    ui/          Button, Container, Reveal, SectionHeading, FeatureRow, Lines,
                 AutoCarousel, Accordion, CircularProgress
  data/          navigation + all page content
  hooks/         useAnimatedNumber, useScrolledPast, useLockBodyScroll, useMediaQuery
  types/         shared TypeScript types
  utils/         cn, easing, scroll
  index.css      Tailwind entry: @font-face + palette/breakpoint tokens only
```

## jQuery / plugin replacements

| Original                      | Now                                   |
| ----------------------------- | ------------------------------------- |
| jQuery, Bootstrap JS/CSS      | React state + Tailwind                |
| Owl Carousel                  | embla-carousel (autoplay, loop, drag) |
| WOW.js + animate.css          | motion (`Reveal`, scroll-triggered)   |
| jquery-circle-progress        | SVG `CircularProgress`                |
| jQuery counter / scrollTop    | `useAnimatedNumber` / `scrollToTop`   |
| Font Awesome CSS              | react-icons (Font Awesome 6 set)      |
