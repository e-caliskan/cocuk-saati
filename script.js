// ===== STATE MANAGEMENT =====
const state = {
    timers: {
        meal: { remaining: 30 * 60, total: 30 * 60, running: false, interval: null },
        screen: { remaining: 30 * 60, total: 30 * 60, running: false, interval: null },
        play: { remaining: 30 * 60, total: 30 * 60, running: false, interval: null }
    },
    settings: {
        mealLimit: 30,
        screenLimit: 30,
        playLimit: 30,
        soundEnabled: true,
        password: '1234' // Default password
    },
    currentDate: new Date(),
    cascadeWarningShown: {
        meal: false,
        screen: false
    },
    lastSave: Date.now()
};

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    loadSettings();
    loadTodayData();
    initializeUI();
    setupEventListeners();
    updateDateDisplay();
    updateStreakDisplay();
    startAutoSave();
});

// ===== UI INITIALIZATION =====
function initializeUI() {
    updateAllTimerDisplays();
    updateAllProgressRings();
    updateMascot();
}

function setupEventListeners() {
    // Timer controls
    document.querySelectorAll('.control-btn').forEach(btn => {
        btn.addEventListener('click', handleTimerControl);
    });

    // Reset buttons
    document.querySelectorAll('.reset-btn').forEach(btn => {
        btn.addEventListener('click', handleReset);
    });

    // Settings
    document.getElementById('settingsBtn').addEventListener('click', openSettings);
    document.getElementById('closeSettings').addEventListener('click', closeSettings);
    document.getElementById('saveSettings').addEventListener('click', saveSettings);

    // Calendar
    document.getElementById('calendarBtn').addEventListener('click', openCalendar);
    document.getElementById('closeCalendar').addEventListener('click', closeCalendar);
    document.getElementById('prevMonth').addEventListener('click', () => navigateMonth(-1));
    document.getElementById('nextMonth').addEventListener('click', () => navigateMonth(1));

    // Cascade modal
    document.getElementById('cascadeOkBtn').addEventListener('click', closeCascadeModal);

    // Settings actions
    document.getElementById('exportData').addEventListener('click', exportData);
    document.getElementById('importData').addEventListener('click', () => {
        document.getElementById('importFile').click();
    });
    document.getElementById('importFile').addEventListener('change', importData);
    document.getElementById('resetAllData').addEventListener('click', resetAllData);

    // Close modals on background click (except password modal)
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal && modal.id !== 'passwordModal') {
                modal.classList.add('hidden');
            }
        });
    });
}

// ===== TIMER LOGIC =====
async function handleTimerControl(e) {
    const btn = e.currentTarget;
    const category = btn.dataset.category;
    const action = btn.dataset.action;

    if (action === 'start') {
        startTimer(category);
    } else if (action === 'pause') {
        // Require password to pause
        const authorized = await checkPassword('Duraklatmak için şifre girin:');
        if (authorized) {
            pauseTimer(category);
        }
    }
}

function startTimer(category) {
    const timer = state.timers[category];
    
    if (timer.remaining <= 0) return;

    // Pause other timers
    Object.keys(state.timers).forEach(cat => {
        if (cat !== category) {
            pauseTimer(cat);
        }
    });

    timer.running = true;
    timer.interval = setInterval(() => {
        tick(category);
    }, 1000);

    updateTimerButtons(category);
    playSound('start');
}

function pauseTimer(category, skipSound = false) {
    const timer = state.timers[category];
    
    if (!timer.running) return;

    timer.running = false;
    clearInterval(timer.interval);
    timer.interval = null;

    updateTimerButtons(category);
    if (!skipSound) {
        playSound('pause');
    }
}

function tick(category) {
    const timer = state.timers[category];
    
    if (timer.remaining > 0) {
        timer.remaining--;
        updateTimerDisplay(category);
        updateProgressRing(category);
        updateMascot();
    } else {
        // Time expired, check for cascade
        pauseTimer(category);
        handleCascade(category);
    }
}

