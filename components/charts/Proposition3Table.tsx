'use client'

import React from 'react'

const customers = [
  { sno: 1, name: 'Customer 1', businessOverview: 'xx', customerType: 'xx', eventApplication: 'xx', totalRevenue: 'xx', customerSize: 'xx', keyContact: 'xx', designation: 'xx', email: 'xx', phone: 'xx', linkedin: 'xx', website: 'xx', buyingCriteria: 'xx', painPoints: 'xx', eventScale: 'xx', buyingTriggers: 'xx', budgetOwnership: 'xx', procurementModel: 'xx', vendorSelection: 'xx', performanceExpectations: 'xx', engagementType: 'xx', solutionType: 'xx', serviceModel: 'xx', benchmarkingSummary: 'xx', additionalComments: 'xx' },
  { sno: 2, name: 'Customer 2', businessOverview: 'xx', customerType: 'xx', eventApplication: 'xx', totalRevenue: 'xx', customerSize: 'xx', keyContact: 'xx', designation: 'xx', email: 'xx', phone: 'xx', linkedin: 'xx', website: 'xx', buyingCriteria: 'xx', painPoints: 'xx', eventScale: 'xx', buyingTriggers: 'xx', budgetOwnership: 'xx', procurementModel: 'xx', vendorSelection: 'xx', performanceExpectations: 'xx', engagementType: 'xx', solutionType: 'xx', serviceModel: 'xx', benchmarkingSummary: 'xx', additionalComments: 'xx' },
  { sno: 3, name: 'Customer 3', businessOverview: 'xx', customerType: 'xx', eventApplication: 'xx', totalRevenue: 'xx', customerSize: 'xx', keyContact: 'xx', designation: 'xx', email: 'xx', phone: 'xx', linkedin: 'xx', website: 'xx', buyingCriteria: 'xx', painPoints: 'xx', eventScale: 'xx', buyingTriggers: 'xx', budgetOwnership: 'xx', procurementModel: 'xx', vendorSelection: 'xx', performanceExpectations: 'xx', engagementType: 'xx', solutionType: 'xx', serviceModel: 'xx', benchmarkingSummary: 'xx', additionalComments: 'xx' },
  { sno: 4, name: 'Customer 4', businessOverview: 'xx', customerType: 'xx', eventApplication: 'xx', totalRevenue: 'xx', customerSize: 'xx', keyContact: 'xx', designation: 'xx', email: 'xx', phone: 'xx', linkedin: 'xx', website: 'xx', buyingCriteria: 'xx', painPoints: 'xx', eventScale: 'xx', buyingTriggers: 'xx', budgetOwnership: 'xx', procurementModel: 'xx', vendorSelection: 'xx', performanceExpectations: 'xx', engagementType: 'xx', solutionType: 'xx', serviceModel: 'xx', benchmarkingSummary: 'xx', additionalComments: 'xx' },
  { sno: 5, name: 'Customer 5', businessOverview: 'xx', customerType: 'xx', eventApplication: 'xx', totalRevenue: 'xx', customerSize: 'xx', keyContact: 'xx', designation: 'xx', email: 'xx', phone: 'xx', linkedin: 'xx', website: 'xx', buyingCriteria: 'xx', painPoints: 'xx', eventScale: 'xx', buyingTriggers: 'xx', budgetOwnership: 'xx', procurementModel: 'xx', vendorSelection: 'xx', performanceExpectations: 'xx', engagementType: 'xx', solutionType: 'xx', serviceModel: 'xx', benchmarkingSummary: 'xx', additionalComments: 'xx' },
  { sno: 6, name: 'Customer 6', businessOverview: 'xx', customerType: 'xx', eventApplication: 'xx', totalRevenue: 'xx', customerSize: 'xx', keyContact: 'xx', designation: 'xx', email: 'xx', phone: 'xx', linkedin: 'xx', website: 'xx', buyingCriteria: 'xx', painPoints: 'xx', eventScale: 'xx', buyingTriggers: 'xx', budgetOwnership: 'xx', procurementModel: 'xx', vendorSelection: 'xx', performanceExpectations: 'xx', engagementType: 'xx', solutionType: 'xx', serviceModel: 'xx', benchmarkingSummary: 'xx', additionalComments: 'xx' },
  { sno: 7, name: 'Customer 7', businessOverview: 'xx', customerType: 'xx', eventApplication: 'xx', totalRevenue: 'xx', customerSize: 'xx', keyContact: 'xx', designation: 'xx', email: 'xx', phone: 'xx', linkedin: 'xx', website: 'xx', buyingCriteria: 'xx', painPoints: 'xx', eventScale: 'xx', buyingTriggers: 'xx', budgetOwnership: 'xx', procurementModel: 'xx', vendorSelection: 'xx', performanceExpectations: 'xx', engagementType: 'xx', solutionType: 'xx', serviceModel: 'xx', benchmarkingSummary: 'xx', additionalComments: 'xx' },
  { sno: 8, name: 'Customer 8', businessOverview: 'xx', customerType: 'xx', eventApplication: 'xx', totalRevenue: 'xx', customerSize: 'xx', keyContact: 'xx', designation: 'xx', email: 'xx', phone: 'xx', linkedin: 'xx', website: 'xx', buyingCriteria: 'xx', painPoints: 'xx', eventScale: 'xx', buyingTriggers: 'xx', budgetOwnership: 'xx', procurementModel: 'xx', vendorSelection: 'xx', performanceExpectations: 'xx', engagementType: 'xx', solutionType: 'xx', serviceModel: 'xx', benchmarkingSummary: 'xx', additionalComments: 'xx' },
  { sno: 9, name: 'Customer 9', businessOverview: 'xx', customerType: 'xx', eventApplication: 'xx', totalRevenue: 'xx', customerSize: 'xx', keyContact: 'xx', designation: 'xx', email: 'xx', phone: 'xx', linkedin: 'xx', website: 'xx', buyingCriteria: 'xx', painPoints: 'xx', eventScale: 'xx', buyingTriggers: 'xx', budgetOwnership: 'xx', procurementModel: 'xx', vendorSelection: 'xx', performanceExpectations: 'xx', engagementType: 'xx', solutionType: 'xx', serviceModel: 'xx', benchmarkingSummary: 'xx', additionalComments: 'xx' },
  { sno: 10, name: 'Customer 10', businessOverview: 'xx', customerType: 'xx', eventApplication: 'xx', totalRevenue: 'xx', customerSize: 'xx', keyContact: 'xx', designation: 'xx', email: 'xx', phone: 'xx', linkedin: 'xx', website: 'xx', buyingCriteria: 'xx', painPoints: 'xx', eventScale: 'xx', buyingTriggers: 'xx', budgetOwnership: 'xx', procurementModel: 'xx', vendorSelection: 'xx', performanceExpectations: 'xx', engagementType: 'xx', solutionType: 'xx', serviceModel: 'xx', benchmarkingSummary: 'xx', additionalComments: 'xx' },
  { sno: 11, name: 'Customer 11', businessOverview: 'xx', customerType: 'xx', eventApplication: 'xx', totalRevenue: 'xx', customerSize: 'xx', keyContact: 'xx', designation: 'xx', email: 'xx', phone: 'xx', linkedin: 'xx', website: 'xx', buyingCriteria: 'xx', painPoints: 'xx', eventScale: 'xx', buyingTriggers: 'xx', budgetOwnership: 'xx', procurementModel: 'xx', vendorSelection: 'xx', performanceExpectations: 'xx', engagementType: 'xx', solutionType: 'xx', serviceModel: 'xx', benchmarkingSummary: 'xx', additionalComments: 'xx' },
  { sno: 12, name: 'Customer 12', businessOverview: 'xx', customerType: 'xx', eventApplication: 'xx', totalRevenue: 'xx', customerSize: 'xx', keyContact: 'xx', designation: 'xx', email: 'xx', phone: 'xx', linkedin: 'xx', website: 'xx', buyingCriteria: 'xx', painPoints: 'xx', eventScale: 'xx', buyingTriggers: 'xx', budgetOwnership: 'xx', procurementModel: 'xx', vendorSelection: 'xx', performanceExpectations: 'xx', engagementType: 'xx', solutionType: 'xx', serviceModel: 'xx', benchmarkingSummary: 'xx', additionalComments: 'xx' },
  { sno: 13, name: 'Customer 13', businessOverview: 'xx', customerType: 'xx', eventApplication: 'xx', totalRevenue: 'xx', customerSize: 'xx', keyContact: 'xx', designation: 'xx', email: 'xx', phone: 'xx', linkedin: 'xx', website: 'xx', buyingCriteria: 'xx', painPoints: 'xx', eventScale: 'xx', buyingTriggers: 'xx', budgetOwnership: 'xx', procurementModel: 'xx', vendorSelection: 'xx', performanceExpectations: 'xx', engagementType: 'xx', solutionType: 'xx', serviceModel: 'xx', benchmarkingSummary: 'xx', additionalComments: 'xx' },
  { sno: 14, name: 'Customer 14', businessOverview: 'xx', customerType: 'xx', eventApplication: 'xx', totalRevenue: 'xx', customerSize: 'xx', keyContact: 'xx', designation: 'xx', email: 'xx', phone: 'xx', linkedin: 'xx', website: 'xx', buyingCriteria: 'xx', painPoints: 'xx', eventScale: 'xx', buyingTriggers: 'xx', budgetOwnership: 'xx', procurementModel: 'xx', vendorSelection: 'xx', performanceExpectations: 'xx', engagementType: 'xx', solutionType: 'xx', serviceModel: 'xx', benchmarkingSummary: 'xx', additionalComments: 'xx' },
  { sno: 15, name: 'Customer N', businessOverview: 'xx', customerType: 'xx', eventApplication: 'xx', totalRevenue: 'xx', customerSize: 'xx', keyContact: 'xx', designation: 'xx', email: 'xx', phone: 'xx', linkedin: 'xx', website: 'xx', buyingCriteria: 'xx', painPoints: 'xx', eventScale: 'xx', buyingTriggers: 'xx', budgetOwnership: 'xx', procurementModel: 'xx', vendorSelection: 'xx', performanceExpectations: 'xx', engagementType: 'xx', solutionType: 'xx', serviceModel: 'xx', benchmarkingSummary: 'xx', additionalComments: 'xx' },
]

