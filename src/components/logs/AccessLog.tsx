import React from 'react';
import { Card } from '@/components/ui/card';

type AccessEntry = {
  id: string;
  user: string;
  ipAddress: string;
  userAgent: string;
  page: string;
  timestamp: Date;
  status: 'success' | 'denied';
};

interface AccessLogProps {
  entries: AccessEntry[];
}

export const AccessLog: React.FC<AccessLogProps> = ({ entries }) => {
  return (
    <Card className="p-4">
      <h2 className="text-xl font-bold mb-4">Access Log</h2>
      <div className="space-y-3">
        {entries.length > 0 ? (
          entries.map((entry) => (
            <div 
              key={entry.id} 
              className={`border rounded-md p-3 ${
                entry.status === 'denied' ? 'border-red-200 bg-red-50 dark:bg-red-900/10' : 'border-green-200 bg-green-50 dark:bg-green-900/10'
              }`}
            >
              <div className="flex justify-between items-center mb-2">
                <span className="font-medium">{entry.user}</span>
                <span className={`px-2 py-1 rounded text-xs font-medium ${
                  entry.status === 'denied' 
                    ? 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-300' 
                    : 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300'
                }`}>
                  {entry.status.toUpperCase()}
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
                <div>
                  <span className="text-gray-500 dark:text-gray-400">IP Address:</span> {entry.ipAddress}
                </div>
                <div>
                  <span className="text-gray-500 dark:text-gray-400">Page:</span> {entry.page}
                </div>
                <div className="md:col-span-2">
                  <span className="text-gray-500 dark:text-gray-400">User Agent:</span> {entry.userAgent}
                </div>
                <div className="md:col-span-2 text-gray-500 dark:text-gray-400 text-xs">
                  {new Date(entry.timestamp).toLocaleString()}
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No access entries recorded</p>
        )}
      </div>
    </Card>
  );
};

export default AccessLog;