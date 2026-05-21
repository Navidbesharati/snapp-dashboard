import { ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";


export default function DataTable({ data, columns, title, onRowClick }) {
    const [sortConfig, setSortConfig] = useState({ Key: null, direction: 'asc' });

    const sortedData = [...data].sort((a, b) => {
        if (sortConfig.Key) {
            const aValue = a[sortConfig.Key];
            const bValue = b[sortConfig.Key];

            if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
            if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
    });

    const requestSort = (Key) => {
        let direction = 'asc';
        if (sortConfig.Key === Key && sortConfig.direction === 'asc') {
            direction = 'desc'
        }
        setSortConfig({ Key, direction });
    };

    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{title}</h3>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-50 dark:bg-gray-700/50 text-gray-500 dark:text-gray-400 text-sm">
                        <tr>
                            {columns.map((col, index) => (
                                <th
                                    key={index}
                                    className="px-6 py-4 font-medium cursor-pointer hover:text-gray-700 dark:hover:text-gray-200"
                                    onClick={() => col.accessor && requestSort(col.accessor)}
                                >
                                    <div className="flex items-center gap-2">
                                        {col.header}
                                        {sortConfig.Key === col.accessor && (
                                            sortConfig.direction === 'asc' ? <ChevronUp size={14} /> : <ChevronDown size={14} />
                                        )}
                                    </div>
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                        {sortedData.length > 0 ? (
                            sortedData.map((row, rowIndex) => (
                                <tr
                                    key={rowIndex}
                                    className="hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors cursor-pointer"
                                    onClick={() => onRowClick && onRowClick(row)}
                                >
                                    {columns.map((col, colIndex) => (
                                        <td key={colIndex} className="px-6 py-4 text-gray-700 dark:text-gray-300 ">
                                            {col.render ? col.render(row) : row[col.accessor]}
                                        </td>
                                    ))}

                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={columns.length} className="px-6 py-8 text-center text-gray-500">
                                    داده‌ای یافت نشد.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}