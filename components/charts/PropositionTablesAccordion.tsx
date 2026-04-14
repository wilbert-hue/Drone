'use client'

import React from 'react'
import { Accordion, AccordionItem } from '@/components/ui/Accordion'
import { Proposition1Table } from '@/components/charts/Proposition1Table'
import { Proposition2Table } from '@/components/charts/Proposition2Table'
import { Proposition3Table } from '@/components/charts/Proposition3Table'

export function PropositionTablesAccordion() {
  return (
    <div className="w-full">
      <h2 className="text-xl font-bold text-black mb-6">Customer Proposition Tables</h2>
      
      <Accordion>
        <AccordionItem title="Proposition 1 - Basic" defaultOpen={true}>
          <Proposition1Table />
        </AccordionItem>
        
        <AccordionItem title="Proposition 2 - Advance">
          <Proposition2Table />
        </AccordionItem>
        
        <AccordionItem title="Proposition 3 - Premium">
          <Proposition3Table />
        </AccordionItem>
      </Accordion>
    </div>
  )
}