function handleCascade(category) {
    const cascadeOrder = ['meal', 'screen', 'play'];
    const currentIndex = cascadeOrder.indexOf(category);
    
    if (currentIndex < cascadeOrder.length - 1) {
        const nextCategory = cascadeOrder[currentIndex + 1];
        const nextTimer = state.timers[nextCategory];
        
        if (nextTimer.remaining > 0) {
            showCascadeWarning(category, nextCategory);
            startTimer(nextCategory);
            highlightCascading(nextCategory);
        } else {
            // Try next category
            if (currentIndex + 1 < cascadeOrder.length - 1) {
                handleCascade(nextCategory);
            } else {
                // All time used up
                showCelebration();
            }
        }
    } else {
        // Last category finished
        showCelebration();
    }
}

function showCascadeWarning(fromCategory, toCategory) {
    if (state.cascadeWarningShown[fromCategory]) return;
    
    state.cascadeWarningShown[fromCategory] = true;
    
    const categoryNames = {
        meal: '🍽️ Yemek Saati',
        screen: '📱 Ekran Saati',
        play: '🎈 Gezme Saati'
    };
    
    const modal = document.getElementById('cascadeModal');
    const title = document.getElementById('cascadeTitle');
    const message = document.getElementById('cascadeMessage');
    
    title.textContent = 'Dikkat! Zaman Değişti!';
    message.textContent = `${categoryNames[fromCategory]} bitti! Şimdi ${categoryNames[toCategory]} kullanılıyor.`;
    
    modal.classList.remove('hidden');
    playSound('warning');
}

function closeCascadeModal() {
    document.getElementById('cascadeModal').classList.add('hidden');
}

function highlightCascading(category) {
    const card = document.querySelector(`.time-card[data-category="${category}"]`);
    card.classList.add('cascading');
    
    setTimeout(() => {
        card.classList.remove('cascading');
    }, 3000);
}

async function handleReset(e) {
    const category = e.currentTarget.dataset.category;
    
    // Require password to reset
    const authorized = await checkPassword('Sıfırlamak için şifre girin:');
    if (authorized) {
        if (confirm(`${getCategoryName(category)} sıfırlansın mı?`)) {
            resetTimer(category);
            playSound('reset');
        }
    }
}

function resetTimer(category, skipSound = false) {
    const timer = state.timers[category];
    pauseTimer(category, skipSound);
    timer.remaining = timer.total;
    updateTimerDisplay(category);
    updateProgressRing(category);
    updateMascot();
}

// ===== DISPLAY UPDATES =====
function updateTimerDisplay(category) {
    const timer = state.timers[category];
    const timeElement = document.getElementById(`${category}Time`);
    const statusElement = document.getElementById(`${category}Status`);
    
    const minutes = Math.floor(timer.remaining / 60);
    const seconds = timer.remaining % 60;
    timeElement.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    
    if (timer.running) {
        statusElement.textContent = 'Çalışıyor...';
    } else if (timer.remaining === 0) {
        statusElement.textContent = 'Bitti!';
    } else if (timer.remaining === timer.total) {
        statusElement.textContent = 'Hazır';
    } else {
        statusElement.textContent = 'Duraklatıldı';
    }
}

function updateAllTimerDisplays() {
    Object.keys(state.timers).forEach(category => {
        updateTimerDisplay(category);
    });
}

function updateProgressRing(category) {
    const timer = state.timers[category];
    const circle = document.getElementById(`${category}Progress`);
    const radius = 90;
    const circumference = 2 * Math.PI * radius;
    
    const progress = timer.remaining / timer.total;
    const offset = circumference * (1 - progress);
    
    circle.style.strokeDashoffset = offset;
}

function updateAllProgressRings() {
    Object.keys(state.timers).forEach(category => {
        updateProgressRing(category);
    });
}

function updateTimerButtons(category) {
    const card = document.querySelector(`.time-card[data-category="${category}"]`);
    const startBtn = card.querySelector('.start-btn');
    const pauseBtn = card.querySelector('.pause-btn');
    const timer = state.timers[category];
    
    if (timer.running) {
        startBtn.classList.add('hidden');
        pauseBtn.classList.remove('hidden');
    } else {
        startBtn.classList.remove('hidden');
        pauseBtn.classList.add('hidden');
    }
}

