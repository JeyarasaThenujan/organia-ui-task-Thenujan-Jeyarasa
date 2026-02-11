import React from 'react';
import { CheckCircle2, X, AlertCircle } from 'lucide-react';
import { Button } from '@/components/common/Button';

interface FeedbackModalProps {
    isOpen: boolean;
    onClose: () => void;
    type?: 'success' | 'error';
    title?: string;
    message?: string;
}

export const FeedbackModal: React.FC<FeedbackModalProps> = ({
    isOpen,
    onClose,
    type = 'success',
    title,
    message
}) => {
    if (!isOpen) return null;

    const isSuccess = type === 'success';
    const defaultTitle = isSuccess ? "Success!" : "Action Required";
    const defaultMessage = isSuccess ? "Operation completed successfully." : "Please check the form for errors.";

    // Theme colors
    const bgColor = isSuccess ? "bg-green-100" : "bg-red-100";
    const iconColor = isSuccess ? "text-green-600" : "text-red-600";
    const Icon = isSuccess ? CheckCircle2 : AlertCircle;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-sm p-6 relative animate-in zoom-in-95 duration-200">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
                >
                    <X size={20} />
                </button>

                <div className="flex flex-col items-center text-center">
                    <div className={`w-16 h-16 ${bgColor} rounded-full flex items-center justify-center mb-4`}>
                        <Icon className={`w-8 h-8 ${iconColor}`} />
                    </div>

                    <h3 className="text-xl font-bold text-gray-900 mb-2">{title || defaultTitle}</h3>
                    <p className="text-gray-500 mb-6">{message || defaultMessage}</p>

                    <Button
                        variant="primary"
                        onClick={onClose}
                        className={`w-full ${isSuccess ? 'bg-blue-900 hover:bg-blue-800' : 'bg-red-600 hover:bg-red-700'}`}
                    >
                        {isSuccess ? "Close" : "Got it"}
                    </Button>
                </div>
            </div>
        </div>
    );
};
