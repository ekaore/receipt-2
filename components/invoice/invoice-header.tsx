import Image from 'next/image'

export function InvoiceHeader() {
  return (
    <header style={{ marginBottom: 32 }}>
      {/* Top bar: logo + document title */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: 24, borderBottom: '2px solid #171717' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Image
            src="/artel-mik-logo.png"
            alt="Артель МИК"
            width={120}
            height={48}
            style={{ height: 48, width: 'auto', objectFit: 'contain' }}
          />
          <div>
            <p style={{ fontSize: 14, fontWeight: 700, color: '#171717', letterSpacing: '-0.025em', lineHeight: 1 }}>
              {'Артель "МИК"'}
            </p>
            <p style={{ fontSize: 10, color: '#737373', marginTop: 4 }}>
              Таганрог, ул. Большая Бульварная, 11
            </p>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <h1 style={{ fontSize: 20, fontWeight: 700, color: '#171717', textTransform: 'uppercase', letterSpacing: '-0.025em' }}>
            Квитанция на оплату
          </h1>
          <p style={{ fontSize: 10, color: '#737373', marginTop: 2, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            № СЧ-2026-00003 от 19 декабря 2025 г
          </p>
        </div>
      </div>

      {/* Metadata grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24, marginTop: 24, paddingTop: 24, borderTop: '1px solid #e5e5e5' }}>
        <div>
          <p style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#737373', fontWeight: 500 }}>
            Номер счёта
          </p>
          <p style={{ fontSize: 14, fontWeight: 600, color: '#171717', marginTop: 4 }}>СЧ-2026-00003</p>
        </div>
        <div>
          <p style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#737373', fontWeight: 500 }}>
            Дата формирования
          </p>
          <p style={{ fontSize: 14, color: '#171717', marginTop: 4 }}>19 декабря 2025 г.</p>
        </div>
        <div>
          <p style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#737373', fontWeight: 500 }}>
            Срок оплаты
          </p>
          <p style={{ fontSize: 14, fontWeight: 600, color: '#171717', marginTop: 4 }}>до 19.02.2026</p>
        </div>
        <div>
          <p style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#737373', fontWeight: 500 }}>
            Договор
          </p>
          <p style={{ fontSize: 14, fontWeight: 600, color: '#171717', marginTop: 4 }}>{'№ 115511'}</p>
        </div>
      </div>
    </header>
  )
}
