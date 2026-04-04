let classChoice;
let playerHealth;
let playerIntelligence;
let playerStrength;
let playerDexterity;
let playerDefense;
let playerWill;
let playerGold;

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
        playerGold = playerData.gold;
        
        console.log("[LOAD] Player data loaded");
        return true;
    }
    
    return false;
}

function savePlayerData() {
    let playerData = {
        classChoice: classChoice,
        health: playerHealth,
        intelligence: playerIntelligence,
        strength: playerStrength,
        dexterity: playerDexterity,
        defense: playerDefense,
        will: playerWill,
        gold: playerGold
    };
    
    localStorage.setItem("playerData", JSON.stringify(playerData));
    console.log("[SAVE] Player data saved");
}

function updateStats() {
    document.getElementById("playerClass").innerHTML = classChoice;
    document.getElementById("playerHp").innerHTML = playerHealth;
    document.getElementById("playerInt").innerHTML = playerIntelligence;
    document.getElementById("playerStr").innerHTML = playerStrength;
    document.getElementById("playerDex").innerHTML = playerDexterity;
    document.getElementById("playerDef").innerHTML = playerDefense;
    document.getElementById("playerWill").innerHTML = playerWill;
    document.getElementById("playerGold").innerHTML = playerGold;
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

function trainInt(){
    if (playerGold < 50){
        alert("You can't afford to train")
    }else if (playerIntelligence >= 25){
        alert("You already know as much as the wizard")
    }else{
        playerGold -= 50
        playerIntelligence += 1
        alert("The wizard taught you a few things")
    }
    savePlayerData();
    updateStats();
}

function trainStr(){
    if (playerGold < 50){
        alert("You can't afford to train")
    }else if (playerStrength >= 25){
        alert("You are already as strong as the trainer")
    }else{
        playerGold -= 50
        playerStrength += 1
        alert("You trained with the trainer")
    }
    savePlayerData();
    updateStats();
}

function trainDex(){
    if (playerGold < 50){
        alert("You can't afford to train")
    }else if (playerDexterity >= 25){
        alert("Your speed is equal to the ranger's")
    }else{
        playerGold -= 50
        playerDexterity += 1
        alert("You ran with the ranger")
    }
    savePlayerData();
    updateStats();
}

initialise();