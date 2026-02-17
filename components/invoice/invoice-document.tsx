import { InvoiceHeader } from "./invoice-header"
import { InvoiceParties } from "./invoice-parties"
import { InvoiceTable } from "./invoice-table"
import { InvoicePayment } from "./invoice-payment"
import { InvoiceFooter } from "./invoice-footer"

export function InvoiceDocument() {
  return (
    <div
      className="bg-white text-black flex flex-col print:shadow-none print:border-0"
      style={{
        width: '210mm',
        minHeight: '297mm',
        padding: '22mm 25mm',
        border: '1px solid #e5e5e5',
        boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      <InvoiceHeader />
      <InvoiceParties />
      <InvoiceTable />
      <InvoicePayment />
      <InvoiceFooter />
    </div>
  )
}
