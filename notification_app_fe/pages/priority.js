import { useEffect, useState } from "react";
import axios from "axios";
import { sortNotifications } from "../utils/prioritySort";
import { markAsRead, isRead } from "../utils/readStatus";
import {
  Container,
  Card,
  CardContent,
  Typography,
  Select,
  MenuItem,
  CircularProgress,
  Box,
} from "@mui/material";
import { Log } from "../../logging_middleware/logger";

// API Configuration
const API_URL = "http://20.207.122.201/evaluation-service/notifications";
const TOKEN = process.env.NEXT_PUBLIC_API_TOKEN || "";

const TOP_N_OPTIONS = [10, 15, 20];

/**
 * Priority Component - Displays notifications sorted by priority
 * Features: Priority-based sorting, configurable top-N display
 */
export default function Priority() {
  const [data, setData] = useState([]);
  const [topN, setTopN] = useState(10);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Fetches and sorts notifications by priority
   */
  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      const startTime = Date.now();
      Log("frontend", "info", "api", `Fetching notifications for priority view (topN=${topN})`);

      const res = await axios.get(API_URL, {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      });

      const sortedData = sortNotifications(res.data.notifications);
      const topItems = sortedData.slice(0, topN);
      setData(topItems);

      const fetchTime = Date.now() - startTime;
      Log("frontend", "info", "api", `Fetched and sorted ${topItems.length} top priority notifications in ${fetchTime}ms`);
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message || "Unknown error";
      setError(errorMsg);
      Log("frontend", "error", "api", `Priority fetch failed: ${errorMsg}`);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Fetch data when topN changes
   */
  useEffect(() => {
    fetchData();
  }, [topN]);

  /**
   * Log page mount
   */
  useEffect(() => {
    Log("frontend", "info", "page", "Priority notifications page loaded");
  }, []);

  /**
   * Handle top-N selection change
   */
  const handleTopNChange = (e) => {
    const newValue = e.target.value;
    setTopN(newValue);
    Log("frontend", "info", "component", `Priority display updated: Top ${newValue} notifications`);
  };

  /**
   * Handle notification click
   */
  const handleNotificationClick = (item) => {
    markAsRead(item.ID);
    Log("frontend", "info", "component", `Priority notification marked as read: ${item.Type}`);
  };

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        Priority Notifications
      </Typography>

      {/* Top N Selector */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="subtitle2" sx={{ mb: 1 }}>
          Show Top:
        </Typography>
        <Select
          value={topN}
          onChange={handleTopNChange}
          fullWidth
          size="small"
        >
          <MenuItem value={10}>Top 10</MenuItem>
          <MenuItem value={15}>Top 15</MenuItem>
          <MenuItem value={20}>Top 20</MenuItem>
        </Select>
      </Box>

      {/* Error Message */}
      {error && (
        <Box sx={{ mb: 2, p: 2, bgcolor: "#ffebee", borderRadius: 1 }}>
          <Typography color="error">Error: {error}</Typography>
        </Box>
      )}

      {/* Loading Indicator */}
      {loading && (
        <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
          <CircularProgress />
        </Box>
      )}

      {/* Notifications List */}
      {!loading && data.length === 0 && (
        <Typography color="textSecondary">No notifications to display</Typography>
      )}

      {!loading &&
        data.map((item, index) => (
          <Card
            key={item.ID}
            onClick={() => handleNotificationClick(item)}
            sx={{
              mt: 2,
              cursor: "pointer",
              opacity: isRead(item.ID) ? 0.6 : 1,
              transition: "all 0.3s ease",
              borderLeft: "4px solid",
              borderLeftColor: item.Type === "Placement" ? "#d32f2f" : item.Type === "Result" ? "#f57c00" : "#1976d2",
              "&:hover": {
                boxShadow: 3,
              },
            }}
          >
            <CardContent>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  #{index + 1} - {item.Type}
                </Typography>
              </Box>
              <Typography color="textSecondary" sx={{ mt: 1 }}>
                {item.Message}
              </Typography>
              <Typography variant="caption" sx={{ mt: 2, display: "block" }}>
                {new Date(item.Timestamp).toLocaleString()}
              </Typography>
            </CardContent>
          </Card>
        ))}
    </Container>
  );
}