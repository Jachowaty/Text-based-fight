// ============================================= Variables =============================================

let playerHealth;
let playerIntelligence;
let playerStrength;
let playerDexterity;
let playerDefense;
let playerWill;
let playerGold = 0;

let bonusHealth = 0;
let bonusIntelligence = 0;
let bonusStrength = 0;
let bonusDexterity = 0;
let bonusDefense = 0;
let bonusWill = 0;

let tempBonusDefense = 0;
let tempBonusWill = 0;
let totalBonusDefense = 0;
let totalBonusWill = 0;

let bonusDamage = 0;
let reducedDamage = 0;
let nullifyNextAttack = false;

let enemyName;
let enemyClass;
let enemyType;
let enemyHealth = 100;
let enemyIntelligence;
let enemyStrength;
let enemyDexterity;
let enemyDefense;
let enemyWill;
let reward;
let enemyAttacks = [];

let classChoice;

let equipped = {
    "Helmet": null,
    "Chestpiece": null,
    "Leggings": null,
    "Boots": null
};


// ============================================= Buttons =============================================

let quickAttackButton = document.getElementById("quickAttack");
let ability1Button = document.getElementById("ability1");
let ability2Button = document.getElementById("ability2");
let ability3Button = document.getElementById("ability3");
let defensiveAbility1Button = document.getElementById("defensiveAbility1");
let defensiveAbility2Button = document.getElementById("defensiveAbility2");
let defensiveAbility3Button = document.getElementById("defensiveAbility3");
let healthPotionButton = document.getElementById("healthPotion");
let fleeButton = document.getElementById("fleeButton");

// ============================================= Cooldowns =============================================

let ability1Cooldown = 0;
let ability2Cooldown = 0;
let ability3Cooldown = 0;

let defensiveAbility1Cooldown = 0;
let defensiveAbility2Cooldown = 0;
let defensiveAbility3Cooldown = 0;


// ============================================= Classes =============================================

let classes = {
    "Warrior": {
        health: 150,
        minInt: 1,
        intPotential: 0,
        minStr: 5,
        strPotential: 5,
        minDex: 2,
        dexPotential: 2,
        defense: 15,
        will: 5
    },
    "Mage": {
        health: 80,
        minInt: 8,
        intPotential: 5,
        minStr: 1,
        strPotential: 0,
        minDex: 1,
        dexPotential: 1,
        defense: 5,
        will: 15
    },
    "Rogue": {
        health: 100,
        minInt: 3,
        intPotential: 2,
        minStr: 2,
        strPotential: 1,
        minDex: 6,
        dexPotential: 5,
        defense: 12,
        will: 8
    }
};

// ============================================= Enemies =============================================

let enemies = {
    "Goblin": {
        class: "melee",
        type: "humanoid",
        health: 50,
        minInt: 1,
        intPotential: 1,
        minStr: 3,
        strPotential: 2,
        minDex: 5,
        dexPotential: 3,
        defense: 4,
        will: 3,
        reward: 15
    },
    "Skeleton": {
        class: "ranged",
        type: "undead",
        health: 40,
        minInt: 1,
        intPotential: 0,
        minStr: 2,
        strPotential: 2,
        minDex: 4,
        dexPotential: 3,
        defense: 6,
        will: 2,
        reward: 15
    },
    "Orc": {
        class: "melee",
        type: "humanoid",
        health: 120,
        minInt: 1,
        intPotential: 1,
        minStr: 8,
        strPotential: 5,
        minDex: 2,
        dexPotential: 2,
        defense: 12,
        will: 4,
        reward: 30
    },
    "Dark Mage": {
        class: "magic",
        type: "humanoid",
        health: 60,
        minInt: 10,
        intPotential: 5,
        minStr: 1,
        strPotential: 1,
        minDex: 3,
        dexPotential: 2,
        defense: 3,
        will: 14,
        reward: 20
    },
    "Troll": {
        class: "melee",
        type: "humanoid",
        health: 180,
        minInt: 1,
        intPotential: 0,
        minStr: 12,
        strPotential: 6,
        minDex: 1,
        dexPotential: 1,
        defense: 16,
        will: 2,
        reward: 50
    },
    "Assassin": {
        class: "ranged",
        type: "humanoid",
        health: 70,
        minInt: 5,
        intPotential: 3,
        minStr: 4,
        strPotential: 2,
        minDex: 10,
        dexPotential: 5,
        defense: 7,
        will: 8,
        reward: 35
    },
    "Dragon": {
        class: "magic",
        type: "giant beast",
        health: 300,
        minInt: 8,
        intPotential: 4,
        minStr: 15,
        strPotential: 5,
        minDex: 5,
        dexPotential: 3,
        defense: 18,
        will: 16,
        reward: 100
    },
    "Wolf": {
        class: "melee",
        type: "feline",
        health: 35,
        minInt: 2,
        intPotential: 1,
        minStr: 4,
        strPotential: 2,
        minDex: 7,
        dexPotential: 4,
        defense: 3,
        will: 5,
        reward: 10
    }
};

