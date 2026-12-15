// ====================================================
// 1. PAGE NAVIGATION (Track Order Button)
// ====================================================
// If you are using a button (<button id="track-order-btn">) instead of a link:
const trackBtn = document.getElementById('track-order-btn');

if (trackBtn) {
  trackBtn.addEventListener('click', () => {
    // Navigates directly to your Track Order page
    window.location.href = 'track.html';
  });
}

// ====================================================
// 2. LIVE COUNTDOWN TIMER (Runs on track.html)
// ====================================================
document.addEventListener('DOMContentLoaded', () => {
  const timeElement = document.getElementById('delivery-time');

  if (timeElement) {
    // Extract only the number 5 from "5 MIN"
    let minutesLeft = parseInt(timeElement.innerText, 10);

    // Run every 60 seconds (60,000 milliseconds)
    // 💡 TIP: Change 60000 to 1000 while testing to see it count down every second!
    const timer = setInterval(() => {
      if (minutesLeft > 1) {
        minutesLeft--;
        timeElement.innerText = `${minutesLeft} MIN`;
      } else if (minutesLeft === 1) {
        minutesLeft--;
        timeElement.innerText = "0 MIN";
        // Optional status update:
        const statusMsg = document.getElementById('status-message');
        if (statusMsg) statusMsg.innerText = "🚴 Arrived at your building!";
      } else {
        clearInterval(timer); // Stop countdown at 0
      }
    }, 60000); // 60,000 ms = 1 minute
  }
});
