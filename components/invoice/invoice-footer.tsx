export function InvoiceFooter() {
  return (
    <footer style={{ marginTop: 'auto', paddingTop: 32 }}>
      {/* Warning */}
      <div style={{ border: '1px solid #e5e5e5', borderRadius: 8, backgroundColor: '#fafafa', padding: '16px 20px', marginBottom: 24 }}>
        <p style={{ fontSize: 12, color: '#171717', lineHeight: 1.6 }}>
          При отсутствии оплаты до <span style={{ fontWeight: 600 }}>19.02.2026</span> доступ к услугам может быть ограничен.
        </p>
      </div>

      <div style={{ borderTop: '1px solid #e5e5e5', paddingTop: 24 }}>
        <div style={{ fontSize: 10, color: '#737373' }}>
          <p style={{ fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>Примечания</p>
          <p style={{ lineHeight: 1.6 }}>
            Оплата производится на основании заключённого договора об оказании услуг связи.
            В случае вопросов обращайтесь по контактным данным, указанным ниже.
          </p>
        </div>
      </div>

      <div style={{ marginTop: 24, paddingTop: 16, borderTop: '1px solid #e5e5e5', textAlign: 'center' }}>
        <p style={{ fontSize: 9, color: '#737373', letterSpacing: '0.05em' }}>
          {'АРТЕЛЬ "МИК" — Таганрог, Россия — info@artelmik.com'}
        </p>
        <p style={{ fontSize: 9, color: '#737373', marginTop: 2 }}>
          Страница 1 из 1 &middot; Сформировано 17 февраля 2026 г.
        </p>
      </div>
    </footer>
  )
}
