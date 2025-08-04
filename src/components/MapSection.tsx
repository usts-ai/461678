import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Map, { Marker, NavigationControl, Popup, ViewStateChangeEvent } from 'react-map-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { FaMapMarkerAlt, FaHospital, FaShieldAlt, FaPhone } from 'react-icons/fa';

// Mock data pour les points d'intérêt sur la carte
const safetyPoints = [
  { id: 1, type: 'police', lat: 50.6326, lng: 5.5797, name: 'Police Centrale', description: 'Commissariat principal de Liège' },
  { id: 2, type: 'hospital', lat: 50.6412, lng: 5.5718, name: 'CHU de Liège', description: 'Centre hospitalier universitaire' },
  { id: 3, type: 'safezone', lat: 50.6462, lng: 5.5734, name: 'Zone sécurisée', description: 'Zone avec vidéosurveillance 24/7' },
  { id: 4, type: 'safezone', lat: 50.6392, lng: 5.5650, name: 'Point de vigilance', description: 'Zone patrouillée régulièrement' },
  { id: 5, type: 'emergency', lat: 50.6350, lng: 5.5690, name: 'Point d\'appel d\'urgence', description: 'Borne d\'appel SOS' },
];

const MapSection: React.FC = () => {
  const [viewState, setViewState] = useState({
    longitude: 5.5734,
    latitude: 50.6412,
    zoom: 13
  });
  
  const [selectedPoint, setSelectedPoint] = useState<(typeof safetyPoints)[0] | null>(null);

  const getMarkerColor = (type: string) => {
    switch(type) {
      case 'police': return 'text-blue-600';
      case 'hospital': return 'text-red-600';
      case 'safezone': return 'text-green-600';
      case 'emergency': return 'text-amber-600';
      default: return 'text-gray-600';
    }
  };

  const getMarkerIcon = (type: string) => {
    switch(type) {
      case 'police': return <FaShieldAlt className="text-2xl" />;
      case 'hospital': return <FaHospital className="text-2xl" />;
      case 'safezone': return <FaMapMarkerAlt className="text-2xl" />;
      case 'emergency': return <FaPhone className="text-2xl" />;
      default: return <FaMapMarkerAlt className="text-2xl" />;
    }
  };

  return (
    <motion.div
      className="w-full h-[500px] rounded-2xl overflow-hidden shadow-xl"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <Map
        {...viewState}
        onMove={(evt: ViewStateChangeEvent) => setViewState(evt.viewState)}
        mapStyle="mapbox://styles/mapbox/streets-v11"
        mapboxAccessToken="pk.eyJ1Ijoic2FmZXVyYmFuIiwiYSI6ImNsajdmZ2w0NzBndnAzZnFzeTFzYzl4ZDMifQ.YMUm19nwJ7gAdj522vP7WQ"
      >
        <NavigationControl position="bottom-right" />
        
        {/* User position */}
        <Marker latitude={50.6326} longitude={5.5797} anchor="bottom">
          <div className="relative">
            <div className="absolute -top-1 -left-1 w-6 h-6 bg-blue-500 rounded-full animate-ping opacity-75"></div>
            <motion.div 
              className="w-4 h-4 bg-blue-600 rounded-full border-2 border-white z-10 relative"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </Marker>
        
        {/* Safety points */}
        {safetyPoints.map(point => (
          <Marker 
            key={point.id} 
            latitude={point.lat} 
            longitude={point.lng}
            anchor="bottom"
            onClick={(e: React.MouseEvent<HTMLDivElement>) => {
              // This prevents the map from moving when a marker is clicked
              e.preventDefault();
              setSelectedPoint(point);
            }}
          >
            <div className={`${getMarkerColor(point.type)} hover:scale-125 transition-transform cursor-pointer`}>
              {getMarkerIcon(point.type)}
            </div>
          </Marker>
        ))}
        
        {/* Popup for selected point */}
        {selectedPoint && (
          <Popup
            latitude={selectedPoint.lat}
            longitude={selectedPoint.lng}
            anchor="bottom"
            onClose={() => setSelectedPoint(null)}
            closeButton={true}
            closeOnClick={false}
            className="rounded-lg"
          >
            <div className="p-2">
              <h3 className="font-bold text-indigo-900">{selectedPoint.name}</h3>
              <p className="text-sm text-gray-600">{selectedPoint.description}</p>
              <div className="mt-2 text-xs bg-blue-50 text-blue-800 rounded p-1 flex items-center">
                <FaShieldAlt className="mr-1" /> Point de sécurité vérifié
              </div>
            </div>
          </Popup>
        )}
      </Map>
      
      {/* Legend */}
      <div className="bg-white/90 backdrop-blur-sm absolute bottom-4 left-4 p-3 rounded-lg shadow-md z-10">
        <div className="text-sm font-medium mb-2">Légende</div>
        <div className="flex flex-wrap gap-2 text-xs">
          <div className="flex items-center">
            <span className="text-blue-600 mr-1"><FaShieldAlt /></span>
            <span>Police</span>
          </div>
          <div className="flex items-center">
            <span className="text-red-600 mr-1"><FaHospital /></span>
            <span>Hôpital</span>
          </div>
          <div className="flex items-center">
            <span className="text-green-600 mr-1"><FaMapMarkerAlt /></span>
            <span>Zone sûre</span>
          </div>
          <div className="flex items-center">
            <span className="text-amber-600 mr-1"><FaPhone /></span>
            <span>Urgence</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default MapSection;
