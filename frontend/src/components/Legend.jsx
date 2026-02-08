import React, { useState } from 'react';

const legendData = [
    {
        category: "Visibility Symbols",
        items: [
            { symbol: "+", meaning: "Public", description: "Can be accessed from anywhere" },
            { symbol: "-", meaning: "Private", description: "Only accessible within the class" },
            { symbol: "#", meaning: "Protected", description: "Accessible within class and subclasses" },
        ]
    },
    {
        category: "Relationships",
        items: [
            { symbol: "───▶", meaning: "Association", description: "Class A uses/knows about Class B" },
            { symbol: "◇───", meaning: "Aggregation", description: "Class A has Class B (B can exist independently)" },
            { symbol: "◆───", meaning: "Composition", description: "Class A owns Class B (B cannot exist without A)" },
            { symbol: "───▷", meaning: "Inheritance", description: "Class A is a type of Class B" },
            { symbol: "- - ▶", meaning: "Dependency", description: "Class A temporarily uses Class B" },
        ]
    }
];

const Legend = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full max-h-[80vh] overflow-y-auto">
                <div className="sticky top-0 bg-white border-b px-6 py-4 flex justify-between items-center">
                    <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                        <span>📖</span> Diagram Legend
                    </h2>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 text-2xl cursor-pointer"
                    >
                        ×
                    </button>
                </div>

                <div className="p-6 space-y-6">
                    {legendData.map((section, idx) => (
                        <div key={idx}>
                            <h3 className="text-sm font-semibold text-blue-600 uppercase tracking-wide mb-3">
                                {section.category}
                            </h3>
                            <div className="space-y-2">
                                {section.items.map((item, itemIdx) => (
                                    <div
                                        key={itemIdx}
                                        className="flex items-start gap-4 p-3 bg-gray-50 rounded-lg"
                                    >
                                        <div className="w-12 text-center font-mono text-lg font-bold text-blue-700 flex-shrink-0">
                                            {item.symbol}
                                        </div>
                                        <div>
                                            <div className="font-medium text-gray-800">{item.meaning}</div>
                                            <div className="text-sm text-gray-500">{item.description}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}

                    <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                        <h4 className="font-medium text-blue-800 mb-2">💡 Quick Tips</h4>
                        <ul className="text-sm text-blue-700 space-y-1">
                            <li>• Boxes represent <strong>classes</strong> (blueprints for objects)</li>
                            <li>• Top section has <strong>attributes</strong> (data the class stores)</li>
                            <li>• Bottom section has <strong>methods</strong> (actions the class can perform)</li>
                            <li>• Lines show how classes are <strong>related</strong> to each other</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Legend;
