# architecture

How the system is put together — layers, boundaries, and how data flows.

## The repo uses Clean Architecture with path aliases @interfaces, @domain, @application (no…

What: The repo uses Clean Architecture with path aliases @interfaces, @domain, @application (no @infrastructure alias used from the presentation layer in this work); before this work order there was no routing library and no marketing/landing surface of any kind, the app opened directly into the registration form · Why: — · Where: vite.config.ts, src/interfaces/App.tsx <!-- id: 65ee5075-89e0-42cf-acd6-5e5dd9403cbd-8 -->
