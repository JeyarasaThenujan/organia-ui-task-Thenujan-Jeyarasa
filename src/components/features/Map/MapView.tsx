'use client';

import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icons in Next.js
// We need to delete the default _getIconUrl and manually set the icon resource URLs
delete (L.Icon.Default.prototype as any)._getIconUrl;

L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapViewProps {
    position: { lat: number; lng: number } | null;
    onPositionChange: (lat: number, lng: number) => void;
}

function LocationMarker({ position, onPositionChange }: MapViewProps) {
    const map = useMapEvents({
        click(e) {
            onPositionChange(e.latlng.lat, e.latlng.lng);
        },
    });

    useEffect(() => {
        if (position) {
            map.flyTo([position.lat, position.lng], map.getZoom(), {
                duration: 1.5
            });
        }
    }, [position, map]);

    return position === null ? null : (
        <Marker position={[position.lat, position.lng]} />
    );
}

export default function MapView({ position, onPositionChange }: MapViewProps) {
    return (
        <div className="h-full w-full rounded-xl overflow-hidden shadow-inner bg-gray-100 border border-gray-200 isolate">
            <MapContainer
                center={position ? [position.lat, position.lng] : [51.505, -0.09] as [number, number]}
                zoom={13}
                scrollWheelZoom={true}
                className="h-full w-full z-0 block"
                style={{ width: '100%', height: '100%', minHeight: '300px' }}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <LocationMarker position={position} onPositionChange={onPositionChange} />
            </MapContainer>
        </div>
    );
}
