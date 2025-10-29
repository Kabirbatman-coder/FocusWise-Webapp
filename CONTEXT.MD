FocusWise — Your Personal Chief of Staff
Vision:
 A productivity web app for founders who refuse to burn out.
 FocusWise acts as your personal Chief of Staff — optimizing your schedule, energy, and focus so you spend time only on what truly matters.
Tagline:
From doing boring work to getting sh*t done.

🧩 Core Idea
A web platform that syncs your professional and personal worlds — integrating energy tracking, automatic scheduling, distraction blocking, and agentic features — into one intelligent, elegant interface.
This is a prototype, not a fully functional app.
 Complex systems (AI, data, ML, email, flights) will be visually simulated.

⚙️ Core Features (Simulated for Prototype)
Energy Optimization (PES: Personal Energy Signature)


Tracks user’s self-reported energy every 3 hours.


Displays daily & weekly energy visualization (9 AM–9 PM color gradient).


Calibration Week (Days 1–7): user reports energy; progress visualized.


Post-week: shows energy optimization insights and results (“+8% from last week”).


Auto Scheduling


Visual drag-drop calendar.


Energy-based task placement (shows high/low zones).


Mock scheduling interactions (visual only).


Email Integration (Partner: Serif.ai)


Simulated “Activate Email Sorting” button.


Mock inbox organization (Investor / Team / Updates).


Proactive Distraction Blocking


Mock “Distraction Shield” activation toggle.


Shows notifications blocked during high-energy zones.


Personal Secretary (Chief of Staff Agent)


Floating COS (Chat/Agentic) button on every page.


Simulated pop-ups: “Schedule meeting”, “Book ticket”, “Sort emails”.


COS remembers preferences visually (no backend AI).


Agentic Experience


Chat-like assistant box that feels premium.


Mock prompts: “Hey Chief, block distractions for 30 mins.”
 → visually toggles a focus mode.



🖥️ Page Flow & Structure
1. Landing Page (Home)
Goal: Brand introduction & conversion.
Tagline: “Your Personal Chief of Staff”


Features preview cards:


Energy Optimization


Auto Scheduling


Email Sorting


Distraction Control


Smart Assistant


“Get Started” CTA → goes to Sign Up or Onboarding


Visual: Split hero — Focus graph mockup on right.



2. Sign Up Page
Goal: Start journey with minimal friction.
Tagline: “Reclaim your focus now.”


Simple form → name, email, password.


Redirect → Onboarding.



3. Onboarding Flow (pages/onboarding)
Goal: Complete setup in under 5 minutes.
 Steps:
Role selection (Founder, Executive, Student, Freelancer)


Work hours (start & end time)


Distraction sources (select apps)


Readiness message: “Are you ready to hire your Chief of Staff?”

Onboarding questions : 
What best describes your role?- Founder, executive, freelancer, student entrepreneur, others____
Whats a typical workday , start and end
Which apps or platforms hinder your focus?
How do you wish your Chief of Staff to contact you?- vibrate, notify, sound, ring, customized___
“Are you ready to hire your personal secretary etc etc….”


UX: Progress bar + motivational copy.
 After onboarding → Energy Calibration




4. Energy Calibration (pages/energy-calibration)
Goal: Self-report energy for 7 days (mock flow).
 Sections:
Energy slider (0–10)


Daily energy graph


Weekly progress chart


Quote of the day


Text: “We’re learning your unique energy flow.”
 After completion → “Energy Optimization Activated” screen (mock results).



5. Dashboard (pages/dashboard)
Goal: Central command center.
Focus graph (PES visualization)


Priority tasks list (mock top 6 tasks)


Upcoming meetings (from mock data)


Productivity metrics (weekly performance)


Energy utilization chart


COS (Chief of Staff) floating button:


“Schedule Task”


“Sort Emails”


“Book Meeting”


“Block Distractions”


Visuals:
 Premium feel → clean layout, gradient zones, subtle glassmorphism.

6. Tasks & Calendar (pages/calendar)
Goal: Manage tasks visually.
Calendar timeline view


Color-coded energy zones


Deep work blocks


Auto-schedule (simulated placement)


Filters: AI Priority / Delegate / Do / Delete


Task detail side panel


COS button: “Hey, schedule a 1-hour meeting.”
 → slot visually filled in calendar mock.




THIS is not a seperate page , include this in the dashboard page only:
7. Analytics / Insights Page (pages/insights)
Goal: Show progress over time.
Charts:


Weekly/Monthly productivity trends


Time saved metrics


Energy utilization %


Example insight:
 “You completed 92% of high-priority tasks — +8% from last week.”


STRUCTURE:
src/
├── pages/
│   ├── LandingPage.tsx
│   ├── SignUpPage.tsx
│   ├── OnboardingPage.tsx
│   ├── EnergyCalibrationPage.tsx
│   ├── DashboardPage.tsx
│   ├── CalendarPage.tsx
│   ├── InsightsPage.tsx
│   └── SettingsPage.tsx
├── components/
│   ├── shared/
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   ├── Layout.tsx
│   │   └── ProgressBar.tsx
│   ├── dashboard/
│   │   ├── FocusGraph.tsx
│   │   ├── TaskList.tsx
│   │   └── MetricsPanel.tsx
│   ├── onboarding/
│   │   ├── StepCard.tsx
│   │   └── ProgressIndicator.tsx
│   ├── energy/
│   │   ├── EnergyChart.tsx
│   │   └── EnergySlider.tsx
│   ├── calendar/
│   │   ├── CalendarGrid.tsx
│   │   └── TaskCard.tsx
│   └── chat/
│       ├── COSButton.tsx
│       └── COSPopup.tsx
├── store/
│   ├── authStore.ts
│   └── energyStore.ts
├── hooks/
│   └── useEnergy.ts
├── api/
│   ├── mockData.ts
│   └── client.ts
└── App.tsx


🧭 App Flow (Simplified)
Landing → Sign Up → Onboarding


Onboarding → Energy Calibration


Energy Calibration → Dashboard


Dashboard → Tasks / Calendar / Insights / Settings



🧠 UX Philosophy
User feels guided and supported (Chief of Staff experience)


Minimalist, premium, and smooth transitions


Colors reflect energy (cool → warm)


Every feature → visible, not functional



🧩 Notes for Cursor Agent
This is a prototype, not a production build.


No backend logic — simulate data visually.


Use Tailwind + Framer Motion for animations.


Use Lucide icons for consistent design.


Follow modern minimal SaaS aesthetics (like Notion, Motion, and Linear).
