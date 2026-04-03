import * as fs from "fs/promises";

const MY_UUID = '407ff76ab6b340f08bcb7fd1fd321623';
// sichaels: fcfbfd45d67a4feb962f666006537bc9
// me: 407ff76ab6b340f08bcb7fd1fd321623
// calico: cd6cc7bc319548859186aeaaf23fc3c3

async function getData() {
  try {
    let data = await fs.readFile('data.json', 'utf8');
    data = JSON.parse(data);
    return data;
  } catch (err) {
    console.error('Error reading file:', err);
  }
}

let data = await getData();
data = data.filter((match) => !match.beginner && match.type === 2);

const stats = {
  'shipwreck': {},
  'village': {},
  'desertTemple': {},
  'ruinedPortal': {},
};

const shipwrecks = data.filter((match) => match.seedType === "SHIPWRECK");
const villages = data.filter((match) => match.seedType === "VILLAGE");
const desertTemples = data.filter((match) => match.seedType === "DESERT_TEMPLE");
const ruinedPortals = data.filter((match) => match.seedType === "RUINED_PORTAL");

stats.shipwreck.count = shipwrecks.length;
stats.village.count = villages.length;
stats.desertTemple.count = desertTemples.length;
stats.ruinedPortal.count = ruinedPortals.length;

stats.shipwreck.wins = shipwrecks.filter((match) => match.result.uuid === MY_UUID).length;
stats.village.wins = villages.filter((match) => match.result.uuid === MY_UUID).length;
stats.desertTemple.wins = desertTemples.filter((match) => match.result.uuid === MY_UUID).length;
stats.ruinedPortal.wins = ruinedPortals.filter((match) => match.result.uuid === MY_UUID).length;

console.log(stats);

Object.entries(stats).map((obj) => console.log(obj[0], obj[1].wins / obj[1].count));
console.log("Overall win rate (last 100 matches):", data.filter((match) => match.result.uuid === MY_UUID).length / data.length)