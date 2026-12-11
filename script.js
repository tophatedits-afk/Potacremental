/* Save Key */
const SAVE_KEY = "potatoIncrementalSavev1.1";

/* Game State */
const game = {
  potatoes: 0,
  farmers: 0,
  potatoPerClick: 1,
  potatoesPerSecond: 0,
  fertilizer: 0,
  tractor: 0,
  pesticide: 0,
  hoe: 0,
  potatoTier: 1,
  autoHarvester: 0
};
/* More states */
let isPressed = false

/* Save System */
function autoSave() {
  localStorage.setItem(SAVE_KEY, JSON.stringify(game));
}

function loadGame() {
  const data = JSON.parse(localStorage.getItem(SAVE_KEY));
  if (!data) return;
  Object.assign(game, data);
}

setInterval(() => {
  autoSave();
  console.log("Autosaved.");
}, 5000);

/* UpdateUI */
function updateUI() {
  // Resource values
  potatoText.textContent = `Potatoes: ${game.potatoes}`;
  clickvalue.textContent = `Potatoes per click: ${getClickValue()}`;
  secondvalue.textContent = `Potatoes per second: ${game.potatoPerSecond}`;

  // Upgrade prices
  buyFarmer.textContent = `Buy Farmer (${getFarmerCost()} Potatoes)`;
  buyFertilizer.textContent = `Buy Fertilizer (${getFertilizerCost()} Potatoes)`;
  buyTractor.textContent = `Buy Tractor (${getTractorCost()} Potatoes)`;
  buyPesticide.textContent = `Buy Pesticide (${getPesticideCost()}) Potatoes`;
  buyautoHarvester.textContent = `Buy Auto Harvester (${getautoHarvesterCost()}) Potatos`;

  // Tractor unlock
  if (game.farmers >= 30) {
    document.querySelector('.tractorbutton').style.visibility = 'visible';
    document.querySelector('.tractorbutton').style.display = 'block'
  }

  // Hoe visibility
  if (game.hoe >= 1) {
    document.querySelector('.hoe1').style.visibility = 'hidden';
    document.querySelector('.hoe1').style.display = 'none';
    document.querySelector('.hoe2').style.visibility = 'visible';
  }
  if (game.hoe >= 2) {
    document.querySelector('.hoe2').style.visibility = 'hidden';
    document.querySelector('.hoe2').style.display = 'none';
    document.querySelector('.hoe3').style.visibility = 'visible';
  }
  if (game.hoe >= 3) {
    document.querySelector('.hoe3').style.visibility = 'hidden';
    document.querySelector('.hoe3').style.display = 'none';
  }

  // Tier 4 hoe unlock
  if (game.fertilizer >= 50) {
    if (game.hoe === 3) {
      document.querySelector('.hoe4').style.visibility = 'visible';
    }
  }
  if (game.hoe >= 4) {
    document.querySelector('.hoe4').style.visibility = 'hidden';
    document.querySelector('.hoe4').style.display = 'none';
  }

  // Pesticide unlock
  if (game.fertilizer >= 20) {
    document.querySelector('.pesticidebutton').style.visibility = 'visible';
    document.querySelector('.pesticidebutton').style.display = 'block'
  }

  // Potato tier
  if (game.potatoes >= 100000) {
    game.potatoTier = 2;
  }
  potatoImage.src = game.potatoTier >= 2 ? 'images/potato1.png' : 'images/potato1.png';

  // Auto Harvester unlock
  if (game.farmers >= 50) {
    document.querySelector('.autoHarvester').style.visibility = 'visible';
    document.querySelector('.autoHarvester').style.display = 'block'
  }

  // Upgrade counts
  farmerCount.textContent = `Farmers: ${game.farmers}`;
  fertilizerCount.textContent = `Fertilizers: ${game.fertilizer}`;
  tractorCount.textContent = `Tractors: ${game.tractor}`;
  hoeTier.textContent = `Hoe Tier: ${game.hoe}`;
  pesticideCount.textContent = `Pesticides: ${game.pesticide}`;
  autoHarvesterCount.textContent = `Auto Harvesters: ${game.autoHarvester}`;
};

