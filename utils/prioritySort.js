'use client';

import { Log } from '../logging_middleware/logger';

const PRIORITY_WEIGHTS = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

/**
 * Sorts notifications by priority and timestamp
 */
export const sortNotifications = (notifications) => {
  if (!Array.isArray(notifications)) {
    Log('frontend', 'warn', 'component', 'sortNotifications received non-array data');
    return [];
  }

  try {
    const sorted = [...notifications].sort((a, b) => {
      const weightDiff = PRIORITY_WEIGHTS[b.Type] - PRIORITY_WEIGHTS[a.Type];
      if (weightDiff !== 0) {
        return weightDiff;
      }
      return new Date(b.Timestamp) - new Date(a.Timestamp);
    });

    Log('frontend', 'debug', 'component', `Sorted ${sorted.length} notifications by priority`);
    return sorted;
  } catch (err) {
    Log('frontend', 'error', 'component', `Error sorting notifications: ${err.message}`);
    return notifications;
  }
};

export const getPriorityWeight = (type) => {
  return PRIORITY_WEIGHTS[type] || 0;
};
