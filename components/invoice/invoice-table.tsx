interface ServiceGroup {
  address: string
  items: {
    description: string
    amount: number
  }[]
}

const serviceGroups: ServiceGroup[] = [
  {
    address: "г. Таганрог, ул. Ломоносова, д. 47",
    items: [
      { description: "Ежемесячная плата за аренду участка сети передачи данных (СПД) от клиента до порта доступа ЛС АМИК", amount: 399.0 },
      { description: 'Ежемесячный пакет "Режим работы порта доступа ЛС АМИК — Профиль ИНТЕРНЕТ ПЖ19"', amount: 300.0 },
    ],
  },
  {
    address: "г. Таганрог, пер. Каркасный, д. 9, кв. 16",
    items: [
      { description: "Ежемесячная плата за аренду участка сети передачи данных (СПД) от клиента до порта доступа ЛС АМИК", amount: 399.0 },
      { description: 'Ежемесячный пакет "Режим работы порта доступа ЛС АМИК — Профиль ИНТЕРНЕТ ПЖ19"', amount: 300.0 },
    ],
  },
  {
    address: "г. Таганрог, ул. 1-я Котельная, д. 45",
    items: [
      { description: "Пользование оборудованием ПЖ-19, за 1 месяц", amount: 0.0 },
      { description: "Видеонаблюдение 1, за 1 месяц", amount: 299.0 },
      { description: "Ежемесячная плата за аренду участка сети передачи данных (СПД) от клиента до порта доступа ЛС АМИК", amount: 399.0 },
      { description: 'Ежемесячный пакет "Режим работы порта доступа ЛС АМИК — Профиль ИНТЕРНЕТ ПЖ19"', amount: 300.0 },
    ],
  },
  {
    address: "г. Таганрог, пер. 14-й Новый, д. 74",
    items: [
      { description: "Пользование оборудованием ПЖ-19, за 1 месяц", amount: 0.0 },
      { description: "Ежемесячная плата за аренду участка сети передачи данных (СПД) от клиента до порта доступа ЛС АМИК", amount: 399.0 },
      { description: 'Ежемесячный пакет "Режим работы порта доступа ЛС АМИК — Профиль ИНТЕРНЕТ ПЖ19"', amount: 300.0 },
    ],
  },
]

function formatRub(amount: number) {
  return new Intl.NumberFormat("ru-RU", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(amount) + " \u20BD"
}

const thStyle: React.CSSProperties = { padding: '12px 16px', textAlign: 'left', fontWeight: 600, fontSize: 12, color: '#fafafa' }
const tdStyle: React.CSSProperties = { padding: '12px 16px', fontSize: 12, color: '#171717', borderBottom: '1px solid #e5e5e5', verticalAlign: 'top', lineHeight: 1.6 }

export function InvoiceTable() {
  const total = serviceGroups.reduce(
    (sum, group) => sum + group.items.reduce((s, item) => s + item.amount, 0), 0
  )

  let rowIndex = 0

  return (
    <section style={{ marginBottom: 32 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 16 }}>
        <h2 style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#737373', fontWeight: 600 }}>
          Состав услуг
        </h2>
        <p style={{ fontSize: 10, color: '#737373' }}>
          Период оплаты: <span style={{ fontWeight: 600, color: '#171717' }}>Февраль 2026</span>
        </p>
      </div>

      <table style={{ width: '100%', fontSize: 12, borderCollapse: 'collapse', borderRadius: 8, overflow: 'hidden' }}>
        <thead>
          <tr style={{ backgroundColor: '#171717' }}>
            <th style={{ ...thStyle, width: 40 }}>{'#'}</th>
            <th style={thStyle}>Адрес</th>
            <th style={thStyle}>Услуга / Описание</th>
            <th style={{ ...thStyle, textAlign: 'right', width: 110 }}>Сумма</th>
          </tr>
        </thead>
        <tbody>
          {serviceGroups.map((group) =>
            group.items.map((item, itemIdx) => {
              rowIndex++
              const bg = rowIndex % 2 === 0 ? '#f9f9f9' : '#ffffff'
              return (
                <tr key={`${group.address}-${itemIdx}`} style={{ backgroundColor: bg }}>
                  <td style={{ ...tdStyle, color: '#737373', fontVariantNumeric: 'tabular-nums' }}>{rowIndex}</td>
                  <td style={tdStyle}>
                    {itemIdx === 0 ? (
                      <span style={{ fontWeight: 500 }}>{group.address}</span>
                    ) : (
                      <span style={{ color: '#737373', fontStyle: 'italic' }}>{'—'}</span>
                    )}
                  </td>
                  <td style={tdStyle}>{item.description}</td>
                  <td style={{ ...tdStyle, textAlign: 'right', fontWeight: 500, fontVariantNumeric: 'tabular-nums', whiteSpace: 'nowrap' }}>
                    {formatRub(item.amount)}
                  </td>
                </tr>
              )
            })
          )}
        </tbody>
      </table>

      {/* Totals */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: 16 }}>
        <div style={{ width: 320, borderRadius: 8, overflow: 'hidden', border: '1px solid #e5e5e5' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 16px', fontSize: 12, borderBottom: '1px solid #e5e5e5', backgroundColor: '#f9f9f9' }}>
            <span style={{ color: '#737373' }}>Итого</span>
            <span style={{ color: '#171717', fontVariantNumeric: 'tabular-nums' }}>{formatRub(total)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 16px', fontSize: 12, borderBottom: '1px solid #e5e5e5' }}>
            <span style={{ color: '#737373' }}>НДС</span>
            <span style={{ color: '#171717' }}>не облагается</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '16px', backgroundColor: '#171717', color: '#fafafa', fontWeight: 700, fontSize: 14 }}>
            <span>К оплате</span>
            <span style={{ fontVariantNumeric: 'tabular-nums' }}>{formatRub(total)}</span>
          </div>
        </div>
      </div>
    </section>
  )
}
