# Pulse.Pro — Real-Time Polling & Analytics Platform

Pulse.Pro is a modern full-stack polling platform that enables users to create, share, vote on, and analyze live polls with a premium SaaS-style dashboard experience.

---

# Features

## Authentication
- JWT-based authentication
- Login & Signup
- Protected dashboard routes
- Zustand auth persistence
- Automatic logout on invalid tokens

---

# Poll System

## Poll Creation
Users can:
- Create polls
- Add multiple options
- Set expiry times
- Publish polls publicly

## Voting
Public users can:
- Access polls via shareable links
- Vote without logging in
- View live public results

Example public voting route:

```txt
/v/:slug