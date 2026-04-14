const XLSX = require('xlsx');

const filePath = 'Sample Framework_Customer Database_U.K. Drone Light Show Market.xlsx';
const wb = XLSX.readFile(filePath);

console.log('Sheet names:', wb.SheetNames);
console.log('\n' + '='.repeat(80) + '\n');

// Only read Proposition sheets
const propositionSheets = wb.SheetNames.filter(name => name.includes('Proposition'));

propositionSheets.forEach(sheetName => {
  console.log(`\nSHEET: ${sheetName}`);
  const ws = wb.Sheets[sheetName];
  
  if (!ws || !ws['!ref']) {
    console.log('Empty or no data in this sheet');
    return;
  }
  
  console.log('Dimensions:', ws['!ref']);
  
  // Convert to JSON
  const jsonData = XLSX.utils.sheet_to_json(ws, { defval: '' });
  
  if (jsonData.length > 0) {
    // Filter out empty columns
    const firstRow = jsonData[0];
    const columns = Object.keys(firstRow).filter(key => {
      // Skip the metadata/empty columns
      return !key.startsWith('__EMPTY') && firstRow[key] !== '';
    });
    
    console.log('\nColumns:', columns);
    console.log(`\nTotal customer rows: ${jsonData.length}`);
    console.log('\nFirst 2 customers:');
    
    jsonData.slice(0, 2).forEach((row, i) => {
      console.log(`\nCustomer ${i + 1}:`);
      columns.forEach(col => {
        if (row[col]) {
          console.log(`  ${col}: ${row[col]}`);
        }
      });
    });
  } else {
    console.log('No data found in this sheet');
  }
  
  console.log('\n' + '='.repeat(80));
});
