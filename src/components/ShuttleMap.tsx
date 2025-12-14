import React from 'react';
import { MapContainer, TileLayer, Polyline, Marker, Tooltip, useMapEvents } from 'react-leaflet';
import { LatLngExpression, divIcon } from 'leaflet';
import { Stop, Shuttle } from '../types';

interface ShuttleMapProps {
  shuttles: Shuttle[];
  stops: Stop[];
  route: LatLngExpression[]; // Smooth interpolated route for display
  keyRoutePoints: LatLngExpression[]; // 8 draggable key points
  onKeyRoutePointsUpdate: (points: LatLngExpression[]) => void;
  lastUpdated: string;
  favoriteStop: Stop;
  nextShuttleEtaMinutes: number | null;
  className?: string;
}

// Component to handle map clicks when in edit mode
function MapClickHandler({ 
  isEditMode, 
  selectedPointIndex, 
  onMapClick 
}: { 
  isEditMode: boolean; 
  selectedPointIndex: number | null; 
  onMapClick: (lat: number, lng: number) => void;
}) {
  useMapEvents({
    click(e) {
      if (isEditMode && selectedPointIndex !== null) {
        onMapClick(e.latlng.lat, e.latlng.lng);
      }
    },
  });
  return null;
}

// Route point marker component (clickable when in edit mode)
function RoutePointMarker({ 
  position, 
  index, 
  isSelected,
  isEditMode,
  onClick 
}: { 
  position: LatLngExpression; 
  index: number; 
  isSelected: boolean;
  isEditMode: boolean;
  onClick: () => void;
}) {
  const icon = divIcon({
    className: 'custom-route-point',
    html: `<div style="
      width: ${isEditMode ? '36px' : '0px'};
      height: ${isEditMode ? '36px' : '0px'};
      background-color: ${isSelected ? '#ef4444' : '#3b82f6'};
      border: ${isSelected ? '5px' : '4px'} solid white;
      border-radius: 50%;
      box-shadow: 0 4px 12px rgba(0,0,0,0.6), 0 0 0 ${isSelected ? '8px' : '4px'} ${isSelected ? 'rgba(239, 68, 68, 0.3)' : 'rgba(22, 163, 74, 0.3)'};
      cursor: ${isEditMode ? 'pointer' : 'default'};
      transition: all 0.2s;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      font-size: 14px;
      color: white;
      text-shadow: 0 1px 2px rgba(0,0,0,0.5);
    ">${index + 1}</div>`,
    iconSize: isEditMode ? [36, 36] : [0, 0],
    iconAnchor: isEditMode ? [18, 18] : [0, 0],
  });

  return (
    <Marker
      position={position}
      icon={icon}
      eventHandlers={isEditMode ? {
        click: onClick,
      } : {}}
    >
      {isEditMode && (
        <Tooltip permanent direction="top" offset={[0, -20]}>
          <div className="text-sm font-bold">Route Point {index + 1}</div>
          <div className="text-xs text-slate-600">
            {isSelected ? '✓ Selected - Click map to move' : 'Click to select'}
          </div>
        </Tooltip>
      )}
    </Marker>
  );
}

