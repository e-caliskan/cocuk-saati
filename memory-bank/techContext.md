# Technical Context

## Technology Stack

### Core Technologies
- **HTML5**: Semantic markup, accessibility attributes
- **CSS3**: Animations, transitions, Grid, Flexbox
- **Vanilla JavaScript**: No frameworks or libraries
- **localStorage**: Client-side data persistence
- **Web Audio API**: Sound effects generation

### Why No Frameworks?
- **Simplicity**: Single HTML file deployment
- **Performance**: No bundle size, instant load
- **Portability**: Works anywhere (no build process)
- **Learning**: Clear, understandable code
- **Maintenance**: No dependency updates needed

## Development Setup

### File Structure
```
cocukSaati/
├── index.html           # Main application
├── styles.css           # All styles and animations
├── script.js            # Application logic
├── README.md            # User documentation
├── CHANGELOG.md         # Version history
├── EBEVEYN_REHBERI.md  # Parent guide (Turkish)
└── memory-bank/         # Project documentation
    ├── projectbrief.md
    ├── productContext.md
    ├── systemPatterns.md
    ├── techContext.md
    ├── activeContext.md
    └── progress.md
```

### Running Locally
```bash
# Simple HTTP server (Python)
python -m http.server 8000

# Access at: http://localhost:8000
```

### Browser Compatibility
- **Chrome/Edge**: ✅ Fully supported (recommended)
- **Firefox**: ✅ Fully supported
- **Safari**: ✅ Fully supported
- **Mobile browsers**: ✅ iOS Safari, Chrome Mobile

### Requirements
- JavaScript enabled
- localStorage support (all modern browsers)
- Web Audio API (for sounds)
- No server required (static files)

## Technical Constraints

### localStorage Limits
- **Quota**: ~5-10MB per origin (browser dependent)
- **Storage**: JSON strings only
- **Persistence**: Until manually cleared
- **Scope**: Per origin (protocol + domain + port)

### Data Structure
```javascript
// Settings
localStorage.setItem('childTimeSettings', JSON.stringify({
    mealLimit: 30,
    screenLimit: 30,
    playLimit: 30,
    soundEnabled: true,
    password: '1234'
}));

// Daily data
localStorage.setItem('childTime_YYYY-MM-DD', JSON.stringify({
    date: 'YYYY-MM-DD',
    meal: remainingSeconds,
    screen: remainingSeconds,
    play: remainingSeconds,
    mealTotal: totalSeconds,
    screenTotal: totalSeconds,
    playTotal: totalSeconds,
    timestamp: Date.now()
}));
```

### Performance Considerations
- **Auto-save**: Every 5 seconds (only when timer running)
- **Timer precision**: 1-second intervals
- **Animation**: CSS-based (GPU accelerated)
- **DOM updates**: Minimal, targeted updates only

## Dependencies

### None!
- No npm packages
- No build tools
- No external libraries
- Pure browser APIs only

### Browser APIs Used
1. **localStorage**: Data persistence
2. **setInterval/clearInterval**: Timer management
3. **Date**: Date/time handling
4. **AudioContext**: Sound generation
5. **FileReader**: Import data
6. **Blob/URL.createObjectURL**: Export data
7. **prompt/alert/confirm**: User dialogs

## CSS Architecture

### Methodology
- **BEM-inspired**: Descriptive class names
- **Mobile-first**: Base styles for mobile, media queries for desktop
- **CSS Variables**: Could be added for theming
- **Animations**: Keyframes for reusable animations

### Key Patterns
```css
/* Component-based naming */
.time-card { }
.time-card[data-category="meal"] { }

/* State classes */
.hidden { display: none !important; }
.cascading { animation: pulse 1s ease infinite; }

/* Responsive breakpoints */
@media (max-width: 768px) { /* Tablet */ }
@media (max-width: 480px) { /* Mobile */ }
```

## JavaScript Architecture

### State Management
```javascript
const state = {
    timers: { /* timer objects */ },
    settings: { /* user settings */ },
    currentDate: new Date(),
    cascadeWarningShown: { /* flags */ },
    lastSave: Date.now()
};
```

### Module Pattern
- Functions organized by concern
- Clear naming conventions
- Comments for major sections
- No global pollution (except state)

### Event Handling
- Event delegation where possible
- Separate handlers for different actions
- Clear event listener setup in initialization

## Security Considerations

### Password Storage
- **Current**: Plain text in localStorage
- **Risk**: Low (local device only, child protection)
- **Trade-off**: Simplicity vs. security
- **Note**: Not for sensitive data, just parental control

### XSS Prevention
- No user-generated HTML insertion
- No eval() or Function() constructor
- No innerHTML with user data
- All text content via textContent

### Data Privacy
- **Local only**: No server, no network requests
- **User controlled**: Export/import/delete
- **No tracking**: No analytics, no cookies
- **Offline capable**: Works without internet

## Tool Usage Patterns

### Development
- **Editor**: Any text editor
- **Testing**: Browser DevTools
- **Debugging**: Console.log, breakpoints
- **Version control**: Git (recommended)

### Deployment
- **Static hosting**: Any web server
- **CDN**: Not needed (small files)
- **Build process**: None required
- **Updates**: Replace files directly

### Testing Strategy
- **Manual testing**: Primary method
- **Browser testing**: Chrome, Firefox, Safari
- **Device testing**: Desktop, tablet, phone
- **Edge cases**: Password reset, data corruption, date changes

## Known Technical Limitations

1. **No server sync**: Data stays on device
2. **localStorage quota**: Large history could hit limits
3. **No offline detection**: Assumes always available
4. **Browser-specific**: localStorage implementation varies
5. **No encryption**: Password visible in localStorage
6. **Single device**: No cross-device sync
7. **Date handling**: Relies on system clock accuracy