function updateMascot() {
    const mascotFace = document.querySelector('.mascot-face');
    const mascotMessage = document.getElementById('mascotMessage');
    
    const totalRemaining = Object.values(state.timers).reduce((sum, timer) => sum + timer.remaining, 0);
    const totalTime = Object.values(state.timers).reduce((sum, timer) => sum + timer.total, 0);
    const percentageUsed = ((totalTime - totalRemaining) / totalTime) * 100;
    
    if (percentageUsed < 30) {
        mascotFace.textContent = '😊';
        mascotMessage.textContent = 'Harika gidiyorsun!';
    } else if (percentageUsed < 60) {
        mascotFace.textContent = '😄';
        mascotMessage.textContent = 'Çok iyi! Devam et!';
    } else if (percentageUsed < 90) {
        mascotFace.textContent = '😮';
        mascotMessage.textContent = 'Zamanın azalıyor!';
    } else if (percentageUsed < 100) {
        mascotFace.textContent = '😰';
        mascotMessage.textContent = 'Dikkatli ol!';
    } else {
        mascotFace.textContent = '🎉';
        mascotMessage.textContent = 'Tamamlandı!';
    }
}

function updateDateDisplay() {
    const dateElement = document.getElementById('dateDisplay');
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    dateElement.textContent = state.currentDate.toLocaleDateString('tr-TR', options);
}

function updateStreakDisplay() {
    const streakElement = document.getElementById('streakDisplay');
    const streak = calculateStreak();
    
    if (streak > 0) {
        streakElement.textContent = `🔥 ${streak} gün üst üste!`;
    } else {
        streakElement.textContent = '';
    }
}

// ===== CELEBRATION =====
function showCelebration() {
    const celebration = document.getElementById('celebration');
    celebration.classList.remove('hidden');
    
    createConfetti();
    playSound('celebration');
    
    setTimeout(() => {
        celebration.classList.add('hidden');
    }, 5000);
}

