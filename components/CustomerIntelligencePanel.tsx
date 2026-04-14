'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface Customer {
  sNo: number
  customerName: string
  businessOverview: string
  customerType: string
  eventApplicationFocus: string
  totalAnnualRevenue: string
  customerSize: string
  keyContactPerson: string
  designation: string
  emailAddress: string
}

interface PropositionProps {
  title: string
  data: Customer[]
}

const mockCustomers: Customer[] = [
  {
    sNo: 1,
    customerName: 'London Events Ltd',
    businessOverview: 'Leading event management company specializing in large-scale celebrations',
    customerType: 'Event Organizers',
    eventApplicationFocus: 'Public Celebration',
    totalAnnualRevenue: '25.5',
    customerSize: 'Large',
    keyContactPerson: 'James Wilson',
    designation: 'Event Director',
    emailAddress: 'james.wilson@londoneventsl.com'
  },
  {
    sNo: 2,
    customerName: 'UK Music Festival Corp',
    businessOverview: 'Major festival organizer across UK regions',
    customerType: 'Festivals',
    eventApplicationFocus: 'Festival',
    totalAnnualRevenue: '18.3',
    customerSize: 'Large',
    keyContactPerson: 'Sarah Mitchell',
    designation: 'Festival Manager',
    emailAddress: 'sarah.mitchell@ukmusicfest.com'
  },
  {
    sNo: 3,
    customerName: 'Premier Brand Activation',
    businessOverview: 'Brand marketing and activation specialist',
    customerType: 'Brands',
    eventApplicationFocus: 'Brand Activation',
    totalAnnualRevenue: '12.7',
    customerSize: 'Medium',
    keyContactPerson: 'Michael Chen',
    designation: 'Marketing Director',
    emailAddress: 'michael.chen@premierbranding.co.uk'
  },
  {
    sNo: 4,
    customerName: 'British Sports Entertainment',
    businessOverview: 'Sports event production and management',
    customerType: 'Sports Clubs',
    eventApplicationFocus: 'Sports Entertainment',
    totalAnnualRevenue: '15.2',
    customerSize: 'Large',
    keyContactPerson: 'David Thompson',
    designation: 'Event Producer',
    emailAddress: 'david.thompson@bsports.com'
  },
  {
    sNo: 5,
    customerName: 'Corporate Events UK',
    businessOverview: 'Full-service corporate event solutions',
    customerType: 'Corporate Enterprises',
    eventApplicationFocus: 'Corporate Event',
    totalAnnualRevenue: '22.1',
    customerSize: 'Large',
    keyContactPerson: 'Emma Robinson',
    designation: 'Business Development',
    emailAddress: 'emma.robinson@corpeventuk.com'
  },
  {
    sNo: 6,
    customerName: 'VisitBritain Tourism Events',
    businessOverview: 'National tourism and destination marketing',
    customerType: 'Tourism Boards',
    eventApplicationFocus: 'Tourism Promotion',
    totalAnnualRevenue: '8.9',
    customerSize: 'Medium',
    keyContactPerson: 'Robert Hughes',
    designation: 'Tourism Manager',
    emailAddress: 'robert.hughes@visitbritain.org'
  },
  {
    sNo: 7,
    customerName: 'Manchester City Council Events',
    businessOverview: 'Municipal event management and public celebrations',
    customerType: 'Municipal Councils',
    eventApplicationFocus: 'Public Celebration',
    totalAnnualRevenue: '5.8',
    customerSize: 'Medium',
    keyContactPerson: 'Helen Walsh',
    designation: 'Events Coordinator',
    emailAddress: 'helen.walsh@manchester.gov.uk'
  },
  {
    sNo: 8,
    customerName: 'The O2 Arena',
    businessOverview: 'Major entertainment venue management',
    customerType: 'Entertainment Venues',
    eventApplicationFocus: 'Concert',
    totalAnnualRevenue: '35.4',
    customerSize: 'Large',
    keyContactPerson: 'Thomas Bradley',
    designation: 'Venue Director',
    emailAddress: 'thomas.bradley@theo2.co.uk'
  },
  {
    sNo: 9,
    customerName: 'Elite Wedding Planning',
    businessOverview: 'Premium wedding and private event planning',
    customerType: 'Wedding & Private Event Planners',
    eventApplicationFocus: 'Wedding',
    totalAnnualRevenue: '3.2',
    customerSize: 'Small',
    keyContactPerson: 'Victoria Stewart',
    designation: 'Head Planner',
    emailAddress: 'victoria.stewart@eliteweddings.co.uk'
  },
  {
    sNo: 10,
    customerName: 'Alton Towers',
    businessOverview: 'Major UK theme park operator',
    customerType: 'Theme Parks',
    eventApplicationFocus: 'Seasonal Event',
    totalAnnualRevenue: '42.6',
    customerSize: 'Large',
    keyContactPerson: 'Andrew Foster',
    designation: 'Entertainment Manager',
    emailAddress: 'andrew.foster@altontowers.com'
  },
  {
    sNo: 11,
    customerName: 'Creative Event Agencies',
    businessOverview: 'Full-service creative and event agency',
    customerType: 'Agencies',
    eventApplicationFocus: 'Brand Activation',
    totalAnnualRevenue: '19.5',
    customerSize: 'Medium',
    keyContactPerson: 'Lisa Anderson',
    designation: 'Creative Director',
    emailAddress: 'lisa.anderson@creativeagency.co.uk'
  },
  {
    sNo: 12,
    customerName: 'Stonehenge Event Productions',
    businessOverview: 'Boutique event production company',
    customerType: 'Event Organizers',
    eventApplicationFocus: 'Festival',
    totalAnnualRevenue: '7.4',
    customerSize: 'Small',
    keyContactPerson: 'Christopher Blake',
    designation: 'Production Manager',
    emailAddress: 'chris.blake@stonehengeevents.com'
  },
  {
    sNo: 13,
    customerName: 'Royal Opera House',
    businessOverview: 'World-renowned entertainment venue',
    customerType: 'Entertainment Venues',
    eventApplicationFocus: 'Concert',
    totalAnnualRevenue: '28.9',
    customerSize: 'Large',
    keyContactPerson: 'Katherine Morrison',
    designation: 'Special Events Manager',
    emailAddress: 'katherine.morrison@roh.org.uk'
  },
  {
    sNo: 14,
    customerName: 'BBC Events & Entertainment',
    businessOverview: 'Broadcasting and entertainment production',
    customerType: 'Brands',
    eventApplicationFocus: 'Public Celebration',
    totalAnnualRevenue: '45.2',
    customerSize: 'Large',
    keyContactPerson: 'Jonathan Price',
    designation: 'Head of Content',
    emailAddress: 'jonathan.price@bbc.co.uk'
  },
  {
    sNo: 15,
    customerName: 'Local Promotions Network',
    businessOverview: 'Regional concert and event promotion',
    customerType: 'Concert Promoters',
    eventApplicationFocus: 'Concert',
    totalAnnualRevenue: '9.7',
    customerSize: 'Medium',
    keyContactPerson: 'Mark Reynolds',
    designation: 'Promotions Manager',
    emailAddress: 'mark.reynolds@localprom.co.uk'
  }
]

