export default function ComparisonView({ providers, onSelect }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
      {providers.map((provider) => (
        <div
          key={provider.id}
          style={{
            background: 'white',
            borderRadius: 16,
            border: '3px solid #E5E7EB',
            padding: 24,
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            position: 'relative',
            transition: 'all 0.3s',
            boxShadow: '0 4px 6px rgba(0,0,0,0.05)'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-4px)';
            e.currentTarget.style.boxShadow = '0 12px 24px rgba(79, 70, 229, 0.15)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.05)';
          }}
        >
          {/* Badge */}
          {provider.badge && (
            <div style={{
              position: 'absolute',
              top: -12,
              left: 24,
              background: 'linear-gradient(135deg, #F59E0B 0%, #F97316 100%)',
              color: 'white',
              padding: '6px 16px',
              borderRadius: 20,
              fontSize: 12,
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              boxShadow: '0 4px 12px rgba(245, 158, 11, 0.4)'
            }}>
              ⭐ {provider.badge}
            </div>
          )}

          {/* Header Row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16, marginTop: provider.badge ? 12 : 0 }}>
            <div style={{ flex: '1 1 300px' }}>
              <h3 style={{ fontSize: 24, fontWeight: 900, color: '#0F172A', marginBottom: 8, letterSpacing: '-0.5px' }}>
                {provider.name}
              </h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                <span style={{ fontSize: 16 }}>
                  {provider.type.includes("Electric") && "⚡"}
                  {provider.type.includes("Gas") && "🔥"}
                  {provider.type.includes("Water") && "💧"}
                  {provider.type.includes("Cable") && "📺"}
                  {provider.type.includes("Internet") && "🌐"}
                </span>
                <span style={{ color: '#6b7280', fontSize: 14, fontWeight: 600 }}>{provider.type}</span>
                <span style={{ 
                  background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)',
                  color: 'white',
                  padding: '4px 12px',
                  borderRadius: 8,
                  fontSize: 12,
                  fontWeight: 700
                }}>
                  {provider.state}
                </span>
                {provider.city && (
                  <span style={{ color: '#9ca3af', fontSize: 13, fontWeight: 500 }}>
                    📍 {provider.city}
                  </span>
                )}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ display: 'flex', gap: 2 }}>
                  {[...Array(5)].map((_, i) => (
                    <span key={i} style={{ color: i < Math.floor(provider.rating) ? '#F59E0B' : '#D1D5DB', fontSize: 18 }}>
                      ★
                    </span>
                  ))}
                </div>
                <span style={{ fontSize: 14, fontWeight: 700, color: '#374151' }}>
                  {provider.rating}
                </span>
                <span style={{ fontSize: 13, color: '#9ca3af' }}>
                  ({provider.reviews.toLocaleString()} reviews)
                </span>
              </div>
            </div>

            {/* Pricing */}
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 36, fontWeight: 900, color: '#0F172A', lineHeight: 1 }}>
                ${provider.monthlyPrice}
                <span style={{ fontSize: 16, fontWeight: 600, color: '#6b7280' }}>/mo</span>
              </div>
              {provider.setupFee > 0 && (
                <div style={{ fontSize: 13, color: '#9ca3af', marginTop: 4 }}>
                  +${provider.setupFee} setup fee
                </div>
              )}
              {provider.savings && (
                <div style={{
                  marginTop: 8,
                  padding: '6px 12px',
                  background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                  color: 'white',
                  borderRadius: 8,
                  fontSize: 13,
                  fontWeight: 700
                }}>
                  💰 {provider.savings}
                </div>
              )}
            </div>
          </div>

          {/* Features Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 12,
            padding: 20,
            background: 'linear-gradient(135deg, #F9FAFB 0%, #F3F4F6 100%)',
            borderRadius: 12
          }}>
            {provider.features.map((feature, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ color: '#10B981', fontSize: 16 }}>✓</span>
                <span style={{ fontSize: 14, color: '#374151', fontWeight: 500 }}>{feature}</span>
              </div>
            ))}
          </div>

          {/* Contract & Actions */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div style={{ fontSize: 13, color: '#6b7280', marginBottom: 4 }}>Contract Length</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#374151' }}>{provider.contractLength}</div>
            </div>

            <div style={{ display: 'flex', gap: 12 }}>
              <button
                onClick={() => onSelect(provider)}
                style={{
                  padding: '12px 24px',
                  background: 'white',
                  color: '#4F46E5',
                  border: '2px solid #4F46E5',
                  borderRadius: 10,
                  fontSize: 14,
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#F3F4F6';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'white';
                }}
              >
                View Details
              </button>
              <a
                href={provider.website}
                target="_blank"
                rel="noreferrer"
                style={{
                  padding: '12px 32px',
                  background: 'linear-gradient(135deg, #F59E0B 0%, #F97316 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: 10,
                  fontSize: 14,
                  fontWeight: 700,
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  boxShadow: '0 4px 12px rgba(245, 158, 11, 0.3)'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'scale(1.05)';
                  e.currentTarget.style.boxShadow = '0 6px 16px rgba(245, 158, 11, 0.5)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(245, 158, 11, 0.3)';
                }}
              >
                Select Plan →
              </a>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
