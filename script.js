let countdownInterval = null;
let previousTimeValues = { days: 0, hours: 0, minutes: 0, seconds: 0 };

function animateNumber(element, newValue) {
    const currentValue = parseInt(element.textContent) || 0;
    const difference = newValue - currentValue;
    const duration = 300;
    const startTime = Date.now();
    
    function update() {
        const elapsed = Date.now() - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(currentValue + difference * easeProgress);
        
        element.textContent = String(current).padStart(2, '0');
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    requestAnimationFrame(update);
}

function updateCountdown(targetDate) {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance <= 0) {
        clearInterval(countdownInterval);
        animateNumber(document.getElementById('days'), 0);
        animateNumber(document.getElementById('hours'), 0);
        animateNumber(document.getElementById('minutes'), 0);
        animateNumber(document.getElementById('seconds'), 0);
        document.getElementById('examNameDisplay').textContent = '考试已开始！';
        document.getElementById('examNameDisplay').style.color = '#e74c3c';
        triggerNotification('考试开始提醒', '您设置的考试已经开始！');
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const timeElements = {
        days: document.getElementById('days'),
        hours: document.getElementById('hours'),
        minutes: document.getElementById('minutes'),
        seconds: document.getElementById('seconds')
    };

    const newValues = { days, hours, minutes, seconds };

    for (const key of ['days', 'hours', 'minutes', 'seconds']) {
        if (newValues[key] !== previousTimeValues[key]) {
            animateNumber(timeElements[key], newValues[key]);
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

function saveSettings(examName, examTime) {
    const settings = { examName, examTime };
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

    saveSettings(examName, examTime);

    if (countdownInterval) {
        clearInterval(countdownInterval);
    }

    previousTimeValues = { days: 0, hours: 0, minutes: 0, seconds: 0 };
    document.getElementById('examNameDisplay').style.color = '#555';
    
    const initialDistance = targetDate - now;
    const totalDistance = initialDistance;
    
    updateCountdown(targetDate);
    
    countdownInterval = setInterval(() => {
        updateCountdown(targetDate);
    }, 1000);

    document.getElementById('examNameDisplay').textContent = `距离${examName}还有:`;
    
    if (!document.getElementById('progressBar')) {
        const progressContainer = document.createElement('div');
        progressContainer.className = 'progress-container';
        progressContainer.innerHTML = '<div class="progress-bar" id="progressBar"></div>';
        document.querySelector('.container').insertBefore(progressContainer, document.querySelector('.exam-name-display'));
    }
});

document.addEventListener('DOMContentLoaded', function() {
    requestNotificationPermission();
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
            
            const progressContainer = document.createElement('div');
            progressContainer.className = 'progress-container';
            progressContainer.innerHTML = '<div class="progress-bar" id="progressBar"></div>';
            document.querySelector('.container').insertBefore(progressContainer, document.querySelector('.exam-name-display'));
        }
    }
});