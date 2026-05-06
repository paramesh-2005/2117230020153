import { Log } from "../../logging_middleware/logger";

// Priority weights for notification types
const PRIORITY_WEIGHTS = {
  Placement: 3,  // Highest priority
  Result: 2,     // Medium priority
  Event: 1,      // Low priority
};

/**
 * Sorts notifications by priority and timestamp
 * Priority: Placement > Result > Event
 * Secondary sort: Most recent first
 * @param {Array} notifications - Array of notification objects
 * @returns {Array} - Sorted array of notifications
 */
export const sortNotifications = (notifications) => {
  if (!Array.isArray(notifications)) {
    Log("frontend", "warn", "component", "sortNotifications received non-array data");
    return [];
  }

  try {
    const sorted = [...notifications].sort((a, b) => {
      // Primary sort: by priority weight
      const weightDiff = PRIORITY_WEIGHTS[b.Type] - PRIORITY_WEIGHTS[a.Type];
      if (weightDiff !== 0) {
        return weightDiff;
      }
      // Secondary sort: by timestamp (newest first)
      return new Date(b.Timestamp) - new Date(a.Timestamp);
    });

    Log("frontend", "debug", "component", `Sorted ${sorted.length} notifications by priority`);
    return sorted;
  } catch (err) {
    Log("frontend", "error", "component", `Error sorting notifications: ${err.message}`);
    return notifications;
  }
};

/**
 * Gets the priority weight for a notification type
 * @param {string} type - The notification type
 * @returns {number} - The priority weight
 */
export const getPriorityWeight = (type) => {
  return PRIORITY_WEIGHTS[type] || 0;
};