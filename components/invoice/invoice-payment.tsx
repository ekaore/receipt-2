import Image from 'next/image'
import Link from 'next/link'

const PAYMENT_URL = 'https://artelmik.ru/external-payment.html?contract=101533'

const colStyle: React.CSSProperties = { padding: 24 }
const colHeading: React.CSSProperties = { fontSize: 12, fontWeight: 600, color: '#171717', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.05em' }

export function InvoicePayment() {
  return (
    <section style={{ marginBottom: 32 }}>
      <h2 style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#737373', fontWeight: 600, marginBottom: 16 }}>
        Варианты оплаты
      </h2>
      <div style={{ border: '1px solid #e5e5e5', borderRadius: 8, overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr' }}>
          {/* QR Code */}
          <div style={{ ...colStyle, display: 'flex', flexDirection: 'column', alignItems: 'center', borderRight: '1px solid #e5e5e5' }}>
            <h3 style={{ ...colHeading, textAlign: 'center' }}>Оплата по QR-коду</h3>
            <div style={{ width: 96, height: 96, backgroundColor: '#fff', border: '1px solid #e5e5e5', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12, overflow: 'hidden' }}>
              <Image src="/qr-payment.png" alt="QR-код для оплаты" width={96} height={96} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
            </div>
            <p style={{ fontSize: 10, color: '#737373', textAlign: 'center', lineHeight: 1.6, marginTop: 4 }}>
              Отсканируйте камерой банковского приложения
            </p>
          </div>

          {/* Bank Transfer */}
          <div style={{ ...colStyle, borderRight: '1px solid #e5e5e5' }}>
            <h3 style={colHeading}>Банковский перевод</h3>
            <div style={{ fontSize: 11 }}>
              {[
                ['Получатель:', 'Артель "МИК"'],
                ['ИНН / КПП:', '6154168572 / 615401001'],
                ['Банк:', 'АО "ТБанк"'],
                ['БИК:', '044525974'],
                ['Р/с:', '40702810610002027590'],
              ].map(([label, value]) => (
                <div key={label} style={{ display: 'flex', gap: 8, marginBottom: 6 }}>
                  <span style={{ color: '#737373', flexShrink: 0, width: 80 }}>{label}</span>
                  <span style={{ color: '#171717', fontWeight: 500, wordBreak: 'break-all' }}>{value}</span>
                </div>
              ))}
              <div style={{ marginTop: 8, paddingTop: 8, borderTop: '1px solid #e5e5e5' }}>
                <div style={{ display: 'flex', gap: 8 }}>
                  <span style={{ color: '#737373', flexShrink: 0, width: 80 }}>Назначение:</span>
                  <span style={{ color: '#171717', fontWeight: 500, lineHeight: 1.4 }}>
                    {'Оплата по договору № 115511, счет СЧ-2026-00003'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Online Payment */}
          <div style={{ ...colStyle, display: 'flex', flexDirection: 'column' }}>
            <h3 style={colHeading}>Онлайн-оплата</h3>
            <p style={{ fontSize: 11, color: '#737373', lineHeight: 1.6, marginBottom: 16 }}>
              Оплатите счёт по защищённой ссылке через безопасный платёжный шлюз.
            </p>
            <div style={{ marginTop: 'auto' }}>
              <Link
                href={PAYMENT_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-pdf-link={PAYMENT_URL}
                style={{
                  display: 'block',
                  border: '1px solid #171717',
                  color: '#171717',
                  fontSize: 12,
                  fontWeight: 600,
                  padding: '10px 16px',
                  textAlign: 'center',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  textDecoration: 'none',
                  borderRadius: 4,
                }}
              >
                Перейти к оплате
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
