const XLSX = require('xlsx');

const filePath = 'Sample Framework_Customer Database_U.K. Drone Light Show Market.xlsx';
const wb = XLSX.readFile(filePath);

const propositionSheets = wb.SheetNames.filter(name => name.includes('Proposition'));

propositionSheets.forEach(sheetName => {
  console.log(`\n\n${'='.repeat(80)}`);
  console.log(`SHEET: ${sheetName}`);
  console.log('='.repeat(80));
  
  const ws = wb.Sheets[sheetName];
  
  if (!ws) {
    console.log('No sheet found');
    return;
  }
  
  // Get all cell values in order
  const cellValues = [];
  if (ws['!ref']) {
    const range = XLSX.utils.decode_range(ws['!ref']);
    
    // Read first 30 rows to find headers
    for (let row = range.s.r; row < Math.min(range.s.r + 30, range.e.r + 1); row++) {
      const rowData = [];
      for (let col = range.s.c; col < Math.min(range.s.c + 25, range.e.c + 1); col++) {
        const cellAddress = {r: row, c: col};
        const cellRef = XLSX.utils.encode_cell(cellAddress);
        const cell = ws[cellRef];
        rowData.push(cell ? cell.v : '');
      }
      console.log(`Row ${row}: ${rowData.slice(0, 10).join(' | ')}`);
    }
  }
});
