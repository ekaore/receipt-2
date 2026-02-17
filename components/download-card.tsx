'use client'

import { useRef, useState } from 'react'
import { Download } from 'lucide-react'
import { InvoiceDocument } from './invoice/invoice-document'

const HEX_OVERRIDES = `
  :root, *, *::before, *::after {
    --background: #ffffff !important;
    --foreground: #171717 !important;
    --card: #ffffff !important;
    --card-foreground: #171717 !important;
    --popover: #ffffff !important;
    --popover-foreground: #171717 !important;
    --primary: #171717 !important;
    --primary-foreground: #fafafa !important;
    --secondary: #f5f5f5 !important;
    --secondary-foreground: #171717 !important;
    --muted: #f5f5f5 !important;
    --muted-foreground: #737373 !important;
    --accent: #f5f5f5 !important;
    --accent-foreground: #171717 !important;
    --destructive: #dc2626 !important;
    --destructive-foreground: #dc2626 !important;
    --border: #e5e5e5 !important;
    --input: #e5e5e5 !important;
    --ring: #a3a3a3 !important;
    --chart-1: #6366f1 !important;
    --chart-2: #22c55e !important;
    --chart-3: #3b82f6 !important;
    --chart-4: #eab308 !important;
    --chart-5: #f97316 !important;
    --sidebar: #fafafa !important;
    --sidebar-foreground: #171717 !important;
    --sidebar-primary: #171717 !important;
    --sidebar-primary-foreground: #fafafa !important;
    --sidebar-accent: #f5f5f5 !important;
    --sidebar-accent-foreground: #171717 !important;
    --sidebar-border: #e5e5e5 !important;
    --sidebar-ring: #a3a3a3 !important;
  }
`

export function DownloadCard() {
  const invoiceRef = useRef<HTMLDivElement>(null)
  const wrapperRef = useRef<HTMLDivElement>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleDownload = async () => {
    if (!invoiceRef.current || !wrapperRef.current) return
    setIsLoading(true)

    try {
      const wrapper = wrapperRef.current
      const element = invoiceRef.current

      wrapper.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:9999;display:flex;align-items:flex-start;justify-content:center;background:rgba(255,255,255,0.97);overflow:auto;padding:24px;left:0!important'

      await new Promise((r) => setTimeout(r, 200))

      const html2canvas = (await import('html2canvas-pro')).default
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        letterRendering: true,
        backgroundColor: '#ffffff',
        onclone: (clonedDoc: Document) => {
          const style = clonedDoc.createElement('style')
          style.textContent = HEX_OVERRIDES
          clonedDoc.head.appendChild(style)
        },
      })

      const jsPDF = (await import('jspdf')).default
      const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' })
      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = pdf.internal.pageSize.getHeight()

      const imgWidth = pdfWidth
      const imgHeight = (canvas.height * pdfWidth) / canvas.width
      const totalPages = Math.ceil(imgHeight / pdfHeight)

      for (let page = 0; page < totalPages; page++) {
        if (page > 0) pdf.addPage()

        const srcY = page * (pdfHeight / imgHeight) * canvas.height
        const srcH = Math.min((pdfHeight / imgHeight) * canvas.height, canvas.height - srcY)
        const destH = (srcH / canvas.height) * imgHeight

        const pageCanvas = document.createElement('canvas')
        pageCanvas.width = canvas.width
        pageCanvas.height = Math.round(srcH)
        const ctx = pageCanvas.getContext('2d')
        if (ctx) {
          ctx.fillStyle = '#ffffff'
          ctx.fillRect(0, 0, pageCanvas.width, pageCanvas.height)
          ctx.drawImage(canvas, 0, Math.round(srcY), canvas.width, Math.round(srcH), 0, 0, canvas.width, Math.round(srcH))
        }
        const pageData = pageCanvas.toDataURL('image/jpeg', 0.98)
        pdf.addImage(pageData, 'JPEG', 0, 0, imgWidth, destH)
      }

      // Add clickable link over "Перейти к оплате" button
      const linkEl = element.querySelector('[data-pdf-link]') as HTMLElement | null
      if (linkEl) {
        const linkUrl = linkEl.getAttribute('data-pdf-link') || ''
        const elRect = element.getBoundingClientRect()
        const linkRect = linkEl.getBoundingClientRect()

        const scaleX = pdfWidth / elRect.width
        const scaleY = imgHeight / elRect.height

        const linkX = (linkRect.left - elRect.left) * scaleX
        const linkY = (linkRect.top - elRect.top) * scaleY
        const linkW = linkRect.width * scaleX
        const linkH = linkRect.height * scaleY

        // Find which page the link is on
        const linkPage = Math.floor(linkY / pdfHeight)
        const linkYOnPage = linkY - linkPage * pdfHeight

        pdf.setPage(linkPage + 1)
        pdf.link(linkX, linkYOnPage, linkW, linkH, { url: linkUrl })
      }

      pdf.save('квитанция-на-оплату.pdf')
    } catch (error) {
      console.error('PDF generation failed:', error)
    } finally {
      if (wrapperRef.current) {
        wrapperRef.current.style.cssText = ''
      }
      setIsLoading(false)
    }
  }

  return (
    <>
      <div
        className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg"
        style={{ boxShadow: '0 4px 24px rgba(0, 0, 0, 0.08)' }}
      >
        <h1 className="text-xl font-bold text-gray-900 mb-3 text-center">
          Квитанция на оплату
        </h1>
        <p className="text-sm text-gray-500 text-center mb-6 leading-relaxed">
          Нажмите на кнопку ниже, чтобы скачать документ по операции в формате PDF
        </p>
        <button
          onClick={handleDownload}
          disabled={isLoading}
          className="w-full flex items-center justify-center gap-3 py-3.5 px-6 rounded-xl text-white font-semibold text-sm uppercase tracking-wide transition-all hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
          style={{
            background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
            boxShadow: '0 4px 14px rgba(59, 130, 246, 0.4)',
          }}
        >
          <Download className="w-5 h-5 shrink-0" strokeWidth={2.5} />
          {isLoading ? 'Подготовка PDF...' : 'Скачать документ по операции PDF'}
        </button>
      </div>

      <div
        ref={wrapperRef}
        className="fixed left-[-9999px] top-0 print:hidden"
        aria-hidden
      >
        <div ref={invoiceRef}>
          <InvoiceDocument />
        </div>
      </div>
    </>
  )
}
