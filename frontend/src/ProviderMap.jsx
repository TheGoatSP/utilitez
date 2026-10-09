import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { useEffect } from 'react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icons in React-Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom icons for different utility types
const createCustomIcon = (color) => {
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="background: ${color}; width: 30px; height: 30px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 8px rgba(0,0,0,0.3); display: flex; align-items: center; justify-content: center; font-size: 16px;">⚡</div>`,
    iconSize: [30, 30],
    iconAnchor: [15, 15],
  });
};

// State coordinates
const STATE_COORDS = {
  DE: { lat: 39.0, lng: -75.5, zoom: 8 },
  MD: { lat: 39.0, lng: -76.8, zoom: 7 },
  PA: { lat: 40.8, lng: -77.8, zoom: 7 }
};

// Provider locations (approximate headquarters)
const PROVIDER_LOCATIONS = {
  delmarva: { lat: 39.7, lng: -75.6, color: '#667eea' },
  artesian: { lat: 39.74, lng: -75.55, color: '#4299e1' },
  pepco: { lat: 38.9, lng: -77.0, color: '#667eea' },
  bge: { lat: 39.3, lng: -76.6, color: '#f59e0b' },
  wssc: { lat: 39.0, lng: -76.95, color: '#4299e1' },
  peco: { lat: 40.0, lng: -75.2, color: '#667eea' },
  'pa-american-water': { lat: 40.25, lng: -76.88, color: '#4299e1' }
};

function MapUpdater({ center, zoom }) {
  const map = useMap();
  
  useEffect(() => {
    map.setView(center, zoom, { animate: true, duration: 1 });
  }, [center, zoom, map]);
  
  return null;
}

export default function ProviderMap({ stateCode, providers }) {
  const { lat, lng, zoom } = STATE_COORDS[stateCode] || STATE_COORDS.DE;

  return (
    <div style={{ position: 'relative', height: '400px', borderRadius: 12, overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
      <MapContainer
        center={[lat, lng]}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapUpdater center={[lat, lng]} zoom={zoom} />
        
        {providers.map((provider) => {
          const location = PROVIDER_LOCATIONS[provider.id];
          if (!location) return null;
          
          return (
            <Marker
              key={provider.id}
              position={[location.lat, location.lng]}
              icon={createCustomIcon(location.color)}
            >
              <Popup>
                <div style={{ padding: '8px', minWidth: '150px' }}>
                  <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4, color: '#111827' }}>
                    {provider.name}
                  </div>
                  <div style={{ fontSize: 12, color: '#6b7280', marginBottom: 8 }}>
                    {provider.type}
                  </div>
                  <a
                    href={provider.website}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      color: '#667eea',
                      fontSize: 12,
                      fontWeight: 600,
                      textDecoration: 'none'
                    }}
                  >
                    Visit Website →
                  </a>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
      
      <div style={{
        position: 'absolute',
        bottom: 16,
        left: 16,
        background: 'white',
        padding: '8px 16px',
        borderRadius: 8,
        boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
        fontSize: 14,
        fontWeight: 600,
        color: '#374151',
        zIndex: 1000
      }}>
        📍 {providers.length} provider{providers.length !== 1 ? 's' : ''} in {stateCode}
      </div>
    </div>
  );
}
