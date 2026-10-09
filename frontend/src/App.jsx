import { useEffect, useMemo, useState } from "react";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "./firebase";
import AuthModal from "./AuthModal";
import ProviderMap from "./components/ProviderMap";
import ComparisonView from "./components/ComparisonView";
import ProviderDetailsModal from "./components/ProviderDetailsModal";
import "./App.css";

const STATES = [
  { code: "DE", name: "Delaware" },
  { code: "MD", name: "Maryland" },
  { code: "PA", name: "Pennsylvania" }
];
const TYPES = [
  { value: "", label: "All Types", icon: "⚡" },
  { value: "Electric", label: "Electric", icon: "⚡" },
  { value: "Gas", label: "Gas", icon: "🔥" },
  { value: "Water", label: "Water", icon: "💧" },
  { value: "Electric/Gas", label: "Electric/Gas", icon: "⚡🔥" },
  { value: "Cable", label: "Cable/Internet", icon: "📺" },
  { value: "Internet", label: "Internet", icon: "🌐" }
];

export default function App() {
  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5050";

  const [user, setUser] = useState(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [stateCode, setStateCode] = useState("DE");
  const [type, setType] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [providers, setProviders] = useState([]);
  const [error, setError] = useState("");
  const [sortBy, setSortBy] = useState("price");
  const [viewMode, setViewMode] = useState("comparison"); // comparison or grid
  const [selectedProvider, setSelectedProvider] = useState(null);
  const [searchedZip, setSearchedZip] = useState(null);

  // Listen for auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const queryUrl = useMemo(() => {
    const u = new URL(`${apiUrl}/providers/search`);
    if (zipCode) {
      u.searchParams.set("zip", zipCode);
    } else {
      if (stateCode) u.searchParams.set("state", stateCode);
    }
    if (type) u.searchParams.set("type", type);
    return u.toString();
  }, [apiUrl, stateCode, type, zipCode]);

  async function fetchProviders() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(queryUrl);
      if (!res.ok) throw new Error(`API error: ${res.status}`);
      const data = await res.json();
      setProviders(data.providers || []);
      setSearchedZip(data.searchedZip || null);
    } catch (e) {
      setError(e?.message || "Something went wrong");
      setProviders([]);
      setSearchedZip(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProviders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function handleLogout() {
    try {
      await signOut(auth);
      setUser(null);
    } catch (err) {
      console.error("Logout error:", err);
    }
  }

  // Sort providers
  const sortedProviders = useMemo(() => {
    const sorted = [...providers];
    switch (sortBy) {
      case "price":
        return sorted.sort((a, b) => a.monthlyPrice - b.monthlyPrice);
      case "rating":
        return sorted.sort((a, b) => b.rating - a.rating);
      case "popular":
        return sorted.sort((a, b) => b.reviews - a.reviews);
      default:
        return sorted;
    }
  }, [providers, sortBy]);

  return (
    <div style={{ minHeight: "100vh", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(90deg, #0F172A 0%, #1E293B 100%)", borderBottom: "2px solid #F59E0B", padding: "20px 0", boxShadow: "0 4px 6px rgba(0,0,0,0.3)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ fontSize: 32, fontWeight: 800, background: "linear-gradient(135deg, #F59E0B 0%, #F97316 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>⚡ UTILITEZ</div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {user ? (
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <img
                  src={user.photoURL || "https://via.placeholder.com/40"}
                  alt={user.displayName}
                  style={{ width: 40, height: 40, borderRadius: "50%", border: "3px solid #F59E0B" }}
                />
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
                  <span style={{ fontSize: 14, fontWeight: 700, color: "white" }}>
                    {user.displayName || "User"}
                  </span>
                  <button
                    onClick={handleLogout}
                    style={{
                      background: "none",
                      border: "none",
                      color: "#F59E0B",
                      fontSize: 12,
                      cursor: "pointer",
                      padding: 0,
                      fontWeight: 600
                    }}
                  >
                    Sign out →
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setShowAuthModal(true)}
                style={{
                  padding: "12px 24px",
                  background: "linear-gradient(135deg, #F59E0B 0%, #F97316 100%)",
                  color: "white",
                  border: "none",
                  borderRadius: 10,
                  fontSize: 15,
                  fontWeight: 700,
                  cursor: "pointer",
                  transition: "all 0.3s",
                  boxShadow: "0 4px 12px rgba(245, 158, 11, 0.4)",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.05)";
                  e.currentTarget.style.boxShadow = "0 6px 20px rgba(245, 158, 11, 0.6)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "0 4px 12px rgba(245, 158, 11, 0.4)";
                }}
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Hero Search Section */}
      <div style={{ background: "linear-gradient(135deg, #4F46E5 0%, #7C3AED 50%, #06B6D4 100%)", padding: "64px 24px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 30% 50%, rgba(245, 158, 11, 0.2) 0%, transparent 50%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 800, margin: "0 auto", position: "relative" }}>
          <h1 style={{ color: "white", fontSize: 48, fontWeight: 900, marginBottom: 16, textAlign: "center", textShadow: "0 4px 12px rgba(0,0,0,0.3)", letterSpacing: "-1px" }}>
            Find Your Power Provider
          </h1>
          <p style={{ color: "rgba(255,255,255,0.95)", fontSize: 20, marginBottom: 40, textAlign: "center", fontWeight: 500 }}>
            Compare electricity, gas, and water providers with confidence
          </p>

          {/* Search Card */}
          <div style={{ background: "white", borderRadius: 20, padding: 32, boxShadow: "0 25px 50px -12px rgba(0,0,0,0.4)", border: "2px solid rgba(245, 158, 11, 0.3)" }}>
            {/* Zip Code Search - Prominent */}
            <div style={{ marginBottom: 24, textAlign: 'center' }}>
              <label style={{ display: "block", fontSize: 16, fontWeight: 700, color: "#0F172A", marginBottom: 12 }}>
                🔍 Search by Zip Code
              </label>
              <input
                type="text"
                placeholder="Enter your zip code (e.g., 19701)"
                value={zipCode}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, '').slice(0, 5);
                  setZipCode(value);
                  if (value.length === 0) {
                    setSearchedZip(null);
                  }
                }}
                maxLength="5"
                style={{
                  width: '100%',
                  maxWidth: 400,
                  padding: '16px 20px',
                  borderRadius: 12,
                  border: '3px solid #F59E0B',
                  fontSize: 18,
                  fontWeight: 600,
                  textAlign: 'center',
                  outline: 'none',
                  transition: 'all 0.2s'
                }}
                onFocus={(e) => e.currentTarget.style.borderColor = '#F97316'}
                onBlur={(e) => e.currentTarget.style.borderColor = '#F59E0B'}
              />
              {zipCode && (
                <button
                  onClick={() => {
                    setZipCode('');
                    setSearchedZip(null);
                  }}
                  style={{
                    marginTop: 8,
                    padding: '6px 12px',
                    background: 'transparent',
                    border: 'none',
                    color: '#6b7280',
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: 'pointer',
                    textDecoration: 'underline'
                  }}
                >
                  Clear zip code
                </button>
              )}
            </div>

            <div style={{ 
              textAlign: 'center', 
              margin: '20px 0',
              fontSize: 14,
              fontWeight: 700,
              color: '#6b7280',
              position: 'relative'
            }}>
              <div style={{ 
                position: 'absolute', 
                top: '50%', 
                left: 0, 
                right: 0, 
                height: 2, 
                background: '#E5E7EB',
                zIndex: 0
              }} />
              <span style={{ 
                background: 'white', 
                padding: '0 16px',
                position: 'relative',
                zIndex: 1
              }}>
                OR FILTER BY
              </span>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 16 }}>
              <div>
                <label style={{ display: "block", fontSize: 15, fontWeight: 700, color: "#0F172A", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  📍 State
                </label>
                <select 
                  value={stateCode} 
                  onChange={(e) => setStateCode(e.target.value)}
                  disabled={zipCode.length === 5}
                  style={{ 
                    width: "100%", 
                    padding: "14px 18px", 
                    borderRadius: 10, 
                    border: "3px solid #4F46E5", 
                    fontSize: 16,
                    fontWeight: 600,
                    cursor: "pointer",
                    outline: "none",
                    transition: "all 0.2s"
                  }}
                >
                  {STATES.map((s) => (
                    <option key={s.code} value={s.code}>{s.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: "block", fontSize: 15, fontWeight: 700, color: "#0F172A", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  ⚡ Utility Type
                </label>
                <select 
                  value={type} 
                  onChange={(e) => setType(e.target.value)} 
                  style={{ 
                    width: "100%", 
                    padding: "14px 18px", 
                    borderRadius: 10, 
                    border: "3px solid #06B6D4", 
                    fontSize: 16,
                    fontWeight: 600,
                    cursor: "pointer",
                    outline: "none",
                    transition: "all 0.2s"
                  }}
                >
                  {TYPES.map((t) => (
                    <option key={t.value} value={t.value}>{t.icon} {t.label}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              onClick={fetchProviders}
              disabled={loading}
              style={{ 
                width: "100%",
                padding: "18px 32px", 
                borderRadius: 12, 
                border: "none", 
                background: loading ? "#9ca3af" : "linear-gradient(135deg, #F59E0B 0%, #F97316 100%)", 
                color: "white", 
                fontSize: 18,
                fontWeight: 800,
                cursor: loading ? "not-allowed" : "pointer",
                transition: "all 0.3s",
                boxShadow: "0 8px 16px rgba(245, 158, 11, 0.4)",
                textTransform: "uppercase",
                letterSpacing: "1px"
              }}
              onMouseEnter={(e) => !loading && (e.currentTarget.style.transform = "translateY(-2px)", e.currentTarget.style.boxShadow = "0 12px 24px rgba(245, 158, 11, 0.6)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)", e.currentTarget.style.boxShadow = "0 8px 16px rgba(245, 158, 11, 0.4)")}
            >
              {loading ? "🔍 Searching..." : zipCode ? `🔍 Search Zip ${zipCode}` : "🔍 Search Providers"}
            </button>
          </div>
        </div>
      </div>

      {/* Results Section */}
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 24px" }}>
        {/* Zip Code Search Banner */}
        {searchedZip && (
          <div style={{
            marginBottom: 24,
            padding: 20,
            background: 'linear-gradient(135deg, #F59E0B 0%, #F97316 100%)',
            borderRadius: 16,
            color: 'white',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
            boxShadow: '0 8px 16px rgba(245, 158, 11, 0.3)'
          }}>
            <div>
              <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 4 }}>
                📍 Showing providers for zip code: {searchedZip}
              </div>
              <div style={{ fontSize: 14, opacity: 0.9 }}>
                Found {providers.length} provider{providers.length !== 1 ? 's' : ''} in your area
              </div>
            </div>
            <button
              onClick={() => {
                setZipCode('');
                setSearchedZip(null);
              }}
              style={{
                padding: '10px 20px',
                background: 'rgba(255,255,255,0.2)',
                border: '2px solid white',
                color: 'white',
                borderRadius: 10,
                fontSize: 14,
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'white';
                e.currentTarget.style.color = '#F59E0B';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(255,255,255,0.2)';
                e.currentTarget.style.color = 'white';
              }}
            >
              Clear Search
            </button>
          </div>
        )}

        {/* Map Section - Mobile Responsive */}
        {providers.length > 0 && (
          <div style={{ 
            marginBottom: 40,
            width: '100%'
          }}>
            <h3 style={{ 
              fontSize: 24, 
              fontWeight: 800, 
              color: '#0F172A', 
              marginBottom: 20,
              textTransform: 'uppercase',
              letterSpacing: '-0.5px'
            }}>
              📍 Provider Locations
            </h3>
            <div style={{ 
              width: '100%',
              height: 'min(500px, 70vh)', // Responsive height for mobile
              minHeight: '300px',
              borderRadius: 16,
              overflow: 'hidden'
            }}>
              <ProviderMap providers={providers} selectedState={stateCode} />
            </div>
          </div>
        )}

        {error && (
          <div style={{ 
            marginBottom: 24, 
            padding: 16, 
            background: "#fef2f2",
            border: "1px solid #fecaca", 
            borderRadius: 12, 
            color: "#991b1b",
            display: "flex",
            alignItems: "center",
            gap: 12
          }}>
            <span style={{ fontSize: 20 }}>⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {/* Sort and View Controls */}
        {providers.length > 0 && (
          <div style={{ 
            marginBottom: 32,
            padding: 20,
            background: 'white',
            borderRadius: 16,
            border: '3px solid #E5E7EB',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 16
          }}>
            <div>
              <h2 style={{ fontSize: 28, fontWeight: 900, color: '#0F172A', margin: '0 0 8px 0', textTransform: 'uppercase', letterSpacing: '-0.5px' }}>
                {sortedProviders.length} Provider{sortedProviders.length !== 1 ? 's' : ''} Found
              </h2>
              <p style={{ margin: 0, color: '#6b7280', fontSize: 14 }}>
                Compare plans and pricing
              </p>
            </div>

            <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  onClick={() => setViewMode('comparison')}
                  style={{
                    padding: '10px 18px',
                    background: viewMode === 'comparison' ? 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)' : 'white',
                    color: viewMode === 'comparison' ? 'white' : '#6b7280',
                    border: viewMode === 'comparison' ? 'none' : '2px solid #E5E7EB',
                    borderRadius: 10,
                    fontSize: 14,
                    fontWeight: 700,
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  📊 Compare
                </button>
                <button
                  onClick={() => setViewMode('grid')}
                  style={{
                    padding: '10px 18px',
                    background: viewMode === 'grid' ? 'linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)' : 'white',
                    color: viewMode === 'grid' ? 'white' : '#6b7280',
                    border: viewMode === 'grid' ? 'none' : '2px solid #E5E7EB',
                    borderRadius: 10,
                    fontSize: 14,
                    fontWeight: 700,
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  🔲 Grid
                </button>
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  padding: '10px 16px',
                  borderRadius: 10,
                  border: '2px solid #E5E7EB',
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: 'pointer',
                  background: 'white',
                  color: '#374151'
                }}
              >
                <option value="price">💰 Lowest Price</option>
                <option value="rating">⭐ Highest Rated</option>
                <option value="popular">🔥 Most Popular</option>
              </select>
            </div>
          </div>
        )}

        {/* Results */}
        {loading ? (
          <div style={{ textAlign: 'center', padding: 64 }}>
            <div style={{ fontSize: 64, marginBottom: 20 }}>⏳</div>
            <div style={{ color: '#6b7280', fontSize: 20, fontWeight: 600 }}>Finding best providers...</div>
          </div>
        ) : viewMode === 'comparison' && sortedProviders.length > 0 ? (
          <ComparisonView providers={sortedProviders} onSelect={setSelectedProvider} />
        ) : viewMode === 'grid' && sortedProviders.length > 0 ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 20 }}>
            {sortedProviders.map((p) => (
              <div 
                key={p.id} 
                style={{ 
                  background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
                  border: "3px solid transparent", 
                  backgroundImage: "linear-gradient(white, white), linear-gradient(135deg, #4F46E5 0%, #06B6D4 100%)",
                  backgroundOrigin: "border-box",
                  backgroundClip: "padding-box, border-box",
                  borderRadius: 16, 
                  padding: 24,
                  boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
                  transition: "all 0.3s",
                  cursor: "pointer",
                  position: "relative",
                  overflow: "hidden"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-8px)";
                  e.currentTarget.style.boxShadow = "0 20px 25px rgba(79, 70, 229, 0.3)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 4px 6px rgba(0,0,0,0.1)";
                }}
              >
                <div style={{ position: "absolute", top: 16, right: 16, background: "linear-gradient(135deg, #F59E0B 0%, #F97316 100%)", padding: "6px 16px", borderRadius: 20, fontSize: 13, fontWeight: 800, color: "white", boxShadow: "0 4px 8px rgba(245, 158, 11, 0.3)", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                  {p.state}
                </div>
                
                <div style={{ marginBottom: 20, paddingRight: 70 }}>
                  <div style={{ fontSize: 22, fontWeight: 800, color: "#0F172A", marginBottom: 10, letterSpacing: "-0.5px" }}>
                    {p.name}
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 18 }}>
                      {p.type.includes("Electric") && "⚡"}
                      {p.type.includes("Gas") && "🔥"}
                      {p.type.includes("Water") && "💧"}                    {p.type.includes("Cable") && "📺"}
                    {p.type.includes("Internet") && "🌐"}                    </span>
                    <span style={{ color: "#6b7280", fontSize: 14 }}>{p.type}</span>
                  </div>
                  {p.city && (
                    <div style={{ fontSize: 13, color: "#9ca3af", marginTop: 6 }}>
                      📍 {p.city}, {p.state}
                    </div>
                  )}
                </div>

                <a 
                  href={p.website} 
                  target="_blank" 
                  rel="noreferrer" 
                  style={{ 
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "12px 20px",
                    background: "linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)",
                    color: "white",
                    textDecoration: "none",
                    borderRadius: 10,
                    fontSize: 15,
                    fontWeight: 700,
                    transition: "all 0.3s",
                    boxShadow: "0 4px 12px rgba(79, 70, 229, 0.3)",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.05)";
                    e.currentTarget.style.boxShadow = "0 6px 16px rgba(79, 70, 229, 0.5)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                    e.currentTarget.style.boxShadow = "0 4px 12px rgba(79, 70, 229, 0.3)";
                  }}
                >
                  Visit Website
                  <span>→</span>
                </a>
              </div>
            ))}
          </div>
        ) : null}

        {!loading && sortedProviders.length === 0 && !error && (
          <div style={{ textAlign: "center", padding: 64, background: "white", borderRadius: 16, border: "3px solid #E5E7EB" }}>
            <div style={{ fontSize: 80, marginBottom: 20 }}>🔍</div>
            <h3 style={{ fontSize: 24, fontWeight: 800, color: "#0F172A", marginBottom: 12 }}>No providers found</h3>
            <p style={{ color: "#6b7280", fontSize: 16, fontWeight: 500 }}>Try adjusting your search filters</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{ background: "linear-gradient(90deg, #0F172A 0%, #1E293B 100%)", borderTop: "3px solid #F59E0B", padding: "32px 24px", marginTop: 64 }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center" }}>
          <p style={{ margin: "0 0 8px 0", fontSize: 18, fontWeight: 800, background: "linear-gradient(135deg, #F59E0B 0%, #F97316 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>UTILITEZ</p>
          <p style={{ margin: 0, color: "rgba(255,255,255,0.6)", fontSize: 13, fontWeight: 500 }}>Powered by innovation • API: {apiUrl}</p>
        </div>
      </div>

      {/* Provider Details Modal */}
      {selectedProvider && (
        <ProviderDetailsModal
          provider={selectedProvider}
          onClose={() => setSelectedProvider(null)}
        />
      )}

      {/* Auth Modal */}
      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onLoginSuccess={(user) => setUser(user)}
        />
      )}
    </div>
  );
}
