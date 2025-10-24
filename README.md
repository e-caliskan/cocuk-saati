# 🎈 Çocuk Saati - Child Time Tracker

A fun, interactive web application designed to help 6-year-old children learn time management through a gamified daily time tracking system.

## ✨ Features

### 🕐 Three Time Categories (30 minutes each)
- **🍽️ Yemek Saati (Meal Time)** - Track meal duration
- **📱 Ekran Saati (Screen Time)** - Monitor screen usage
- **🎈 Gezme Saati (Play Time)** - Track outdoor/play time

### ⏰ Cascading Time System
- When meal time expires, automatically starts consuming screen time
- When screen time is depleted, starts consuming play time
- Visual warnings and animations when cascading occurs
- Clear indicators showing which time category is currently active

### 🎮 Child-Friendly Interface
- **Large, colorful buttons** with emoji icons
- **Circular progress rings** showing remaining time
- **Animated mascot character** that changes expression based on time usage
- **Playful fonts and vibrant colors** (Comic Sans MS)
- **Smooth animations** and transitions throughout

### 📅 Calendar System
- View current month with daily summaries
- Click any date to see detailed time usage
- Visual indicators:
  - ✓ (green) - All time used appropriately
  - ⚠️ (yellow) - Partial completion
  - • (gray) - No data
- Highlighted current day

### 💾 Data Persistence
- Automatic saving every 5 seconds when timer is running
- Historical data stored indefinitely in localStorage
- Export/import functionality for data backup
- Survives browser refresh and app closure

### 🎯 Achievement System
- **Streak counter** showing consecutive days of finishing meals on time
- **Celebratory animations** with confetti when all times are completed
- **Encouraging messages** from the mascot character

### ⚙️ Parent Controls
- **Password protection** for settings, pause, and reset actions (default: 1234)
- Adjustable time limits for each category (1-120 minutes)
- Customizable password in settings
- Sound effects toggle (on/off)
- Data export to JSON file
- Data import from JSON file
- Reset all data option
- Simple, accessible settings interface

### 📱 Responsive Design
- **Mobile-first approach** - works perfectly on tablets and phones
- **Touch-friendly buttons** (minimum 44px tap targets)
- **Single-column layout** on mobile devices
- **No horizontal scrolling**
- Optimized for all screen sizes

## 🚀 Getting Started

### Installation
1. Download all files to a folder:
   - `index.html`
   - `styles.css`
   - `script.js`

2. Open `index.html` in any modern web browser

That's it! No server or build process required.

### First Use
1. The app will load with default settings (30 minutes per category)
2. Tap the **⚙️ Settings** button to adjust time limits if needed
3. Press **BAŞLA (START)** on any category to begin tracking
4. The timer will count down and show progress visually

## 📖 How to Use

### Starting a Timer
1. Tap the **▶️ BAŞLA** button on any time category
2. The timer will start counting down
3. Other timers will automatically pause
4. The progress ring will fill as time is used

### Pausing a Timer
1. Tap the **⏸️ DURAKLAT** button
2. Enter the password (default: **1234**)
3. The timer will pause at the current time
4. Tap **▶️ BAŞLA** again to resume (no password needed to start)

### Resetting a Timer
1. Tap the **🔄** button in the top-right of any category card
2. Enter the password (default: **1234**)
3. Confirm the reset
4. Timer returns to full time

### Viewing Calendar
1. Tap the **📅** button in the top-right corner
2. Navigate months using **◀️** and **▶️** buttons
3. Tap any day to see detailed time usage
4. Close with the **✖️** button

### Adjusting Settings
1. Tap the **⚙️** button in the top-right corner
2. Enter the password (default: **1234**)
3. Adjust time limits (in minutes)
4. Change the password if desired
5. Toggle sound effects on/off
6. Export or import data
7. Tap **Kaydet (Save)** to apply changes

### Data Management
- **Export Data**: Downloads a JSON file with all historical data
- **Import Data**: Restores data from a previously exported JSON file
- **Reset All Data**: Permanently deletes all stored data (requires double confirmation)

