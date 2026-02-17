import { InvoiceDocument } from "@/components/invoice/invoice-document"

export default function InvoicePage() {
  return (
    <main className="min-h-screen bg-muted/30 flex items-start justify-center py-10 print:bg-background print:py-0">
      <InvoiceDocument />
    </main>
  )
}
