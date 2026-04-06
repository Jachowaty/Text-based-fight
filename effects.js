let poisonDuration = 0;
let burnDuration = 0;
let bleedDuration = 0;
let stunDuration = 0;
let regenerationDuration = 0;
let tempBonusDefenseDuration = 0;
let tempBonusWillDuration = 0;

let decayDuration = 0;


// ============================================= Player Initiated Effects =============================================

function poison() {
    let damage = poisonDuration * 2;
    enemyHealth -= damage;
    document.getElementById("battleLog").innerHTML += "Poison deals " + damage + " damage " + (poisonDuration - 1) + " turns remaining.<br>";
    console.log("Poison deals " + damage + " damage " + (poisonDuration - 1) + " turns remaining.");
}

function burn() {
    let damage = 5;
    enemyHealth -= damage;
    document.getElementById("battleLog").innerHTML += "Burn deals " + damage + " damage " + (burnDuration - 1) + " turns remaining.<br>";
    console.log("Burn deals " + damage + " damage " + (burnDuration - 1) + " turns remaining.");
}

function bleed() {
    let damage = Math.floor(enemyHealth * 5 / 100);
    if (damage < 1) damage = 1;
    enemyHealth -= damage;
    document.getElementById("battleLog").innerHTML += "Bleed deals " + damage + " damage " + (bleedDuration - 1) + " turns remaining.<br>";
    console.log("Bleed deals " + damage + " damage " + (bleedDuration - 1) + " turns remaining.");
}

function regeneration() {
    let heal = 10;
    playerHealth += heal;
    if (playerHealth > 100) playerHealth = 100;
    document.getElementById("battleLog").innerHTML += "Healed by " + heal + " health.<br>";
    console.log("Regeneration heals " + heal + " health.");
}  



//============================================= Enemy Initiated Effects =============================================

function decay() {
    let damage = 3;
    playerHealth -= damage;
    document.getElementById("battleLog").innerHTML += "Decay deals " + damage + " damage " + (decayDuration - 1) + " turns remaining.<br>";
    console.log("Decay deals " + damage + " damage " + (decayDuration - 1) + " turns remaining.");
}