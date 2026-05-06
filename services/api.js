import axios from "axios";
import { Log } from "../../logging_middleware/logger";

const BASE_URL = "http://20.207.122.201/evaluation-service";

export const fetchNotifications = async () => {
  try {
    Log("frontend", "info", "api", "Fetching notifications");

    const res = await axios.get(`${BASE_URL}/notifications`, {
      headers: {
        Authorization: `Bearer ${process.env.NEXT_PUBLIC_API_TOKEN || ""}`
      }
    });

    Log("frontend", "info", "api", "Fetched successfully");

    return res.data.notifications;
  } catch (err) {
    Log("frontend", "error", "api", "Fetch failed");
    throw err;
  }
};