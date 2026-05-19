let countdownInterval = null;

function updateCountdown(targetDate) {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance <= 0) {
        clearInterval(countdownInterval);
        document.getElementById('days').textContent = '00';
        document.getElementById('hours').textContent = '00';
        document.getElementById('minutes').textContent = '00';
        document.getElementById('seconds').textContent = '00';
        document.getElementById('examNameDisplay').textContent = '考试已开始！';
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').textContent = String(days).padStart(2, '0');
    document.getElementById('hours').textContent = String(hours).padStart(2, '0');
    document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
    document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

document.getElementById('setBtn').addEventListener('click', function() {
    const examName = document.getElementById('examName').value || '考试';
    const examTime = document.getElementById('examTime').value;

    if (!examTime) {
        alert('请选择考试时间');
        return;
    }

    const targetDate = new Date(examTime).getTime();

    if (countdownInterval) {
        clearInterval(countdownInterval);
    }

    updateCountdown(targetDate);
    countdownInterval = setInterval(() => {
        updateCountdown(targetDate);
    }, 1000);

    document.getElementById('examNameDisplay').textContent = `距离${examName}还有:`;
});

document.addEventListener('DOMContentLoaded', function() {
    const examName = document.getElementById('examName').value || '考试';
    const examTime = document.getElementById('examTime').value;
    
    if (examTime) {
        const targetDate = new Date(examTime).getTime();
        updateCountdown(targetDate);
        countdownInterval = setInterval(() => {
            updateCountdown(targetDate);
        }, 1000);
        document.getElementById('examNameDisplay').textContent = `距离${examName}还有:`;
    }
});