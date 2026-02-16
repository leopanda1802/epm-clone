// Sample player data (in a real app, this would come from an API)
const samplePlayers = [
    {
        name: "Luka Doncic",
        team: "DAL",
        epm: "+8.2",
        estimatedSkills: "A",
        age: 25,
        yos: 6,
        height: "77",
        weight: "230",
        positions: ["PG", "SG"]
    },
    {
        name: "Nikola Jokic",
        team: "DEN",
        epm: "+7.9",
        estimatedSkills: "A+",
        age: 29,
        yos: 9,
        height: "83",
        weight: "284",
        positions: ["C"]
    },
    {
        name: "Giannis Antetokounmpo",
        team: "MIL",
        epm: "+7.5",
        estimatedSkills: "A+",
        age: 29,
        yos: 10,
        height: "83",
        weight: "242",
        positions: ["PF", "SF"]
    },
    {
        name: "Joel Embiid",
        team: "PHI",
        epm: "+7.1",
        estimatedSkills: "A",
        age: 30,
        yos: 8,
        height: "84",
        weight: "280",
        positions: ["C"]
    },
    {
        name: "Kevin Durant",
        team: "PHO",
        epm: "+6.8",
        estimatedSkills: "A",
        age: 35,
        yos: 17,
        height: "81",
        weight: "240",
        positions: ["SF", "PF"]
    },
    {
        name: "Stephen Curry",
        team: "GSW",
        epm: "+6.5",
        estimatedSkills: "A",
        age: 36,
        yos: 15,
        height: "75",
        weight: "185",
        positions: ["PG", "SG"]
    },
    {
        name: "Jayson Tatum",
        team: "BOS",
        epm: "+6.3",
        estimatedSkills: "A",
        age: 26,
        yos: 6,
        height: "80",
        weight: "210",
        positions: ["SF", "PF"]
    },
    {
        name: "Anthony Edwards",
        team: "MIN",
        epm: "+5.9",
        estimatedSkills: "B+",
        age: 23,
        yos: 3,
        height: "76",
        weight: "225",
        positions: ["SG", "SF"]
    },
    {
        name: "Devin Booker",
        team: "PHO",
        epm: "+5.7",
        estimatedSkills: "A-",
        age: 27,
        yos: 7,
        height: "77",
        weight: "210",
        positions: ["SG", "PG"]
    },
    {
        name: "Damian Lillard",
        team: "MIL",
        epm: "+5.4",
        estimatedSkills: "A-",
        age: 33,
        yos: 11,
        height: "75",
        weight: "195",
        positions: ["PG", "SG"]
    }
];

// Team logos data
const teamLogos = {
    'ATL': 'https://dunksandthrees.com/_app/immutable/assets/ATL.svg',
    'BOS': 'https://dunksandthrees.com/_app/immutable/assets/BOS.svg',
    'BRK': 'https://dunksandthrees.com/_app/immutable/assets/BKN.svg',
    'CHO': 'https://dunksandthrees.com/_app/immutable/assets/CHA.svg',
    'CHI': 'https://dunksandthrees.com/_app/immutable/assets/CHI.svg',
    'CLE': 'https://dunksandthrees.com/_app/immutable/assets/CLE.svg',
    'DAL': 'https://dunksandthrees.com/_app/immutable/assets/DAL.svg',
    'DEN': 'https://dunksandthrees.com/_app/immutable/assets/DEN.svg',
    'DET': 'https://dunksandthrees.com/_app/immutable/assets/DET.svg',
    'GSW': 'https://dunksandthrees.com/_app/immutable/assets/GSW.svg',
    'HOU': 'https://dunksandthrees.com/_app/immutable/assets/HOU.svg',
    'IND': 'https://dunksandthrees.com/_app/immutable/assets/IND.svg',
    'LAC': 'https://dunksandthrees.com/_app/immutable/assets/LAC.svg',
    'LAL': 'https://dunksandthrees.com/_app/immutable/assets/LAL.svg',
    'MEM': 'https://dunksandthrees.com/_app/immutable/assets/MEM.svg',
    'MIA': 'https://dunksandthrees.com/_app/immutable/assets/MIA.svg',
    'MIL': 'https://dunksandthrees.com/_app/immutable/assets/MIL.svg',
    'MIN': 'https://dunksandthrees.com/_app/immutable/assets/MIN.svg',
    'NOP': 'https://dunksandthrees.com/_app/immutable/assets/NOP.svg',
    'NYK': 'https://dunksandthrees.com/_app/immutable/assets/NYK.svg',
    'OKC': 'https://dunksandthrees.com/_app/immutable/assets/OKC.svg',
    'ORL': 'https://dunksandthrees.com/_app/immutable/assets/ORL.svg',
    'PHI': 'https://dunksandthrees.com/_app/immutable/assets/PHI.svg',
    'PHO': 'https://dunksandthrees.com/_app/immutable/assets/PHO.svg',
    'POR': 'https://dunksandthrees.com/_app/immutable/assets/POR.svg',
    'SAC': 'https://dunksandthrees.com/_app/immutable/assets/SAC.svg',
    'SAS': 'https://dunksandthrees.com/_app/immutable/assets/SAS.svg',
    'TOR': 'https://dunksandthrees.com/_app/immutable/assets/TOR.svg',
    'UTA': 'https://dunksandthrees.com/_app/immutable/assets/UTA.svg',
    'WAS': 'https://dunksandthrees.com/_app/immutable/assets/WAS.svg'
};

