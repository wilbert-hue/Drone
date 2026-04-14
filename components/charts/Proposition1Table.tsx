'use client'

import React from 'react'

export function Proposition1Table({ height }: { height?: number }) {
  // Proposition 1 - Basic - Customers 1-11
  const data = [
    { "S.No.": "", "Customer Information": "Customer Name / Company Name", "Contact Details": "Business Overview" },
    { "S.No.": "1", "Customer Information": "Customer 1", "Contact Details": "basic-contact@example.com" },
    { "S.No.": "2", "Customer Information": "Customer 2", "Contact Details": "basic-contact@example.com" },
    { "S.No.": "3", "Customer Information": "Customer 3", "Contact Details": "basic-contact@example.com" },
    { "S.No.": "4", "Customer Information": "Customer 4", "Contact Details": "basic-contact@example.com" },
    { "S.No.": "5", "Customer Information": "Customer 5", "Contact Details": "basic-contact@example.com" },
    { "S.No.": "6", "Customer Information": "Customer 6", "Contact Details": "basic-contact@example.com" },
    { "S.No.": "7", "Customer Information": "Customer 7", "Contact Details": "basic-contact@example.com" },
    { "S.No.": "8", "Customer Information": "Customer 8", "Contact Details": "basic-contact@example.com" },
    { "S.No.": "9", "Customer Information": "Customer 9", "Contact Details": "basic-contact@example.com" },
    { "S.No.": "10", "Customer Information": "Customer 10", "Contact Details": "basic-contact@example.com" },
    { "S.No.": "11", "Customer Information": "Customer 11", "Contact Details": "basic-contact@example.com" }
  ]

  return (
    <div className="w-full">
      <h3 className="text-lg font-semibold text-black mb-4">Proposition 1 - Basic</h3>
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