/* Safe Dom Get */
/* Game Doms */
const el = (id) => document.getElementById(id);
const potatoText = el("potatoes");
const potatoButton = el("potatoButton");
const potatoImage = el("potatoImage")
const clickvalue = el("clickvalue");
const secondvalue = el("secondvalue");
const farmerCount = el("farmerCount");
const fertilizerCount = el("fertilizerCount");
const tractorCount = el("tractorCount");
const hoeTier = el("hoeTier");
const pesticideCount = el("pesticideCount");
const autoHarvesterCount = el("autoHarvesterCount");
/* Upgrades */
const buyFarmer = el("buyFarmer");
const buyTractor = el("buyTractor");
const buyFertilizer = el("buyFertilizer");
const buyPesticide = el("buyPesticide");
const buyautoHarvester = el("buyautoHarvester");
/* Hoes */
const buyHoe1 = el("buyHoe1");
const buyHoe2 = el("buyHoe2");
const buyHoe3 = el("buyHoe3");
const buyHoe4 = el("buyHoe4");

/* Functions */
function getClickValue() {
  let value = game.potatoPerClick;

  /* Base Upgrades */
  value += game.fertilizer;
  value += (game.pesticide * 3);
  /* Doubling Tripling etc. (must be at end) */
  if (game.hoe >= 4) { value *= 3 };
  return value
}

function clickPotato() {

  game.potatoes += getClickValue();

  console.log("Ui Updated. Total Potatoes: " + game.potatoes);


  updateUI();
};

function potatoesPerSecond() {
  let value = 0;

  /* Base Upgrades */
  value += game.farmers;
  value += (game.tractor * 3);
  value += (game.autoHarvester * getClickValue());
  /* Doubling Tripling etc. (must be at end) */
  if (game.hoe >= 4) { value *= 3; }
  game.potatoPerSecond = value;
  return value;
};

function getFarmerCost() {
  return 10 + game.farmers * 10;
};

function getFertilizerCost() {
  return 40 + game.fertilizer * 30
};

function getTractorCost() {
  return 100 + game.tractor * 150;
};

function getPesticideCost() {
  return 100 + game.pesticide * 75
}

function getautoHarvesterCost() {
  return 100000 + game.autoHarvester * 50000
}

function buyFarmerfunc() {
  const cost = getFarmerCost();
  if (game.potatoes < cost) return;

  game.potatoes -= cost;
  game.farmers += 1;
  console.log("Ui Updated. Farmer Bought, Total Farmers: " + game.farmers);
  updateUI();
};

function buyFertilizerfunc() {
  const cost = getFertilizerCost();
  if (game.potatoes < cost) return;

  game.potatoes -= cost;
  game.fertilizer += 1;
  console.log("Ui Updated. Fertilizer Bought, Total Fertilizer: " + game.fertilizer);
  updateUI();
};

function buyTractorfunc() {
  const cost = getTractorCost();
  if (game.farmers < 30) return;
  if (game.potatoes < cost) return;

  game.potatoes -= cost;
  game.tractor += 1;
  console.log("Ui Updated. Tractor Bought, Total Tractors: " + game.tractor);
  updateUI();
};

function buyPesticidefunc() {
  const cost = getPesticideCost();
  if (game.fertilizer < 20) return;
  if (game.potatoes < cost) return;

  game.potatoes -= cost;
  game.pesticide += 1;
  console.log("Ui Updated. Pesticide Bought, Total Pesticides: " + game.pesticide);
  updateUI();
}

function buyautoHarvesterfunc() {
  const cost = getautoHarvesterCost();
  if (game.farmers < 50 || game.potatoes < cost) return;

  game.potatoes -= cost;
  game.autoHarvester += 1;
  console.log("Ui Updated. Auto Harvester Bought, Total Auto Harvesters: " + game.autoHarvester);
  updateUI();
}

