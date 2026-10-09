import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// State center coordinates
const STATE_COORDS = {
  DE: [39.0, -75.5],
  MD: [39.0, -76.8],
  PA: [40.8, -77.8]
};

// Provider locations (approximate)
const PROVIDER_LOCATIONS = {
  delmarva: [39.0, -75.5],
  artesian: [39.1, -75.6],
  pepco: [38.9, -76.9],
  bge: [39.3, -76.6],
  wssc: [39.0, -77.0],
  peco: [40.0, -75.2],
  'pa-american-water': [40.3, -76.9]
};

export default function ProviderMap({ providers, selectedState }) {
  const center = STATE_COORDS[selectedState] || [39.5, -76.0];
  
  // Custom marker icon with gradient colors
  const customIcon = new L.Icon({
    iconUrl: 'data:image/svg+xml;base64,' + btoa(`
      <svg xmlns="http://www.w3.org/2000/svg" width="32" height="42" viewBox="0 0 32 42">
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:#F59E0B;stop-opacity:1" />
            <stop offset="100%" style="stop-color:#F97316;stop-opacity:1" />
          </linearGradient>
        </defs>
        <path d="M16 0C7.2 0 0 7.2 0 16c0 13 16 26 16 26s16-13 16-26c0-8.8-7.2-16-16-16z" fill="url(#grad)"/>
        <circle cx="16" cy="16" r="6" fill="white"/>
      </svg>
    `),
    iconSize: [32, 42],
    iconAnchor: [16, 42],
    popupAnchor: [0, -42]
  });

  return (
    <div style={{ 
      width: '100%', 
      height: '100%',
      borderRadius: 16,
      overflow: 'hidden',
      boxShadow: '0 8px 16px rgba(0,0,0,0.2)',
      border: '3px solid rgba(245, 158, 11, 0.3)'
    }}>
      <MapContainer
        center={center}
        zoom={8}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={false}
        dragging={true}
        touchZoom={true}
        zoomControl={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {providers.map((provider) => {
          const coords = PROVIDER_LOCATIONS[provider.id];
          if (!coords) return null;
          
          return (
            <Marker key={provider.id} position={coords} icon={customIcon}>
              <Popup>
                <div style={{ padding: 8 }}>
                  <div style={{ 
                    fontSize: 16, 
                    fontWeight: 700, 
                    color: '#0F172A',
                    marginBottom: 6
                  }}>
                    {provider.name}
                  </div>
                  <div style={{ fontSize: 13, color: '#6b7280', marginBottom: 8 }}>
                    {provider.type}
                  </div>
                  <a 
                    href={provider.website} 
                    target="_blank" 
                    rel="noreferrer"
                    style={{
                      display: 'inline-block',
                      padding: '6px 12px',
                      background: 'linear-gradient(135deg, #F59E0B 0%, #F97316 100%)',
                      color: 'white',
                      textDecoration: 'none',
                      borderRadius: 6,
                      fontSize: 12,
                      fontWeight: 600
                    }}
                  >
                    Visit →
                  </a>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
