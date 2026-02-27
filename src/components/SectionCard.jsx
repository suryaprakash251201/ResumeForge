import React from 'react';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical, Eye, EyeOff, ChevronDown, ChevronRight } from 'lucide-react';

export default function SectionCard({ id, label, icon, visible, onToggle, children }) {
    const [collapsed, setCollapsed] = React.useState(false);
    const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id });

    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
        opacity: isDragging ? 0.5 : 1,
    };

    return (
        <div ref={setNodeRef} style={style} className={`card animate-fadeIn ${!visible ? 'opacity-60' : ''} ${isDragging ? 'shadow-lg ring-2 ring-primary-200' : ''}`}>
            <div className="flex items-center gap-2">
                <button {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing p-1 rounded hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors touch-none">
                    <GripVertical className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-2 flex-1 min-w-0">
                    <span className="text-primary-600">{icon}</span>
                    <h3 className="section-title truncate">{label}</h3>
                </div>
                <div className="flex items-center gap-1">
                    <button onClick={onToggle} className={`p-1.5 rounded-lg transition-colors ${visible ? 'text-primary-500 hover:bg-primary-50' : 'text-gray-300 hover:bg-gray-100'}`}
                        title={visible ? 'Hide section' : 'Show section'}>
                        {visible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                    </button>
                    {visible && (
                        <button onClick={() => setCollapsed(!collapsed)} className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100 hover:text-gray-600 transition-colors">
                            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                    )}
                </div>
            </div>
            {visible && !collapsed && (
                <div className="mt-4 animate-fadeIn">
                    {children}
                </div>
            )}
        </div>
    );
}