// Global variables
let filteredPlayers = [...samplePlayers];
let selectedPlayers = [];

// DOM elements
const epmTableBody = document.getElementById('tableBody');
const compareBtn = document.getElementById('compareBtn');
const compareSeasonBtn = document.getElementById('compareSeasonBtn');
const premiumBtn = document.getElementById('premiumBtn');
const ageSelect = document.getElementById('age');
const yosSelect = document.getElementById('yos');
const heightSelect = document.getElementById('height');
const weightSelect = document.getElementById('weight');
const positionsSelect = document.getElementById('positions');
const teamsSelect = document.getElementById('teams');

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    populateTeamsDropdown();
    renderTable();
});

function initializeApp() {
    // Initialize dropdown values
    ageSelect.value = '';
    yosSelect.value = '';
    heightSelect.value = '';
    weightSelect.value = '';
    positionsSelect.value = '';
    teamsSelect.value = '';
}

function setupEventListeners() {
    // Filter event listeners
    ageSelect.addEventListener('change', applyFilters);
    yosSelect.addEventListener('change', applyFilters);
    heightSelect.addEventListener('change', applyFilters);
    weightSelect.addEventListener('change', applyFilters);
    positionsSelect.addEventListener('change', applyFilters);
    teamsSelect.addEventListener('change', applyFilters);
    
    // Button event listeners
    compareBtn.addEventListener('click', openComparisonModal);
    compareSeasonBtn.addEventListener('click', showPremiumFeature);
    premiumBtn.addEventListener('click', showPremiumFeature);
    
    // Search functionality (if implemented)
    // document.getElementById('searchInput').addEventListener('input', handleSearch);
}

function populateTeamsDropdown() {
    const teamsGrid = document.querySelector('.teams-grid');
    const teams = Object.keys(teamLogos);
    
    teams.forEach(teamCode => {
        const teamLogo = document.createElement('img');
        teamLogo.src = teamLogos[teamCode];
        teamLogo.alt = teamCode;
        teamLogo.className = 'team-logo';
        teamLogo.dataset.team = teamCode;
        
        teamLogo.addEventListener('click', function() {
            teamsSelect.value = teamCode;
            applyFilters();
        });
        
        teamsGrid.appendChild(teamLogo);
    });
}

function applyFilters() {
    filteredPlayers = samplePlayers.filter(player => {
        // Age filter
        if (ageSelect.value && player.age != parseInt(ageSelect.value)) {
            return false;
        }
        
        // YOS filter
        if (yosSelect.value && player.yos != parseInt(yosSelect.value)) {
            return false;
        }
        
        // Height filter
        if (heightSelect.value && player.height != heightSelect.value) {
            return false;
        }
        
        // Weight filter
        if (weightSelect.value && player.weight != weightSelect.value) {
            return false;
        }
        
        // Positions filter
        if (positionsSelect.value && !player.positions.includes(positionsSelect.value)) {
            return false;
        }
        
        // Teams filter
        if (teamsSelect.value && player.team !== teamsSelect.value) {
            return false;
        }
        
        return true;
    });
    
    renderTable();
}

function renderTable() {
    epmTableBody.innerHTML = '';
    
    if (filteredPlayers.length === 0) {
        epmTableBody.innerHTML = '<tr><td colspan="9" style="text-align: center; padding: 40px; color: #666;">No players match your filters.</td></tr>';
        return;
    }
    
    filteredPlayers.forEach(player => {
        const row = document.createElement('tr');
        row.className = selectedPlayers.includes(player) ? 'selected' : '';
        
        row.innerHTML = `
            <td>
                <a href="#" class="player-name" data-player="${JSON.stringify(player)}">
                    ${player.name}
                </a>
            </td>
            <td>
                <img src="${teamLogos[player.team]}" alt="${player.team}" class="team-logo-small">
                ${player.team}
            </td>
            <td>${player.epm}</td>
            <td>${player.estimatedSkills}</td>
            <td>${player.age}</td>
            <td>${player.yos}</td>
            <td>${player.height}"</td>
            <td>${player.weight} lbs</td>
            <td>${player.positions.join(', ')}</td>
        `;
        
        epmTableBody.appendChild(row);
        
        // Add click listener for player selection
        row.querySelector('.player-name').addEventListener('click', function(e) {
            e.preventDefault();
            togglePlayerSelection(player);
        });
    });
}