function createConfetti() {
    const confettiContainer = document.getElementById('confetti');
    confettiContainer.innerHTML = '';
    
    const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#ffd93d', '#6bcf7f', '#a29bfe'];
    
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'absolute';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.top = '-10px';
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.animation = `fall ${2 + Math.random() * 3}s linear forwards`;
        confetti.style.opacity = Math.random();
        
        confettiContainer.appendChild(confetti);
    }
    
    // Add fall animation
    if (!document.getElementById('confetti-style')) {
        const style = document.createElement('style');
        style.id = 'confetti-style';
        style.textContent = `
            @keyframes fall {
                to {
                    transform: translateY(100vh) rotate(${Math.random() * 360}deg);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// ===== CALENDAR =====
let currentCalendarDate = new Date();

function openCalendar() {
    currentCalendarDate = new Date();
    renderCalendar();
    document.getElementById('calendarModal').classList.remove('hidden');
}

function closeCalendar() {
    document.getElementById('calendarModal').classList.add('hidden');
    document.getElementById('dayDetails').classList.add('hidden');
}

function navigateMonth(direction) {
    currentCalendarDate.setMonth(currentCalendarDate.getMonth() + direction);
    renderCalendar();
}

function renderCalendar() {
    const monthYear = document.getElementById('monthYear');
    const calendarGrid = document.getElementById('calendarGrid');
    
    const year = currentCalendarDate.getFullYear();
    const month = currentCalendarDate.getMonth();
    
    monthYear.textContent = currentCalendarDate.toLocaleDateString('tr-TR', { month: 'long', year: 'numeric' });
    
    calendarGrid.innerHTML = '';
    
    // Add day headers
    const dayNames = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'];
    dayNames.forEach(day => {
        const header = document.createElement('div');
        header.style.fontWeight = 'bold';
        header.style.textAlign = 'center';
        header.style.padding = '10px';
        header.textContent = day;
        calendarGrid.appendChild(header);
    });
    
    // Get first day of month (0 = Sunday, 1 = Monday, etc.)
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    // Adjust for Monday start (0 = Monday, 6 = Sunday)
    const adjustedFirstDay = firstDay === 0 ? 6 : firstDay - 1;
    
    // Add empty cells for days before month starts
    for (let i = 0; i < adjustedFirstDay; i++) {
        const emptyCell = document.createElement('div');
        emptyCell.className = 'calendar-day empty';
        calendarGrid.appendChild(emptyCell);
    }
    
    // Add days
    const today = new Date();
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, month, day);
        const dateStr = formatDate(date);
        const dayData = loadDayData(dateStr);
        
        const dayCell = document.createElement('div');
        dayCell.className = 'calendar-day';
        
        // Check if it's today
        if (date.toDateString() === today.toDateString()) {
            dayCell.classList.add('today');
        }
        
        // Check if has data
        if (dayData) {
            const allComplete = dayData.meal === 0 && dayData.screen === 0 && dayData.play === 0;
            const hasPartial = dayData.meal < dayData.mealTotal || dayData.screen < dayData.screenTotal || dayData.play < dayData.playTotal;
            
            if (allComplete) {
                dayCell.classList.add('has-data');
                dayCell.innerHTML = `<div class="day-number">${day}</div><div class="day-indicator">✓</div>`;
            } else if (hasPartial) {
                dayCell.classList.add('partial-data');
                dayCell.innerHTML = `<div class="day-number">${day}</div><div class="day-indicator">⚠️</div>`;
            } else {
                dayCell.innerHTML = `<div class="day-number">${day}</div>`;
            }
        } else {
            dayCell.innerHTML = `<div class="day-number">${day}</div>`;
        }
        
        dayCell.addEventListener('click', () => showDayDetails(dateStr));
        calendarGrid.appendChild(dayCell);
    }
}

function showDayDetails(dateStr) {
    const dayData = loadDayData(dateStr);
    const detailsContainer = document.getElementById('dayDetails');
    const detailsDate = document.getElementById('detailsDate');
    const detailsContent = document.getElementById('detailsContent');
    
    if (!dayData) {
        detailsContent.innerHTML = '<p style="text-align: center; color: #999;">Bu gün için veri yok</p>';
    } else {
        const mealUsed = Math.floor((dayData.mealTotal - dayData.meal) / 60);
        const screenUsed = Math.floor((dayData.screenTotal - dayData.screen) / 60);
        const playUsed = Math.floor((dayData.playTotal - dayData.play) / 60);
        
        detailsContent.innerHTML = `
            <div class="detail-item">
                <span class="detail-label">🍽️ Yemek Saati:</span>
                <span class="detail-value">${mealUsed} / ${Math.floor(dayData.mealTotal / 60)} dakika</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">📱 Ekran Saati:</span>
                <span class="detail-value">${screenUsed} / ${Math.floor(dayData.screenTotal / 60)} dakika</span>
            </div>
            <div class="detail-item">
                <span class="detail-label">🎈 Gezme Saati:</span>
                <span class="detail-value">${playUsed} / ${Math.floor(dayData.playTotal / 60)} dakika</span>
            </div>
        `;
    }
    
    const date = new Date(dateStr);
    detailsDate.textContent = date.toLocaleDateString('tr-TR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    detailsContainer.classList.remove('hidden');
}

// ===== SETTINGS =====
async function openSettings() {
    // Require password to open settings
    const authorized = await checkPassword('Ayarlar için şifre girin:');
    if (!authorized) {
        return;
    }
    
    document.getElementById('mealLimit').value = state.settings.mealLimit;
    document.getElementById('screenLimit').value = state.settings.screenLimit;
    document.getElementById('playLimit').value = state.settings.playLimit;
    document.getElementById('soundToggle').checked = state.settings.soundEnabled;
    document.getElementById('passwordInput').value = state.settings.password;
    
    document.getElementById('settingsModal').classList.remove('hidden');
}

function closeSettings() {
    document.getElementById('settingsModal').classList.add('hidden');
}

function saveSettings() {
    const mealLimit = parseInt(document.getElementById('mealLimit').value);
    const screenLimit = parseInt(document.getElementById('screenLimit').value);
    const playLimit = parseInt(document.getElementById('playLimit').value);
    const soundEnabled = document.getElementById('soundToggle').checked;
    const password = document.getElementById('passwordInput').value;
    
    if (!password || password.trim() === '') {
        alert('Şifre boş olamaz!');
        return;
    }
    
    state.settings.mealLimit = mealLimit;
    state.settings.screenLimit = screenLimit;
    state.settings.playLimit = playLimit;
    state.settings.soundEnabled = soundEnabled;
    state.settings.password = password;
    
    // Update timer totals
    state.timers.meal.total = mealLimit * 60;
    state.timers.screen.total = screenLimit * 60;
    state.timers.play.total = playLimit * 60;
    
    // Reset timers if they exceed new limits
    Object.keys(state.timers).forEach(category => {
        const timer = state.timers[category];
        if (timer.remaining > timer.total) {
            timer.remaining = timer.total;
        }
    });
    
    localStorage.setItem('childTimeSettings', JSON.stringify(state.settings));
    
    updateAllTimerDisplays();
    updateAllProgressRings();
    closeSettings();
    
    playSound('success');
}

// ===== DATA PERSISTENCE =====
function saveTodayData() {
    const dateStr = formatDate(state.currentDate);
    const data = {
        date: dateStr,
        meal: state.timers.meal.remaining,
        screen: state.timers.screen.remaining,
        play: state.timers.play.remaining,
        mealTotal: state.timers.meal.total,
        screenTotal: state.timers.screen.total,
        playTotal: state.timers.play.total,
        mealRunning: state.timers.meal.running,
        screenRunning: state.timers.screen.running,
        playRunning: state.timers.play.running,
        timestamp: Date.now()
    };
    
    localStorage.setItem(`childTime_${dateStr}`, JSON.stringify(data));
    state.lastSave = Date.now();
}

function loadTodayData() {
    const dateStr = formatDate(state.currentDate);
    const savedData = localStorage.getItem(`childTime_${dateStr}`);
    
    if (savedData) {
        const data = JSON.parse(savedData);
        
        // Calculate elapsed time since last save
        const now = Date.now();
        const elapsedSeconds = Math.floor((now - data.timestamp) / 1000);
        
        // Load remaining times
        state.timers.meal.remaining = data.meal;
        state.timers.screen.remaining = data.screen;
        state.timers.play.remaining = data.play;
        
        // Update totals if they were changed
        if (data.mealTotal) state.timers.meal.total = data.mealTotal;
        if (data.screenTotal) state.timers.screen.total = data.screenTotal;
        if (data.playTotal) state.timers.play.total = data.playTotal;
        
        // Adjust for elapsed time if timer was running
        if (data.mealRunning && state.timers.meal.remaining > 0) {
            state.timers.meal.remaining = Math.max(0, state.timers.meal.remaining - elapsedSeconds);
            if (state.timers.meal.remaining > 0) {
                startTimer('meal');
            }
        }
        if (data.screenRunning && state.timers.screen.remaining > 0) {
            state.timers.screen.remaining = Math.max(0, state.timers.screen.remaining - elapsedSeconds);
            if (state.timers.screen.remaining > 0) {
                startTimer('screen');
            }
        }
        if (data.playRunning && state.timers.play.remaining > 0) {
            state.timers.play.remaining = Math.max(0, state.timers.play.remaining - elapsedSeconds);
            if (state.timers.play.remaining > 0) {
                startTimer('play');
            }
        }
    }
}

function loadDayData(dateStr) {
    const savedData = localStorage.getItem(`childTime_${dateStr}`);
    return savedData ? JSON.parse(savedData) : null;
}

function loadSettings() {
    const savedSettings = localStorage.getItem('childTimeSettings');
    if (savedSettings) {
        const settings = JSON.parse(savedSettings);
        state.settings = { ...state.settings, ...settings };
        
        // Apply settings to timers
        state.timers.meal.total = state.settings.mealLimit * 60;
        state.timers.meal.remaining = state.settings.mealLimit * 60;
        state.timers.screen.total = state.settings.screenLimit * 60;
        state.timers.screen.remaining = state.settings.screenLimit * 60;
        state.timers.play.total = state.settings.playLimit * 60;
        state.timers.play.remaining = state.settings.playLimit * 60;
    }
}

function startAutoSave() {
    setInterval(() => {
        // Only save if a timer is running
        const anyRunning = Object.values(state.timers).some(timer => timer.running);
        if (anyRunning) {
            saveTodayData();
        }
    }, 5000); // Auto-save every 5 seconds
}

function exportData() {
    const allData = {};
    
    // Get all saved days
    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key.startsWith('childTime_')) {
            allData[key] = JSON.parse(localStorage.getItem(key));
        }
    }
    
    // Add settings
    allData.settings = state.settings;
    
    const dataStr = JSON.stringify(allData, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `cocuk-saati-yedek-${formatDate(new Date())}.json`;
    a.click();
    
    URL.revokeObjectURL(url);
    playSound('success');
}

function importData(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (event) => {
        try {
            const data = JSON.parse(event.target.result);
            
            // Import all data
            Object.keys(data).forEach(key => {
                if (key === 'settings') {
                    localStorage.setItem('childTimeSettings', JSON.stringify(data.settings));
                } else {
                    localStorage.setItem(key, JSON.stringify(data[key]));
                }
            });
            
            alert('Veriler başarıyla içe aktarıldı!');
            location.reload();
        } catch (error) {
            alert('Hata: Dosya okunamadı!');
        }
    };
    reader.readAsText(file);
}

function resetAllData() {
    if (confirm('TÜM VERİLER SİLİNECEK! Emin misiniz?')) {
        if (confirm('Bu işlem geri alınamaz! Devam edilsin mi?')) {
            // Clear all localStorage
            const keys = [];
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                if (key.startsWith('childTime_') || key === 'childTimeSettings') {
                    keys.push(key);
                }
            }
            keys.forEach(key => localStorage.removeItem(key));
            
            alert('Tüm veriler silindi!');
            location.reload();
        }
    }
}

// ===== STREAK CALCULATION =====
function calculateStreak() {
    let streak = 0;
    const today = new Date();
    
    for (let i = 1; i < 365; i++) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        const dateStr = formatDate(date);
        const data = loadDayData(dateStr);
        
        if (data && data.meal === 0) {
            // Meal finished on time
            streak++;
        } else {
            break;
        }
    }
    
    return streak;
}

// ===== SOUND EFFECTS =====
function playSound(type) {
    if (!state.settings.soundEnabled) return;
    
    // Simple beep sounds using Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    switch (type) {
        case 'start':
            oscillator.frequency.value = 800;
            gainNode.gain.value = 0.1;
            oscillator.start();
            oscillator.stop(audioContext.currentTime + 0.1);
            break;
        case 'pause':
            oscillator.frequency.value = 600;
            gainNode.gain.value = 0.1;
            oscillator.start();
            oscillator.stop(audioContext.currentTime + 0.1);
            break;
        case 'warning':
            oscillator.frequency.value = 400;
            gainNode.gain.value = 0.15;
            oscillator.start();
            oscillator.stop(audioContext.currentTime + 0.3);
            break;
        case 'celebration':
            // Play a happy tune
            [523, 659, 784, 1047].forEach((freq, i) => {
                const osc = audioContext.createOscillator();
                const gain = audioContext.createGain();
                osc.connect(gain);
                gain.connect(audioContext.destination);
                osc.frequency.value = freq;
                gain.gain.value = 0.1;
                osc.start(audioContext.currentTime + i * 0.15);
                osc.stop(audioContext.currentTime + i * 0.15 + 0.15);
            });
            break;
        case 'reset':
            oscillator.frequency.value = 500;
            gainNode.gain.value = 0.1;
            oscillator.start();
            oscillator.stop(audioContext.currentTime + 0.05);
            break;
        case 'success':
            oscillator.frequency.value = 1000;
            gainNode.gain.value = 0.1;
            oscillator.start();
            oscillator.stop(audioContext.currentTime + 0.1);
            break;
    }
}

// ===== UTILITY FUNCTIONS =====
function formatDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function getCategoryName(category) {
    const names = {
        meal: '🍽️ Yemek Saati',
        screen: '📱 Ekran Saati',
        play: '🎈 Gezme Saati'
    };
    return names[category];
}

function checkPassword(message) {
    return new Promise((resolve) => {
        const modal = document.getElementById('passwordModal');
        const titleElement = document.getElementById('passwordTitle');
        const messageElement = document.getElementById('passwordMessage');
        const inputField = document.getElementById('passwordInputField');
        const errorElement = document.getElementById('passwordError');
        const submitBtn = document.getElementById('passwordSubmit');
        const cancelBtn = document.getElementById('passwordCancel');
        const toggleBtn = document.getElementById('passwordToggle');
        
        // Set message
        titleElement.textContent = '🔒 Şifre Girin';
        messageElement.textContent = message || 'Devam etmek için şifre gerekli';
        
        // Reset state
        inputField.value = '';
        inputField.type = 'password';
        toggleBtn.textContent = '👁️';
        errorElement.classList.add('hidden');
        
        // Show modal
        modal.classList.remove('hidden');
        
        // Focus input after animation
        setTimeout(() => {
            inputField.focus();
        }, 100);
        
        // Password toggle
        const handleToggle = () => {
            if (inputField.type === 'password') {
                inputField.type = 'text';
                toggleBtn.textContent = '🙈';
            } else {
                inputField.type = 'password';
                toggleBtn.textContent = '👁️';
            }
        };
        
        // Submit handler
        const handleSubmit = () => {
            const enteredPassword = inputField.value;
            
            if (enteredPassword === state.settings.password) {
                // Correct password
                cleanup();
                modal.classList.add('hidden');
                resolve(true);
            } else {
                // Wrong password
                errorElement.classList.remove('hidden');
                inputField.value = '';
                inputField.focus();
                
                // Shake animation
                inputField.style.animation = 'none';
                setTimeout(() => {
                    inputField.style.animation = 'shake 0.5s ease';
                }, 10);
            }
        };
        
        // Cancel handler
        const handleCancel = () => {
            cleanup();
            modal.classList.add('hidden');
            resolve(false);
        };
        
        // Enter key handler
        const handleKeyPress = (e) => {
            if (e.key === 'Enter') {
                handleSubmit();
            } else if (e.key === 'Escape') {
                handleCancel();
            }
        };
        
        // Attach event listeners
        submitBtn.addEventListener('click', handleSubmit);
        cancelBtn.addEventListener('click', handleCancel);
        toggleBtn.addEventListener('click', handleToggle);
        inputField.addEventListener('keypress', handleKeyPress);
        
        // Cleanup function
        function cleanup() {
            submitBtn.removeEventListener('click', handleSubmit);
            cancelBtn.removeEventListener('click', handleCancel);
            toggleBtn.removeEventListener('click', handleToggle);
            inputField.removeEventListener('keypress', handleKeyPress);
        }
    });
}

// ===== VISIBILITY CHANGE HANDLER =====
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
        // Check if date changed while app was hidden
        const now = new Date();
        if (formatDate(now) !== formatDate(state.currentDate)) {
            // New day! Save old data and reset
            saveTodayData();
            state.currentDate = now;
            
            // Reset all timers (skip sound for auto-reset)
            Object.keys(state.timers).forEach(category => {
                resetTimer(category, true);
            });
            
            updateDateDisplay();
            updateStreakDisplay();
            state.cascadeWarningShown = { meal: false, screen: false };
        }
    }
});

// ===== BEFORE UNLOAD =====
window.addEventListener('beforeunload', () => {
    saveTodayData();
});
