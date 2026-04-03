let classChoice;
let playerHealth;
let playerIntelligence;
let playerStrength;
let playerDexterity;
let playerDefense;
let playerWill;
let gold;

function loadPlayerData() {
    let data = localStorage.getItem("playerData");
    
    if (data) {
        let playerData = JSON.parse(data);
        
        classChoice = playerData.classChoice;
        playerHealth = playerData.health;
        playerIntelligence = playerData.intelligence;
        playerStrength = playerData.strength;
        playerDexterity = playerData.dexterity;
        playerDefense = playerData.defense;
        playerWill = playerData.will;
        gold = playerData.gold;
        
        return true;
    }
    
    return false;
}

function updateStats() {
    document.getElementById("playerClass").innerHTML = classChoice;
    document.getElementById("playerHp").innerHTML = playerHealth;
    document.getElementById("playerInt").innerHTML = playerIntelligence;
    document.getElementById("playerStr").innerHTML = playerStrength;
    document.getElementById("playerDex").innerHTML = playerDexterity;
    document.getElementById("playerDef").innerHTML = playerDefense;
    document.getElementById("playerWill").innerHTML = playerWill;
    document.getElementById("playerGold").innerHTML = gold;
}

function newGame() {
    if (confirm("Are you sure you want to start a new game? All progress will be lost!")) {
        localStorage.removeItem("playerData");
        window.location.href = "battle.html";
    }
}

function initialise() {
    let dataExists = loadPlayerData();
    
    if (!dataExists) {
        window.location.href = "battle.html";
    } else {
        updateStats();
    }
}

initialise();