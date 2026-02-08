import React, { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';

// Track initialization state
let mermaidInitialized = false;

const Mermaid = ({ chart, darkMode }) => {
    const containerRef = useRef(null);
    const [error, setError] = useState(null);
    const renderIdRef = useRef(0);

    // Reinitialize mermaid when dark mode changes
    useEffect(() => {
        mermaid.initialize({
            startOnLoad: false,
            theme: darkMode ? 'dark' : 'default',
            securityLevel: 'loose',
            suppressErrorRendering: true,
        });
        mermaidInitialized = true;
    }, [darkMode]);

    useEffect(() => {
        if (!chart || !containerRef.current) return;

        // Increment render ID to track current render
        renderIdRef.current += 1;
        const currentRenderId = renderIdRef.current;

        // Clear previous content and error
        containerRef.current.innerHTML = '';
        setError(null);

        const uniqueId = `mermaid-diagram-${Date.now()}-${currentRenderId}`;

        const renderChart = async () => {
            try {
                const { svg } = await mermaid.render(uniqueId, chart);
                // Only update if this is still the current render
                if (containerRef.current && currentRenderId === renderIdRef.current) {
                    containerRef.current.innerHTML = svg;
                }
            } catch (err) {
                console.error("Mermaid render error:", err);
                // Only update if this is still the current render
                if (containerRef.current && currentRenderId === renderIdRef.current) {
                    setError("Unable to render diagram. Please try again.");
                }
                // Clean up any error elements that mermaid might have created
                const errorElements = document.querySelectorAll('[id^="d"]');
                errorElements.forEach(el => {
                    if (el.textContent?.includes('Syntax error')) {
                        el.remove();
                    }
                });
            }
        };

        renderChart();

        // Cleanup function
        return () => {
            // Remove any orphaned mermaid error elements
            const errorElements = document.querySelectorAll('.error-icon, [id^="dmermaid"]');
            errorElements.forEach(el => el.remove());
        };
    }, [chart, darkMode]);

    if (error) {
        return (
            <div className="text-red-500 p-4 bg-red-50 rounded">
                {error}
            </div>
        );
    }

    return (
        <div
            className="mermaid-container flex justify-center overflow-x-auto"
            ref={containerRef}
        />
    );
};

export default Mermaid;
