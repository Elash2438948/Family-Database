import { useState } from 'react';
import Tree from 'react-d3-tree';
import { useAuth } from '../context/AuthContext';

const renderCustomNode = ({ nodeDatum, toggleNode, onNodeClick }) => (
    <g>
        <circle
            r="15"
            fill={nodeDatum.attributes?.gender === 'Female' ? '#D4AF37' : '#333333'}
            stroke="#fff"
            strokeWidth="2"
            onClick={() => onNodeClick(nodeDatum)}
        />
        <text
            fill="currentColor"
            strokeWidth="0.5"
            x="20"
            y="-5"
            className="text-sm font-bold font-serif fill-gray-900 dark:fill-white"
        >
            {nodeDatum.name}
        </text>
        {nodeDatum.attributes?.role && (
            <text
                fill="currentColor"
                x="20"
                y="15"
                className="text-[10px] fill-gray-500 dark:fill-gray-400 uppercase tracking-wider"
            >
                {nodeDatum.attributes.role}
            </text>
        )}
    </g>
);

export default function TreeChart({ data, onNodeClick }) {
    const { theme } = useAuth(); // Assuming existing UseTheme context, otherwise passed as prop. 
    // Actually simpler to just check local storage or let CSS handle text colors via classes if svg supports it.
    // react-d3-tree uses inline styles mostly, so we might need direct color injection.

    return (
        <div id="treeWrapper" className="w-full h-[600px] border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden bg-gray-50 dark:bg-midnight-navy/30">
            <Tree
                data={data}
                orientation="vertical"
                pathFunc="step"
                translate={{ x: 400, y: 50 }}
                renderCustomNodeElement={(rd3tProps) => renderCustomNode({ ...rd3tProps, onNodeClick })}
                rootNodeClassName="node__root"
                branchNodeClassName="node__branch"
                leafNodeClassName="node__leaf"
            />
        </div>
    );
}
