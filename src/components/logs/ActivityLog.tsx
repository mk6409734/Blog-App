import React from 'react';
import { Card } from '@/components/ui/card';

type Activity = {
  id: string;
  user: string;
  action: string;
  timestamp: Date;
};

interface ActivityLogProps {
  activities: Activity[];
}

export const ActivityLog: React.FC<ActivityLogProps> = ({ activities }) => {
  return (
    <Card className="p-4">
      <h2 className="text-xl font-bold mb-4">Activity Log</h2>
      <div className="space-y-2">
        {activities.length > 0 ? (
          activities.map((activity) => (
            <div key={activity.id} className="border-b pb-2">
              <div className="flex justify-between">
                <span className="font-medium">{activity.user}</span>
                <span className="text-sm text-gray-500">
                  {new Date(activity.timestamp).toLocaleString()}
                </span>
              </div>
              <p className="text-sm">{activity.action}</p>
            </div>
          ))
        ) : (
          <p className="text-gray-500">No recent activities</p>
        )}
      </div>
    </Card>
  );
};

export default ActivityLog;