// Game state
let gameTimer = 0; // in seconds
let timerInterval;
let isGameRunning = false;
let currentQuarter = 1;

// Team scores
let homeTeamScore = 0;
let guestTeamScore = 0;

// Player data
const homePlayers = [
    { number: 6, name: "S. Curry", score: 0, fouls: 0 },
    { number: 0, name: "J Tatum", score: 0, fouls: 0 },
    { number: 7, name: "K Durant", score: 0, fouls: 0 },
    { number: 22, name: "J Butler", score: 0, fouls: 0 },
    { number: 21, name: "J Embiid", score: 0, fouls: 0 }
];

const guestPlayers = [
    { number: 11, name: "J. Brunson", score: 0, fouls: 0 },
    { number: 9, name: "A Edwards", score: 0, fouls: 0 },
    { number: 23, name: "L James", score: 0, fouls: 0 },
    { number: 5, name: "P George", score: 0, fouls: 0 },
    { number: 34, name: "G Antetokounmpo", score: 0, fouls: 0 }
];

// DOM elements
const gameTimerElement = document.getElementById('gameTimer');
const homeTeamScoreElement = document.getElementById('homeTeamScore');
const guestTeamScoreElement = document.getElementById('guestTeamScore');
const homePlayersElement = document.getElementById('homePlayers');
const guestPlayersElement = document.getElementById('guestPlayers');
const quarterNumberElement = document.getElementById('quarterNumber');
const startBtn = document.getElementById('startBtn');
const stopBtn = document.getElementById('stopBtn');

// Initialize the scoreboard
function initializeScoreboard() {
    updateTimerDisplay();
    updateQuarterDisplay();
    updateTeamScores();
    renderPlayerStats();
    // Timer starts stopped by default
}

// Timer functions
function startTimer() {
    // If timer is at 12 minutes, advance to next quarter
    if (gameTimer >= 720) { // 12 minutes = 720 seconds
        gameTimer = 0;
        currentQuarter++;
        
        // After 4th quarter, reset to quarter 1
        if (currentQuarter > 4) {
            currentQuarter = 1;
        }
        
        updateQuarterDisplay();
    }
    
    isGameRunning = true;
    startBtn.disabled = true;
    stopBtn.disabled = false;
    timerInterval = setInterval(() => {
        gameTimer++;
        updateTimerDisplay();
        
        // Stop automatically at 12 minutes
        if (gameTimer >= 720) {
            stopTimer();
        }
    }, 1000);
}

function stopTimer() {
    isGameRunning = false;
    startBtn.disabled = false;
    stopBtn.disabled = true;
    clearInterval(timerInterval);
}

function startGameTimer() {
    startTimer();
}

function updateTimerDisplay() {
    const minutes = Math.floor(gameTimer / 60);
    const seconds = gameTimer % 60;
    const displayTime = `${minutes.toString().padStart(2, '0')}.${seconds.toString().padStart(2, '0')}`;
    gameTimerElement.textContent = displayTime;
}

function updateQuarterDisplay() {
    quarterNumberElement.textContent = currentQuarter;
}

// Team scoring functions
function scoreHome(points) {
    // Randomly select a player to score
    const randomPlayer = homePlayers[Math.floor(Math.random() * homePlayers.length)];
    randomPlayer.score += points;
    homeTeamScore += points;
    
    updateTeamScores();
    renderPlayerStats();
    checkWinner();
}

function scoreGuest(points) {
    // Randomly select a player to score
    const randomPlayer = guestPlayers[Math.floor(Math.random() * guestPlayers.length)];
    randomPlayer.score += points;
    guestTeamScore += points;
    
    updateTeamScores();
    renderPlayerStats();
    checkWinner();
}

function updateTeamScores() {
    homeTeamScoreElement.textContent = homeTeamScore;
    guestTeamScoreElement.textContent = guestTeamScore;
}

// Player statistics rendering
function renderPlayerStats() {
    // Render home players
    homePlayersElement.innerHTML = '';
    homePlayers.forEach(player => {
        const playerRow = createPlayerRow(player);
        homePlayersElement.appendChild(playerRow);
    });
    
    // Render guest players
    guestPlayersElement.innerHTML = '';
    guestPlayers.forEach(player => {
        const playerRow = createPlayerRow(player);
        guestPlayersElement.appendChild(playerRow);
    });
}

function createPlayerRow(player) {
    const row = document.createElement('div');
    row.className = 'player-row';
    
    const playerInfo = document.createElement('div');
    playerInfo.className = 'player-info';
    
    const jerseyNumber = document.createElement('span');
    jerseyNumber.className = 'jersey-number';
    jerseyNumber.textContent = player.number;
    
    const playerName = document.createElement('span');
    playerName.className = 'player-name';
    playerName.textContent = player.name;
    
    const foulsIndicator = document.createElement('div');
    foulsIndicator.className = 'fouls-indicator';
    
    // Create 5 foul circles
    for (let i = 0; i < 5; i++) {
        const foulCircle = document.createElement('div');
        foulCircle.className = 'foul-circle';
        if (i < player.fouls) {
            foulCircle.classList.add('filled');
        }
        foulsIndicator.appendChild(foulCircle);
    }
    
    const playerScore = document.createElement('span');
    playerScore.className = 'player-score';
    playerScore.textContent = player.score;
    
    playerInfo.appendChild(jerseyNumber);
    playerInfo.appendChild(playerName);
    row.appendChild(playerInfo);
    row.appendChild(foulsIndicator);
    row.appendChild(playerScore);
    
    return row;
}

// Winner highlighting
function checkWinner() {
    const homeTeamHeader = document.querySelector('.home-team .team-header');
    const guestTeamHeader = document.querySelector('.guest-team .team-header');
    
    // Remove existing highlights
    homeTeamHeader.classList.remove('winner-highlight');
    guestTeamHeader.classList.remove('winner-highlight');
    
    // Check who is winning and highlight
    if (homeTeamScore > guestTeamScore) {
        homeTeamHeader.classList.add('winner-highlight');
    } else if (guestTeamScore > homeTeamScore) {
        guestTeamHeader.classList.add('winner-highlight');
    }
    // If it's a tie, no highlighting
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', initializeScoreboard);