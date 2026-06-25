function updateTime() {
    const now = new Date();

    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    };

    document.getElementById('CurrentTime').textContent =
        now.toLocaleString('en-US', options);
}

updateTime();          // Initial display
setInterval(updateTime, 1000); // Update every second