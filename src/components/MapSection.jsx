import React from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';

// تصفية أخطاء الأيقونات عبر الروابط المباشرة لـ Cloudflare لضمان ظهور الماركر الأزرق
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cloudflare.com',
  iconUrl: 'https://cloudflare.com',
  shadowUrl: 'https://cloudflare.com',
});

const MapSection = ({ clickedCoords, setClickedCoords }) => {
  
  const MapInteractionMode = () => {
    useMapEvents({
      click(e) {
        setClickedCoords([e.latlng.lng, e.latlng.lat]);
      },
    });
    // رسم الماركر بترتيب خط العرض ثم خط الطول المتوافق مع Leaflet UI
    return clickedCoords ? <Marker position={[clickedCoords[1], clickedCoords[0]]} /> : null;
  };

  return (
    // حقن استايل صريح ومباشر لضمان ظهور بوكس الخريطة بحواف نظيفة
    <div style={{ height: '320px', width: '100%', borderRadius: '12px', overflow: 'hidden', border: '1px solid #e2e8f0', relative: 'relative', zIndex: 10 }}>
      <MapContainer center={[30.565, 30.932]} zoom={11} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap'
        />
        <MapInteractionMode />
      </MapContainer>
    </div>
  );
};

export default MapSection;
