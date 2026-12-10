# CertStack

Flashcards and practice quizzes for IT certifications. Today: Salesforce Agentforce Specialist, Data 360 Consultant, Platform Administrator, Platform App Builder, Platform Developer and AI Associate, plus ServiceNow Certified System Administrator and four Anthropic Claude certifications (Associate Foundations, Architect Foundations, Developer Foundations, Architect Professional). Planned: more companies such as Workday and Oracle PeopleSoft. A DonO Holdings app. Most questions come from Chris Brand's study guides and are shared with his permission.

It's a single-page web app (no build step) that runs from GitHub Pages and installs to the iPhone or Android home screen. The plan is to wrap it later for the App Store and Google Play, the same way as SoliTrio.

## Files

- `index.html`: the whole app (home, flashcards, quiz, results)
- `certs.js`: the question banks, one entry per certification
- `sw.js`: offline cache. Bump `CACHE` whenever you change a file.
- `manifest.webmanifest`, `icon-*.png`: home-screen install
- `store-icon-1024.png`: square icon for the app stores

## Adding a certification

Add an object to `CERTS` in `certs.js` with its `vendor` (the company, e.g. "ServiceNow"), its `sections` (name and exam weight) and `questions`. Each question has a section id `s`, the question `q`, four options `o`, the index of the correct option `a` (0 = A), and an explanation `e`. The same questions are kept in the "CertStack Questions" Google Sheet, one tab per certification, named "Company - Certification" (for example "Salesforce - Agentforce Specialist").

Progress (mastered cards, missed questions, quiz scores) is saved on the device.

## Companies

`VENDORS` in `certs.js` lists the companies on the "Choose what to study" screen, in order. A company with no certifications yet still shows, with a link to request one.

## Rating prompt

The app counts how many times it's been opened. On the 5th open, and every 10 opens after that (15, 25, 35...), it asks for a rating. This only happens in the App Store and Google Play versions, using an in-app review plugin such as `@capacitor-community/in-app-review`. The website just counts opens. Apple and Google decide whether the review box actually shows, and Apple shows it at most 3 times a year.

## Ideas for later

- Ads: an app-open ad in a free version, only in the store builds. Not built yet.

## Request a certification

The home screen has a "Request a certification" button. It opens the person's email app with a filled-in request. Set the address in `REQUEST_EMAIL` near the top of the script in `index.html`. While it's empty, the button stays hidden.