// ============================================= Setup Functions =============================================

function randomizeStats() {
    let c = classes[classChoice];
    
    playerHealth = c.health;
    playerIntelligence = c.minInt + Math.floor(Math.random() * 10) + c.intPotential;
    playerStrength = c.minStr + Math.floor(Math.random() * 10) + c.strPotential;
    playerDexterity = c.minDex + Math.floor(Math.random() * 10) + c.dexPotential;
    playerDefense = c.defense;
    playerWill = c.will;
    
}

function randomizeEnemyStats() {
    let e = enemies[enemyName];
    
    enemyClass = e.class;
    enemyType = e.type;
    enemyHealth = e.health;
    enemyIntelligence = e.minInt + Math.floor(Math.random() * 10) + e.intPotential;
    enemyStrength = e.minStr + Math.floor(Math.random() * 10) + e.strPotential;
    enemyDexterity = e.minDex + Math.floor(Math.random() * 10) + e.dexPotential;
    enemyDefense = e.defense;
    enemyWill = e.will;
    reward = e.reward;
}

function chooseClass() {
    let choice = prompt("Choose your class:\n1 - Warrior\n2 - Mage\n3 - Rogue");
    
    if (choice === "1") {
        classChoice = "Warrior";
    } else if (choice === "2") {
        classChoice = "Mage";
    } else if (choice === "3") {
        classChoice = "Rogue";
    } else {
        classChoice = "Warrior";
    }
    
    console.log("[SETUP] Class: " + classChoice);
}

function getRandomEnemy() {
    let enemyNames = Object.keys(enemies);  
    let randomIndex = Math.floor(Math.random() * enemyNames.length);
    enemyName = enemyNames[randomIndex];
    console.log("[SETUP] Enemy: " + enemyName);
}

function getEnemyAttacks() {
    enemyAttacks = [];
    enemyAttacks.push(enemyClassAbilities[enemyClass].ability1);
    enemyAttacks.push(enemyClassAbilities[enemyClass].ability2);
    enemyAttacks.push(enemyTypeAbilities[enemyType].ability1);
    enemyAttacks.push(enemyTypeAbilities[enemyType].ability2);

    console.log("[SETUP] Enemy attacks: " + enemyAttacks.map(a => a.name).join(", "));

    return enemyAttacks;
}

// ============================================= UI Update =============================================

function addBattleLog(message) {
    let log = document.getElementById("battleLog");
    log.innerHTML += message;
    let lines = log.innerHTML.split("<br>");
    if (lines.length > 50) {
        log.innerHTML = lines.slice(lines.length - 10).join("<br>");
    }
}