function PropositionTable({ title, data }: PropositionProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-black">{title}</h3>
      
      <div className="overflow-x-auto border border-gray-200 rounded-lg">
        <table className="w-full text-sm">
          <thead className="bg-blue-600 text-white sticky top-0">
            <tr>
              <th className="px-4 py-3 text-left font-semibold">S.No.</th>
              <th className="px-4 py-3 text-left font-semibold">Customer Name / Company Name</th>
              <th className="px-4 py-3 text-left font-semibold">Business Overview</th>
              <th className="px-4 py-3 text-left font-semibold">Customer Type</th>
              <th className="px-4 py-3 text-left font-semibold">Event Application Focus</th>
              <th className="px-4 py-3 text-left font-semibold">Revenue ($M)</th>
              <th className="px-4 py-3 text-left font-semibold">Customer Size</th>
              <th className="px-4 py-3 text-left font-semibold">Key Contact</th>
              <th className="px-4 py-3 text-left font-semibold">Designation</th>
              <th className="px-4 py-3 text-left font-semibold">Email</th>
            </tr>
          </thead>
          <tbody className="divide-y">
            {data.map((customer, idx) => (
              <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50 hover:bg-gray-100'}>
                <td className="px-4 py-3 text-black">{customer.sNo}</td>
                <td className="px-4 py-3 text-black font-medium">{customer.customerName}</td>
                <td className="px-4 py-3 text-gray-700 text-xs">{customer.businessOverview}</td>
                <td className="px-4 py-3 text-black text-xs">{customer.customerType}</td>
                <td className="px-4 py-3 text-black text-xs">{customer.eventApplicationFocus}</td>
                <td className="px-4 py-3 text-black">${customer.totalAnnualRevenue}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    customer.customerSize === 'Large' ? 'bg-green-100 text-green-800' :
                    customer.customerSize === 'Medium' ? 'bg-blue-100 text-blue-800' :
                    'bg-yellow-100 text-yellow-800'
                  }`}>
                    {customer.customerSize}
                  </span>
                </td>
                <td className="px-4 py-3 text-black">{customer.keyContactPerson}</td>
                <td className="px-4 py-3 text-gray-700 text-xs">{customer.designation}</td>
                <td className="px-4 py-3 text-blue-600 text-xs underline">{customer.emailAddress}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export function CustomerIntelligencePanel() {
  const [activeProposition, setActiveProposition] = useState<'1' | '2' | '3'>('1')

  const propositions = [
    { id: '1', label: 'Proposition 1 - Basic', title: 'Proposition 1 - Basic Package' },
    { id: '2', label: 'Proposition 2 - Advance', title: 'Proposition 2 - Advance Package' },
    { id: '3', label: 'Proposition 3 - Premium', title: 'Proposition 3 - Premium Package' }
  ]

  return (
    <div className="space-y-6">
      {/* Proposition Tabs */}
      <div className="flex gap-2 border-b">
        {propositions.map(prop => (
          <button
            key={prop.id}
            onClick={() => setActiveProposition(prop.id as '1' | '2' | '3')}
            className={`px-4 py-3 font-medium text-sm border-b-2 transition-colors ${
              activeProposition === prop.id
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            {prop.label}
          </button>
        ))}
      </div>

      {/* Table Content */}
      <div>
        {propositions.map(prop => (
          <div
            key={prop.id}
            className={activeProposition === prop.id ? 'block' : 'hidden'}
          >
            <PropositionTable title={prop.title} data={mockCustomers} />
          </div>
        ))}
      </div>

      {/* Summary Statistics */}
      <div className="grid grid-cols-4 gap-4 mt-6">
        <div className="bg-blue-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-blue-600">{mockCustomers.length}</div>
          <div className="text-sm text-gray-600">Total Customers</div>
        </div>
        <div className="bg-green-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-green-600">
            ${mockCustomers.reduce((sum, c) => sum + parseFloat(c.totalAnnualRevenue), 0).toFixed(1)}M
          </div>
          <div className="text-sm text-gray-600">Combined Annual Revenue</div>
        </div>
        <div className="bg-orange-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-orange-600">
            {mockCustomers.filter(c => c.customerSize === 'Large').length}
          </div>
          <div className="text-sm text-gray-600">Large Enterprises</div>
        </div>
        <div className="bg-purple-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-purple-600">
            {new Set(mockCustomers.map(c => c.customerType)).size}
          </div>
          <div className="text-sm text-gray-600">Customer Types</div>
        </div>
      </div>
    </div>
  )
}
