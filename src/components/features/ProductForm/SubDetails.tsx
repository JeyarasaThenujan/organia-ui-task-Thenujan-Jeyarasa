import React from 'react';
import { Card, CardHeader, CardContent, SectionTitle } from '@/components/common/Card';
import { Input } from '@/components/common/Input';
import { Select } from '@/components/common/Select';
import { ProductFormData } from '@/types';

interface SubDetailsProps {
    data: ProductFormData;
    onChange: (field: keyof ProductFormData, value: any) => void;
    errors: Record<string, string>;
}

export const SubDetails: React.FC<SubDetailsProps> = ({ data, onChange, errors }) => {
    return (
        <Card className="width-full border-blue-100 shadow-md">
            <CardHeader className="bg-blue-950 text-white">
                <SectionTitle>Sub Details</SectionTitle>
            </CardHeader>
            <CardContent className="space-y-6">

                {/* Row 1: Name, Type, Total Value, Description */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start">
                    <Input
                        label="Name"
                        placeholder="Enter name"
                        value={data.productName}
                        onChange={(e) => onChange('productName', e.target.value)}
                        error={errors.productName}
                        requiredMark
                    />
                    <Select
                        label="Type"
                        options={[
                            { label: 'Electronic', value: 'electronic' },
                            { label: 'Furniture', value: 'furniture' },
                            { label: 'Clothing', value: 'clothing' },
                            { label: 'Food', value: 'food' },
                        ]}
                        value={data.productType}
                        onChange={(e) => onChange('productType', e.target.value)}
                        error={errors.productType}
                        placeholder="Select type"
                    />
                    <Input
                        label="Total Value"
                        placeholder="Enter total value"
                        type="number"
                        value={data.totalValue}
                        onChange={(e) => onChange('totalValue', e.target.value)}
                        error={errors.totalValue}
                    />
                    <Input
                        label="Description"
                        placeholder="Enter description"
                        value={data.description}
                        onChange={(e) => onChange('description', e.target.value)}
                        error={errors.description}
                        requiredMark
                    />
                </div>

                {/* Row 2: Quantity, Number, Weight, Height, Length, Width */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 items-start">
                    <Input
                        label="Quantity"
                        placeholder="Enter quantity"
                        type="number"
                        value={data.quantity}
                        onChange={(e) => onChange('quantity', e.target.value)}
                        error={errors.quantity}
                        requiredMark
                    />
                    <Input
                        label="Number"
                        placeholder="Enter number"
                        type="number"
                        value={data.number}
                        onChange={(e) => onChange('number', e.target.value)}
                        error={errors.number}
                    />
                    <Input
                        label="Weight (Kg)"
                        placeholder="Enter weight"
                        type="number"
                        value={data.weight}
                        onChange={(e) => onChange('weight', e.target.value)}
                        error={errors.weight}
                    />
                    <Input
                        label="Height (m³)"
                        placeholder="Enter height"
                        type="number"
                        value={data.height}
                        onChange={(e) => onChange('height', e.target.value)}
                        error={errors.height}
                    />
                    <Input
                        label="Length (m)"
                        placeholder="Enter length"
                        type="number"
                        value={data.length}
                        onChange={(e) => onChange('length', e.target.value)}
                        error={errors.length}
                    />
                    <Input
                        label="Width"
                        placeholder="Enter width"
                        type="number"
                        value={data.width}
                        onChange={(e) => onChange('width', e.target.value)}
                        error={errors.width}
                    />
                </div>
            </CardContent>
        </Card>
    );
};
