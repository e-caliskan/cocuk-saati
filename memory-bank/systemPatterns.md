# System Patterns

## Architecture Overview

### Single-Page Application (SPA)
- All functionality in one HTML page
- Modal overlays for secondary views (calendar, settings)
- No page reloads or navigation
- State managed in JavaScript object

### Component Structure
```
App
├── Header (title, date, streak)
├── Time Categories (3x)
│   ├── Card Header (title, reset button)
│   ├── Progress Container
│   │   ├── SVG Progress Ring
│   │   └── Time Display (MM:SS, status)
│   └── Controls (start/pause buttons)
├── Mascot (face, message)
└── Modals
    ├── Cascade Warning
    ├── Calendar View
    ├── Settings Panel
    └── Celebration Overlay
```

## Key Technical Decisions

### 1. Timer Implementation
**Decision**: Use `setInterval` with 1-second precision

**Rationale**:
- Simple to implement and understand
- Sufficient precision for this use case
- Easy to pause/resume
- Low CPU usage

**Pattern**:
```javascript
timer.interval = setInterval(() => {
    tick(category);
}, 1000);
```

### 2. Progress Ring Visualization
**Decision**: SVG circles with stroke-dashoffset animation

**Rationale**:
- Smooth, GPU-accelerated animations
- Scalable (vector graphics)
- CSS-controllable
- No canvas complexity

**Pattern**:
```javascript
const circumference = 2 * Math.PI * radius;
const progress = remaining / total;
const offset = circumference * (1 - progress);
circle.style.strokeDashoffset = offset;
```

### 3. Password Protection Strategy
**Decision**: Prompt-based password entry with localStorage storage

**Rationale**:
- Simple implementation
- No UI complexity
- Adequate for child protection (not security)
- Easy to implement and maintain

**Pattern**:
```javascript
function checkPassword(message) {
    const password = prompt(message);
    return password === state.settings.password;
}
```

### 4. Data Persistence Strategy
**Decision**: localStorage with auto-save every 5 seconds

**Rationale**:
- No server needed
- Instant save/load
- Survives browser refresh
- Simple JSON serialization

**Pattern**:
```javascript
// Auto-save when timer running
setInterval(() => {
    if (anyTimerRunning) {
        saveTodayData();
    }
}, 5000);
```

### 5. Cascading Time Logic
**Decision**: Automatic cascade with modal warning

**Rationale**:
- Teaches consequences immediately
- Visual feedback (modal + pulsing border)
- Automatic transition (no parent intervention)
- Clear cause-and-effect for child

**Flow**:
```
Meal Time Expires
    ↓
Show Warning Modal
    ↓
Start Screen Time
    ↓
Highlight Card (pulsing)
    ↓
Screen Time Expires
    ↓
Show Warning Modal
    ↓
Start Play Time
    ↓
All Times Complete
    ↓
Show Celebration
```

## Design Patterns in Use

### 1. State Management Pattern
**Central state object** with all application data:
```javascript
const state = {
    timers: { /* current timer states */ },
    settings: { /* user preferences */ },
    currentDate: new Date(),
    cascadeWarningShown: { /* prevent duplicate warnings */ },
    lastSave: Date.now()
};
```

**Benefits**:
- Single source of truth
- Easy to debug (inspect state)
- Clear data flow
- Simple to persist (JSON.stringify)

### 2. Event Delegation Pattern
**Attach listeners to parent elements**:
```javascript
document.querySelectorAll('.control-btn').forEach(btn => {
    btn.addEventListener('click', handleTimerControl);
});
```

**Benefits**:
- Fewer event listeners
- Works with dynamic content
- Easier to manage

### 3. Data Attributes Pattern
**Store metadata in HTML**:
```html
<button data-category="meal" data-action="start">
```

**Benefits**:
- Connect DOM to logic
- No hardcoded values
- Reusable handlers

### 4. Modal Overlay Pattern
**Hidden divs with toggle classes**:
```javascript
modal.classList.remove('hidden'); // Show
modal.classList.add('hidden');    // Hide
```

**Benefits**:
- No DOM manipulation
- CSS-controlled animations
- Simple state management

