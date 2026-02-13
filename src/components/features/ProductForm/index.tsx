"use client";

import React, { useState } from 'react';
import { Tabs } from '@/components/ui/Tabs';
import { MainDetails } from './MainDetails';
import { ReceiverDetails } from './ReceiverDetails';
import { SubDetails } from './SubDetails';
import { ProductFormData } from '@/types';
import { Button } from '@/components/common/Button';
import { ChevronRight, CheckCircle2 } from 'lucide-react';
import { FeedbackModal } from '@/components/common/FeedbackModal';

const initialData: ProductFormData = {
    // Sender (Details 1)
    firstName: '',
    lastName: '',
    contactPerson: '',
    contactNumber: '',
    email: '',
    latitude: null,
    longitude: null,
    province: '',
    city: '',
    district: '',
    street: '',
    addressNote: '',

    // Receiver (Details 2)
    receiverFirstName: '',
    receiverLastName: '',
    receiverContactPerson: '',
    receiverContactNumber: '',
    receiverLatitude: null,
    receiverLongitude: null,
    receiverProvince: '',
    receiverCity: '',
    receiverDistrict: '',
    receiverStreet: '',
    receiverAddressNote: '',

    // Product (Sub Details)
    productName: '',
    productType: '',
    quantity: '',
    number: '',
    weight: '',
    height: '',
    width: '',
    length: '',
    totalValue: '',
    description: '',
};

