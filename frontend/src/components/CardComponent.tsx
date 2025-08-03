import React from "react";

interface Card{
    id: number;
    name:string;
    email:string
}

const CardComponent: React.FC<{ card: Card }> = ({ card }) => {
    return (
        <div className="bg-white shadow-md rounded-lg p-2 mb-2 hover:bg-gray-100">
            <div className="text-sm text-gray-600">
                Id: {card.id}
            </div>
            <div className="text-lg text-gray-600">
                Name: {card.name}
            </div>
            <div className="text-md text-gray-600">
                Email: {card.email}
            </div>
        </div>
    )
}

export default CardComponent;