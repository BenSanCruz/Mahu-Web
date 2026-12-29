import React, { useEffect, useMemo, useState } from "react";
import "./App.css";

const STORAGE_KEY = "sds_origin_codex_heroes_v1";

const ELEMENT_COLORS = {
  Holy: "#f4d06f",
  Dark: "#b57bff",
  Fire: "#ff6b4a",
  Ice: "#67d5ff",
  Thunder: "#ffe066",
  Earth: "#89c45c",
  Wind: "#6ef3c5",
  Physical: "#d5cfc2",
};

const HEROES = [
  {
    id: "mannie",
    name: "Mannie",
    rarity: "SSR",
    element: "Holy",
    role: "Supporter",
    subtitle: "Priestess Mannie of the Dracos. She looks different from the other Dracos, but it gives her a look of virtuousness.",
    weapons: ["Staff Mastery", "Dual Swords Mastery", "Longsword Mastery"],
    baseStats: { hp: 2000, atk: 250, def: 200, spd: 500, accuracy: 80, block: 50, crit: 10 },
    adventurePassive: {
      name: "Starlight Resonation",
      desc: "Highlights nearby Star Fragments by resonating with them. (Effect activates upon obtaining the hero)",
    },
    masteries: [
      {
        weapon: "Staff Mastery",
        role: "Supporter",
        element: "Holy",
        skills: [
          { type: "Normal Attack", name: "Priestess's Light", hits: "5", damage: "83%", gauge: "+55", magic: "+12", desc: "" },
          { type: "Normal Skill", name: "Holy Judgment", cd: "21 s", hits: "1", damage: "168%", cost: "623 T · 270 M", desc: "Inflicts damage equal to 168% of Attack. Inflicts Punishment for 15 SEC. Results in a Critical Hit when attacking enemies affected by Punishment. ※ Punishment: Inflicts Holy damage equal to 3% of damage dealt every 0.4 SEC." },
          { type: "Special Attack", name: "Priestess's Blessing", cd: "15 s", hits: "1", cost: "390 T · 90 M", desc: "Grants allies in range Draco Priestess for 15 SEC. ※ Draco Priestess: Increases Crit Damage by 30% and Magic Charging Efficiency by 25%." },
          { type: "Ultimate Attack", name: "Flash Explosion", cd: "10 s", hits: "2", damage: "93%", stacks: "3", desc: "Resets Normal Skill cooldowns of all allied heroes. The first strike inflicts damage equal to 93% of Attack and inflicts Star Trace for 30 SEC. Inflicts damage equal to 20% of Attack on enemies hit every 1 SEC for 5 SEC. ※ Star Trace: Decreases All Elemental Resistance by 20%." },
          { type: "Tag Skill", name: "Holy Light", hits: "1", damage: "87%", cost: "350 M", desc: "" },
        ],
        passive: {
          name: "Dragon Priestess",
          hits: "1",
          damage: "30%",
          desc: "Increases Ultimate Move damage by 30% when an allied hero attacks an enemy affected by Punishment. Landing a Normal Attack additionally restores the Magic Gauge by 15. Increases all allied heroes' Combined Attack damage by 30% for 10 SEC when the hero uses the Ultimate Move.",
        },
      },
      {
        weapon: "Dual Swords Mastery",
        role: "Supporter",
        element: "Ice",
        skills: [
          { type: "Normal Attack", name: "Flying Blades", hits: "11", damage: "71%", gauge: "+27", magic: "+6", desc: "Inflicts damage equal to 71% of Attack. 25% chance to inflict Frostbite for 20 SEC. 1st hit: 11% 2nd hit: 11% 3rd hit: 18% 4th hit: 31% ※ Frostbite: Decreases Crit Defense by 2% (Max: 10 times). Inflicts Cold damage equal to 20% of Attack as a Critical Hit every 1 SEC if at its max." },
          { type: "Normal Skill", name: "Frozen Soul Shatter", cd: "26.9 s", hits: "5", damage: "113%", cost: "758 T · 328 M", desc: "Inflicts damage equal to 113% of Attack. Each hit inflicts Frostbite for 20 SEC. Damage increases by 10% every 1 stack(s) when the enemy has Frostbite. ※ Frostbite: Decreases Crit Defense by 2% (Max: 10 times). Inflicts Cold damage equal to 20% of Attack as a Critical Hit every 1 SEC if at its max." },
          { type: "Special Attack", name: "Frost Spike Dash", cd: "13.6 s", hits: "2", damage: "73%", cost: "355 T · 75 M", desc: "Inflicts damage equal to 73% of Attack. Decreases Cold Resistance by 15% for 40 SEC. (Max: 2 time(s))" },
          { type: "Ultimate Attack", name: "Snowfield of the Void", cd: "10 s", hits: "2", damage: "225%", stacks: "3", desc: "Inflicts damage equal to 225% of Attack. Each hit inflicts Frostbite on the enemy for 20 SEC, then increases Cold Attack of allies by 15% for 40 SEC. ※ Frostbite: Decreases Crit Defense by 2% (Max: 10 time(s)). Inflicts Cold damage equal to 20% of Attack as a Critical Hit every 1 SEC if at its max." },
          { type: "Tag Skill", name: "White Snow", hits: "1", damage: "61%", cost: "350 M", desc: "" },
        ],
        passive: {
          name: "Priestess of Frost",
          hits: "1",
          damage: "35%",
          desc: "When an allied hero attacks an enemy with max Frostbite stack(s), their Cold damage increases by 35%.",
        },
      },
      {
        weapon: "Longsword Mastery",
        role: "Attacker",
        element: "Ice",
        skills: [
          { type: "Normal Attack", name: "Sword Dance", hits: "5", damage: "126%", desc: "" },
          { type: "Normal Skill", name: "Frost Release", cd: "31 s", hits: "1", damage: "120%", cost: "264 T · 230 M", desc: "Inflicts damage equal to 120% of Attack, then gains Frost for 20 SEC. While Frost is active, landing the Normal Attack 15 time(s) converts the hero's Normal Skill to Normal Skill: Frost Strike. This is removed upon using it once. ※ Frost: Adds sword blasts to Normal Attacks, inflicting damage equal to 45% of Attack. Frost Strike Becomes immune to Reactions while casting. Inflicts damage equal to 350% of Attack on enemies." },
          { type: "Special Attack", name: "Frost Blade Whirl", cd: "10 s", hits: "1", damage: "33%", stacks: "3", desc: "Inflicts damage equal to 33% of Attack on the enemy. The number of hits increases by 10 if the target is Crystallized." },
          { type: "Ultimate Attack", name: "Priestess's Barrier", cd: "10 s", hits: "1", damage: "33%", stacks: "3", desc: "Creates an area for 10 SEC, where the hero's Cold damage increases by 40% and enemies take damage equal to 33% of Attack every 1 SEC." },
          { type: "Tag Skill", name: "Frost Blade", hits: "2", damage: "104%", cost: "225 M", desc: "" },
        ],
        passive: {
          name: "Priestess of the Sword",
          hits: "1",
          damage: "18%",
          desc: "Attacking an enemy with Cold Burst activated increases Crit Chance by 18% and Crit Damage by 45%.",
        },
      },
    ],
  },
  {
    id: "melascula",
    name: "Melascula",
    rarity: "SSR",
    element: "Dark",
    role: "Warden",
    subtitle: "A Demon belonging to <The Ten Commandments>, wielding the Commandment of Faith.",
    weapons: ["Sword and Shield Mastery", "Rapier Mastery", "Lance Mastery"],
    baseStats: { hp: 2000, atk: 250, def: 200, spd: 500, accuracy: 80, block: 50, crit: 10 },
    adventurePassive: {
      name: "Cocoon of Life",
      desc: "With Melascula on the team, Life Energy charges whenever a monster that has taken damage dies, up to a maximum of 5 charge(s). Using an Adventure Skill consumes all Life Energy and recovers Max HP by 10% per Life Energy consumed.",
    },
    masteries: [
      {
        weapon: "Sword and Shield Mastery",
        role: "Warden",
        element: "Dark",
        skills: [
          { type: "Normal Attack", name: "Viper Needle", hits: "17", damage: "68%", gauge: "+15", magic: "+8", desc: "Inflicts damage equal to 68% of Defense and decreases Darkness Resistance by 5% for 40 SEC. (Max 5 times) 1st hit: 10% 2nd hit: 12% 3rd hit: 16% 4th hit: 30%" },
          { type: "Normal Skill", name: "Viper Chaser", cd: "22.5 s", hits: "1", cost: "381 T · 449 M", desc: "Summons a snake that tracks enemies while dealing damage equal to 6% of Defense every 0.3 SEC for 10 SEC. The snake Taunts nearby enemies and inflicts Venom for 30 SEC with each hit. (Max 10 time(s)) ※ Venom: Increases Darkness Damage by 3% and decreases Crit Defense by 4%." },
          { type: "Special Attack", name: "Soul Siphon", cd: "25 s", hits: "2", damage: "70%", cost: "348 T · 201 M", desc: "Becomes immune to Reactions while using the skill. Grants all allied heroes barriers equal to 120% of Defense for 15 SEC, inflicts damage equal to 70% of Defense and restores all allies' HP equal to 230% of Defense." },
          { type: "Ultimate Attack", name: "Deadly Poison", cd: "30 s", hits: "1", damage: "10%", stacks: "3", desc: "Inflicts damage equal to 10% of Defense up to 290%. Every 5 hit(s) of the attack grants barriers to nearby allies equal to 200% of Defense for 20 SEC. Each hit of the attack on an enemy with maximum Venom stacks increases all allied heroes' barrier efficiency by 10% for 5 SEC. (Max: 20 time(s))" },
          { type: "Tag Skill", name: "Venom Rain", hits: "8", damage: "59%", cost: "650 M", desc: "" },
        ],
        passive: {
          name: "Viper's Embrace",
          hits: "1",
          damage: "8%",
          desc: "If an allied hero has a barrier, increases Darkness Attack by 8% of the hero's Defense (Max: 4500) and restores Magic Gauge by 0.2% of Defense (Max: 100) every 1 SEC.",
        },
      },
      {
        weapon: "Rapier Mastery",
        role: "Supporter",
        element: "Dark",
        skills: [
          { type: "Normal Attack", name: "Death's Beckoning", hits: "7", damage: "72%", gauge: "+22", magic: "+4", desc: "Inflicts damage equal to 72% of Attack. Upon attacking the enemy with this attack 5 time(s), gains Soul Eater for 20 SEC. 1st hit: 11% 2nd hit: 11% 3rd hit: 18% 4th hit: 32% ※ Soul Eater: Decreases the enemy's Crit Resistance by 4% with each hit for 40 SEC (Max: 5 time(s)), and restores Tag Gauge equal to 0.4% of Attack. (Max: 100) (Cooldown: 0.5 SEC)" },
          { type: "Special Attack", name: "Soul Surge", cd: "10 s", hits: "1", damage: "321%", stacks: "3", desc: "Inflicts damage equal to 321% of Attack. If Soul Eater and Gloom Spirit are both active, inflicts Soul Rip on enemies for 100% sec. ※ Soul Rip: Decreases Shatter Resistance by 40 and Defense by 50%." },
          { type: "Ultimate Attack", name: "Black Bloom", cd: "19.3 s", hits: "1", damage: "74%", cost: "402 T · 85 M", desc: "Inflicts damage equal to 74% of Attack. This attack increases Crit Damage by 40 if Soul Eater is active, and if Gloom Spirit is active, increases the enemies' damage taken by 15% for 10% sec." },
          { type: "Tag Skill", name: "Hand of Darkness", hits: "1", damage: "63%", cost: "350 M", desc: "" },
        ],
        passive: {
          name: "Soul Thirst",
          hits: "1",
          damage: "30%",
          desc: "If Soul Eater and Gloom Spirit are both active, Magic Consumption decreases by 30% and Ultimate Move Damage increases by 120%. When an allied hero has a Burst, all allied heroes' Crit Damage increases by 40% for 30 SEC.",
        },
      },
      {
        weapon: "Lance Mastery",
        role: "Attacker",
        element: "Fire",
        skills: [
          { type: "Normal Attack", name: "Light of Karmic Fire", hits: "6", damage: "159%", gauge: "+7", magic: "+3", desc: "Inflicts damage equal to 159% of Attack. Attacking an enemy without Dark Veil 10 time(s) resets Normal Skill cooldown. 1st hit: 23% 2nd hit: 25% 3rd hit: 42% 4th hit: 69%" },
          { type: "Normal Skill", name: "Demonic Reach", cd: "20 s", hits: "1", damage: "249%", cost: "160 T · 140 M", desc: "Inflicts damage equal to 249% of Attack, then inflicts Dark Veil for 15 SEC. (Max: 10 time(s)) ※ Dark Veil: Decreases Block Rate by 1% and increases Fire Damage by 5% against attacks from Melascula." },
          { type: "Special Attack", name: "Hellgate Breach", cd: "15 s", hits: "1", damage: "68%", cost: "55 T · 24 M", desc: "Inflicts damage equal to 68% of Attack, up to 340%. Each hit on an enemy with Fire Burst activated increases Fire Attack by 500 for 12 SEC. (Max: 10 time(s))" },
          { type: "Ultimate Attack", name: "Ring of Repose", cd: "10 s", hits: "1", damage: "45%", stacks: "2", desc: "Grants Shed for 10 SEC, resets the Special Attack's cooldown then decreases it by 95% for 9 SEC, and inflicts damage equal to 45% of Attack, up to 540%. ※ Shed: Inflicts additional damage equal to 20% of the damage dealt." },
          { type: "Tag Skill", name: "Infernal Grip", hits: "1", damage: "135%", cost: "225 M", desc: "" },
        ],
        passive: {
          name: "Mark of the Vengeful Spirit",
          hits: "1",
          desc: "Each time the hero hits an enemy affected by Dark Veil, an additional 1 stack(s) of Dark Veil are inflicted for 15 SEC. (Max: 10 time(s)) When attacking enemies affected by Dark Veil, Crit Damage increases by 5% and Fire Attack increases by 4% for every 1 stack(s). ※ Dark Veil: Decreases Block Rate by 1% and increases Fire Damage by 5% against attacks from Melascula.",
        },
      },
    ],
  },
  {
    id: "meliodas",
    name: "Meliodas",
    rarity: "SSR",
    element: "Dark",
    role: "Attacker",
    subtitle: "The owner of the mobile tavern <Boar Hat> and the leader of <The Seven Deadly Sins>.",
    weapons: ["Longsword Mastery", "Axe Mastery", "Dual Swords Mastery"],
    baseStats: { hp: 2000, atk: 250, def: 200, spd: 500, accuracy: 80, block: 50, crit: 10 },
    adventurePassive: { name: "Captain's Acumen", desc: "Allows double jumps and wall runs." },
    masteries: [
      {
        weapon: "Longsword Mastery",
        role: "Attacker",
        element: "Dark",
        skills: [
          { type: "Normal Attack", name: "Dark Slash", hits: "8", damage: "160%", gauge: "+11", magic: "+4", desc: "" },
          { type: "Normal Skill", name: "Chain Attack", cd: "27 s", hits: "6", damage: "286%", cost: "197 T · 173 M", desc: "Inflicts damage equal to 286% of Attack. Each hit on an enemy with Darkness Burst activated decreases the cooldown by 2 SEC for every 1 Haste stack(s)." },
          { type: "Special Attack", name: "Abyssal Dash", cd: "17 s", hits: "2", damage: "93%", cost: "133 T · 57 M", desc: "Gains Haste for 7 SEC. Deals damage equal to 93% of Attack. Resets the cooldown when attacking an enemy with Darkness Burst activated. ※ Haste: Increases Speed Master damage by 25% and Darkness Attack by 15%. (Max: 2 times)" },
          { type: "Ultimate Attack", name: "Blazing Cross", cd: "10 s", hits: "3", damage: "449%", stacks: "3", desc: "Inflicts damage equal to 449% of Attack. Attacking enemies with Darkness Burst activated increases damage by 100%. The final strike removes the target's Darkness Burst. Using a Combined Attack with the hero's Ultimate Move as the base inflicts Opening on the enemy for 20 SEC. ※ Opening: Increases Speed Master damage taken by 50%." },
          { type: "Tag Skill", name: "Dark Force", hits: "1", damage: "133%", cost: "225 M", desc: "" },
        ],
        passive: {
          name: "Speed Master",
          hits: "1",
          desc: "Decreases Darkness Burst duration by 2 SEC and inflicts additional damage equal to 200% of Attack when landing the Normal Skill on an enemy with Darkness Burst activated.",
        },
      },
      {
        weapon: "Axe Mastery",
        role: "Attacker",
        element: "Dark",
        skills: [
          { type: "Normal Attack", name: "Dark Axe", hits: "5", damage: "164%", gauge: "+21", magic: "+7", desc: "" },
          { type: "Normal Skill", name: "Circle Slash", cd: "22 s", hits: "2", damage: "184%", cost: "205 T · 180 M", desc: "Teleports behind an enemy affected by Demon Energy within 24m and inflicts damage equal to 184% of Attack. Attacking an enemy affected by Demon Energy resets the hero's Normal Skill cooldown and removes the enemy's Demon Energy." },
          { type: "Special Attack", name: "Abyssal Power Smash", hits: "2", damage: "140%", cost: "152 T · 65 M", desc: "Inflicts damage equal to 140% / 302% of Attack based on the charge level. Each Darkness projectile inflicts Demon Energy for 10 SEC. ※ Demon Energy: Inflicts damage equal to 120% of Attack when the effect is removed." },
          { type: "Ultimate Attack", name: "Demon's Fighting Spirit", cd: "10 s", hits: "1", damage: "407%", stacks: "3", desc: "Inflicts damage equal to 407% of Attack. Resets all skill cooldowns if the hero has 3 or more Infernal Release stacks." },
          { type: "Tag Skill", name: "Power Arc", hits: "5", damage: "134%", cost: "225 M", desc: "Inflicts damage equal to 134% of Attack, then inflicts Demon Energy. ※ Demon Energy: Inflicts damage equal to 120% of Attack when the effect is removed." },
        ],
        passive: {
          name: "Strike Master",
          hits: "1",
          desc: "Inflicting Demon Energy on an enemy already affected by Demon Energy will immediately remove the existing Demon Energy effect. Gains Infernal Release for 10 SEC every time Demon Energy is removed from the enemy. (Max: 3 times) ※ Demon Energy: Inflicts damage equal to 120% of Attack when the effect is removed. ※ Infernal Release: Increases Darkness damage by 30%.",
        },
      },
      {
        weapon: "Dual Swords Mastery",
        role: "Attacker",
        element: "Dark",
        skills: [
          { type: "Normal Attack", name: "Dark Dual Slash", hits: "13", damage: "162%", gauge: "+12", magic: "+4", desc: "Inflicts damage equal to 162% of Attack. If Demonic Power is active on the hero, each hit on the enemy decreases the Normal Skill cooldown by 1 SEC. 1st hit: 24% 2nd hit: 26% 3rd hit: 43% 4th hit: 69%" },
          { type: "Normal Skill", name: "Burning Slash", cd: "32 s", hits: "6", damage: "267%", cost: "195 T · 171 M", desc: "Inflicts damage equal to 267% of Attack. Additionally inflicts damage equal to 200% of Attack on nearby enemies with the final strike, and restores HP by 90% of Attack if Demonic Power is active." },
          { type: "Special Attack", name: "Dark Rapid Slash", cd: "20 s", hits: "3", damage: "160%", cost: "94 T · 40 M", desc: "Inflicts damage equal to 160% of Attack. Increases the duration of Darkness Burst by 3 SEC with each hit if Demonic Power is active." },
          { type: "Ultimate Attack", name: "X Slash - Flurry", cd: "10 s", hits: "10", damage: "411%", stacks: "3", desc: "Inflicts damage equal to 411% of Attack. Each hit on an enemy affected by Hellfire removes 1 Hellfire stack(s) and increases the damage by 15%. The final strike results in a Critical Hit if at least 1 Hellfire stack(s) are removed. Using a Combined Attack with the hero's Ultimate Move as the base consumes all Magic Points, each increasing Combined Attack damage by 30% for 10 SEC." },
          { type: "Tag Skill", name: "X Slash", hits: "2", damage: "132%", cost: "225 M", desc: "" },
        ],
        passive: {
          name: "Spirit Master",
          hits: "1",
          desc: "Gains Demonic Power for 20 SEC when landing attacks on an enemy with Darkness Burst activated 5 time(s) while Demonic Power is not active. ※ Demonic Power: Inflicts damage equal to 20% of Attack every 0.5 SEC in an area around the hero. Inflicts Hellfire for 10 SEC. Increases damage dealt with Demonic Power by 100% when the target has max stacks of Hellfire. ※ Hellfire: Decreases Crit Resistance by 3% against attacks from the caster. Additionally decreases Crit Defense by 50% at max stacks. (Max: 10 times)",
        },
      },
    ],
  },
  {
    id: "merlin",
    name: "Merlin",
    rarity: "SSR",
    element: "Ice",
    role: "Attacker",
    subtitle: "A member of <The Seven Deadly Sins> bearing the mark of Gluttony.",
    weapons: ["Grimoire Mastery", "Staff Mastery", "Wand Mastery"],
    baseStats: { hp: 2000, atk: 250, def: 200, spd: 500, accuracy: 80, block: 50, crit: 10 },
    adventurePassive: {
      name: "Elemental Harmony",
      desc: "Fires a projectile infused with the power of 5 elements. The projectile can be manually controlled toward its target. Elements: Fire, Wind, Lightning, Earth, Cold",
    },
    masteries: [
      {
        weapon: "Grimoire Mastery",
        role: "Attacker",
        element: "Ice",
        skills: [
          { type: "Normal Attack", name: "Spatial Freeze", hits: "6", damage: "150%", gauge: "+14", magic: "+5", desc: "" },
          { type: "Normal Skill", name: "Frost Seed", cd: "25 s", hits: "1", cost: "195 T · 171 M", desc: "Inflicts damage equal to 22% of Attack every 0.5 SEC to enemies in range for 5 SEC, also applying Frost Marks for 10 SEC. Attacking an enemy with max Frost Marks increases the hero's Cold Attack by 10% of Attack for 20 SEC. ※ Frost Mark: Restores the caster's Tag Gauge by 150 when hit (Cooldown: 3 SEC). When hit with a Tag Skill while this effect is at its max, it inflicts additional damage equal to 300% of Merlin's Attack. Frost Mark is removed upon inflicting additional damage 3 time(s)." },
          { type: "Special Attack", name: "Cold Intellect", cd: "8 s", hits: "1", cost: "60 T · 26 M", desc: "Inflicts damage equal to 50% of Attack. Replaces the Normal Attack with Special Attack: Glacial Pierce for 6 SEC. Glacial Pierce inflicts damage equal to 6% of Attack, up to 312%, while the stance is maintained. Attacking the same enemy 15 time(s) Freezes them for 6 SEC. Attacking the enemy 8 time(s) inflicts 1 additional Frost Mark(s) for 10 SEC. (Max: 4 times) ※ Freeze: Incapacitated. When hit with a skill, additional damage equal to 80% of damage taken is inflicted and Freeze is removed." },
          { type: "Ultimate Attack", name: "Iceberg Descent", cd: "10 s", hits: "2", damage: "394%", stacks: "2", desc: "Increases the hero's Crit Damage by 50% for 15 SEC, then inflicts damage equal to 394% of Attack. When using a Combined Attack with the hero's Ultimate Move as the base, each hit of an element other than Physical inflicts additional damage equal to 10% of Attack, increases the hero's Crit Damage by 50% for 15 SEC, and restores 1 Tag Point(s)." },
          { type: "Tag Skill", name: "Frost Sweep", hits: "1", damage: "150%", cost: "225 M", desc: "Inflicts damage equal to 150% of Attack. Every 1 Frost Mark(s) on the enemy increases the damage by 30%." },
        ],
        passive: {
          name: "Infinite Frost",
          hits: "1",
          damage: "40%",
          desc: "When all allied heroes land Normal Attacks 1 time(s) on an enemy without a Frost Mark, the enemy is inflicted with Frost Mark for 10 SEC. (Max 4 times) When a Frost Mark is applied to an enemy who doesn't have one, the hero's Cold Attack increases by 40% for 15 SEC, and damage increases by 50% when attacking an enemy with Frost Mark.",
        },
      },
      {
        weapon: "Staff Mastery",
        role: "Buster",
        element: "Fire",
        skills: [
          { type: "Normal Attack", name: "Ignition Calculation", hits: "4", damage: "96%", gauge: "+12", magic: "+4", desc: "" },
          { type: "Normal Skill", name: "Seeking Crimson", cd: "16.5 s", hits: "1", cost: "117 T · 92 M", desc: "Creates a zone which tracks enemies for 12 SEC to inflict damage equal to 5% of Attack every 0.3 SEC. Each hit of the attack decreases Fire Resistance by 1% for 30 SEC (Max: 30 times) and increases the Burst Gauge by 1 + 0.1% of Attack (Max: 20)." },
          { type: "Special Attack", name: "Illusory Heat", cd: "9.4 s", hits: "2", cost: "59 T · 23 M", desc: "Creates a Decoy at the hero's location for 5 SEC to Taunt enemies in range for 5 SEC and decrease the enemy's Fire Burst Resistance by 20% for 30 SEC every 1 SEC. When the Decoy expires, it explodes to inflict damage equal to 100% of Attack." },
          { type: "Ultimate Attack", name: "Celestial Collapse", cd: "10 s", hits: "2", damage: "196%", stacks: "3", desc: "The first hit inflicts damage equal to 196% of Attack. Enemies in range take damage equal to 8% of Attack every 1 SEC for 10 SEC. Against enemies with Fire Burst activated, this attack increases their Fire Weakness Damage by 10% for the duration of the Fire Burst. Using a Combined Attack with the hero's Ultimate Move as the base restores the Magic Gauge by 100 every 1 SEC for 10 SEC, each hit of an element other than Physical inflicting additional damage equal to 10% of Attack." },
          { type: "Tag Skill", name: "Infinite Deployment", hits: "7", damage: "86%", cost: "175 M", desc: "" },
        ],
        passive: {
          name: "Core Ignition",
          hits: "1",
          desc: "When the hero activates a Fire Burst, the Special Attack and Normal Skill are replaced with the Ultimate Move which does not consume any Magic Points for 10 SEC. (Cooldown: 10 SEC) The Ultimate Move can only be used once, does not trigger Combined Attacks, and inflicts 100% increased damage against enemies with Fire Burst activated.",
        },
      },
      {
        weapon: "Wand Mastery",
        role: "Attacker",
        element: "Thunder",
        skills: [
          { type: "Normal Attack", name: "Electrostream", hits: "8", damage: "154%", gauge: "+14", magic: "+5", desc: "Inflicts damage equal to 154% of Attack. Each hit on an enemy with Lightning Burst activated decreases the Normal Skill cooldown by 1 SEC. 1st hit: 23% 2nd hit: 25% 3rd hit: 39% 4th hit: 67%" },
          { type: "Normal Skill", name: "Judgment of Thunder", cd: "19.9 s", hits: "1", damage: "159%", cost: "160 T · 140 M", desc: "Inflicts damage equal to 159% of Attack. Using this attack 2 time(s) within 7 SEC converts the hero's Normal Skill to Normal Skill: Divine Judgment for 5 SEC. This is removed upon using it once. Divine Judgment inflicts damage equal to 329% of Attack, with the final strike decreasing the cooldown by 5 SEC." },
          { type: "Special Attack", name: "Electromagnetic Field", cd: "16.5 s", hits: "1", cost: "111 T · 48 M", desc: "Grants Immunity to Reactions while casting the skill, inflicting damage equal to 16% of Attack to enemies in range every 0.5 SEC for 5 SEC. Each hit of the attack decreases the hero's Normal Skill cooldown by 1 SEC and increases the Normal Skill damage by 10% for 20 SEC. (Max: 5 times)" },
          { type: "Ultimate Attack", name: "Plasma Dome: Overload", cd: "10 s", hits: "2", damage: "406%", stacks: "2", desc: "Inflicts damage equal to 406% of Attack. Using a Combined Attack with the hero's Ultimate Move as the base increases All Elemental Attack of the hero by 20% of Attack (Max: 5000) for 10 SEC, and each hit of an element other than Physical inflicts additional damage equal to 10% of Attack." },
          { type: "Tag Skill", name: "Lightning Ray", hits: "1", damage: "124%", cost: "225 M", desc: "" },
        ],
        passive: {
          name: "Circuit Break",
          hits: "1",
          desc: "Using a Combined Attack with the hero's Ultimate Move as the base grants Overload for 25 SEC. While Overload is active, Normal Skill: Judgment of Thunder inflicts Vulnerable on the enemy for 10 SEC. ※ Overload: Increases Lightning damage by 50%. ※ Vulnerable: Increases Defense Shatter from caster's attack by 30%.",
        },
      },
    ],
  },
  {
    id: "seranox",
    name: "Seranox",
    rarity: "SSR",
    element: "Fire",
    role: "Buster",
    subtitle: "An Apostle of the <Abyss> who follows Sarasik, controlling senses through illusions.",
    weapons: ["Grimoire Mastery", "Rapier Mastery", "Nunchaku Mastery"],
    baseStats: { hp: 2000, atk: 250, def: 200, spd: 500, accuracy: 80, block: 50, crit: 10 },
    adventurePassive: {
      name: "Flutters of Dreams",
      desc: "The power of <Butterfly of Dreams> dulls the senses of the pet you're riding, reducing stamina cost by 20% while gliding, flying, swimming, or diving on the pet. (Effect applies when in team formation.)",
    },
    masteries: [
      {
        weapon: "Grimoire Mastery",
        role: "Buster",
        element: "Fire",
        skills: [
          { type: "Normal Attack", name: "Flame Butterfly Fan", hits: "6", damage: "103%", gauge: "+12", magic: "+4", desc: "" },
          { type: "Normal Skill", name: "Butterfly Shadow", cd: "18 s", hits: "3", damage: "153%", cost: "490 T · 90 M", desc: "" },
          { type: "Special Attack", name: "Fiery Butterfly Flurry", cd: "9 s", hits: "7", cost: "210 T · 23 M", desc: "" },
          { type: "Ultimate Attack", name: "Butterfly Dream", cd: "9 s", hits: "7", cost: "210 T · 23 M", desc: "" },
          { type: "Tag Skill", name: "Butterfly Rush", hits: "3", damage: "82%", cost: "175 M", desc: "" },
        ],
        passive: { name: "Butterfly of Dreams", hits: "1", desc: "" },
      },
      {
        weapon: "Rapier Mastery",
        role: "Supporter",
        element: "Ice",
        skills: [
          { type: "Normal Attack", name: "Phantom Thrust", hits: "6", damage: "74%", gauge: "+43", magic: "+8", desc: "" },
          { type: "Normal Skill", name: "Glacial Maestra", cd: "22 s", hits: "7", cost: "561 T · 243 M", desc: "" },
          { type: "Special Attack", name: "Pirouette Frost", cd: "10 s", hits: "1", damage: "259%", stacks: "2", desc: "" },
          { type: "Ultimate Attack", name: "Frost Requiem", cd: "10 s", hits: "1", damage: "259%", stacks: "2", desc: "" },
          { type: "Tag Skill", name: "Frost Barrage", hits: "1", damage: "62%", cost: "350 M", desc: "" },
        ],
        passive: { name: "Frost Muse", hits: "1", desc: "" },
      },
      {
        weapon: "Nunchaku Mastery",
        role: "Supporter",
        element: "Fire",
        skills: [
          { type: "Normal Attack", name: "Blazing Lash", hits: "13", damage: "73%", gauge: "+43", magic: "+8", desc: "" },
          { type: "Normal Skill", name: "Burn Spin", cd: "22 s", hits: "8", damage: "301%", cost: "135 T · 73 M", desc: "" },
          { type: "Special Attack", name: "Scorching Coil", cd: "10 s", hits: "9", damage: "197%", stacks: "2", desc: "" },
          { type: "Ultimate Attack", name: "Inferno Finale", cd: "10 s", hits: "9", damage: "197%", stacks: "2", desc: "" },
          { type: "Tag Skill", name: "Ember Flare", hits: "4", damage: "64%", cost: "350 M", desc: "" },
        ],
        passive: { name: "Firebrand", hits: "1", desc: "" },
      },
    ],
  },
  {
    id: "slater",
    name: "Slater",
    rarity: "SR",
    element: "Fire",
    role: "Attacker",
    subtitle: "Former captain of the <Roars of Dawn>, loyal to the former king Bartra.",
    weapons: ["Greatsword Mastery", "Axe Mastery", "Nunchaku Mastery"],
    baseStats: { hp: 1200, atk: 200, def: 160, spd: 500, accuracy: 50, block: 30, crit: 5 },
    adventurePassive: { name: "Erase Presence", desc: "Resets normal enemies' aggro and prevents further aggro while using Stamina." },
    masteries: [
      {
        weapon: "Greatsword Mastery",
        role: "Attacker",
        element: "Fire",
        skills: [
          { type: "Normal Attack", name: "Giant Sword", hits: "7", damage: "143%", gauge: "+20", magic: "+7", desc: "" },
          { type: "Normal Skill", name: "Power Drop", cd: "12 s", hits: "5", damage: "278%", cost: "133 T · 116 M", desc: "Inflicts damage equal to 278% of Attack. Increases damage dealt to Stunned enemies by 20%." },
          { type: "Special Attack", name: "Finishing Strike", cd: "7.5 s", hits: "3", damage: "186%", cost: "152 T · 66 M", desc: "Inflicts damage equal to 186% of Attack." },
          { type: "Ultimate Attack", name: "Power Smite", cd: "10 s", hits: "2", damage: "416%", stacks: "3", desc: "Inflicts damage equal to 416% of Attack. If the enemy has Fire Burst activated, they are Stunned for 5 SEC." },
          { type: "Tag Skill", name: "Strike", hits: "1", damage: "118%", cost: "225 M", desc: "" },
        ],
        passive: {
          name: "Burning Flame",
          hits: "1",
          damage: "15%",
          desc: "Attacking an enemy with Fire Burst activated increases damage by 15% and enhances the Special Attack for 10 SEC to deal damage equal to 242% of Attack.",
        },
      },
      {
        weapon: "Axe Mastery",
        role: "Supporter",
        element: "Physical",
        skills: [
          { type: "Normal Attack", name: "Axe Swing", hits: "5", damage: "51%", gauge: "+30", magic: "+6", desc: "" },
          { type: "Normal Skill", name: "Axe Charge", cd: "12 s", hits: "2", damage: "121%", cost: "417 T · 181 M", desc: "Inflicts damage equal to 121% of Attack, and grants the hero Enhanced Bleed for 20 SEC. ※ Enhanced Bleed: Increases Bleed damage the hero inflicts by 20%." },
          { type: "Special Attack", name: "Charged Strike", hits: "1", damage: "64%", desc: "Inflicts damage equal to 64% / 110% of Attack based on the charge level. Inflicts Bleed for 20 SEC. A fully charged attack decreases the enemy's Crit Resistance by 20% for 30 SEC. ※ Bleed: Inflicts Wind damage equal to 10% of damage dealt every 1 SEC. Decreases Healing Efficiency by 20%. Additionally decreases Healing Efficiency by 6% when landing a Critical Hit. (Max: 10 times)" },
          { type: "Ultimate Attack", name: "Bloody Arc", cd: "10 s", hits: "5", damage: "190%", stacks: "3", desc: "Inflicts damage equal to 190% of Attack. The final strike results in a Critical Hit and inflicts Deep Wound for 15 SEC if the enemy is Bleeding. ※ Deep Wound: Increases damage taken by 25%." },
          { type: "Tag Skill", name: "Axe Slash", hits: "3", damage: "63%", cost: "350 M", desc: "" },
        ],
        passive: { name: "Bloodstain", hits: "1", damage: "30%", desc: "When an allied hero attacks a Bleeding enemy, their Crit Damage increases by 30%." },
      },
      {
        weapon: "Nunchaku Mastery",
        role: "Buster",
        element: "Physical",
        skills: [
          { type: "Normal Attack", name: "Triple Swing", hits: "4", damage: "102%", gauge: "+21", magic: "+7", desc: "" },
          { type: "Normal Skill", name: "Chain Thrust", cd: "16.2 s", hits: "4", damage: "171%", cost: "140 T · 111 M", desc: "Inflicts damage equal to 171% of Attack. Additionally increases Burst Gauge by 30 each time a Stunned enemy is hit." },
          { type: "Special Attack", name: "Chain Stab", cd: "10.5 s", hits: "1", damage: "93%", cost: "81 T · 31 M", desc: "Inflicts damage equal to 93% of Attack. Stuns for 5 SEC." },
          { type: "Ultimate Attack", name: "Iron Fury", cd: "10 s", hits: "1", stacks: "3", desc: "Increases all allied heroes' Tag Skill damage by 40% for 30 SEC, then inflicts damage equal to 252% of Attack." },
          { type: "Tag Skill", name: "Blade Wave", hits: "1", damage: "86%", cost: "175 M", desc: "Inflicts damage equal to 86% of Attack. Additionally increases Burst Gauge by 100 when attacking Stunned enemies." },
        ],
        passive: { name: "Roaring Mask", hits: "1", desc: "Restores 2 Tag Point(s) when the hero activates a Burst." },
      },
    ],
  },
  {
    id: "tioreh",
    name: "Tioreh",
    rarity: "SR",
    element: "Fire",
    role: "Supporter",
    subtitle: "The seventh child of King, the Fairy King, and Diane, the Giant Queen.",
    weapons: ["Grimoire Mastery", "Wand Mastery", "Staff Mastery"],
    baseStats: { hp: 1200, atk: 200, def: 160, spd: 500, accuracy: 50, block: 30, crit: 5 },
    adventurePassive: { name: "Vines of the Sacred Tree", desc: "Summons sacred vines to quickly move a set distance." },
    masteries: [
      {
        weapon: "Grimoire Mastery",
        role: "Supporter",
        element: "Fire",
        skills: [
          { type: "Normal Attack", name: "Fire Bolt", hits: "10", damage: "62%", gauge: "+57", magic: "+12", desc: "Inflicts damage equal to 62% of Attack. 1st hit: 10% 2nd hit: 11% 3rd hit: 16% 4th hit: 25% Enhanced Normal Attacks inflict damage equal to 95% of Attack. 1st hit: 14% 2nd hit: 15% 3rd hit: 24% 4th hit: 42%" },
          { type: "Normal Skill", name: "Fire Ejection", cd: "20.8 s", hits: "10", damage: "350%", cost: "618 T · 268 M", desc: "Inflicts damage equal to 350% of Attack while the stance is maintained. Decreases the enemy's Fire Resistance by 15% for 40 SEC. Using the skill again removes the stance and inflicts damage equal to 86% of Attack. Increases damage dealt by 10% every 5 hits on an enemy affected by Combustion. (Max: 15 times)" },
          { type: "Special Attack", name: "Lion Beam", cd: "15 s", hits: "1", cost: "381 T · 81 M", desc: "Enhances Normal Attacks for 10 SEC, inflicting damage equal to 233% of Attack. 1st hit: 34% 2nd hit: 37% 3rd hit: 61% 4th hit: 101% Inflicts Combustion for 20 SEC with each hit. ※ Combustion: Decreases Attack by 20%." },
          { type: "Ultimate Attack", name: "Dragon Breath", cd: "10 s", hits: "2", damage: "180%", stacks: "2", desc: "Inflicts damage equal to 180% of Attack. Increases damage dealt to enemies affected by Combustion by 20%." },
          { type: "Tag Skill", name: "Fire Strike", hits: "1", damage: "65%", cost: "350 M", desc: "" },
        ],
        passive: {
          name: "Blessing of the Spirits: Dragon",
          hits: "1",
          damage: "8%",
          desc: "When an allied hero attacks an enemy with reduced Fire Resistance, their Crit Chance increases by 8%.",
        },
      },
      {
        weapon: "Wand Mastery",
        role: "Warden",
        element: "Fire",
        skills: [
          { type: "Normal Attack", name: "Fairy Flame", hits: "5", damage: "110%", gauge: "+33", magic: "+15", desc: "" },
          { type: "Normal Skill", name: "Healing Fox", cd: "28 s", hits: "1", cost: "565 T · 666 M", desc: "Restores HP of allies in range by 0.35% of Max HP + 14% of Attack every 0.7 SEC for 10 SEC." },
          { type: "Special Attack", name: "Bear Embrace", hits: "1", desc: "For every 1 SEC the hero maintains the stance, all allied heroes' Defense increases by 5% for 40 SEC. (Max: 3 times)" },
          { type: "Ultimate Attack", name: "Burning Lion", cd: "10 s", hits: "1", damage: "227%", stacks: "2", desc: "Inflicts damage equal to 227% of Attack. Applies Burn for 20 SEC. (Max 5 times) ※ Burn: Inflicts Fire damage equal to 3% of Attack every 1 SEC. Decreases Defense by 0.15% every time Burn damage occurs. (Max: 100 times)" },
          { type: "Tag Skill", name: "Fire Mist", hits: "1", damage: "72%", cost: "650 M", desc: "" },
        ],
        passive: {
          name: "Blessing of the Spirits: Fox",
          hits: "1",
          damage: "30%",
          desc: "Using the Tag Skill restores HP by 15% if the remaining HP is 30% or lower. (Cooldown: 60 SEC)",
        },
      },
      {
        weapon: "Staff Mastery",
        role: "Supporter",
        element: "Earth",
        skills: [
          { type: "Normal Attack", name: "Shooting Star", hits: "6", damage: "74%", gauge: "+54", magic: "+12", desc: "" },
          { type: "Normal Skill", name: "Summon: Sheep", cd: "25 s", hits: "1", damage: "138%", cost: "646 T · 279 M", desc: "Inflicts damage equal to 138% of Attack. Creates 5 Wool in the surrounding area. Increases the Burst Gauge of enemies who step on Wool by 100. Deals damage equal to 20% of Defense." },
          { type: "Special Attack", name: "Celestial Bloom", cd: "10.2 s", hits: "1", cost: "290 T · 62 M", desc: "For 5 SEC every 1 SEC, increases Earth damage of allies in range by 3% for 40 SEC. (Max: 5 times)" },
          { type: "Ultimate Attack", name: "Bear Landing", cd: "10 s", hits: "1", damage: "161%", stacks: "2", desc: "Inflicts damage equal to 161% of Attack. Attacking an enemy with Earth Burst activated inflicts additional damage equal to 80% of Defense." },
          { type: "Tag Skill", name: "Earth Circle", hits: "1", damage: "62%", cost: "350 M", desc: "" },
        ],
        passive: {
          name: "Blessing of the Spirits: Bear",
          hits: "1",
          desc: "Increases all allied heroes' Defense by 25% for 40 SEC when an allied hero activates Earth Burst.",
        },
      },
    ],
  },
  {
    id: "tristan",
    name: "Tristan",
    rarity: "SR",
    element: "Fire",
    role: "Buster",
    subtitle: "The son of Meliodas and Elizabeth, and the prince of the Kingdom of Liones.",
    weapons: ["Dual Swords Mastery", "Greatsword Mastery", "Longsword Mastery"],
    baseStats: { hp: 1200, atk: 200, def: 160, spd: 500, accuracy: 50, block: 30, crit: 5 },
    adventurePassive: { name: "Control Locus Stone", desc: "Controls Locus Stones, which are filled with mystical power." },
    masteries: [
      {
        weapon: "Dual Swords Mastery",
        role: "Buster",
        element: "Fire",
        skills: [
          { type: "Normal Attack", name: "Dual Flame Slash", hits: "9", damage: "111%", gauge: "+10", magic: "+3", desc: "" },
          { type: "Normal Skill", name: "Vertical Slice", cd: "16.2 s", hits: "3", damage: "200%", cost: "140 T · 111 M", desc: "Inflicts damage equal to 200% of Attack. Additionally increases the Burst Gauge by 200 if the enemy's Fire Resistance is decreased." },
          { type: "Special Attack", name: "Dual Inferno Slash", cd: "7.8 s", hits: "1", damage: "91%", cost: "67 T · 26 M", desc: "Inflicts damage equal to 91% of Attack. Decreases the enemy's Fire Resistance by 10% for 30 SEC." },
          { type: "Ultimate Attack", name: "Rain of Fire", cd: "10 s", hits: "2", damage: "241%", stacks: "2", desc: "Increases the hero's Fire Burst Efficiency by 30% for 20 SEC, then inflicts damage equal to 241% of Attack." },
          { type: "Tag Skill", name: "Burning Blow", hits: "2", damage: "87%", cost: "175 M", desc: "" },
        ],
        passive: {
          name: "Vigorous Spirit",
          hits: "1",
          desc: "Increases all allied heroes' Fire damage by 5% for 30 SEC when an allied hero activates a Fire Burst. (Max: 5 times)",
        },
      },
      {
        weapon: "Greatsword Mastery",
        role: "Attacker",
        element: "Fire",
        skills: [
          { type: "Normal Attack", name: "Flame Sword", hits: "5", damage: "162%", gauge: "+22", magic: "+7", desc: "" },
          { type: "Normal Skill", name: "Punisher", cd: "12 s", hits: "1", damage: "275%", cost: "133 T · 116 M", desc: "Inflicts damage equal to 275% of Attack, then removes Ember from self." },
          { type: "Special Attack", name: "Infinite Fire Slash", hits: "1", damage: "8%", desc: "Inflicts damage equal to 8% of Attack on nearby enemies while the stance is maintained. Inflicts damage equal to 81% of Attack with the final strike. 50% chance to gain 1 Ember stack(s) for 10 SEC with each hit. (Max: 10 times) ※ Ember: Increases Normal Skill damage by 2% and Ultimate Move damage by 3%." },
          { type: "Ultimate Attack", name: "Severing Cut", cd: "10 s", hits: "5", damage: "405%", stacks: "3", desc: "Inflicts damage equal to 405% / 435% / 467% of Attack based on the charge level, then removes Ember from self." },
          { type: "Tag Skill", name: "Surprise Attack", hits: "1", damage: "137%", cost: "225 M", desc: "" },
        ],
        passive: {
          name: "Sense of Justice",
          hits: "1",
          desc: "Each time the Special Attack hits, the hero's Crit Chance increases by 1% for 10 SEC. (Max: 20 times)",
        },
      },
      {
        weapon: "Longsword Mastery",
        role: "Buster",
        element: "Wind",
        skills: [
          { type: "Normal Attack", name: "Wind Sword", hits: "5", damage: "106%", gauge: "+21", magic: "+7", desc: "" },
          { type: "Normal Skill", name: "Wind Thrust", cd: "17.9 s", hits: "2", damage: "173%", cost: "151 T · 119 M", desc: "Inflicts damage equal to 173% of Attack. Additionally increases the Burst Gauge by 200 if the enemy is Bleeding." },
          { type: "Special Attack", name: "Storm Sword", cd: "9.3 s", hits: "1", damage: "103%", cost: "75 T · 29 M", desc: "Inflicts damage equal to 103% of Attack, then inflicts Bleed for 20 SEC. ※ Bleed: Inflicts Wind damage equal to 10% of damage dealt every 1 SEC. Decreases Healing Efficiency by 20%. Additionally decreases Healing Efficiency by 6% when landing a Critical Hit. (Max: 10 times)" },
          { type: "Ultimate Attack", name: "Blade Storm", cd: "10 s", hits: "9", damage: "263%", stacks: "2", desc: "Increases the hero's Wind Burst Efficiency by 30% for 20 SEC, then inflicts damage equal to 263% of Attack." },
          { type: "Tag Skill", name: "Wind Strike", hits: "1", damage: "88%", cost: "175 M", desc: "" },
        ],
        passive: {
          name: "Heightened Spirit",
          hits: "1",
          desc: "When the hero activates Wind Burst, all allied heroes' Wind damage increases by 15% for 30 SEC.",
        },
      },
    ],
  },
];

