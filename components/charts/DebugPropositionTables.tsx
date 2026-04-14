'use client'

import React from 'react'

export function DebugPropositionTables() {
  return (
    <div className="w-full space-y-8">
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-black mb-4">Debug: Proposition Tables</h3>
        <p className="text-black mb-4">If you can see this message, the rendering logic is working.</p>
        
        <div className="space-y-4">
          <div className="bg-blue-50 p-4 rounded">
            <h4 className="font-semibold text-black">Proposition 1 - Basic</h4>
            <p className="text-black">S.No., Customer Information, Contact Details</p>
          </div>
          
          <div className="bg-green-50 p-4 rounded">
            <h4 className="font-semibold text-black">Proposition 2 - Advance</h4>
            <p className="text-black">S.No., Customer Information, Contact Details, Buying Drivers, Purchasing Behaviour</p>
          </div>
          
          <div className="bg-purple-50 p-4 rounded">
            <h4 className="font-semibold text-black">Proposition 3 - Premium</h4>
            <p className="text-black">S.No., Customer Information, Contact Details, Buying Drivers, Purchasing Behaviour, Solution Requirements, CMI Insights</p>
          </div>
        </div>
      </div>
    </div>
  )
}
