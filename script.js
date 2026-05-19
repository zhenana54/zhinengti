let countdownInterval = null;
let previousTimeValues = { days: 0, hours: 0, minutes: 0, seconds: 0 };

function flipCard(cardId, newValue) {
    const card = document.getElementById(cardId);
    if (!card) return;
    
    const top = card.querySelector('.flip-card-top .flip-card-number');
    const bottom = card.querySelector('.flip-card-bottom .flip-card-number');
    const backTop = card.querySelector('.flip-card-back-top .flip-card-number');
    const backBottom = card.querySelector('.flip-card-back-bottom .flip-card-number');
    
    const currentValue = parseInt(top.textContent) || 0;
    
    if (currentValue === newValue) return;
    
    backTop.textContent = String(newValue).padStart(2, '0');
    backBottom.textContent = String(newValue).padStart(2, '0');
    
    card.classList.add('flipping');
    
    setTimeout(() => {
        top.textContent = String(newValue).padStart(2, '0');
        bottom.textContent = String(newValue).padStart(2, '0');
        card.classList.remove('flipping');
    }, 600);
}

function updateCountdown(targetDate) {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance <= 0) {
        clearInterval(countdownInterval);
        flipCard('flipDays', 0);
        flipCard('flipHours', 0);
        flipCard('flipMinutes', 0);
        flipCard('flipSeconds', 0);
        document.getElementById('examNameDisplay').textContent = '考试已开始！';
        document.getElementById('examNameDisplay').style.color = '#e74c3c';
        triggerNotification('考试开始提醒', '您设置的考试已经开始！');
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const cardIds = {
        days: 'flipDays',
        hours: 'flipHours',
        minutes: 'flipMinutes',
        seconds: 'flipSeconds'
    };

    const newValues = { days, hours, minutes, seconds };

    for (const key of ['days', 'hours', 'minutes', 'seconds']) {
        if (newValues[key] !== previousTimeValues[key]) {
            flipCard(cardIds[key], newValues[key]);
            previousTimeValues[key] = newValues[key];
        }
    }

    updateProgressBar(distance, targetDate);
}

function updateProgressBar(remaining, total) {
    const progress = ((total - remaining) / total) * 100;
    const progressBar = document.getElementById('progressBar');
    if (progressBar) {
        progressBar.style.width = `${progress}%`;
    }
}

function triggerNotification(title, message) {
    if (Notification.permission === 'granted') {
        new Notification(title, { body: message });
    }
}

function requestNotificationPermission() {
    if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission();
    }
}

function saveSettings(examName, examTime, isDarkMode) {
    const settings = { examName, examTime, isDarkMode };
    localStorage.setItem('examCountdownSettings', JSON.stringify(settings));
}

function loadSettings() {
    const saved = localStorage.getItem('examCountdownSettings');
    if (saved) {
        const settings = JSON.parse(saved);
        document.getElementById('examName').value = settings.examName || '';
        document.getElementById('examTime').value = settings.examTime || '';
        return settings;
    }
    return null;
}

function toggleDarkMode() {
    const body = document.body;
    const toggleBtn = document.getElementById('toggleBtn');
    const isDarkMode = body.classList.toggle('dark');
    toggleBtn.classList.toggle('dark');
    saveSettings(
        document.getElementById('examName').value,
        document.getElementById('examTime').value,
        isDarkMode
    );
}

function initDarkMode() {
    const savedSettings = loadSettings();
    const body = document.body;
    const toggleBtn = document.getElementById('toggleBtn');
    
    if (savedSettings?.isDarkMode) {
        body.classList.add('dark');
        toggleBtn.classList.add('dark');
    }
}

document.getElementById('setBtn').addEventListener('click', function() {
    const examName = document.getElementById('examName').value || '考试';
    const examTime = document.getElementById('examTime').value;

    if (!examTime) {
        alert('请选择考试时间');
        return;
    }

    const targetDate = new Date(examTime).getTime();
    const now = new Date().getTime();

    if (targetDate <= now) {
        alert('请选择一个未来的时间');
        return;
    }

    const isDarkMode = document.body.classList.contains('dark');
    saveSettings(examName, examTime, isDarkMode);

    if (countdownInterval) {
        clearInterval(countdownInterval);
    }

    previousTimeValues = { days: 0, hours: 0, minutes: 0, seconds: 0 };
    document.getElementById('examNameDisplay').style.color = '';
    
    const initialDistance = targetDate - now;
    const totalDistance = initialDistance;
    
    updateCountdown(targetDate);
    
    countdownInterval = setInterval(() => {
        updateCountdown(targetDate);
    }, 1000);

    document.getElementById('examNameDisplay').textContent = `距离${examName}还有:`;
    document.getElementById('progressContainer').style.display = 'block';
});

document.getElementById('toggleBtn').addEventListener('click', toggleDarkMode);

document.addEventListener('DOMContentLoaded', function() {
    requestNotificationPermission();
    initDarkMode();
    
    const savedSettings = loadSettings();
    
    const examName = document.getElementById('examName').value || savedSettings?.examName || '考试';
    const examTime = document.getElementById('examTime').value || savedSettings?.examTime;
    
    if (examTime) {
        const targetDate = new Date(examTime).getTime();
        
        if (targetDate > new Date().getTime()) {
            previousTimeValues = { days: 0, hours: 0, minutes: 0, seconds: 0 };
            updateCountdown(targetDate);
            countdownInterval = setInterval(() => {
                updateCountdown(targetDate);
            }, 1000);
            document.getElementById('examNameDisplay').textContent = `距离${examName}还有:`;
            document.getElementById('progressContainer').style.display = 'block';
        }
    }
});