function updateStats() {
    document.getElementById("playerClass").innerHTML = classChoice;
    document.getElementById("playerHp").innerHTML = playerHealth;
    document.getElementById("playerInt").innerHTML = playerIntelligence;
    document.getElementById("playerStr").innerHTML = playerStrength;
    document.getElementById("playerDex").innerHTML = playerDexterity;
    if(totalBonusDefense == 0) document.getElementById("playerDef").innerHTML = playerDefense; else document.getElementById("playerDef").innerHTML = (playerDefense + " + " + totalBonusDefense);
    if(totalBonusWill == 0) document.getElementById("playerWill").innerHTML = playerWill; else document.getElementById("playerWill").innerHTML = (playerWill + " + " + totalBonusWill);
    document.getElementById("playerGold").innerHTML = playerGold;

    document.getElementById("enemyName").innerHTML = enemyName;
    document.getElementById("enemyHp").innerHTML = enemyHealth;
    document.getElementById("enemyInt").innerHTML = enemyIntelligence;
    document.getElementById("enemyStr").innerHTML = enemyStrength;
    document.getElementById("enemyDex").innerHTML = enemyDexterity;
    document.getElementById("enemyDef").innerHTML = enemyDefense;
    document.getElementById("enemyWill").innerHTML = enemyWill;
    document.getElementById("enemyReward").innerHTML = reward;

    document.getElementById("ability1").innerHTML = abilities[classChoice].ability1.name + " cd: " + ability1Cooldown;
    document.getElementById("ability2").innerHTML = abilities[classChoice].ability2.name + " cd: " + ability2Cooldown;
    document.getElementById("ability3").innerHTML = abilities[classChoice].ability3.name + " cd: " + ability3Cooldown;

    document.getElementById("defensiveAbility1").innerHTML = defensiveAbilities[classChoice].ability1.name + " cd: " + defensiveAbility1Cooldown;
    document.getElementById("defensiveAbility2").innerHTML = defensiveAbilities[classChoice].ability2.name + " cd: " + defensiveAbility2Cooldown;
    document.getElementById("defensiveAbility3").innerHTML = defensiveAbilities[classChoice].ability3.name + " cd: " + defensiveAbility3Cooldown;

    updateEnemyEffectIcons();
    updatePlaterEffectIcons();
}

// ============================================= Battle Logic =============================================

function playerAttack(attackFunction, attackName) {
    let damage = attackFunction() + bonusDamage;
    bonusDamage = 0;
    enemyHealth -= damage;
    console.log("[PLAYER] Used " + attackName + " | Damage: " + damage);
    addBattleLog("Player used " + attackName + " and dealt " + damage + " damage!<br>");
    activateEffect();
    updateStats();
    
    if (enemyHealth <= 0) {
        playerGold += reward;
        addBattleLog("Player defeated " + enemyName + "<br>==============================<br><br>");
        alert("Player defeated " + enemyName);
        console.log("[BATTLE] ====== Enemy defeated ======");
        newEnemy();
    } else {
        enemyTurn();
    }
    savePlayerData();
}

function enemyTurn() {
    let randomIndex = Math.floor(Math.random() * enemyAttacks.length);
    let attack = enemyAttacks[randomIndex];

    if (stunDuration > 0) {
        addBattleLog("Enemy is stunned<br><br>");
        console.log("[ENEMY] Stunned");
        stunDuration--;
        lowerCooldowns();
        updateStats();
        return;
    }
 
    let damage;
    if (nullifyNextAttack) {
        damage = 0;
        console.log("[ENEMY] Attack nullified");
        addBattleLog("Enemy attack was nullified!<br><br>");
        lowerCooldowns();
        updateStats();
        nullifyNextAttack = false;
        return;
    } else {
        getTotalBonusStats()
        let defenseReductor = Math.max((playerDefense + totalBonusDefense), (playerWill + totalBonusWill));
        let defenseReduction = 100 - defenseReductor;
        damage = Math.floor(attack.damage() * defenseReduction / 100) - reducedDamage;
    }

    if (damage < 0) damage = 0;

    playerHealth -= damage;
    console.log("[ENEMY] Used " + attack.name + " | Damage: " + damage);
    addBattleLog("Enemy used " + attack.name + " and dealt " + damage + " damage!<br><br>");
    
    savePlayerData();
    lowerCooldowns();
    updateStats();
    
    if (playerHealth <= 0) {
        deletePlayerData();
        alert("Player lost");
        console.log("[BATTLE] ====== Player defeated ======");
    }
    reducedDamage = 0;
}

function newEnemy(){
    playerHealth = classes[classChoice].health;
    getRandomEnemy();
    randomizeEnemyStats();
    getEnemyAttacks();

    ability1Cooldown = 0;
    ability2Cooldown = 0;
    ability3Cooldown = 0;

    poisonDuration = 0;
    burnDuration = 0;
    bleedDuration = 0;
    stunDuration = 0;
    regenerationDuration = 0;
    decayDuration = 0;

    tempBonusDefenseDuration = 0;
    tempBonusWillDuration = 0;
    tempBonusDefense = 0;
    tempBonusWill = 0;

    updateStats();
}

// ============================================= Cooldowns & Effects =============================================

