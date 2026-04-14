'use client'

import React from 'react'

export function Proposition3Table({ height }: { height?: number }) {
  // Proposition 3 - Premium - Customers 1-11
  const data = [
    { 
      "S.No.": "", 
      "Customer Information": "Customer Name / Company Name", 
      "Contact Details": "Business Overview",
      "Drone Light Show Buying Drivers": "Customer Type (Event Organizers / Festivals / Concert Promoters / Sports Clubs / Brands / Corporate Enterprises / Tourism Boards / Municipal Councils / Entertainment Venues / Wedding & Private Event Planners / Theme Parks / Agencies)",
      "Purchasing Behaviour Metrics": "Event Application Focus (Brand Activation / Public Celebration / Festival / Concert / Sports Entertainment / Corporate Event / Tourism Promotion / Seasonal Event / Wedding / Private Event)",
      "Solution Requirements": "Total Annual Revenue (US$ Million)",
      "CMI Insights": "Customer Size / Scale"
    },
    { "S.No.": "1", "Customer Information": "Customer 1", "Contact Details": "premium-contact@example.com", "Drone Light Show Buying Drivers": "Event Organizers", "Purchasing Behaviour Metrics": "Brand Activation", "Solution Requirements": "$5-10M", "CMI Insights": "Large Enterprise" },
    { "S.No.": "2", "Customer Information": "Customer 2", "Contact Details": "premium-contact@example.com", "Drone Light Show Buying Drivers": "Festivals", "Purchasing Behaviour Metrics": "Public Celebration", "Solution Requirements": "$10-25M", "CMI Insights": "Medium Enterprise" },
    { "S.No.": "3", "Customer Information": "Customer 3", "Contact Details": "premium-contact@example.com", "Drone Light Show Buying Drivers": "Concert Promoters", "Purchasing Behaviour Metrics": "Festival", "Solution Requirements": "$25-50M", "CMI Insights": "Large Enterprise" },
    { "S.No.": "4", "Customer Information": "Customer 4", "Contact Details": "premium-contact@example.com", "Drone Light Show Buying Drivers": "Sports Clubs", "Purchasing Behaviour Metrics": "Concert", "Solution Requirements": "$1-5M", "CMI Insights": "Small Business" },
    { "S.No.": "5", "Customer Information": "Customer 5", "Contact Details": "premium-contact@example.com", "Drone Light Show Buying Drivers": "Brands", "Purchasing Behaviour Metrics": "Sports Entertainment", "Solution Requirements": "$50M+", "CMI Insights": "Large Enterprise" },
    { "S.No.": "6", "Customer Information": "Customer 6", "Contact Details": "premium-contact@example.com", "Drone Light Show Buying Drivers": "Corporate Enterprises", "Purchasing Behaviour Metrics": "Corporate Event", "Solution Requirements": "$25-50M", "CMI Insights": "Large Enterprise" },
    { "S.No.": "7", "Customer Information": "Customer 7", "Contact Details": "premium-contact@example.com", "Drone Light Show Buying Drivers": "Tourism Boards", "Purchasing Behaviour Metrics": "Tourism Promotion", "Solution Requirements": "$10-25M", "CMI Insights": "Medium Enterprise" },
    { "S.No.": "8", "Customer Information": "Customer 8", "Contact Details": "premium-contact@example.com", "Drone Light Show Buying Drivers": "Municipal Councils", "Purchasing Behaviour Metrics": "Seasonal Event", "Solution Requirements": "$5-10M", "CMI Insights": "Medium Enterprise" },
    { "S.No.": "9", "Customer Information": "Customer 9", "Contact Details": "premium-contact@example.com", "Drone Light Show Buying Drivers": "Entertainment Venues", "Purchasing Behaviour Metrics": "Wedding", "Solution Requirements": "$1-5M", "CMI Insights": "Small Business" },
    { "S.No.": "10", "Customer Information": "Customer 10", "Contact Details": "premium-contact@example.com", "Drone Light Show Buying Drivers": "Wedding Planners", "Purchasing Behaviour Metrics": "Private Event", "Solution Requirements": "$1-5M", "CMI Insights": "Small Business" },
    { "S.No.": "11", "Customer Information": "Customer 11", "Contact Details": "premium-contact@example.com", "Drone Light Show Buying Drivers": "Theme Parks", "Purchasing Behaviour Metrics": "Brand Activation", "Solution Requirements": "$25-50M", "CMI Insights": "Large Enterprise" }
  ]

  return (
    <div className="w-full">
      <h3 className="text-lg font-semibold text-black mb-4">Proposition 3 - Premium</h3>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50 sticky top-0">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  S.No.
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Customer Information
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Contact Details
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Buying Drivers
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Purchasing Behaviour
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Solution Requirements
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  CMI Insights
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {data.map((row, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-black">
                    {row["S.No."]}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-black">
                    {row["Customer Information"]}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-black">
                    {row["Contact Details"]}
                  </td>
                  <td className="px-6 py-4 text-sm text-black max-w-xs">
                    <div className="truncate" title={row["Drone Light Show Buying Drivers"]}>
                      {row["Drone Light Show Buying Drivers"]}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-black max-w-xs">
                    <div className="truncate" title={row["Purchasing Behaviour Metrics"]}>
                      {row["Purchasing Behaviour Metrics"]}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-black max-w-xs">
                    <div className="truncate" title={row["Solution Requirements"]}>
                      {row["Solution Requirements"]}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-black max-w-xs">
                    <div className="truncate" title={row["CMI Insights"]}>
                      {row["CMI Insights"]}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-3 bg-gray-50 border-t border-gray-200">
          <p className="text-sm text-gray-700">
            Total Customers: <span className="font-semibold">{data.length}</span>
          </p>
        </div>
      </div>
    </div>
  )
}
