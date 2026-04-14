const XLSX = require('xlsx');

const filePath = 'Sample Framework_Customer Database_U.K. Drone Light Show Market.xlsx';
const wb = XLSX.readFile(filePath);

console.log('Sheet names:', wb.SheetNames);

// Only read Proposition sheets
const propositionSheets = wb.SheetNames.filter(name => name.includes('Proposition'));

propositionSheets.forEach(sheetName => {
  console.log(`\n${'='.repeat(80)}`);
  console.log(`SHEET: ${sheetName}`);
  console.log('='.repeat(80));
  
  const ws = wb.Sheets[sheetName];
  
  if (!ws || !ws['!ref']) {
    console.log('Empty or no data in this sheet');
    return;
  }
  
  console.log('Dimensions:', ws['!ref']);
  
  // Get the range and convert to array of arrays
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
  
  // Find the first non-empty row to determine headers
  let headerRow = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i].some(cell => cell !== '')) {
      headerRow = i;
      break;
    }
  }
  
  // Find the actual data start (skip header rows)
  let dataStartRow = headerRow + 1;
  for (let i = headerRow + 1; i < data.length; i++) {
    if (data[i].some(cell => cell !== '')) {
      dataStartRow = i;
      break;
    }
  }
  
  // Extract headers
  const headers = data[headerRow].filter(cell => cell !== '');
  
  // Extract data rows
  const rows = [];
  for (let i = dataStartRow; i < data.length; i++) {
    const row = data[i];
    if (row.some(cell => cell !== '')) {
      rows.push(row);
    }
  }
  
  console.log(`Headers: ${headers.join(' | ')}`);
  console.log(`Number of data rows: ${rows.length}`);
  
  if (rows.length > 0) {
    console.log('\nFirst few rows:');
    rows.slice(0, 3).forEach((row, i) => {
      console.log(`Row ${i + 1}: ${row.slice(0, 5).join(' | ')}${row.length > 5 ? '...' : ''}`);
    });
  }
  
  console.log('\n');
});