// Create custom stop marker icon
function createStopIcon(order: number) {
  return divIcon({
    className: 'custom-stop-marker',
    html: `<div style="
      width: 32px;
      height: 32px;
      background-color: #3b82f6;
      border: 3px solid white;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      font-weight: bold;
      font-size: 14px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.3);
    ">${order}</div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  });
}

// Create custom bus marker icon
function createBusIcon() {
  return divIcon({
    className: 'custom-bus-marker',
    html: `<div style="
      width: 28px;
      height: 28px;
      background-color: white;
      border: 2px solid #3b82f6;
      border-radius: 6px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 6px rgba(0,0,0,0.3);
    ">
      <svg width="18" height="18" viewBox="0 0 20 20" fill="#3b82f6">
        <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
        <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1v-5a1 1 0 00-.293-.707l-2-2A1 1 0 0015 7h-1z" />
      </svg>
    </div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
}

const ShuttleMap: React.FC<ShuttleMapProps> = ({
  shuttles,
  stops,
  route,
  keyRoutePoints,
  onKeyRoutePointsUpdate,
  lastUpdated,
  favoriteStop,
  nextShuttleEtaMinutes,
  className = '',
}) => {
  const [isEditMode, setIsEditMode] = React.useState(false);
  const [selectedPointIndex, setSelectedPointIndex] = React.useState<number | null>(null);

  const formatTime = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  const handleRoutePointClick = React.useCallback((index: number) => {
    if (isEditMode) {
      setSelectedPointIndex(index === selectedPointIndex ? null : index);
    }
  }, [isEditMode, selectedPointIndex]);

  const handleMapClick = React.useCallback((lat: number, lng: number) => {
    if (isEditMode && selectedPointIndex !== null) {
      const newKeyPoints = [...keyRoutePoints];
      newKeyPoints[selectedPointIndex] = [lat, lng];
      onKeyRoutePointsUpdate(newKeyPoints);
      setSelectedPointIndex(null);
    }
  }, [isEditMode, selectedPointIndex, keyRoutePoints, onKeyRoutePointsUpdate]);

  return (
    <div className={`relative h-full w-full rounded-2xl overflow-hidden bg-slate-100 ${className}`}>
      <MapContainer
        center={[33.9433, -118.4140]} // Centered on TBIT (Tom Bradley International Terminal) for better view of all terminals
        zoom={15}
        style={{ height: '100%', width: '100%' }}
        zoomControl={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Map click handler for edit mode */}
        <MapClickHandler 
          isEditMode={isEditMode} 
          selectedPointIndex={selectedPointIndex}
          onMapClick={handleMapClick}
        />

        {/* Route polyline - Shuttle route loop */}
        <Polyline
          positions={route}
          pathOptions={{
            color: '#3b82f6',
            weight: 6,
            opacity: 0.9,
            dashArray: '10, 5', // Dashed pattern to distinguish from roads
          }}
        />

        {/* Route point markers - only show 8 key points when in edit mode */}
        {keyRoutePoints.map((point, index) => (
          <RoutePointMarker
            key={`route-point-${index}`}
            position={point}
            index={index}
            isSelected={selectedPointIndex === index}
            isEditMode={isEditMode}
            onClick={() => handleRoutePointClick(index)}
          />
        ))}

        {/* Stop markers */}
        {stops.map(stop => (
          <Marker
            key={stop.id}
            position={[stop.lat, stop.lng]}
            icon={createStopIcon(stop.order)}
          >
            <Tooltip>
              <div className="text-sm font-semibold">{stop.name}</div>
              <div className="text-xs text-slate-500">Stop #{stop.order}</div>
            </Tooltip>
          </Marker>
        ))}

        {/* Shuttle markers */}
        {shuttles.map(shuttle => (
          <Marker
            key={shuttle.id}
            position={[shuttle.lat, shuttle.lng]}
            icon={createBusIcon()}
          >
            <Tooltip>
              <div className="text-sm font-semibold">{shuttle.id}</div>
              <div className="text-xs">Occupancy: {shuttle.occupancyPct}%</div>
              <div className="text-xs">Status: {shuttle.status}</div>
              {shuttle.wheelchairCapacity && (
                <div className="text-xs text-blue-600">♿ Wheelchair accessible</div>
              )}
            </Tooltip>
          </Marker>
        ))}
      </MapContainer>

      {/* Top overlay - Edit Route button */}
      <div className="absolute top-4 right-4 z-[1000]">
        <button
          onClick={() => {
            setIsEditMode(!isEditMode);
            setSelectedPointIndex(null);
          }}
          className={`px-5 py-3 rounded-lg font-bold text-base shadow-xl transition-all border-2 ${
            isEditMode
              ? 'bg-red-600 text-white hover:bg-red-700 border-red-800'
              : 'bg-[#3b82f6] text-white hover:bg-[#2563eb] border-[#2563eb]'
          }`}
        >
          {isEditMode ? '✓ Done Editing' : '✏️ Edit Route'}
        </button>
        {isEditMode && (
          <div className="mt-3 px-4 py-3 bg-[#1a2332] rounded-lg shadow-xl text-sm text-white border-2 border-[#3b82f6]/50 max-w-xs">
            <div className="font-bold mb-1 text-[#60a5fa]">Edit Mode Active</div>
            {selectedPointIndex !== null ? (
              <div>
                <div className="text-slate-300">Point <span className="font-bold text-red-400">{selectedPointIndex + 1}</span> selected</div>
                <div className="text-xs text-slate-400 mt-1">Click anywhere on the map to move it</div>
              </div>
            ) : (
              <div className="text-slate-300">Click a blue route point to select it, then click the map to move it</div>
            )}
          </div>
        )}
      </div>

      {/* Bottom overlay */}
      <div className="absolute inset-x-4 bottom-4 rounded-xl bg-slate-900/70 backdrop-blur-sm text-xs text-slate-50 flex justify-between items-center px-4 py-2 z-[1000]">
        <div>
          <span className="text-slate-300">Updated: </span>
          <span className="font-mono">{formatTime(lastUpdated)}</span>
        </div>
        <div className="flex items-center gap-4">
          <div>
            <span className="text-slate-300">Favorite stop: </span>
            <span className="font-semibold">{favoriteStop.name}</span>
          </div>
          <div>
            <span className="text-slate-300">Next shuttle: </span>
            <span className="font-semibold text-yellow-400">
              {nextShuttleEtaMinutes !== null ? `${nextShuttleEtaMinutes} min` : '--'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShuttleMap;

