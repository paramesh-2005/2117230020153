import { Log } from "../../logging_middleware/logger";

/**
 * Marks a notification as read in localStorage
 * @param {string|number} id - The notification ID to mark as read
 */
export const markAsRead = (id) => {
  try {
    let read = JSON.parse(localStorage.getItem("read")) || [];
    if (!read.includes(id)) {
      read.push(id);
      localStorage.setItem("read", JSON.stringify(read));
      Log("frontend", "info", "state", `Notification ${id} marked as read`);
    }
  } catch (err) {
    Log("frontend", "error", "state", `Failed to mark notification as read: ${err.message}`);
  }
};

/**
 * Checks if a notification has been read
 * @param {string|number} id - The notification ID to check
 * @returns {boolean} - True if the notification has been read
 */
export const isRead = (id) => {
  try {
    let read = JSON.parse(localStorage.getItem("read")) || [];
    return read.includes(id);
  } catch (err) {
    Log("frontend", "warn", "state", `Error checking read status: ${err.message}`);
    return false;
  }
};

/**
 * Clears all read notifications from localStorage
 */
export const clearReadStatus = () => {
  try {
    localStorage.removeItem("read");
    Log("frontend", "info", "state", "All read statuses cleared");
  } catch (err) {
    Log("frontend", "error", "state", `Failed to clear read status: ${err.message}`);
  }
};