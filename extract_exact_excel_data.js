const XLSX = require('xlsx');
const fs = require('fs');

const filePath = 'Sample Framework_Customer Database_U.K. Drone Light Show Market.xlsx';
const wb = XLSX.readFile(filePath);

console.log('Extracting exact table structure from Excel file...\n');

const propositionSheets = wb.SheetNames.filter(name => name.includes('Proposition'));
const exactData = {};

propositionSheets.forEach(sheetName => {
  console.log(`\n${'='.repeat(80)}`);
  console.log(`PROCESSING: ${sheetName}`);
  console.log('='.repeat(80));
  
  const ws = wb.Sheets[sheetName];
  
  if (!ws || !ws['!ref']) {
    console.log('Empty sheet');
    return;
  }
  
  // Convert to range of arrays to get exact structure
  const range = XLSX.utils.decode_range(ws['!ref']);
  const data = [];
  
  for (let row = range.s.r; row <= range.e.r; row++) {
    const rowData = [];
    for (let col = range.s.c; col <= range.e.c; col++) {
      const cellAddress = XLSX.utils.encode_cell({r: row, c: col});
      const cell = ws[cellAddress];
      rowData.push(cell ? cell.v : '');
    }
    data.push(rowData);
  }
  
  // Find the actual header row (look for "S.No." or similar)
  let headerRow = -1;
  let actualHeaders = [];
  
  for (let i = 0; i < data.length; i++) {
    const row = data[i];
    const firstCell = String(row[0] || '').trim();
    if (firstCell === 'S.No.' || firstCell.includes('S.No') || firstCell === '1' || firstCell === 'Customer') {
      headerRow = i;
      // Extract headers from this row and the next row if needed
      actualHeaders = row.map(cell => String(cell || '').trim()).filter(cell => cell !== '');
      break;
    }
  }
  
  if (headerRow === -1) {
    console.log('Could not find header row');
    return;
  }
  
  console.log(`Found header row at: ${headerRow + 1}`);
  console.log('Headers:', actualHeaders);
  
  // Extract data rows
  const dataRows = [];
  for (let i = headerRow + 1; i < data.length; i++) {
    const row = data[i];
    if (row && row.some(cell => cell !== '' && cell !== null && cell !== undefined)) {
      const cleanRow = {};
      actualHeaders.forEach((header, index) => {
        if (header && header !== 'U.K. Drone Light Show Market - Customer Database' && 
            header !== 'Verified directory and insight on customers') {
          cleanRow[header] = String(row[index] || '').trim();
        }
      });
      
      // Only add if we have meaningful data
      if (Object.keys(cleanRow).length > 1) {
        dataRows.push(cleanRow);
      }
    }
  }
  
  const propositionKey = sheetName.replace('Proposition ', '').replace(' - Basic', '').replace(' - Advance', '').replace(' - Premium', '');
  exactData[propositionKey] = {
    headers: actualHeaders.filter(h => h !== 'U.K. Drone Light Show Market - Customer Database' && h !== 'Verified directory and insight on customers'),
    data: dataRows
  };
  
  console.log(`Extracted ${dataRows.length} data rows`);
  if (dataRows.length > 0) {
    console.log('Sample data row:', JSON.stringify(dataRows[0], null, 2));
  }
});

// Save the exact data
fs.writeFileSync('exact_proposition_data.json', JSON.stringify(exactData, null, 2));
console.log('\nExact data saved to exact_proposition_data.json');

// Also create a summary for the user
console.log('\n' + '='.repeat(80));
console.log('SUMMARY OF TABLES TO CREATE:');
console.log('='.repeat(80));

Object.keys(exactData).forEach(key => {
  const table = exactData[key];
  console.log(`\nProposition ${key}:`);
  console.log(`- Headers: ${table.headers.length}`);
  console.log(`- Data rows: ${table.data.length}`);
  console.log(`- Columns: ${table.headers.join(', ')}`);
});
