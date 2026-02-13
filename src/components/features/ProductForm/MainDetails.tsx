import React from 'react';
import { Card, CardHeader, CardContent, SectionTitle } from '@/components/common/Card';
import { Input } from '@/components/common/Input';
import { Select } from '@/components/common/Select';
import { MapComponent } from '@/components/features/Map';
import { ProductFormData } from '@/types';

interface MainDetailsProps {
    data: ProductFormData;
    onChange: (field: keyof ProductFormData, value: any) => void;
    errors: Record<string, string>;
}

export const MainDetails: React.FC<MainDetailsProps> = ({ data, onChange, errors }) => {
    return (
        <Card className="h-full border-blue-100 shadow-md flex flex-col">
            <CardHeader>
                <SectionTitle>Details 1</SectionTitle>
            </CardHeader>
            <CardContent className="space-y-4 flex-1 overflow-y-auto">
                {/* Name Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label="First Name"
                        placeholder="First Name"
                        value={data.firstName}
                        onChange={(e) => onChange('firstName', e.target.value)}
                        error={errors.firstName}
                        requiredMark
                    />
                    <Input
                        label="Last Name"
                        placeholder="Last Name"
                        value={data.lastName}
                        onChange={(e) => onChange('lastName', e.target.value)}
                        error={errors.lastName}
                    />
                </div>

                {/* Contact Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label="Contact Person Name"
                        placeholder="Enter contact person name"
                        value={data.contactPerson}
                        onChange={(e) => onChange('contactPerson', e.target.value)}
                        error={errors.contactPerson}
                        requiredMark
                    />
                    <Input
                        label="Contact Number"
                        placeholder="+ 94"
                        type="tel"
                        value={data.contactNumber}
                        onChange={(e) => onChange('contactNumber', e.target.value)}
                        error={errors.contactNumber}
                        requiredMark
                    />
                    <Input
                        label="Email Address"
                        placeholder="example@mail.com"
                        type="email"
                        value={data.email}
                        onChange={(e) => onChange('email', e.target.value)}
                        error={errors.email}
                    />
                </div>

                {/* Map Section */}
                <div className="w-full h-48 md:h-56 rounded-xl overflow-hidden relative border border-gray-200 shadow-sm">
                    <MapComponent
                        position={data.latitude && data.longitude ? { lat: data.latitude, lng: data.longitude } : null}
                        onPositionChange={(lat, lng) => {
                            onChange('latitude', lat);
                            onChange('longitude', lng);
                        }}
                    />
                    {(!data.latitude || !data.longitude) && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/5 pointer-events-none z-10">
                            <span className="bg-white/90 px-3 py-1.5 rounded-full text-xs font-semibold text-gray-600 shadow-sm border border-gray-100">
                                Click on map to select location
                            </span>
                        </div>
                    )}
                </div>

                {/* Location Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label="Latitude"
                        value={data.latitude?.toFixed(6) || ''}
                        readOnly
                        placeholder="Lat"
                        className="bg-gray-50 text-gray-500"
                        error={errors.latitude}
                    />
                    <Input
                        label="Longitude"
                        value={data.longitude?.toFixed(6) || ''}
                        readOnly
                        placeholder="Lng"
                        className="bg-gray-50 text-gray-500"
                        error={errors.longitude}
                    />
                </div>

                {/* Address Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Select
                        label="Province"
                        options={[
                            { label: 'Western Province', value: 'Western Province' },
                            { label: 'Central Province', value: 'Central Province' },
                            { label: 'Southern Province', value: 'Southern Province' },
                        ]}
                        value={data.province}
                        onChange={(e) => onChange('province', e.target.value)}
                        error={errors.province}
                        requiredMark
                        placeholder="Select the province"
                    />
                    <Input
                        label="City"
                        placeholder="Enter city"
                        value={data.city}
                        onChange={(e) => onChange('city', e.target.value)}
                        error={errors.city}
                        requiredMark
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label="District"
                        placeholder="Enter district"
                        value={data.district}
                        onChange={(e) => onChange('district', e.target.value)}
                        error={errors.district}
                        requiredMark
                    />
                    <Input
                        label="Address Note"
                        placeholder="Enter address note"
                        value={data.addressNote}
                        onChange={(e) => onChange('addressNote', e.target.value)}
                        error={errors.addressNote}
                        requiredMark
                    />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label="Street / Lane"
                        placeholder="Enter street name"
                        value={data.street}
                        onChange={(e) => onChange('street', e.target.value)}
                        error={errors.street}
                        requiredMark
                    />
                </div>
            </CardContent>
        </Card>
    );
};