function mergeHeroes(baseList = [], patchList = []) {
  const map = new Map();
  for (const h of baseList) {
    if (h?.id) map.set(h.id, h);
  }
  for (const h of patchList) {
    if (h?.id) map.set(h.id, { ...(map.get(h.id) || {}), ...h });
  }
  return Array.from(map.values());
}

export default function App() {
  const [heroes, setHeroes] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return mergeHeroes(saved, HEROES);
    } catch {
      return HEROES;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(heroes));
    } catch {
      // Ignorar errores de almacenamiento
    }
  }, [heroes]);

  const [search, setSearch] = useState("");
  const [rarityFilter, setRarityFilter] = useState("ALL");
  const [elementFilter, setElementFilter] = useState("ALL");
  const [roleFilter, setRoleFilter] = useState("ALL");
  const [weaponFilter, setWeaponFilter] = useState("ALL");
  const [selectedId, setSelectedId] = useState(HEROES[0].id);
  const [masteryIndex, setMasteryIndex] = useState(0);
  const [compareIds, setCompareIds] = useState(["meliodas", "merlin"]);
  const [viewMode, setViewMode] = useState("detail");

  const allWeapons = useMemo(() => {
    const set = new Set();
    heroes.forEach((h) => (h.weapons || []).forEach((w) => set.add(w)));
    return ["ALL", ...Array.from(set).sort()];
  }, [heroes]);

  const filteredHeroes = useMemo(() => {
    const q = search.trim().toLowerCase();
    return heroes.filter((hero) => {
      if (rarityFilter !== "ALL" && hero.rarity !== rarityFilter) return false;
      if (elementFilter !== "ALL" && hero.element !== elementFilter) return false;
      if (roleFilter !== "ALL" && hero.role !== roleFilter) return false;
      if (weaponFilter !== "ALL" && !(hero.weapons || []).includes(weaponFilter)) return false;
      if (!q) return true;
      const inName = hero.name.toLowerCase().includes(q);
      const inWeapons = (hero.weapons || []).some((w) => w.toLowerCase().includes(q));
      const inSkills = (hero.masteries || []).some(
        (m) =>
          m.passive?.name?.toLowerCase().includes(q) ||
          (m.skills || []).some((s) => s.name.toLowerCase().includes(q))
      );
      return inName || inWeapons || inSkills;
    });
  }, [heroes, search, rarityFilter, elementFilter, roleFilter, weaponFilter]);

  const selectedHero = useMemo(
    () => heroes.find((h) => h.id === selectedId) || heroes[0],
    [heroes, selectedId]
  );

  const activeMastery =
    selectedHero?.masteries?.[masteryIndex] || selectedHero?.masteries?.[0];

  const comparedHeroes = useMemo(
    () => heroes.filter((h) => compareIds.includes(h.id)),
    [heroes, compareIds]
  );

  const toggleCompare = (id) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(heroes, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "7ds-origin-heroes-merged.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      const incoming = Array.isArray(parsed) ? parsed : parsed?.heroes || [];
      setHeroes((prev) => mergeHeroes(prev, incoming));
    } catch {
      // JSON inválido
    }
    e.target.value = "";
  };

  if (!selectedHero) return null;

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">7DS: Origin · Codex</p>
          <h1>Base de Héroes y Maestrías</h1>
        </div>
        <div className="view-switch">
          <button
            className={viewMode === "detail" ? "active" : ""}
            onClick={() => setViewMode("detail")}
          >
            Detalle ({heroes.length})
          </button>
          <button
            className={viewMode === "compare" ? "active" : ""}
            onClick={() => setViewMode("compare")}
          >
            Comparar ({compareIds.length}/3)
          </button>
          <button type="button" onClick={handleExportJson}>
            Exportar JSON
          </button>
          <label className="import-btn">
            Fusionar JSON
            <input type="file" accept="application/json" onChange={handleImportJson} hidden />
          </label>
        </div>
      </header>

      <section className="filters-bar">
        <input
          type="text"
          placeholder="Buscar héroe, arma, habilidad o pasiva..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={rarityFilter} onChange={(e) => setRarityFilter(e.target.value)}>
          <option value="ALL">Rareza: Todas</option>
          <option value="SSR">SSR</option>
          <option value="SR">SR</option>
        </select>
        <select value={elementFilter} onChange={(e) => setElementFilter(e.target.value)}>
          <option value="ALL">Elemento: Todos</option>
          {Object.keys(ELEMENT_COLORS).map((el) => (
            <option key={el} value={el}>
              {el}
            </option>
          ))}
        </select>
        <select value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
          <option value="ALL">Rol: Todos</option>
          <option value="Attacker">Attacker</option>
          <option value="Buster">Buster</option>
          <option value="Supporter">Supporter</option>
          <option value="Warden">Warden</option>
        </select>
        <select value={weaponFilter} onChange={(e) => setWeaponFilter(e.target.value)}>
          {allWeapons.map((w) => (
            <option key={w} value={w}>
              {w === "ALL" ? "Arma: Todas" : w}
            </option>
          ))}
        </select>
      </section>

      <div className="layout-grid">
        <aside className="roster-list">
          {filteredHeroes.map((hero) => {
            const isSelected = hero.id === selectedHero.id && viewMode === "detail";
            const isCompared = compareIds.includes(hero.id);
            return (
              <div
                key={hero.id}
                className={`roster-card ${isSelected ? "selected" : ""}`}
                onClick={() => {
                  setSelectedId(hero.id);
                  setMasteryIndex(0);
                  setViewMode("detail");
                }}
              >
                <div className="roster-card-top">
                  <strong>{hero.name}</strong>
                  <span className={`rarity-pill ${(hero.rarity || "").toLowerCase()}`}>
                    {hero.rarity}
                  </span>
                </div>
                <div className="roster-meta">
                  <span
                    className="dot"
                    style={{ background: ELEMENT_COLORS[hero.element] || "#ccc" }}
                  />
                  <span>{hero.element}</span>
                  <span>·</span>
                  <span>{hero.role}</span>
                </div>
                <button
                  type="button"
                  className={`compare-btn ${isCompared ? "on" : ""}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleCompare(hero.id);
                  }}
                >
                  {isCompared ? "En comparador" : "+ Comparar"}
                </button>
              </div>
            );
          })}
        </aside>

        <main className="content-panel">
          {viewMode === "detail" ? (
            <article className="hero-detail">
              <div className="hero-header">
                <div>
                  <div className="badges">
                    <span className={`rarity-pill ${(selectedHero.rarity || "").toLowerCase()}`}>
                      {selectedHero.rarity}
                    </span>
                    <span className="badge">{selectedHero.element}</span>
                    <span className="badge">{selectedHero.role}</span>
                  </div>
                  <h2>{selectedHero.name}</h2>
                  <p className="subtitle">{selectedHero.subtitle}</p>
                </div>
              </div>

              {selectedHero.baseStats && (
                <div className="stats-grid">
                  {Object.entries(selectedHero.baseStats).map(([key, val]) => (
                    <div className="stat-box" key={key}>
                      <span>{key.toUpperCase()}</span>
                      <strong>{val}</strong>
                    </div>
                  ))}
                </div>
              )}

              {selectedHero.adventurePassive && (
                <div className="adventure-box">
                  <h3>Pasiva de Aventura · {selectedHero.adventurePassive.name}</h3>
                  <p>{selectedHero.adventurePassive.desc}</p>
                </div>
              )}

              <div className="mastery-tabs">
                {(selectedHero.masteries || []).map((m, idx) => (
                  <button
                    key={m.weapon}
                    className={idx === masteryIndex ? "active" : ""}
                    onClick={() => setMasteryIndex(idx)}
                  >
                    <strong>{m.weapon}</strong>
                    <small>
                      {m.role} · {m.element}
                    </small>
                  </button>
                ))}
              </div>

              {activeMastery && (
                <div className="skills-stack">
                  {(activeMastery.skills || []).map((skill) => (
                    <div className="skill-card" key={`${activeMastery.weapon}-${skill.name}`}>
                      <div className="skill-head">
                        <span className="skill-type">{skill.type}</span>
                        <h4>{skill.name}</h4>
                      </div>
                      <div className="chips">
                        {skill.cd && <span>CD {skill.cd}</span>}
                        {skill.hits && <span>Hits {skill.hits}</span>}
                        {skill.damage && <span>Dmg {skill.damage}</span>}
                        {skill.gauge && <span>Gauge {skill.gauge}</span>}
                        {skill.magic && <span>Magic {skill.magic}</span>}
                        {skill.stacks && <span>Stacks {skill.stacks}</span>}
                        {skill.cost && <span>Cost {skill.cost}</span>}
                      </div>
                      {skill.desc ? (
                        <p className="skill-desc">{skill.desc}</p>
                      ) : (
                        <p className="skill-desc muted">Sin descripción en la captura de referencia.</p>
                      )}
                    </div>
                  ))}

                  {activeMastery.passive && (
                    <div className="skill-card passive-card">
                      <div className="skill-head">
                        <span className="skill-type">Passive</span>
                        <h4>{activeMastery.passive.name}</h4>
                      </div>
                      <div className="chips">
                        {activeMastery.passive.hits && <span>Hits {activeMastery.passive.hits}</span>}
                        {activeMastery.passive.damage && <span>Dmg {activeMastery.passive.damage}</span>}
                      </div>
                      {activeMastery.passive.desc ? (
                        <p className="skill-desc">{activeMastery.passive.desc}</p>
                      ) : (
                        <p className="skill-desc muted">Sin descripción en la captura de referencia.</p>
                      )}
                    </div>
                  )}
                </div>
              )}
            </article>
          ) : (
            <section className="compare-grid">
              {comparedHeroes.map((hero) => (
                <div className="compare-col" key={hero.id}>
                  <h3>{hero.name}</h3>
                  <p className="muted">
                    {hero.rarity} · {hero.element} · {hero.role}
                  </p>
                  <div className="compare-weapons">
                    {(hero.masteries || []).map((m) => (
                      <div className="mini-mastery" key={m.weapon}>
                        <strong>{m.weapon}</strong>
                        <span>
                          {m.role} · {m.element}
                        </span>
                        <small>Pasiva: {m.passive?.name}</small>
                      </div>
                    ))}
                  </div>
                  {hero.adventurePassive && (
                    <div className="adventure-box compact">
                      <strong>{hero.adventurePassive.name}</strong>
                      <p>{hero.adventurePassive.desc}</p>
                    </div>
                  )}
                </div>
              ))}
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
