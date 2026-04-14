const fs = require('fs');
const path = require('path');

// Years: 2021-2033
const years = [2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029, 2030, 2031, 2032, 2033];

// Geographies with their region grouping
const regions = {
  "United Kingdom": ["UK"]
};

// New segment definitions with market share splits (proportions within each segment type)
const segmentTypes = {
  "By Offering": {
    "Drone Units (UAV platforms)": 0.20,
    "LED Lighting Modules": 0.125,
    "Ground Control Systems": 0.10,
    "Batteries & Charging Infrastructure": 0.075,
    "Software": 0.20,
    "Show Design & Creative Services": 0.105,
    "Show Execution / Operations": 0.09,
    "Maintenance & Support": 0.06,
    "Regulatory & Compliance Services": 0.045
  },
  "By Show Type": {
    "Drone Formations (static/geometric patterns)": 0.45,
    "Animated Shows (moving characters & scenes)": 0.35,
    "Light Paintings (long-exposure / photographic art)": 0.20
  },
  "By Fleet Size": {
    "Small Scale (less than 100 drones)": 0.25,
    "Medium Scale (100-500 drones)": 0.35,
    "Large Scale (500-1,000 drones)": 0.25,
    "Mega Scale (more than 1,000 drones)": 0.15
  },
  "By Application": {
    "Public Events & Festivals": 0.25,
    "Corporate & Advertising Events": 0.20,
    "Government & National Events": 0.15,
    "Sports Events & Ceremonies": 0.18,
    "Tourism & Theme Park Installations": 0.12,
    "Others (Education, Art Installations, Exhibitions, etc.)": 0.10
  }
};

// Regional base values (USD Million) for 2021 - total market per region
// Global Drone Show Services market UK region
const regionBaseValues = {
  "United Kingdom": 150
};

// Country share within region (must sum to ~1.0)
const countryShares = {
  "United Kingdom": { "UK": 1.0 }
};

// Growth rates (CAGR) per region - slightly different for variety
const regionGrowthRates = {
  "United Kingdom": 0.125
};

// Segment-specific growth multipliers (relative to regional base CAGR)
const segmentGrowthMultipliers = {
  "By Offering": {
    "Drone Units (UAV platforms)": 1.15,
    "LED Lighting Modules": 1.25,
    "Ground Control Systems": 1.10,
    "Batteries & Charging Infrastructure": 1.20,
    "Software": 1.20,
    "Show Design & Creative Services": 1.18,
    "Show Execution / Operations": 1.12,
    "Maintenance & Support": 1.08,
    "Regulatory & Compliance Services": 1.05
  },
  "By Show Type": {
    "Drone Formations (static/geometric patterns)": 1.10,
    "Animated Shows (moving characters & scenes)": 1.25,
    "Light Paintings (long-exposure / photographic art)": 1.15
  },
  "By Fleet Size": {
    "Small Scale (less than 100 drones)": 0.95,
    "Medium Scale (100-500 drones)": 1.15,
    "Large Scale (500-1,000 drones)": 1.20,
    "Mega Scale (more than 1,000 drones)": 1.35
  },
  "By Application": {
    "Public Events & Festivals": 1.10,
    "Corporate & Advertising Events": 1.15,
    "Government & National Events": 1.05,
    "Sports Events & Ceremonies": 1.20,
    "Tourism & Theme Park Installations": 1.25,
    "Others (Education, Art Installations, Exhibitions, etc.)": 1.30
  }
};

// Volume multiplier: units per USD Million (rough: ~500 units per $1M for perfusion devices)
const volumePerMillionUSD = 480;

// Seeded pseudo-random for reproducibility
let seed = 42;
function seededRandom() {
  seed = (seed * 16807 + 0) % 2147483647;
  return (seed - 1) / 2147483646;
}

function addNoise(value, noiseLevel = 0.03) {
  return value * (1 + (seededRandom() - 0.5) * 2 * noiseLevel);
}

function roundTo1(val) {
  return Math.round(val * 10) / 10;
}

function roundToInt(val) {
  return Math.round(val);
}

function generateTimeSeries(baseValue, growthRate, roundFn) {
  const series = {};
  for (let i = 0; i < years.length; i++) {
    const year = years[i];
    const rawValue = baseValue * Math.pow(1 + growthRate, i);
    series[year] = roundFn(addNoise(rawValue));
  }
  return series;
}

function generateData(isVolume) {
  const data = {};
  const roundFn = isVolume ? roundToInt : roundTo1;
  const multiplier = isVolume ? volumePerMillionUSD : 1;

  // Generate data for each region and country
  for (const [regionName, countries] of Object.entries(regions)) {
    const regionBase = regionBaseValues[regionName] * multiplier;
    const regionGrowth = regionGrowthRates[regionName];

    // Country-level data only (skip region-level aggregation for single-country markets)
    for (const country of countries) {
      const cShare = countryShares[regionName][country];
      const countryBase = regionBase * cShare;
      const countryGrowthVariation = 1 + (seededRandom() - 0.5) * 0.04;
      const countryGrowth = regionGrowth * countryGrowthVariation;

      data[country] = {};
      for (const [segType, segments] of Object.entries(segmentTypes)) {
        data[country][segType] = {};
        for (const [segName, share] of Object.entries(segments)) {
          const segGrowth = countryGrowth * segmentGrowthMultipliers[segType][segName];
          const segBase = countryBase * share;
          // Add slight country-specific variation to segment share
          const shareVariation = 1 + (seededRandom() - 0.5) * 0.1;
          data[country][segType][segName] = generateTimeSeries(segBase * shareVariation, segGrowth, roundFn);
        }
      }
    }
  }

  return data;
}

// Generate both datasets
seed = 42;
const valueData = generateData(false);
seed = 7777;
const volumeData = generateData(true);

// Write files
const outDir = path.join(__dirname, 'public', 'data');
fs.writeFileSync(path.join(outDir, 'value.json'), JSON.stringify(valueData, null, 2));
fs.writeFileSync(path.join(outDir, 'volume.json'), JSON.stringify(volumeData, null, 2));

console.log('Generated value.json and volume.json successfully');
console.log('Value geographies:', Object.keys(valueData).length);
console.log('Volume geographies:', Object.keys(volumeData).length);
console.log('Segment types:', Object.keys(valueData['UK']));
console.log('Sample - UK, By Offering:', JSON.stringify(valueData['UK']['By Offering'], null, 2).substring(0, 300));
