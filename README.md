# FishingBooker interview assignment

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

Below i will detail the choices i made when implementing the task

### Start app

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

### Architecture

- Expo: the default way to bootstrap new rn apps; improvement of DX compared to using just react native makes Expo a logical choice
- TacStack Query: handles async data fetching, caching and cache invalidation, refetching data etc.
- Redux toolkit: perhaps not necessary for a small app, wired it up to show how it connects to the rest of the architecture
- feature-based file structure: i prefer this to type-based structure since more naturally emulates the way we develop and debug code
- react-hook-form and zod: preferred way to handle forms in React

### Data Flow for Checkout feature

Since we are creating a checkout flow for a trip, my main focus was on investigating successful and well known 
booking checkout flows. I analyzed AirBnB, Booking.com, Hotels.com, getYourGuide and TripAdvisor (and FishingBooker of course). 
From these, and my own experience, i came to the following design:
- flow broken up into multiple steps
- breadcrumbs and booking summary visible on every step
- two payment options visible right away and in the form of clickable cards
- every step is re-traceable, fields are validated on the front end
- on success, clear next steps are shown

### Next Steps

To make this feature production-grade, some steps are still needed:
- comprehensive testing on multiple devices (development done on iPhone 17 and Pixel 9)
- more unit tests
- integration tests
- accessibility testing

### Improvements and out-of-scope tasks

There are several things i would like to mention that should be considered:

- offline mode: saving checkout progress in case of going offline
- errors with payment: dependent on payment integration, but could also be implemented in the UI (denied payment, insufficient funds etc)
- logged-in user: pre-fill form for logged-in user; use saved card
- more payment options: gift cards, coupon codes, Klarna
- use user's location to pre-fill number field