export const ProductForm = () => {
    const [activeTab, setActiveTab] = useState('t01');
    const [tabs, setTabs] = useState([{ id: 't01', label: 'T 01' }]);
    const [formData, setFormData] = useState<ProductFormData>(initialData);
    const [errors, setErrors] = useState<Record<string, string>>({});

    // Modal State
    const [modalConfig, setModalConfig] = useState<{
        isOpen: boolean;
        type: 'success' | 'error';
        title: string;
        message: string;
    }>({
        isOpen: false,
        type: 'success',
        title: '',
        message: ''
    });

    const handleTabChange = (id: string) => {
        setActiveTab(id);
    };

    const handleAddTab = () => {
        const newId = `t0${tabs.length + 1}`;
        setTabs([...tabs, { id: newId, label: `T 0${tabs.length + 1}` }]);
        setActiveTab(newId);
        setFormData(initialData);
    };

    const handleChange = (field: keyof ProductFormData, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors(prev => {
                const newErrors = { ...prev };
                delete newErrors[field];
                return newErrors;
            });
        }
    };

    const validate = () => {
        const newErrors: Record<string, string> = {};
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const phoneRegex = /^\+?[\d\s-]{9,}$/; // Approx 9+ digits allowed

        // Helper for required text
        const checkRequired = (field: keyof ProductFormData, label: string) => {
            if (!formData[field]) newErrors[field] = 'Required';
        };

        // Helper for standard patterns
        const checkPattern = (field: keyof ProductFormData, pattern: RegExp, msg: string) => {
            if (formData[field] && !pattern.test(String(formData[field]))) {
                newErrors[field] = msg;
            }
        };

        // Helper for positive numbers
        const checkPositiveNumber = (field: keyof ProductFormData, label: string) => {
            if (!formData[field]) {
                newErrors[field] = 'Required';
            } else if (Number(formData[field]) <= 0) {
                newErrors[field] = 'Must be > 0';
            }
        };

        // --- Sender Validation ---
        checkRequired('firstName', 'First Name');
        checkRequired('lastName', 'Last Name');
        checkRequired('contactPerson', 'Contact Person');
        checkRequired('contactNumber', 'Contact Number');
        checkPattern('contactNumber', phoneRegex, 'Invalid phone number');
        checkPattern('email', emailRegex, 'Invalid email format'); // Optional but checks pattern if exists

        checkRequired('province', 'Province');
        checkRequired('city', 'City');
        checkRequired('district', 'District');
        checkRequired('street', 'Street');
        checkRequired('addressNote', 'Address Note');

        // --- Receiver Validation ---
        checkRequired('receiverFirstName', 'First Name');
        checkRequired('receiverLastName', 'Last Name');
        checkRequired('receiverContactPerson', 'Contact Person');
        checkRequired('receiverContactNumber', 'Contact Number');
        checkPattern('receiverContactNumber', phoneRegex, 'Invalid phone number');

        checkRequired('receiverProvince', 'Province');
        checkRequired('receiverCity', 'City');
        checkRequired('receiverDistrict', 'District');
        checkRequired('receiverStreet', 'Street');
        checkRequired('receiverAddressNote', 'Address Note');

        // --- Product Validation ---
        checkRequired('productName', 'Product Name');
        checkRequired('productType', 'Product Type');
        checkRequired('description', 'Description');
        checkPositiveNumber('quantity', 'Quantity');
        checkPositiveNumber('number', 'Number'); // Added validation for 'number'
        checkPositiveNumber('totalValue', 'Total Value');

        // Dimensions/Weight
        checkPositiveNumber('weight', 'Weight');
        checkPositiveNumber('height', 'Height');
        checkPositiveNumber('width', 'Width');
        checkPositiveNumber('length', 'Length');

        // Location Check (Optional: ensure coordinates are picked)
        if (formData.latitude === null) newErrors.latitude = 'Select location';
        if (formData.receiverLatitude === null) newErrors.receiverLatitude = 'Select location';

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = () => {
        if (validate()) {
            console.log('Form Submitted', formData);
            setModalConfig({
                isOpen: true,
                type: 'success',
                title: 'Success!',
                message: 'All validations passed. Product details have been saved successfully!'
            });
        } else {
            console.log('Validation Failed', errors);
            setModalConfig({
                isOpen: true,
                type: 'error',
                title: 'Validation Failed',
                message: 'Please correct the highlighted errors in the form.'
            });
        }
    };

    const closeModal = () => {
        setModalConfig(prev => ({ ...prev, isOpen: false }));
    };

    const loadMockData = () => {
        setFormData({
            // Sender
            firstName: 'John',
            lastName: 'Doe',
            contactPerson: 'Jane Smith',
            contactNumber: '+94771234567',
            email: 'john@example.com',
            latitude: 6.9271,
            longitude: 79.8612,
            province: 'Western Province',
            city: 'Colombo',
            district: 'Colombo',
            street: 'Galle Road',
            addressNote: 'Near the beach',

            // Receiver
            receiverFirstName: 'Alice',
            receiverLastName: 'Wonder',
            receiverContactPerson: 'Bob Builder',
            receiverContactNumber: '+94779876543',
            receiverLatitude: 7.2906,
            receiverLongitude: 80.6337,
            receiverProvince: 'Central Province',
            receiverCity: 'Kandy',
            receiverDistrict: 'Kandy',
            receiverStreet: 'Temple Road',
            receiverAddressNote: 'Near the temple',

            // Product
            productName: 'Super Gadget X',
            productType: 'electronic',
            quantity: '10',
            number: '500',
            weight: '5.5',
            height: '100',
            width: '50',
            length: '20',
            totalValue: '25000',
            description: 'A high-end gadget for professional use.',
        });
    };

    return (
        <div className="space-y-6 pb-24">
            <FeedbackModal
                isOpen={modalConfig.isOpen}
                type={modalConfig.type}
                title={modalConfig.title}
                message={modalConfig.message}
                onClose={closeModal}
            />

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <button className="w-6 h-6 rounded-full bg-blue-900/10 text-blue-900 flex items-center justify-center hover:bg-blue-900 hover:text-white transition-colors">
                            <ChevronRight size={16} />
                        </button>
                        <h2 className="text-lg font-bold text-gray-900">Main Details</h2>
                    </div>
                    <div className="hidden md:flex items-center gap-2">
                        <div className="flex items-center gap-2 px-4 py-1.5 bg-blue-900 text-white rounded-full text-sm font-medium">
                            <div className="w-2 h-2 rounded-full bg-white animate-pulse"></div>
                            S - 01
                            <span className="ml-1 opacity-80">$</span>
                        </div>
                        <ChevronRight className="text-gray-400" size={16} />
                        <div className="flex items-center gap-2 px-4 py-1.5 bg-gray-100 text-gray-500 rounded-full text-sm font-medium">
                            <div className="w-4 h-4 rounded-full border-2 border-gray-300"></div>
                            S - 02
                            <span className="ml-1 opacity-60">$</span>
                        </div>
                    </div>
                </div>
                <Tabs
                    tabs={tabs}
                    activeTab={activeTab}
                    onTabChange={handleTabChange}
                    onAddTab={handleAddTab}
                />
            </div>

            <div className="flex flex-col xl:flex-row gap-6">
                <div className="hidden xl:flex flex-col items-center pt-8 gap-1 w-12 shrink-0">
                    <div className="relative flex flex-col items-center z-10">
                        <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-sm">
                            <CheckCircle2 size={16} />
                        </div>
                        <span className="text-[10px] font-medium text-emerald-600 mt-1 mb-6">Location</span>
                        <div className="h-full w-0.5 bg-gray-200 absolute top-8 bottom-[-40px] -z-10"></div>
                    </div>

                    <div className="relative flex flex-col items-center z-10 pt-4">
                        <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-sm">
                            <div className="w-3 h-3 bg-emerald-500 rounded-sm"></div>
                        </div>
                        <span className="text-[10px] font-medium text-emerald-600 mt-1 mb-6">Sub1</span>
                        <div className="h-full w-0.5 bg-gray-200 absolute top-8 bottom-[-40px] -z-10"></div>
                    </div>

                    <div className="relative flex flex-col items-center z-10 pt-4">
                        <div className="w-8 h-8 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center">
                            <div className="w-3 h-3 bg-gray-400 rounded-sm"></div>
                        </div>
                        <span className="text-[10px] font-medium text-gray-400 mt-1 mb-6">Sub2</span>
                        <div className="h-full w-0.5 bg-gray-200 absolute top-8 bottom-[-40px] -z-10"></div>
                    </div>

                    <div className="relative flex flex-col items-center z-10 pt-4">
                        <div className="w-8 h-8 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center">
                            <div className="w-3 h-3 bg-gray-400 rounded-full"></div>
                        </div>
                        <span className="text-[10px] font-medium text-gray-400 mt-1">Sub3</span>
                    </div>
                </div>

                <div className="flex-1 space-y-6 pb-20">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <MainDetails data={formData} onChange={handleChange} errors={errors} />
                        <ReceiverDetails data={formData} onChange={handleChange} errors={errors} />
                    </div>

                    <div className="w-full">
                        <SubDetails data={formData} onChange={handleChange} errors={errors} />
                    </div>
                </div>
            </div>

            <div className="fixed bottom-0 right-0 left-0 lg:left-20 xl:left-64 bg-white border-t border-gray-200 p-4 px-8 flex items-center justify-between z-30 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                <div className="text-sm text-gray-500 hidden sm:block">
                    All fields marked with <span className="text-red-500">*</span> are required
                </div>
                <div className="flex gap-4 w-full sm:w-auto justify-end">
                    <Button variant="primary" size="lg" onClick={handleSubmit} className="w-48 bg-blue-900 hover:bg-blue-800 shadow-lg shadow-blue-900/20">
                        Save
                    </Button>
                </div>
            </div>
        </div>
    );
};
