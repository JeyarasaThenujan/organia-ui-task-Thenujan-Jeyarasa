import dynamic from 'next/dynamic';
import React from 'react';

const MapView = dynamic(() => import('./MapView'), {
    ssr: false,
    loading: () => (
        <div className="bg-gray-100 rounded-xl h-full w-full min-h-[300px] flex flex-col items-center justify-center text-gray-400 border border-gray-200 animate-pulse">
            <span className="text-sm font-medium">Loading Map...</span>
        </div>
    )
});

interface MapProps {
    position: { lat: number; lng: number } | null;
    onPositionChange: (lat: number, lng: number) => void;
}

export const MapComponent: React.FC<MapProps> = (props) => {
    return <MapView {...props} />;
};
