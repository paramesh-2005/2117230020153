import { useEffect, useState } from "react";
import axios from "axios";
import { markAsRead, isRead } from "../utils/readStatus";
import { Log } from "../../logging_middleware/logger";
import {
  Container,
  Select,
  MenuItem,
  Card,
  CardContent,
  Typography,
  Button,
  CircularProgress,
  Box,
} from "@mui/material";

// API Configuration
const API_URL = "http://20.207.122.201/evaluation-service/notifications";
const TOKEN = process.env.NEXT_PUBLIC_API_TOKEN || "";

/**
 * Home Component - Displays all notifications with filtering and pagination
 * Features: Filter by type, pagination controls, read status tracking
 */
export default function Home() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  /**
   * Fetches notifications from API with current filters
   */
  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      const startTime = Date.now();
      Log("frontend", "info", "api", `Fetching notifications: type=${type}, page=${page}`);

      const res = await axios.get(API_URL, {
        params: {
          limit: 10,
          page: page,
          notification_type: type !== "All" ? type : undefined,
        },
        headers: {
          Authorization: `Bearer ${TOKEN}`,
        },
      });

      const fetchTime = Date.now() - startTime;
      setData(res.data.notifications || []);
      Log("frontend", "info", "api", `Notifications fetched successfully in ${fetchTime}ms`);
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message || "Unknown error";
      setError(errorMsg);
      Log("frontend", "error", "api", `Failed to fetch notifications: ${errorMsg}`);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Fetch data when page or type filter changes
   */
  useEffect(() => {
    fetchData();
  }, [page, type]);

  /**
   * Log page mount
   */
  useEffect(() => {
    Log("frontend", "info", "page", "Home page loaded");
  }, []);

  /**
   * Handle notification card click to mark as read
   */
  const handleNotificationClick = (item) => {
    markAsRead(item.ID);
    Log("frontend", "info", "component", `Notification marked as read: ${item.Type} - ${item.ID}`);
  };

  /**
   * Handle filter change
   */
  const handleFilterChange = (e) => {
    const newType = e.target.value;
    setType(newType);
    setPage(1);
    Log("frontend", "info", "component", `Notification filter changed to: ${newType}`);
  };

  /**
   * Handle pagination
   */
  const handleNextPage = () => {
    setPage(page + 1);
    Log("frontend", "info", "component", `Navigated to page: ${page + 1}`);
  };

  const handlePrevPage = () => {
    if (page > 1) {
      setPage(page - 1);
      Log("frontend", "info", "component", `Navigated to page: ${page - 1}`);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        All Notifications
      </Typography>

      {/* Filter Section */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="subtitle2" sx={{ mb: 1 }}>
          Filter by Type:
        </Typography>
        <Select
          value={type}
          onChange={handleFilterChange}
          fullWidth
          size="small"
        >
          <MenuItem value="All">All Types</MenuItem>
          <MenuItem value="Event">Event</MenuItem>
          <MenuItem value="Result">Result</MenuItem>
          <MenuItem value="Placement">Placement</MenuItem>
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
        <Typography color="textSecondary">No notifications found</Typography>
      )}

      {!loading &&
        data.map((item) => (
          <Card
            key={item.ID}
            onClick={() => handleNotificationClick(item)}
            sx={{
              mt: 2,
              cursor: "pointer",
              opacity: isRead(item.ID) ? 0.6 : 1,
              transition: "all 0.3s ease",
              "&:hover": {
                boxShadow: 3,
              },
            }}
          >
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                {item.Type}
              </Typography>
              <Typography color="textSecondary" sx={{ mt: 1 }}>
                {item.Message}
              </Typography>
              <Typography variant="caption" sx={{ mt: 2, display: "block" }}>
                {new Date(item.Timestamp).toLocaleString()}
              </Typography>
            </CardContent>
          </Card>
        ))}

      {/* Pagination Controls */}
      {!loading && data.length > 0 && (
        <Box sx={{ mt: 4, display: "flex", justifyContent: "space-between" }}>
          <Button
            variant="outlined"
            onClick={handlePrevPage}
            disabled={page === 1}
          >
            ← Previous
          </Button>
          <Typography sx={{ alignSelf: "center" }}>Page {page}</Typography>
          <Button variant="outlined" onClick={handleNextPage}>
            Next →
          </Button>
        </Box>
      )}
    </Container>
  );
}