### 5. Function Composition Pattern
**Small, focused functions**:
```javascript
function handleReset(e) {
    if (checkPassword()) {
        if (confirm()) {
            resetTimer(category);
            playSound('reset');
        }
    }
}
```

**Benefits**:
- Testable units
- Reusable logic
- Clear flow
- Easy to debug

## Component Relationships

### Timer System
```
handleTimerControl()
    ├── startTimer()
    │   ├── pauseTimer() [other timers]
    │   ├── setInterval()
    │   └── updateTimerButtons()
    └── pauseTimer()
        ├── clearInterval()
        └── updateTimerButtons()

tick()
    ├── updateTimerDisplay()
    ├── updateProgressRing()
    ├── updateMascot()
    └── handleCascade() [if time expired]
        ├── showCascadeWarning()
        ├── startTimer() [next category]
        └── highlightCascading()
```

### Data Flow
```
User Action
    ↓
Event Handler
    ↓
Update State
    ↓
Update UI
    ↓
Auto-save (if timer running)
```

### Calendar System
```
openCalendar()
    ↓
renderCalendar()
    ├── Load month data
    ├── Create day cells
    └── Attach click handlers
        ↓
        showDayDetails()
            ├── Load day data
            └── Display in modal
```

## Critical Implementation Paths

### 1. Timer Start → Cascade → Celebration
```javascript
// User starts meal timer
startTimer('meal')
    → timer.running = true
    → setInterval(tick, 1000)

// Time expires
tick() → timer.remaining = 0
    → pauseTimer('meal')
    → handleCascade('meal')
        → showCascadeWarning('meal', 'screen')
        → startTimer('screen')
        → highlightCascading('screen')

// All times complete
handleCascade('play')
    → showCelebration()
        → createConfetti()
        → playSound('celebration')
```

### 2. Settings Update → Timer Adjustment
```javascript
// User opens settings
openSettings()
    → checkPassword() // Must pass
    → Load current values
    → Show modal

// User saves settings
saveSettings()
    → Read form values
    → Validate password not empty
    → Update state.settings
    → Update timer totals
    → Adjust remaining times if needed
    → Save to localStorage
    → Update UI
```

### 3. New Day Detection → Auto Reset
```javascript
// Browser tab becomes visible
visibilitychange event
    → Check if date changed
    → If new day:
        → saveTodayData() // Save yesterday
        → state.currentDate = now
        → resetTimer() for all categories
        → updateDateDisplay()
        → updateStreakDisplay()
        → Reset cascade warnings
```

### 4. Data Export/Import Flow
```javascript
// Export
exportData()
    → Collect all localStorage data
    → JSON.stringify()
    → Create Blob
    → Trigger download

// Import
importData()
    → Read file
    → JSON.parse()
    → Validate structure
    → Write to localStorage
    → Reload page
```

## Error Handling Patterns

### 1. Graceful Degradation
```javascript
// Sound might fail (no user interaction yet)
function playSound(type) {
    if (!state.settings.soundEnabled) return;
    try {
        // Web Audio API code
    } catch (e) {
        // Silently fail, not critical
    }
}
```

### 2. Data Validation
```javascript
// Settings must be valid
function saveSettings() {
    if (!password || password.trim() === '') {
        alert('Şifre boş olamaz!');
        return; // Prevent save
    }
    // Continue...
}
```

### 3. Safe Defaults
```javascript
// Load settings with fallback
function loadSettings() {
    const saved = localStorage.getItem('childTimeSettings');
    if (saved) {
        state.settings = { ...state.settings, ...JSON.parse(saved) };
    }
    // If no saved data, use defaults from state initialization
}
```

## Performance Optimizations

### 1. Minimal DOM Updates
- Only update changed elements
- Use textContent (not innerHTML)
- Batch updates when possible

### 2. CSS Animations
- GPU-accelerated (transform, opacity)
- No JavaScript animation loops
- Smooth 60fps performance

### 3. Event Efficiency
- Event delegation reduces listeners
- Remove intervals when not needed
- Debounce not needed (infrequent actions)

### 4. Data Efficiency
- Save only when timer running
- JSON stringify once per save
- Load data once on init
