# Project Brief: Çocuk Saati (Child Time Tracker)

## Project Overview
A fun, interactive web application designed to help 6-year-old children learn time management through gamified daily time tracking.

## Core Requirements

### Three Time Categories (30 minutes each)
1. **🍽️ Yemek Saati (Meal Time)** - Track meal duration
2. **📱 Ekran Saati (Screen Time)** - Monitor screen usage
3. **🎈 Gezme Saati (Play Time)** - Track outdoor/play time

### Cascading Time System
- When meal time expires → automatically consume screen time
- When screen time expires → consume play time
- Visual warnings and animations during cascade
- Clear indicators showing active time category

### Child-Friendly Interface
- Large, colorful buttons with emoji icons
- Circular progress rings showing remaining time
- Animated mascot character (changes expression based on time usage)
- Playful fonts (Comic Sans MS)
- Bright, vibrant colors
- Smooth animations throughout

### Calendar System
- Monthly view with navigation
- Daily summaries: ✓ (complete), ⚠️ (partial), • (no data)
- Click any date to view detailed time usage
- Highlight current day prominently

### Data Persistence
- Auto-save every 5 seconds when timer running
- Store all historical data in localStorage
- Export/import functionality (JSON)
- Indefinite data retention

### Achievement System
- Streak counter for consecutive days finishing meals on time
- Celebratory confetti animation when all times completed
- Encouraging mascot messages

### Parent Controls (Password Protected)
- **Default password**: 1234
- Password protection for:
  - Pausing timers
  - Resetting timers
  - Accessing settings
- Adjustable time limits (1-120 minutes per category)
- Sound effects toggle
- Data export/import
- Reset all data option
- Customizable password

### Responsive Design
- Mobile-first approach
- Touch-friendly buttons (minimum 44px)
- Single-column layout on mobile
- Works on tablets, phones, desktop
- No horizontal scrolling

### Sound Effects
- Start/pause/reset sounds
- Warning sounds for cascading
- Celebration tune
- Toggle on/off capability

## Technical Stack
- **Pure HTML, CSS, JavaScript** (no frameworks)
- CSS Grid/Flexbox for layout
- localStorage API for persistence
- Web Audio API for sounds
- CSS animations and transitions

## Target User
- Primary: 6-year-old children
- Secondary: Parents (for settings and monitoring)

## Success Criteria
- Child can independently start timers
- Visual feedback is clear and engaging
- Time management becomes fun and educational
- Parents can control and monitor usage
- Data persists reliably across sessions
