import openpyxl
import json

# Load the workbook
wb = openpyxl.load_workbook('Sample Framework_Customer Database_U.K. Drone Light Show Market.xlsx')

print("Sheet names:", wb.sheetnames)
print("\n" + "="*80 + "\n")

# Read each sheet
for sheet_name in wb.sheetnames:
    ws = wb[sheet_name]
    print(f"SHEET: {sheet_name}")
    print(f"Dimensions: {ws.dimensions}")
    print("\nData (first 25 rows):")
    
    # Get all data from the sheet
    for i, row in enumerate(ws.iter_rows(min_row=1, max_row=25, values_only=True), 1):
        if any(row):  # Only print non-empty rows
            print(f"Row {i}: {row}")
    
    print("\n" + "="*80 + "\n")
