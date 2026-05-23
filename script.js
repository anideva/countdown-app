// --- DOM Elements ---
const hoursInput = document.getElementById('hours');
const minuteInput = document.getElementById('minute');
const secondInput = document.getElementById('second');
const setAlarmBtn = document.getElementById('setAlarmBtn');
const activeTimersList = document.getElementById('activeTimersList');
const emptyMessage = document.getElementById('emptyMessage');

// --- Helper: Format single digit numbers (e.g., 5 becomes "05") ---
const padZero = (num) => String(num).padStart(2, '0');

// --- Helper: Toggle the empty state text layout display ---
const updateEmptyStateVisibility = () => {
  const structuralCards = activeTimersList.querySelectorAll('.timer-card');
  emptyMessage.style.display = structuralCards.length === 0 ? 'block' : 'none';
};

// --- Action: Create and Start a New Countdown Timer ---
function createTimer(totalSeconds) {
  let secondsLeft = totalSeconds;
  
  // Make sure 'alarm.mp3' is saved in your project folder!
  const alarmSound = new Audio('alarm.mp3'); 
  alarmSound.loop = true; // Keeps the track repeating until stopped

  // 1. Structural Component Creation
  const card = document.createElement('div');
  card.className = 'timer-card';

  const labelSpan = document.createElement('span');
  labelSpan.className = 'label-text';
  labelSpan.innerText = 'Time Left :';

  const displaySpan = document.createElement('span');
  displaySpan.className = 'time-display';
  
  const actionBtn = document.createElement('button');
  actionBtn.className = 'delete-btn';
  actionBtn.innerText = 'Delete';

  card.appendChild(labelSpan);
  card.appendChild(displaySpan);
  card.appendChild(actionBtn);
  activeTimersList.appendChild(card);
  
  updateEmptyStateVisibility();

  const renderDisplayTime = () => {
    const hrs = Math.floor(secondsLeft / 3600);
    const mins = Math.floor((secondsLeft % 3600) / 60);
    const secs = secondsLeft % 60;
    displaySpan.innerText = `${padZero(hrs)} : ${padZero(mins)} : ${padZero(secs)}`;
  };

  renderDisplayTime();

  // 2. Engine: Run countdown loop processing every 1 second
  const countdownInterval = setInterval(() => {
    secondsLeft--;
    renderDisplayTime();

    // Resolution state: What happens when time runs out
    if (secondsLeft <= 0) {
      clearInterval(countdownInterval);
      
      // Play the sound effect cleanly
      alarmSound.play().catch(error => {
        console.log("Audio playback prevented by browser auto-play policies. Click on the page first!", error);
      });
      
      // Update styling to match the expired state
      card.classList.add('expired');
      labelSpan.innerText = '';
      displaySpan.innerText = 'Hey, I love you -----This Barbie is my Doll';
      actionBtn.className = 'stop-btn';
      actionBtn.innerText = 'Stop';
    }
  }, 1000);

  // 3. Cleanup: Handle button interactions (Delete/Stop)
  actionBtn.addEventListener('click', () => {
    clearInterval(countdownInterval); // Kill background clock thread
    alarmSound.pause();               // Halt the audio stream instantly
    alarmSound.currentTime = 0;       // Reset audio playback head back to the start
    card.remove();                    // Destruct element node layout from view
    updateEmptyStateVisibility();     // Re-check display balances
  });
}

// --- Event Trigger: Capture & Parse Inputs ---
setAlarmBtn.addEventListener('click', () => {
  const h = parseInt(hoursInput.value) || 0;
  const m = parseInt(minuteInput.value) || 0;
  const s = parseInt(secondInput.value) || 0;

  if (h === 0 && m === 0 && s === 0) {
    alert("Please set a valid duration for your countdown timer!");
    return;
  }

  const totalDurationInSeconds = (h * 3600) + (m * 60) + s;
  createTimer(totalDurationInSeconds);

  hoursInput.value = '';
  minuteInput.value = '';
  secondInput.value = '';
});