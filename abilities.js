function quickAttack() {
    // let damage = Math.floor(Math.random() * playerStrength + 1);
    let damage = playerStrength;
    return damage;
}

function healPotion() {
    regenerationDuration += 3;
}

let abilities = {
    "Mage": {
        ability1: {
            name: "Fireball",
            damage: function() {
                    let damage = Math.floor(Math.random() * 10) + playerIntelligence * 2;
                    burnDuration += 3;
                    return damage;
            },
            cooldown: 3
        },
        ability2: {
            name: "Lightning Bolt",
            damage: function() {
                    let damage = Math.floor(Math.random() * 8) + playerIntelligence;
                    stunDuration += 2;
                    return damage;
            },
            cooldown: 2
        },
        ability3: {
            name: "Ice Shard",
            damage: function() {
                    let damage = Math.floor(Math.random() * 6) + playerIntelligence / 2;
                    return damage;
            },
            cooldown: 1
        }
    },
    "Warrior": {
        ability1: {
            name: "Slam",
            damage: function() {
                let damage = Math.floor(Math.random() * 10) + playerStrength;
                return damage;
            },
            cooldown: 2
        },
        ability2: {
            name: "Shield Bash",
            damage: function() {
                let damage = Math.floor(Math.random() * 8) + playerStrength / 2;
                stunDuration += 1;
                return damage;
            },
            cooldown: 1
        },
        ability3: {
            name: "Heavy Strike",
            damage: function() {
                let damage = Math.floor(Math.random() * 12) + playerStrength * 1.5;
                return damage;
            },
            cooldown: 3
        }
    },
    "Rogue": {
        ability1: {
            name: "Backstab",
            damage: function() {
                let damage = Math.floor(Math.random() * 15) + playerDexterity;
                bleedDuration += 3;
                return damage;
            },
            cooldown: 2
        },
        ability2: {
            name: "Shadow Strike",
            damage: function() {
                let damage = Math.floor(Math.random() * 12) + playerDexterity / 2;
                poisonDuration += 3;
                return damage;
            },
            cooldown: 1
        },
        ability3: {
            name: "Critical Strike",
            damage: function() {
                let damage = Math.floor(Math.random() * 12) + playerDexterity * 1.5;
                return damage;
            },
            cooldown: 3
        }
    }

};

//=========================== Defensive abilities ============================
let defensiveAbilities = {
    "Mage": {
        ability1: {
            name: "Magic Shield",
            nullifyChance: function() {
                let chance = Math.floor(Math.random() * 100) + playerIntelligence;
                return chance;
            },
            cooldown: 1
        
        },
        ability2: {
            name: "Dodge",
            nullifyChance: function() {
                let chance = Math.floor(Math.random() * 100) + playerDexterity;
                return chance;
            },
            cooldown: 2
        },
        ability3: {
            name: "Arcane Barrier",
            action: function() {
                tempBonusWillDuration += 3;
            },
            cooldown: 3
        }

    },
    "Warrior": {
        ability1: {
            name: "Block",
            nullifyChance: function() {
                let chance = Math.floor(Math.random() * 100) + playerStrength;
                return chance;
            },
            cooldown: 1
        },
        ability2: {
            name: "Parry",
            nullifyChance: function() {
                let chance = Math.floor(Math.random() * 100) + ((playerDexterity + playerStrength) / 2);
                return chance;
            },
            cooldown: 2
        },
        ability3: {
            name: "Fortify",
            action: function() {
                tempBonusDefenseDuration += 3;
            },
            cooldown: 3
        }

    },
    "Rogue": {
        ability1: {
            name: "Block",
            nullifyChance: function() { 
                let chance = Math.floor(Math.random() * 100) + (playerStrength + (playerDexterity / 1.5));
                return chance;
            }
        },
        ability2: {
            name: "Dodge",
            nullifyChance: function() {
                let chance = Math.floor(Math.random() * 100) + playerDexterity;
                return chance;
            },
            cooldown: 2
        },
        ability3: {
            name: "Stun Bomb",
            action: function() {
                stunDuration += 2;
            },
            cooldown: 3
        }
    }
};

//=========================== Enemy abilities ============================

    let enemyClassAbilities = {
        "melee": {
            ability1: {
                name: "Strike",
                damage: function() {
                    let damage = Math.floor(Math.random() * 10) + enemyStrength;
                    return damage;
                }
            },
                ability2: {
                name: "Heavy Strike",
                damage: function() {
                    let damage = Math.floor(Math.random() * 15) + enemyStrength * 1.5;
                    return damage;
                }
            },
        },
        "ranged": {
            ability1: {
                name: "Shoot",
                damage: function() {
                    let damage = Math.floor(Math.random() * 8) + enemyDexterity;
                    return damage;
                }
            },
            ability2: {
                name: "Snipe",
                damage: function() {
                    let damage = Math.floor(Math.random() * 12) + enemyDexterity * 1.5;
                    return damage;
                }
            }
        },
        "magic": {
            ability1: {
                name: "Magic Missile",
                damage: function() {
                    let damage = Math.floor(Math.random() * 12) + enemyIntelligence;
                    return damage;
                }
            },
            ability2: {
                name: "Curse",
                damage: function() {
                    let damage = Math.floor(Math.random() * 10) + enemyIntelligence / 2;
                    decayDuration += 3;
                    return damage;
                }
            }
        }
    };

    let enemyTypeAbilities = {
        "humanoid": {
            ability1: {
                name: "Kick",
                damage: function() {
                    let damage = Math.floor(Math.random() * 6) + enemyStrength / 2;
                    return damage;
                }
            },
            ability2: {
                name: "Punch",
                damage: function() {
                    let damage = Math.floor(Math.random() * 8) + enemyStrength / 2;
                    return damage;
                }
            }
        },
        "undead": {
            ability1: {
                name: "Decay Touch",
                damage: function() {
                    let damage = Math.floor(Math.random() * 2) + enemyIntelligence;
                    decayDuration += 3;
                    return damage;
                }
            },
            ability2: {
                name: "Limb Throw",
                damage: function() {
                    let damage = Math.floor(Math.random() * 10) + enemyStrength;
                    enemyHealth -= 3;
                    return damage;
                }
            }
        },
        "feline": {
            ability1: {
                name: "Bite",
                damage: function() {
                    let damage = Math.floor(Math.random() * 10) + enemyDexterity;
                    return damage;
                }
            },
            ability2: {
                name: "Claw",
                damage: function() {
                    let damage = Math.floor(Math.random() * 8) + enemyDexterity / 2;
                    return damage;
                }
            }
        },
        "giant beast": {
            ability1: {
                name: "Smash",
                damage: function() {
                    let damage = Math.floor(Math.random() * 15) + enemyStrength * 1.5;
                    return damage;
                }
            },
            ability2: {
                name: "Roar",
                damage: function() {
                    let damage = Math.floor(Math.random() * 5) + enemyIntelligence / 2;
                    playerWill -= 3;
                    playerDefense -= 2;
                    return damage;
                }
            }
        }
    };