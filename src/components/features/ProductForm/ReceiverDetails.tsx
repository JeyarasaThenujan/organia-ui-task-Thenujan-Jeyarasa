import React from 'react';
import { Card, CardHeader, CardContent, SectionTitle } from '@/components/common/Card';
import { Input } from '@/components/common/Input';
import { Select } from '@/components/common/Select';
import { MapComponent } from '@/components/features/Map';
import { ProductFormData } from '@/types';

interface ReceiverDetailsProps {
    data: ProductFormData;
    onChange: (field: keyof ProductFormData, value: any) => void;
    errors: Record<string, string>;
}

export const ReceiverDetails: React.FC<ReceiverDetailsProps> = ({ data, onChange, errors }) => {
    return (
        <Card className="h-full border-blue-100 shadow-md flex flex-col">
            <CardHeader>
                <SectionTitle>Details 2</SectionTitle>
            </CardHeader>
            <CardContent className="space-y-4 flex-1 overflow-y-auto">
                {/* Name Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label="First Name"
                        placeholder="First Name"
                        value={data.receiverFirstName}
                        onChange={(e) => onChange('receiverFirstName', e.target.value)}
                        error={errors.receiverFirstName}
                        requiredMark
                    />
                    <Input
                        label="Last Name"
                        placeholder="Last Name"
                        value={data.receiverLastName}
                        onChange={(e) => onChange('receiverLastName', e.target.value)}
                        error={errors.receiverLastName}
                    />
                </div>

                {/* Contact Fields */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label="Contact Person Name"
                        placeholder="Enter contact person name"
                        value={data.receiverContactPerson}
                        onChange={(e) => onChange('receiverContactPerson', e.target.value)}
                        error={errors.receiverContactPerson}
                        requiredMark
                    />
                    <Input
                        label="Contact Number"
                        placeholder="+ 94"
                        type="tel"
                        value={data.receiverContactNumber}
                        onChange={(e) => onChange('receiverContactNumber', e.target.value)}
                        error={errors.receiverContactNumber}
                        requiredMark
                    />
                </div>

                {/* Map Section */}
                <div className="w-full h-48 md:h-56 rounded-xl overflow-hidden relative border border-gray-200 shadow-sm">
                    <MapComponent
                        position={data.receiverLatitude && data.receiverLongitude ? { lat: data.receiverLatitude, lng: data.receiverLongitude } : null}
                        onPositionChange={(lat, lng) => {
                            onChange('receiverLatitude', lat);
                            onChange('receiverLongitude', lng);
                        }}
                    />
                    {(!data.receiverLatitude || !data.receiverLongitude) && (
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
                        value={data.receiverLatitude?.toFixed(6) || ''}
                        readOnly
                        placeholder="Lat"
                        className="bg-gray-50 text-gray-500"
                        error={errors.receiverLatitude}
                    />
                    <Input
                        label="Longitude"
                        value={data.receiverLongitude?.toFixed(6) || ''}
                        readOnly
                        placeholder="Lng"
                        className="bg-gray-50 text-gray-500"
                        error={errors.receiverLongitude}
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
                        value={data.receiverProvince}
                        onChange={(e) => onChange('receiverProvince', e.target.value)}
                        error={errors.receiverProvince}
                        requiredMark
                        placeholder="Select the province"
                    />
                    <Input
                        label="City"
                        placeholder="Enter city"
                        value={data.receiverCity}
                        onChange={(e) => onChange('receiverCity', e.target.value)}
                        error={errors.receiverCity}
                        requiredMark
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label="District"
                        placeholder="Enter district"
                        value={data.receiverDistrict}
                        onChange={(e) => onChange('receiverDistrict', e.target.value)}
                        error={errors.receiverDistrict}
                        requiredMark
                    />
                    <Input
                        label="Address Note"
                        placeholder="Enter address note"
                        value={data.receiverAddressNote}
                        onChange={(e) => onChange('receiverAddressNote', e.target.value)}
                        error={errors.receiverAddressNote}
                        requiredMark
                    />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                        label="Street / Lane"
                        placeholder="Enter street name"
                        value={data.receiverStreet}
                        onChange={(e) => onChange('receiverStreet', e.target.value)}
                        error={errors.receiverStreet}
                        requiredMark
                    />
                </div>
            </CardContent>
        </Card>
    );
};
