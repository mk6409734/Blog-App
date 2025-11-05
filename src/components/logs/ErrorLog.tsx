import React from 'react';
import { Card } from '@/components/ui/card';

type Error = {
  id: string;
  message: string;
  stack?: string;
  timestamp: Date;
  severity: 'low' | 'medium' | 'high' | 'critical';
};

interface ErrorLogProps {
  errors: Error[];
}

export const ErrorLog: React.FC<ErrorLogProps> = ({ errors }) => {
  const getSeverityColor = (severity: Error['severity']) => {
    switch (severity) {
      case 'low':
        return 'bg-blue-100 text-blue-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'high':
        return 'bg-orange-100 text-orange-800';
      case 'critical':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Card className="p-4">
      <h2 className="text-xl font-bold mb-4">Error Log</h2>
      <div className="space-y-3">
        {errors.length > 0 ? (
          errors.map((error) => (
            <div key={error.id} className="border rounded-md p-3">
              <div className="flex justify-between items-center mb-2">
                <span className={`px-2 py-1 rounded text-xs font-medium ${getSeverityColor(error.severity)}`}>
                  {error.severity.toUpperCase()}
                </span>
                <span className="text-sm text-gray-500">
                  {new Date(error.timestamp).toLocaleString()}
                </span>
              </div>
              <p className="font-medium text-red-600">{error.message}</p>
              {error.stack && (
                <details className="mt-2">
                  <summary className="text-sm cursor-pointer">Stack trace</summary>
                  <pre className="text-xs bg-gray-100 p-2 mt-1 overflow-x-auto">
                    {error.stack}
                  </pre>
                </details>
              )}
            </div>
          ))
        ) : (
          <p className="text-gray-500">No errors recorded</p>
        )}
      </div>
    </Card>
  );
};

export default ErrorLog;