function lowerCooldowns() {
    if (ability1Cooldown > 0) ability1Cooldown--;
    if (ability2Cooldown > 0) ability2Cooldown--;
    if (ability3Cooldown > 0) ability3Cooldown--;

    if (defensiveAbility1Cooldown > 0) defensiveAbility1Cooldown--;
    if (defensiveAbility2Cooldown > 0) defensiveAbility2Cooldown--;
    if (defensiveAbility3Cooldown > 0) defensiveAbility3Cooldown--;
}

function activateEffect() {
    if (poisonDuration > 0) {
        poison();
        poisonDuration--;
    }
    if (burnDuration > 0) {
        burn();
        burnDuration--;
    }
    if (bleedDuration > 0) {
        bleed();
        bleedDuration--;
    }

    if (regenerationDuration > 0) {
        regeneration();
        regenerationDuration--;
    }

    if(decayDuration > 0){
        decay();
        decayDuration--;
    }

    getTotalBonusStats()

    if (tempBonusDefenseDuration > 0){
        tempBonusDefense = 5;
        tempBonusDefenseDuration--;
    }else{
        tempBonusDefense = 0;
    }

    if (tempBonusWillDuration > 0){
        tempBonusWill = 5;
        tempBonusWillDuration--;
    }else{
        tempBonusWill = 0;
    }
}

function getTotalBonusStats(){
    totalBonusDefense = tempBonusDefense + bonusDefense
    totalBonusWill = tempBonusWill + bonusWill
}

// ============================================= Button Event Listeners =============================================

quickAttackButton.addEventListener("click", function() {
    playerAttack(quickAttack, "Quick Attack");
});

ability1Button.addEventListener("click", function() {
    if (ability1Cooldown > 0) {
        alert("Ability still on cooldown for: " + ability1Cooldown + " turns!");
    }else {
        let ability = abilities[classChoice].ability1;
        ability1Cooldown = abilities[classChoice].ability1.cooldown + 1;
        playerAttack(ability.damage, ability.name);
    }
});

ability2Button.addEventListener("click", function() {
    if (ability2Cooldown > 0) {
        alert("Ability still on cooldown for: " + ability2Cooldown + " turns!");
    }else {
        let ability = abilities[classChoice].ability2;
        ability2Cooldown = abilities[classChoice].ability2.cooldown + 1;
        playerAttack(ability.damage, ability.name);
    }
});

ability3Button.addEventListener("click", function() {
    if (ability3Cooldown > 0) {
        alert("Ability still on cooldown for: " + ability3Cooldown + " turns!");
    }else {
        let ability = abilities[classChoice].ability3;
        ability3Cooldown = abilities[classChoice].ability3.cooldown + 1;
        playerAttack(ability.damage, ability.name);
    }
});

healthPotionButton.addEventListener("click", function() {
    healPotion();
    activateEffect();
    enemyTurn();
});

defensiveAbility1Button.addEventListener("click", function() {
    if (defensiveAbility1Cooldown > 0) {
        alert("Ability still on cooldown for: " + defensiveAbility1Cooldown + " turns!");
        return;
    }else {
        let ability = defensiveAbilities[classChoice].ability1;
        defensiveAbility1Cooldown = defensiveAbilities[classChoice].ability1.cooldown + 1;
        console.log("[DEFENSE] " + ability.name + " | Nullify chance: " + ability.nullifyChance());
        if (ability.nullifyChance() > 85) {
            nullifyNextAttack = true;
            console.log("[DEFENSE] Success - Next attack nullified");
            addBattleLog(ability.name + " worked perfectly and will nullify the next attack<br>");
        }else {
            console.log("[DEFENSE] Partial - Damage reduced");
            addBattleLog(ability.name + " will decrease the next damage taken<br>");
            reducedDamage += 15;
        }
    }
    activateEffect();
    enemyTurn();
});

