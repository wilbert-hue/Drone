import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

export async function GET(request: NextRequest) {
  try {
    // Read the proposition data from the JSON file
    const filePath = path.join(process.cwd(), 'proposition_data.json')
    
    if (!fs.existsSync(filePath)) {
      // Return empty structure if file doesn't exist
      return NextResponse.json({
        "1": [],
        "2": [],
        "3": []
      })
    }
    
    const fileContents = fs.readFileSync(filePath, 'utf8')
    const data = JSON.parse(fileContents)
    
    return NextResponse.json(data)
  } catch (error) {
    console.error('Error reading proposition data:', error)
    return NextResponse.json(
      { error: 'Failed to read proposition data' },
      { status: 500 }
    )
  }
}
