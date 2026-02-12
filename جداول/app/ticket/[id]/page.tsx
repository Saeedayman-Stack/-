import { EnhancedTicketChat } from '@/components/ticket/EnhancedTicketChat'

export default function TicketPage({ params }: { params: { id: string } }) {
  return <EnhancedTicketChat ticketId={params.id} />
}