### 🔒 Password Protection
The app includes password protection to prevent children from:
- Pausing timers
- Resetting timers
- Accessing settings

**Default Password:** `1234`

**To Change Password:**
1. Open Settings (⚙️) with current password
2. Enter new password in the "🔒 Şifre" field
3. Click "Kaydet" to save

**Important:** The password is stored locally. If you forget it, you'll need to reset all data or manually edit localStorage.

## 🎨 Visual Feedback

### Progress Rings
- **Green** - Meal Time
- **Blue** - Screen Time
- **Orange** - Play Time
- Rings fill clockwise as time is used

### Mascot Expressions
- 😊 **Happy** - Less than 30% time used
- 😄 **Excited** - 30-60% time used
- 😮 **Surprised** - 60-90% time used
- 😰 **Worried** - 90-100% time used
- 🎉 **Celebrating** - All time completed!

### Cascade Warnings
- Yellow pulsing border on affected category
- Modal popup explaining the time change
- Warning sound effect (if enabled)

### Celebration
- Confetti animation fills the screen
- Cheerful message appears
- Happy sound sequence plays
- Automatically dismisses after 5 seconds

## 🔊 Sound Effects

The app includes simple sound effects for:
- ▶️ Starting a timer
- ⏸️ Pausing a timer
- ⚠️ Cascade warnings
- 🎉 Celebration
- 🔄 Reset
- ✓ Settings saved

Sounds can be toggled on/off in settings.

## 💾 Data Storage

All data is stored locally in your browser using `localStorage`:
- Daily time records with timestamps
- User settings and preferences
- Historical data for calendar view
- No server required, completely private

### Storage Keys
- `childTime_YYYY-MM-DD` - Daily time data
- `childTimeSettings` - User preferences

## 🌐 Browser Compatibility

Works on all modern browsers:
- ✅ Chrome/Edge (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

Requires:
- JavaScript enabled
- localStorage support
- Web Audio API (for sounds)

## 📱 Mobile Usage Tips

1. **Add to Home Screen** for app-like experience:
   - iOS: Share → Add to Home Screen
   - Android: Menu → Add to Home Screen

2. **Landscape Mode**: Works great in both portrait and landscape

3. **Touch Gestures**: All buttons are optimized for touch (44px minimum)

## 🎓 Educational Benefits

This app helps children:
- ⏰ **Understand time** through visual representation
- 🎯 **Develop self-regulation** skills
- 📊 **Learn consequences** of time choices (cascading)
- 🏆 **Build positive habits** through streak tracking
- 🎉 **Feel accomplished** with celebrations and achievements

## 🔧 Customization

### Changing Time Limits
Default is 30 minutes per category, but you can adjust from 1-120 minutes in settings.

### Changing Colors
Edit `styles.css` to customize:
- `.meal-progress { stroke: #4ade80; }` - Meal time color
- `.screen-progress { stroke: #60a5fa; }` - Screen time color
- `.play-progress { stroke: #fb923c; }` - Play time color

### Changing Language
All text is in Turkish. To translate:
1. Edit text in `index.html`
2. Update messages in `script.js`
3. Modify date formatting in `toLocaleDateString('tr-TR', ...)`

## 🐛 Troubleshooting

**Timer doesn't start:**
- Check if another timer is already running
- Try refreshing the page
- Check browser console for errors

**Data not saving:**
- Ensure localStorage is enabled in browser
- Check available storage space
- Try exporting data as backup

**Calendar not showing data:**
- Data only appears for days where timers were used
- Check that dates are correct
- Try clicking on the day to see details

**Sounds not playing:**
- Check if sounds are enabled in settings
- Ensure device volume is up
- Some browsers require user interaction before playing sounds

## 📄 License

This project is free to use for personal and educational purposes.

## 🤝 Contributing

Feel free to customize and improve this application for your needs!

## 📞 Support

For issues or questions, please check:
1. This README file
2. Browser console for error messages
3. localStorage data in browser DevTools

---

**Made with ❤️ for children learning time management**

🎈 Enjoy tracking time in a fun way! 🎈
