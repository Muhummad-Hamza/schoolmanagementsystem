
import React, { ReactNode } from 'react';

interface CardProps {
    title: string;
    value: string | number;
    icon: ReactNode;
    color?: string;
}

const Card: React.FC<CardProps> = ({ title, value, icon, color = 'bg-primary-500' }) => {
    return (
        <div className="bg-white p-6 rounded-lg shadow-md flex items-center">
            <div className={`p-3 rounded-full text-white ${color}`}>
                {icon}
            </div>
            <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">{title}</p>
                <p className="text-2xl font-bold text-gray-800">{value}</p>
            </div>
        </div>
    );
};

export default Card;
