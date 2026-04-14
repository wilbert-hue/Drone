const XLSX = require('xlsx');
const fs = require('fs');

const filePath = 'Sample Framework_Customer Database_U.K. Drone Light Show Market.xlsx';
const wb = XLSX.readFile(filePath);

const propositionSheets = wb.SheetNames.filter(name => name.includes('Proposition'));
const allPropositionData = {};

propositionSheets.forEach(sheetName => {
  console.log(`\nProcessing: ${sheetName}`);
  
  const ws = wb.Sheets[sheetName];
  
  if (!ws || !ws['!ref']) {
    console.log('Empty sheet');
    return;
  }
  
  // Convert to CSV first to see the raw structure
  const csvData = XLSX.utils.sheet_to_csv(ws);
  const lines = csvData.split('\n').filter(line => line.trim());
  
  // Find the header row (look for "Customer Name")
  let headerRowIndex = -1;
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('Customer Name') || lines[i].includes('Customer Information')) {
      headerRowIndex = i;
      break;
    }
  }
  
  if (headerRowIndex === -1) {
    console.log('Could not find header row');
    return;
  }
  
  // Parse the header
  const headerLine = lines[headerRowIndex];
  const headers = headerLine.split(',').map(h => h.trim().replace(/"/g, ''));
  
  // Parse data rows
  const dataRows = [];
  for (let i = headerRowIndex + 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;
    
    const values = line.split(',').map(v => v.trim().replace(/"/g, ''));
    if (values.length > 1 && values[0]) { // Skip empty rows
      const row = {};
      headers.forEach((header, index) => {
        if (header && values[index]) {
          row[header] = values[index];
        }
      });
      dataRows.push(row);
    }
  }
  
  // Clean up the data structure
  const cleanedData = dataRows.map(row => {
    const cleaned = {};
    Object.keys(row).forEach(key => {
      if (key && key !== 'U.K. Drone Light Show Market - Customer Database' && 
          key !== 'Verified directory and insight on customers') {
        // Clean up the key name
        let cleanKey = key;
        if (cleanKey.includes('Customer Name')) {
          cleanKey = 'Customer Name';
        } else if (cleanKey.includes('Business Overview')) {
          cleanKey = 'Business Overview';
        } else if (cleanKey.includes('Customer Type')) {
          cleanKey = 'Customer Type';
        } else if (cleanKey.includes('Event Application Focus')) {
          cleanKey = 'Event Application Focus';
        } else if (cleanKey.includes('Geographic Focus')) {
          cleanKey = 'Geographic Focus';
        } else if (cleanKey.includes('Key Decision Makers')) {
          cleanKey = 'Key Decision Makers';
        } else if (cleanKey.includes('Contact Information')) {
          cleanKey = 'Contact Information';
        } else if (cleanKey.includes('Annual Events')) {
          cleanKey = 'Annual Events';
        } else if (cleanKey.includes('Budget Range')) {
          cleanKey = 'Budget Range';
        }
        
        cleaned[cleanKey] = row[key];
      }
    });
    return cleaned;
  });
  
  const propositionKey = sheetName.replace('Proposition ', '').replace(' - Basic', '').replace(' - Advance', '').replace(' - Premium', '');
  allPropositionData[propositionKey] = cleanedData;
  
  console.log(`Extracted ${cleanedData.length} rows for ${propositionKey}`);
  if (cleanedData.length > 0) {
    console.log('Sample row:', JSON.stringify(cleanedData[0], null, 2));
  }
});

// Save the extracted data as JSON
fs.writeFileSync('proposition_data.json', JSON.stringify(allPropositionData, null, 2));
console.log('\nData saved to proposition_data.json');