function togglePlayerSelection(player) {
    const index = selectedPlayers.indexOf(player);
    
    if (index > -1) {
        selectedPlayers.splice(index, 1);
    } else {
        selectedPlayers.push(player);
        
        // Limit to 2 players for comparison
        if (selectedPlayers.length > 2) {
            selectedPlayers.shift();
        }
    }
    
    // Update row styling
    const rows = epmTableBody.querySelectorAll('tr');
    rows.forEach(row => {
        const playerName = row.querySelector('.player-name').textContent;
        const isSelected = selectedPlayers.some(p => p.name === playerName);
        row.className = isSelected ? 'selected' : '';
    });
    
    // Update compare button
    updateCompareButton();
}

function updateCompareButton() {
    if (selectedPlayers.length === 2) {
        compareBtn.textContent = `Compare ${selectedPlayers[0].name} and ${selectedPlayers[1].name}`;
        compareBtn.disabled = false;
    } else {
        compareBtn.textContent = 'Compare EPM';
        compareBtn.disabled = selectedPlayers.length !== 2;
    }
}

function openComparisonModal() {
    if (selectedPlayers.length !== 2) {
        alert('Please select exactly 2 players to compare.');
        return;
    }
    
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h3>Compare Players</h3>
                <button class="modal-close">&times;</button>
            </div>
            <div class="comparison-content">
                <div class="player-comparison">
                    <div class="player-card">
                        <h4>${selectedPlayers[0].name}</h4>
                        <img src="${teamLogos[selectedPlayers[0].team]}" alt="${selectedPlayers[0].team}" class="team-logo">
                        <p><strong>EPM:</strong> ${selectedPlayers[0].epm}</p>
                        <p><strong>Skills:</strong> ${selectedPlayers[0].estimatedSkills}</p>
                        <p><strong>Age:</strong> ${selectedPlayers[0].age}</p>
                        <p><strong>YOS:</strong> ${selectedPlayers[0].yos}</p>
                    </div>
                    <div class="vs">VS</div>
                    <div class="player-card">
                        <h4>${selectedPlayers[1].name}</h4>
                        <img src="${teamLogos[selectedPlayers[1].team]}" alt="${selectedPlayers[1].team}" class="team-logo">
                        <p><strong>EPM:</strong> ${selectedPlayers[1].epm}</p>
                        <p><strong>Skills:</strong> ${selectedPlayers[1].estimatedSkills}</p>
                        <p><strong>Age:</strong> ${selectedPlayers[1].age}</p>
                        <p><strong>YOS:</strong> ${selectedPlayers[1].yos}</p>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    // Close modal listeners
    modal.querySelector('.modal-close').addEventListener('click', () => {
        modal.remove();
    });
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

function showPremiumFeature() {
    const premiumModal = document.createElement('div');
    premiumModal.className = 'modal';
    premiumModal.innerHTML = `
        <div class="modal-content premium-modal">
            <div class="modal-header">
                <h3>Premium Feature</h3>
                <button class="modal-close">&times;</button>
            </div>
            <div class="premium-content">
                <p>This feature requires a Premium subscription.</p>
                <p>Click the button below to subscribe and unlock full access to all features.</p>
                <button class="btn btn-secondary">Subscribe Now</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(premiumModal);
    
    premiumModal.querySelector('.modal-close').addEventListener('click', () => {
        premiumModal.remove();
    });
    
    premiumModal.addEventListener('click', (e) => {
        if (e.target === premiumModal) {
        premiumModal.remove();
    }
    });
}

// Add CSS for comparison modal
const comparisonStyles = document.createElement('style');
comparisonStyles.textContent = `
    .modal {
        display: flex;
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        z-index: 2000;
        align-items: center;
        justify-content: center;
    }
    
    .modal-content {
        background: #fff;
        border-radius: 8px;
        padding: 30px;
        max-width: 800px;
        width: 90%;
        max-height: 90vh;
        overflow-y: auto;
    }
    
    .modal-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;
    }
    
    .modal-close {
        background: none;
        border: none;
        font-size: 24px;
        cursor: pointer;
        color: #666;
    }
    
    .modal-close:hover {
        color: #333;
    }
    
    .comparison-content {
        display: flex;
        justify-content: center;
        align-items: center;
    }
    
    .player-comparison {
        display: flex;
        align-items: center;
        gap: 40px;
        text-align: center;
    }
    
    .player-card {
        background: #f8f9fa;
        padding: 20px;
        border-radius: 8px;
        min-width: 200px;
    }
    
    .player-card h4 {
        margin: 0 0 10px 0;
        font-size: 18px;
        color: #1d428a;
    }
    
    .player-card .team-logo {
        width: 40px;
        height: 40px;
        object-fit: contain;
        margin-bottom: 15px;
    }
    
    .player-card p {
        margin: 8px 0;
        font-size: 14px;
    }
    
    .vs {
        font-size: 24px;
        font-weight: bold;
        color: #666;
        padding: 0 20px;
    }
    
    .premium-modal .premium-content {
        text-align: center;
    }
    
    .premium-modal .premium-content p {
        margin-bottom: 15px;
        font-size: 16px;
    }
`;
document.head.appendChild(comparisonStyles);