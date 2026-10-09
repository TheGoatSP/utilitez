export default function ProviderDetailsModal({ provider, onClose }) {
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0, 0, 0, 0.6)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        padding: 24
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'white',
          borderRadius: 20,
          maxWidth: 600,
          width: '100%',
          maxHeight: '90vh',
          overflow: 'auto',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.4)',
          position: 'relative'
        }}
      >
        {/* Header with gradient */}
        <div style={{
          background: 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 50%, #06B6D4 100%)',
          padding: 32,
          borderRadius: '20px 20px 0 0',
          position: 'relative'
        }}>
          <button
            onClick={onClose}
            style={{
              position: 'absolute',
              top: 16,
              right: 16,
              background: 'rgba(255, 255, 255, 0.2)',
              border: 'none',
              color: 'white',
              fontSize: 24,
              width: 40,
              height: 40,
              borderRadius: '50%',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'all 0.2s'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)';
            }}
          >
            ×
          </button>

          {provider.badge && (
            <div style={{
              display: 'inline-block',
              background: 'linear-gradient(135deg, #F59E0B 0%, #F97316 100%)',
              color: 'white',
              padding: '6px 16px',
              borderRadius: 20,
              fontSize: 12,
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              marginBottom: 16,
              boxShadow: '0 4px 12px rgba(245, 158, 11, 0.4)'
            }}>
              ⭐ {provider.badge}
            </div>
          )}

          <h2 style={{ fontSize: 32, fontWeight: 900, color: 'white', marginBottom: 12, letterSpacing: '-1px' }}>
            {provider.name}
          </h2>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
            <span style={{ fontSize: 20 }}>
              {provider.type.includes("Electric") && "⚡"}
              {provider.type.includes("Gas") && "🔥"}
              {provider.type.includes("Water") && "💧"}
              {provider.type.includes("Cable") && "📺"}
              {provider.type.includes("Internet") && "🌐"}
            </span>
            <span style={{ color: 'rgba(255,255,255,0.95)', fontSize: 16, fontWeight: 600 }}>{provider.type}</span>
            <span style={{
              background: 'rgba(255,255,255,0.2)',
              color: 'white',
              padding: '4px 12px',
              borderRadius: 8,
              fontSize: 12,
              fontWeight: 700
            }}>
              {provider.state}
            </span>
            {provider.city && (
              <span style={{ color: 'rgba(255,255,255,0.9)', fontSize: 14, fontWeight: 500 }}>
                📍 {provider.city}
              </span>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ display: 'flex', gap: 2 }}>
              {[...Array(5)].map((_, i) => (
                <span key={i} style={{ color: i < Math.floor(provider.rating) ? '#F59E0B' : 'rgba(255,255,255,0.3)', fontSize: 20 }}>
                  ★
                </span>
              ))}
            </div>
            <span style={{ fontSize: 16, fontWeight: 700, color: 'white' }}>
              {provider.rating}
            </span>
            <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.8)' }}>
              ({provider.reviews.toLocaleString()} reviews)
            </span>
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: 32 }}>
          {/* Pricing */}
          <div style={{
            background: 'linear-gradient(135deg, #F9FAFB 0%, #F3F4F6 100%)',
            padding: 24,
            borderRadius: 16,
            marginBottom: 24,
            textAlign: 'center'
          }}>
            <div style={{ fontSize: 48, fontWeight: 900, color: '#0F172A', lineHeight: 1 }}>
              ${provider.monthlyPrice}
              <span style={{ fontSize: 20, fontWeight: 600, color: '#6b7280' }}>/mo</span>
            </div>
            {provider.setupFee > 0 && (
              <div style={{ fontSize: 14, color: '#9ca3af', marginTop: 8 }}>
                +${provider.setupFee} setup fee
              </div>
            )}
            {provider.savings && (
              <div style={{
                marginTop: 12,
                padding: '8px 16px',
                background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                color: 'white',
                borderRadius: 10,
                fontSize: 14,
                fontWeight: 700,
                display: 'inline-block'
              }}>
                💰 {provider.savings}
              </div>
            )}
          </div>

          {/* Contract */}
          <div style={{ marginBottom: 24 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 8 }}>
              Contract Length
            </h3>
            <div style={{ fontSize: 18, fontWeight: 700, color: '#374151' }}>{provider.contractLength}</div>
          </div>

          {/* Features */}
          <div style={{ marginBottom: 32 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: '#6b7280', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 16 }}>
              Features & Benefits
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {provider.features.map((feature, idx) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'white',
                    fontSize: 18,
                    fontWeight: 700,
                    flexShrink: 0
                  }}>
                    ✓
                  </div>
                  <span style={{ fontSize: 16, color: '#374151', fontWeight: 500 }}>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <a
            href={provider.website}
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'block',
              width: '100%',
              padding: '18px 32px',
              background: 'linear-gradient(135deg, #F59E0B 0%, #F97316 100%)',
              color: 'white',
              border: 'none',
              borderRadius: 12,
              fontSize: 16,
              fontWeight: 800,
              cursor: 'pointer',
              transition: 'all 0.3s',
              textTransform: 'uppercase',
              letterSpacing: '1px',
              textDecoration: 'none',
              textAlign: 'center',
              boxShadow: '0 8px 16px rgba(245, 158, 11, 0.4)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 12px 24px rgba(245, 158, 11, 0.6)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 8px 16px rgba(245, 158, 11, 0.4)';
            }}
          >
            Sign Up Now →
          </a>
        </div>
      </div>
    </div>
  );
}