defensiveAbility2Button.addEventListener("click", function() {
    if (defensiveAbility2Cooldown > 0) {
        alert("Ability still on cooldown for: " + defensiveAbility2Cooldown + " turns!");
        return;
    }else {
        let ability = defensiveAbilities[classChoice].ability2;
        defensiveAbility2Cooldown = defensiveAbilities[classChoice].ability2.cooldown + 1;
        console.log("[DEFENSE] " + ability.name + " | Nullify chance: " + ability.nullifyChance());
        if (ability.nullifyChance() > 50) {
            nullifyNextAttack = true;
            bonusDamage += 5;
            console.log("[DEFENSE] Success - Next attack nullified + bonus damage");
            addBattleLog(ability.name + " was successful and will nullify the next attack and grant bonus damage<br>");
        } else {
            console.log("[DEFENSE] Failed");
            addBattleLog(ability.name + " failed.<br>");
        }
    }
    activateEffect();
    enemyTurn();
});

defensiveAbility3Button.addEventListener("click", function() {
    if (defensiveAbility3Cooldown > 0) {
        alert("Ability still on cooldown for: " + defensiveAbility3Cooldown + " turns!");
        return;
    }else {
        let ability = defensiveAbilities[classChoice].ability3;
        defensiveAbility3Cooldown = defensiveAbilities[classChoice].ability3.cooldown + 1;
        ability.action();
    }
    activateEffect();
    enemyTurn();
});

fleeButton.addEventListener("click", function() {
    savePlayerData();
    let fleeChance = Math.floor(Math.random() * 100);
    
    if (fleeChance > 30) {
        console.log("[BATTLE] Fled successfully");
        alert("You escaped successfully!");
        window.location.href = "town.html";
    } else {
        console.log("[BATTLE] Flee failed");
        addBattleLog("Failed to flee!<br>");
        enemyTurn();
    }
});

// ============================================= Effect Icons =============================================

function updatePlaterEffectIcons() {
    let container = document.getElementById("playerEffectsContainer");
    container.innerHTML = "";
    if (regenerationDuration > 0) {
        addPlayerEffectIcon("regeneration", "Regeneration", "Heals 10 HP per turn", regenerationDuration);
    }
    if (decayDuration > 0) {
        addPlayerEffectIcon("decay", "Decay", "Deals 3 damage per turn", decayDuration);
    }
}

function updateEnemyEffectIcons() {
    let container = document.getElementById("enemyEffectsContainer");
    container.innerHTML = "";
    
    if (poisonDuration > 0) {
        addEnemyEffectIcon("poison", "Poison", "Deals damage proportional to it's duration", poisonDuration);
    }
    if (burnDuration > 0) {
        addEnemyEffectIcon("burn", "Burn", "Deals 5 damage per turn", burnDuration);
    }
    if (bleedDuration > 0) {
        addEnemyEffectIcon("bleed", "Bleed", "Deals 5% of enemy's HP per turn", bleedDuration);
    }
    if (stunDuration > 0) {
        addEnemyEffectIcon("stun", "Stun", "Enemy cannot attack", stunDuration);
    }
}

function addEnemyEffectIcon(type, name, description, duration) {
    let container = document.getElementById("enemyEffectsContainer");
    
    let icon = document.createElement("div");
    icon.className = "effect-icon " + type;
    
    icon.innerHTML = `
        <span class="duration">${duration}</span>
        <div class="tooltip">
            <strong>${name}</strong><br>
            ${description}<br>
            Turns: ${duration}
        </div>
    `;
    
    container.appendChild(icon);
}

function addPlayerEffectIcon(type, name, description, duration) {
    let container = document.getElementById("playerEffectsContainer");
    
    let icon = document.createElement("div");
    icon.className = "effect-icon " + type;
    
    icon.innerHTML = `
        <span class="duration">${duration}</span>
        <div class="tooltip">
            <strong>${name}</strong><br>
            ${description}<br>
            Turns: ${duration}
        </div>
    `;
    
    container.appendChild(icon);
}

// ============================================= Game Controller =============================================

function gameController() {
    let dataExists = loadPlayerData();
    
    if (!dataExists) {
        chooseClass();
        randomizeStats();
        savePlayerData();
    }
    
    getRandomEnemy();
    randomizeEnemyStats();
    getEnemyAttacks();
    updateStats();    
} 

// ============================================= Save & Load =============================================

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

function deletePlayerData() {
    if (playerHealth <= 0 ) {
        localStorage.removeItem("playerData");
        window.location.reload();
    }else if (confirm("Are you sure you want to start a new game? All progress will be lost!")){
        localStorage.removeItem("playerData");
        window.location.reload();
    }
}

// ============================================= Game Start =============================================

gameController();