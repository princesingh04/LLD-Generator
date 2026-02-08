import React from 'react';

const examples = [
    {
        id: 1,
        title: "Parking Lot",
        icon: "🅿️",
        description: "Multi-level parking with different spot types",
        prompt: "Design a Parking Lot system with multiple floors, different vehicle types (car, motorcycle, truck), parking spots, entry/exit gates, and payment processing."
    },
    {
        id: 2,
        title: "Library Management",
        icon: "📚",
        description: "Book borrowing and member management",
        prompt: "Design a Library Management system with books, members, librarians, book borrowing/returning, fines calculation, and catalog search."
    },
    {
        id: 3,
        title: "Elevator System",
        icon: "🛗",
        description: "Multi-elevator building control",
        prompt: "Design an Elevator System for a building with multiple elevators, floor requests, direction control, and load management."
    },
    {
        id: 4,
        title: "Shopping Cart",
        icon: "🛒",
        description: "E-commerce cart functionality",
        prompt: "Design an Online Shopping Cart system with products, cart items, discounts/coupons, checkout process, and order management."
    },
    {
        id: 5,
        title: "URL Shortener",
        icon: "🔗",
        description: "Convert long URLs to short links",
        prompt: "Design a URL Shortener service that creates short aliases for long URLs, tracks click analytics, and handles redirections."
    },
    {
        id: 6,
        title: "Tic-Tac-Toe",
        icon: "⭕",
        description: "Classic two-player game",
        prompt: "Design a Tic-Tac-Toe game with a game board, two players, move validation, win detection, and game state management."
    }
];

const ExampleProblems = ({ onSelect, darkMode }) => {
    return (
        <div className="mb-6">
            <h3 className={`text-sm font-semibold mb-3 flex items-center gap-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                <span>💡</span> Quick Start with Examples
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                {examples.map((example) => (
                    <button
                        key={example.id}
                        onClick={() => onSelect(example.prompt)}
                        className={`group p-3 border rounded-lg transition-all duration-200 text-left cursor-pointer ${darkMode
                                ? 'bg-gray-800 border-gray-700 hover:bg-gray-700 hover:border-blue-500'
                                : 'bg-gradient-to-br from-gray-50 to-gray-100 hover:from-blue-50 hover:to-blue-100 border-gray-200 hover:border-blue-300'
                            }`}
                    >
                        <div className="text-2xl mb-1">{example.icon}</div>
                        <div className={`text-sm font-medium ${darkMode ? 'text-gray-200 group-hover:text-blue-400' : 'text-gray-800 group-hover:text-blue-700'}`}>
                            {example.title}
                        </div>
                        <div className={`text-xs mt-1 line-clamp-2 ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                            {example.description}
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default ExampleProblems;
