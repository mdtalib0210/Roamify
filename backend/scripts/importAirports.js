import fs from "fs";
import connectDB from "../config/db.js";
import Airport from "../models/Airport.js";

function parseCSVLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;
  
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

async function run() {
  await connectDB();

  const csvPath = "/Users/dilkhushnapit/Downloads/in-airports (1).csv";
  if (!fs.existsSync(csvPath)) {
    console.error(`CSV file not found at ${csvPath}`);
    process.exit(1);
  }

  const content = fs.readFileSync(csvPath, "utf-8");
  const lines = content.split(/\r?\n/);
  if (lines.length === 0) {
    console.error("CSV file is empty");
    process.exit(1);
  }

  const headersLine = lines[0];
  const headers = parseCSVLine(headersLine);
  
  const getIndex = (name) => headers.indexOf(name);
  const iataIndex = getIndex("iata_code");
  const nameIndex = getIndex("name");
  const municipalityIndex = getIndex("municipality");
  const countryIndex = getIndex("country_name");
  const countryCodeIndex = getIndex("iso_country");
  const keywordsIndex = getIndex("keywords");
  const latIndex = getIndex("latitude_deg");
  const lonIndex = getIndex("longitude_deg");

  console.log(`Starting import. Total rows in CSV: ${lines.length - 1}`);

  let successCount = 0;
  let skipCount = 0;

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    const row = parseCSVLine(line);
    if (row.length < headers.length) {
      continue;
    }

    const iataCode = row[iataIndex];
    if (!iataCode || iataCode.length !== 3) {
      skipCount++;
      continue;
    }

    const name = row[nameIndex];
    const city = row[municipalityIndex];
    const country = row[countryIndex];
    const countryCode = row[countryCodeIndex];
    const keywords = row[keywordsIndex];
    const lat = row[latIndex];
    const lon = row[lonIndex];

    const updateData = {
      city: city || "",
      cityCode: iataCode.toUpperCase(),
      airportCode: iataCode.toUpperCase(),
      airportName: name || "",
      country: country || "",
      countryCode: countryCode || "",
      citySearch: city ? city.toLowerCase() : "",
    };

    if (keywords) {
      updateData.keywords = keywords;
    }
    if (lat && lon) {
      updateData.latitude_deg = Number(lat);
      updateData.longitude_deg = Number(lon);
    }

    await Airport.updateOne(
      { airportCode: iataCode.toUpperCase() },
      { $set: updateData },
      { upsert: true }
    );

    successCount++;
    if (successCount % 50 === 0) {
      console.log(`Progress: Imported/Updated ${successCount} airports...`);
    }
  }

  console.log(`Import finished! Successfully merged ${successCount} airports. Skipped ${skipCount} rows.`);
  process.exit(0);
}

run().catch((err) => {
  console.error("Import Error:", err);
  process.exit(1);
});