function buyHoefunc(tier) {
  const requestedTier = tier ?? game.hoe + 1;

  // Hoes must be bought in sequence.
  if (requestedTier !== game.hoe + 1) return;

  let cost;
  let clickIncrease = 0;

  switch (requestedTier) {
    case 1:
      cost = 500;
      clickIncrease = 3;
      document.querySelector('.hoe1').style.display = 'none';
      document.querySelector('.hoe2').style.display = 'block';
      break;
    case 2:
      cost = 2500;
      clickIncrease = 6;
      document.querySelector('.hoe2').style.display = 'none';
      document.querySelector('.hoe3').style.display = 'block';
      break;
    case 3:
      cost = 7500;
      clickIncrease = 10;
      document.querySelector('.hoe3').style.display = 'none';
      document.querySelector('.hoe4').style.display = 'block';
      break;
    case 4:
      cost = 50000;
      if (game.fertilizer < 50) return;
      document.querySelector('.hoe4').style.display = 'none';
      document.querySelector('.hoe5').style.display = 'block';
      break;
    default:
      return;
  }

  if (game.potatoes < cost) return;

  game.potatoes -= cost;
  game.potatoPerClick += clickIncrease;
  game.hoe = requestedTier;
  console.log(`Tier ${requestedTier} hoe unlocked.`);
  updateUI();
};


/* Events */
potatoButton.addEventListener("click", () => {
  clickPotato();
});

buyFarmer.addEventListener("click", () => {
  buyFarmerfunc();
});

buyFertilizer.addEventListener("click", () => {
  buyFertilizerfunc();
});

buyTractor.addEventListener("click", () => {
  buyTractorfunc();
});

buyPesticide.addEventListener("click", () => {
  buyPesticidefunc();
});

buyautoHarvester.addEventListener("click", () => {
  buyautoHarvesterfunc();
});

buyHoe1.addEventListener("click", () => {
  buyHoefunc(1);
});

buyHoe2.addEventListener("click", () => {
  buyHoefunc(2);
});

buyHoe3.addEventListener("click", () => {
  buyHoefunc(3);
});

buyHoe4.addEventListener("click", () => {
  buyHoefunc(4);
})

// =====================
//        Keybinds
// =====================
/* Stops spam holding enter to click (fixes insane farming of tubers) */
document.addEventListener("keydown", (e) => {
  switch (e.key) {
    case "Enter":
      e.preventDefault();
      break;
    /* Actually keybinds (unconfigurable currently) */
    case "1":
      buyFarmerfunc();
      break;
    case "2":
      buyFertilizerfunc();
      break;
    case "3":
      buyTractorfunc();
      break;
    case "4":
      buyPesticidefunc();
      break;
    case " ":
      if (!isPressed) {
        isPressed = true;
        clickPotato();
      }
      break;
    case "5":
      buyHoefunc();
      break;
  }
});

document.addEventListener("keyup", (e) => {
  if (e.key === " ") {
    isPressed = false;
  }

});

// ================
// Console Commands
// ================
Object.defineProperty(window, 'resetSave', {
  get() {
    const answer = prompt('Are you sure you want to reset your save? (y/n)');
    if (answer && answer.trim().toLowerCase() === 'y') {
      localStorage.clear();
      location.reload();
    } else {
      return 'Reset cancelled.';
    }
  }
});

Object.defineProperty(window, 'potatoGive', {
  get() {
    const answer = prompt('Are you sure you want to cheat in potatoes? (y/n)');
    if (answer && answer.trim().toLowerCase() === 'y') {
      game.potatoes += 999999999;
      console.log('Cheater.')
    } else {
      return 'Cheat Forgiven.';
    }
  }
});




/* Automatics */
setInterval(() => {
  game.potatoes += potatoesPerSecond();
  updateUI();
}, 1000);

setInterval(() => {
  updateUI();
}, 50);

/* Init */
loadGame();
updateUI();