import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconAnchor: [12, 41],
  popupAnchor: [1, -34]
});
L.Marker.prototype.options.icon = DefaultIcon;

const allLocations = [
  {
    city: 'Manchester',
    address: 'Newton Street, Piccadilly Gardens, Manchester, M1 1HW',
    query: 'Newton+Street,+Piccadilly+Gardens,+Manchester,+M1+1HW',
    position: [53.4814, -2.2361] as [number, number]
  },
  {
    city: 'London',
    address: '68 Queen Victoria St, London, EC4N 4SJ',
    query: '68+Queen+Victoria+St,+London,+EC4N+4SJ',
    position: [51.5126, -0.0935] as [number, number]
  }
];

export default function LocationFinder() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredLocations, setFilteredLocations] = useState(allLocations);

  const handleSearch = () => {
    const term = searchTerm.toLowerCase();
    const filtered = allLocations.filter(loc => 
      loc.city.toLowerCase().includes(term) || 
      loc.address.toLowerCase().includes(term)
    );
    setFilteredLocations(filtered);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <section id="locations" className="py-32 md:py-48 bg-bg-light dark:bg-bg-dark text-text-main dark:text-white">
      <div className="max-w-[1600px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-xl"
          >
            <h2 className="font-display font-black text-6xl md:text-8xl uppercase tracking-tighter leading-[0.9] mb-8">
              Find a <br/>
              <span className="text-brand-orange">gofalafel</span>
            </h2>
            <p className="font-sans text-xl font-medium text-text-main/70 dark:text-white/70 mb-12 max-w-md">
              We're popping up everywhere. Find your nearest spot for fresh wraps and bowls.
            </p>

            <div className="relative max-w-md">
              <input 
                type="text" 
                placeholder="Enter postcode or city..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyDown={handleKeyDown}
                className="w-full bg-white dark:bg-bg-dark border-4 border-bg-dark dark:border-white rounded-full py-5 pl-8 pr-16 text-text-main dark:text-white font-bold text-lg focus:outline-none focus:border-brand-orange dark:focus:border-brand-orange transition-colors"
              />
              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-brand-orange text-white p-3 rounded-full hover:bg-brand-green transition-colors"
              >
                <MapPin size={24} />
              </motion.button>
            </div>

            <div className="mt-16 space-y-6">
              {filteredLocations.length > 0 ? (
                filteredLocations.map((loc, index) => (
                  <motion.div 
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    className="bg-white dark:bg-bg-dark/50 p-6 rounded-3xl border-4 border-transparent hover:border-brand-green dark:hover:border-brand-green transition-colors cursor-pointer group shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <h4 className="font-display font-black text-3xl uppercase tracking-tight mb-2 group-hover:text-brand-green dark:group-hover:text-brand-green transition-colors">{loc.city}</h4>
                      <p className="font-sans text-lg font-medium text-text-main/60 dark:text-white/60">{loc.address}</p>
                    </div>
                    <a 
                      href={`https://maps.google.com/?q=${loc.query}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="px-6 py-3 bg-brand-orange text-white rounded-full font-bold uppercase tracking-wide hover:bg-brand-green transition-colors whitespace-nowrap text-center"
                    >
                      Directions
                    </a>
                  </motion.div>
                ))
              ) : (
                <p className="font-sans text-lg font-medium text-text-main/60 dark:text-white/60">No locations found matching your search.</p>
              )}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="aspect-square lg:aspect-[4/5] bg-bg-dark rounded-[3rem] overflow-hidden relative border-8 border-brand-orange z-0"
          >
            <MapContainer 
              center={[52.5, -1.5]} 
              zoom={6} 
              scrollWheelZoom={false}
              style={{ width: '100%', height: '100%', zIndex: 0 }}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
              />
              {filteredLocations.map((loc, index) => (
                <Marker key={index} position={loc.position}>
                  <Popup>
                    <div className="text-center font-sans">
                      <strong className="text-brand-green font-display uppercase text-lg">{loc.city}</strong><br/>
                      <span className="text-sm text-text-main">{loc.address}</span>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