const thGroup = 'px-3 py-2 text-center text-xs font-bold text-white uppercase tracking-wider border border-gray-300'
const thSub = 'px-3 py-2 text-center text-xs font-medium text-gray-700 uppercase tracking-wider border border-gray-300 bg-gray-100 min-w-[120px]'
const td = 'px-3 py-2 text-xs text-gray-800 border border-gray-200 whitespace-nowrap'
const tdCenter = 'px-3 py-2 text-xs text-gray-800 border border-gray-200 whitespace-nowrap text-center'

export function Proposition3Table({ height }: { height?: number }) {
  return (
    <div className="w-full">
      <h3 className="text-base font-semibold text-gray-800 mb-3">Proposition 3 - Premium</h3>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse text-sm">
            <thead>
              {/* Group header row */}
              <tr>
                <th rowSpan={2} className={`${thGroup} bg-gray-700 min-w-[50px]`}>S.No.</th>
                <th colSpan={6} className={`${thGroup} bg-blue-700`}>Customer Information</th>
                <th colSpan={6} className={`${thGroup} bg-green-700`}>Contact Details</th>
                <th colSpan={5} className={`${thGroup} bg-orange-600`}>Drone Light Show Buying Drivers</th>
                <th colSpan={3} className={`${thGroup} bg-purple-700`}>Purchasing Behaviour Metrics</th>
                <th colSpan={3} className={`${thGroup} bg-teal-700`}>Solution Requirements</th>
                <th colSpan={2} className={`${thGroup} bg-red-700`}>CMI Insights</th>
              </tr>
              {/* Sub-header row */}
              <tr>
                {/* Customer Information */}
                <th className={`${thSub} min-w-[140px]`}>Customer Name / Company Name</th>
                <th className={`${thSub} min-w-[160px]`}>Business Overview</th>
                <th className={`${thSub} min-w-[200px]`}>Customer Type (Event Organizers / Festivals / Concert Promoters / Sports Clubs / Brands / Corporate Enterprises / Tourism Boards / Municipal Councils / Entertainment Venues / Wedding &amp; Private Event Planners / Theme Parks / Agencies)</th>
                <th className={`${thSub} min-w-[200px]`}>Event Application Focus (Brand Activation / Public Celebration / Festival / Concert / Sports Entertainment / Corporate Event / Tourism Promotion / Seasonal Event / Wedding / Private Event)</th>
                <th className={`${thSub} min-w-[120px]`}>Total Annual Revenue (US$ Million)</th>
                <th className={`${thSub} min-w-[120px]`}>Customer Size / Scale</th>
                {/* Contact Details */}
                <th className={`${thSub} min-w-[140px]`}>Key Contact Person</th>
                <th className={`${thSub} min-w-[140px]`}>Designation / Role</th>
                <th className={`${thSub} min-w-[160px]`}>Email Address</th>
                <th className={`${thSub} min-w-[140px]`}>Phone / WhatsApp Number</th>
                <th className={`${thSub} min-w-[140px]`}>LinkedIn Profile</th>
                <th className={`${thSub} min-w-[140px]`}>Website URL</th>
                {/* Buying Drivers */}
                <th className={`${thSub} min-w-[160px]`}>Key Drone Show Buying Criteria</th>
                <th className={`${thSub} min-w-[180px]`}>Core Event / Entertainment Pain Points</th>
                <th className={`${thSub} min-w-[140px]`}>Event Scale Requirement</th>
                <th className={`${thSub} min-w-[220px]`}>Key Buying Triggers (Festival Season / National Celebration / Product Launch / Venue Differentiation / Tourism Promotion / Sponsorship Activation / Replacing Fireworks / Sustainability Goals)</th>
                <th className={`${thSub} min-w-[220px]`}>Budget Ownership (Marketing / Events Team / Sponsorship / Corporate Communications / Venue Operations / Local Government / Tourism Board)</th>
                {/* Purchasing Behaviour */}
                <th className={`${thSub} min-w-[220px]`}>Procurement Model (Direct Vendor / Event Agency-Led / Tender-Based / Sponsorship-Funded / Annual Event Contract / Project-Based)</th>
                <th className={`${thSub} min-w-[240px]`}>Vendor Selection Criteria (Creative Capability / Show Customization / Safety Record / Regulatory Compliance / Fleet Size / Technical Reliability / Budget Fit / U.K. Execution Capability)</th>
                <th className={`${thSub} min-w-[240px]`}>Performance Expectations (Audience Engagement / Social Media Impact / Brand Visibility / Event Differentiation / Safe Execution / Sustainability Positioning / Sponsor Value Creation)</th>
                {/* Solution Requirements */}
                <th className={`${thSub} min-w-[220px]`}>Preferred Engagement Type (One-Time Event / Seasonal Contract / Multi-Event Partnership / Annual Entertainment Contract / Campaign-Based Engagement)</th>
                <th className={`${thSub} min-w-[220px]`}>Preferred Solution Type (Standalone Drone Light Show / Drone + Fireworks Hybrid / Drone + Music Sync / Drone + Branding Animation / Drone + Live Event Integration)</th>
                <th className={`${thSub} min-w-[220px]`}>Preferred Service Model (Full-Service Turnkey / Creative + Execution / Execution Only / Agency Collaboration / Managed Event Partnership)</th>
                {/* CMI Insights */}
                <th className={`${thSub} min-w-[200px]`}>Customer Benchmarking Summary (Potential Customers)</th>
                <th className={`${thSub} min-w-[200px]`}>Additional Comments / Notes by CMI Team</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {customers.map((row, i) => (
                <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className={tdCenter}>{row.sno}</td>
                  <td className={td}>{row.name}</td>
                  <td className={td}>{row.businessOverview}</td>
                  <td className={td}>{row.customerType}</td>
                  <td className={td}>{row.eventApplication}</td>
                  <td className={tdCenter}>{row.totalRevenue}</td>
                  <td className={td}>{row.customerSize}</td>
                  <td className={td}>{row.keyContact}</td>
                  <td className={td}>{row.designation}</td>
                  <td className={td}>{row.email}</td>
                  <td className={td}>{row.phone}</td>
                  <td className={td}>{row.linkedin}</td>
                  <td className={td}>{row.website}</td>
                  <td className={td}>{row.buyingCriteria}</td>
                  <td className={td}>{row.painPoints}</td>
                  <td className={td}>{row.eventScale}</td>
                  <td className={td}>{row.buyingTriggers}</td>
                  <td className={td}>{row.budgetOwnership}</td>
                  <td className={td}>{row.procurementModel}</td>
                  <td className={td}>{row.vendorSelection}</td>
                  <td className={td}>{row.performanceExpectations}</td>
                  <td className={td}>{row.engagementType}</td>
                  <td className={td}>{row.solutionType}</td>
                  <td className={td}>{row.serviceModel}</td>
                  <td className={td}>{row.benchmarkingSummary}</td>
                  <td className={td}>{row.additionalComments}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-2 bg-gray-50 border-t border-gray-200">
          <p className="text-xs text-gray-600">Total Customers: <span className="font-semibold">{customers.length}</span></p>
        </div>
      </div>
    </div>
  )
}
