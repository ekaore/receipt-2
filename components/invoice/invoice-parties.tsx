const labelStyle: React.CSSProperties = { color: '#737373', flexShrink: 0, width: 80, fontSize: 12 }
const valueStyle: React.CSSProperties = { color: '#171717', fontWeight: 500, fontSize: 12 }
const rowStyle: React.CSSProperties = { display: 'flex', gap: 8, marginBottom: 2 }
const cardStyle: React.CSSProperties = {
  border: '1px solid #e5e5e5',
  borderRadius: 8,
  padding: 20,
  backgroundColor: '#fafafa',
}
const headingStyle: React.CSSProperties = {
  fontSize: 10,
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  color: '#737373',
  fontWeight: 600,
  marginBottom: 16,
  paddingBottom: 8,
  borderBottom: '1px solid #e5e5e5',
}

export function InvoiceParties() {
  return (
    <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, marginBottom: 32 }}>
      {/* Получатель */}
      <div style={cardStyle}>
        <h2 style={headingStyle}>Получатель</h2>
        <div>
          <p style={{ fontSize: 14, fontWeight: 600, color: '#171717', marginBottom: 8 }}>{'Артель "МИК"'}</p>
          <p style={{ fontSize: 12, color: '#737373', marginBottom: 12 }}>Таганрог, ул. Большая Бульварная, 11</p>
          <div style={{ paddingTop: 8, borderTop: '1px solid #e5e5e5' }}>
            <div style={rowStyle}>
              <span style={labelStyle}>ИНН / КПП:</span>
              <span style={{ ...valueStyle, fontVariantNumeric: 'tabular-nums' }}>6154168572 / 615401001</span>
            </div>
            <div style={rowStyle}>
              <span style={labelStyle}>Р/с:</span>
              <span style={{ ...valueStyle, fontVariantNumeric: 'tabular-nums' }}>40702810610002027590</span>
            </div>
            <div style={rowStyle}>
              <span style={labelStyle}>Банк:</span>
              <span style={valueStyle}>{'АО "ТБанк"'}</span>
            </div>
            <div style={rowStyle}>
              <span style={labelStyle}>БИК:</span>
              <span style={{ ...valueStyle, fontVariantNumeric: 'tabular-nums' }}>044525974</span>
            </div>
          </div>
        </div>
      </div>

      {/* Плательщик */}
      <div style={cardStyle}>
        <h2 style={headingStyle}>Плательщик</h2>
        <div>
          <p style={{ fontSize: 14, fontWeight: 600, color: '#171717', marginBottom: 12 }}>Орехова Екатерина Витальевна</p>
          <div style={{ paddingTop: 8, borderTop: '1px solid #e5e5e5' }}>
            <div style={rowStyle}>
              <span style={labelStyle}>Договор:</span>
              <span style={valueStyle}>{'№ 115511'}</span>
            </div>
            <div style={rowStyle}>
              <span style={labelStyle}>Тел:</span>
              <span style={{ ...valueStyle, fontVariantNumeric: 'tabular-nums' }}>+7 (952) 606-16-71</span>
            </div>
            <div style={rowStyle}>
              <span style={labelStyle}>Email:</span>
              <span style={valueStyle}>ecaterina.orehova@yandex.ru</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
