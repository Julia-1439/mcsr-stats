import * as fs from 'fs/promises';
import KEY from "./key.js";

const BASE_URL = "https://api.mcsrranked.com/";

const query = BASE_URL 
  + "users/mrrrrp_mrrrrow/matches"
  + "?"
  + `count=100&`
  + `type=2`;

const response = await fetch(query);
if (!response.ok) {
  const errorMsg = await response.text();
  throw new Error(`${response.status}: ${errorMsg}`);
}

const rawData = await response.json();
console.log(rawData.data.length);
writeFile(rawData.data);

async function writeFile(data) {
  try {
    await fs.writeFile("data.json", JSON.stringify(data, null, 2));
    console.log("successfull ^w^ yippeeeeeeeeeeeeeeeeeeee");
  } catch (err) {
    console.error("AHHHHHHHHHH", err);
  }
}