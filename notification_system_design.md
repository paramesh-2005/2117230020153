# Notification System Design

## Overview
A comprehensive notification management system with real-time updates, priority-based filtering, and read status tracking for users across multiple notification types.

## Architecture

### Frontend Components

#### 1. **Pages**
- **index.js** - Main notification dashboard with filtering and pagination
- **priority.js** - Priority-based notification view with custom sorting

#### 2. **Utilities**
- **readStatus.js** - Manages read/unread status tracking using localStorage
- **prioritySort.js** - Implements priority-based sorting algorithm

#### 3. **Logging Middleware**
- **logger.js** - Centralized logging system that communicates with Test Server
  - Captures user interactions
  - Logs API calls and errors
  - Provides stack traces for debugging

### Data Flow

```
User Interaction
    ↓
Component (Page)
    ↓
API Call (axios) → Test Server
    ↓
Log Middleware (Log function)
    ↓
Test Server API (/evaluation-service/logs)
    ↓
Response → UI Update
```

## API Integration

### Notifications Endpoint
- **URL**: `http://20.207.122.201/evaluation-service/notifications`
- **Method**: GET
- **Authentication**: Bearer Token in Authorization header
- **Response**: List of notifications with Type, Message, Timestamp, ID

### Logging Endpoint
- **URL**: `http://20.207.122.201/evaluation-service/logs`
- **Method**: POST
- **Authentication**: Bearer Token in Authorization header
- **Payload**:
  ```json
  {
    "stack": "frontend",
    "level": "info|warn|error|debug|fatal",
    "package": "api|component|hook|page|state|style|auth|config|middleware|utils",
    "message": "descriptive log message"
  }
  ```

## Features

### 1. **Notification Display**
- Real-time notification fetching from server
- Responsive card-based layout using Material-UI
- Timestamp display for each notification

### 2. **Filtering**
- Filter notifications by Type (All, Placement, Result, Event)
- Dynamic dropdown selector
- Instant UI updates on filter change

### 3. **Priority Sorting**
- Custom weighting system:
  - Placement: Weight 3 (Highest)
  - Result: Weight 2 (Medium)
  - Event: Weight 1 (Lowest)
- Secondary sort by timestamp (newest first)

### 4. **Read Status Management**
- Mark notifications as read on click
- Visual opacity change for read items
- localStorage persistence across sessions

### 5. **Pagination**
- Configurable items per page
- Support for top-N queries (10, 15, 20 items)

### 6. **Comprehensive Logging**
- **Page Load**: Logs when pages are initialized
- **API Calls**: Logs notification fetches with status
- **User Actions**: Logs filter changes, read status updates
- **Errors**: Captures and logs API failures
- **Performance**: Logs operation completion times

## Logging Strategy

### Frontend-Specific Packages
- `page` - Page lifecycle events (load, mount, unmount)
- `component` - Component interactions and state changes
- `api` - API request/response logging
- `state` - State updates and data transformations
- `style` - UI rendering and theme changes
- `hook` - Custom hook lifecycle events

### Common Packages
- `auth` - Authentication and token management
- `config` - Configuration and environment setup
- `middleware` - Middleware operations
- `utils` - Utility function execution

## Logging Examples

```javascript
// Page load event
Log("frontend", "info", "page", "Notification dashboard loaded");

// API call start
Log("frontend", "info", "api", "Fetching notifications");

// Filter change
Log("frontend", "info", "component", "Filter changed to: Placement");

// Error handling
Log("frontend", "error", "api", "Failed to fetch notifications: Network error");

// User action
Log("frontend", "info", "state", "Marked notification 123 as read");

// Debug information
Log("frontend", "debug", "api", "API response time: 245ms");
```

## Technologies Used

- **React** - UI framework
- **Material-UI** - Component library for styled UI
- **Axios** - HTTP client for API communication
- **localStorage** - Client-side persistence
- **JavaScript** - Primary language

## Directory Structure

```
notification_app_fe/
├── pages/
│   ├── index.js           # Main dashboard
│   └── priority.js        # Priority view
├── utils/
│   ├── readStatus.js      # Read status management
│   └── prioritySort.js    # Sorting logic
└── README.md

logging_middleware/
├── logger.js              # Logging service
├── test.js                # Logging tests
├── package.json
└── node_modules/

notification_app_be/
├── [Backend API services]

notification_system_design.md  # This document
```

## Performance Considerations

- Efficient localStorage caching for read status
- Lazy loading of notifications
- Debounced API calls on filter changes
- Optimized re-renders using React hooks

## Security

- JWT token-based authentication
- Secure Bearer token transmission
- No sensitive data in logs
- XSS protection through React's JSX

## Future Enhancements

- Real-time WebSocket updates
- Push notifications
- Notification grouping and batching
- User preferences and notification settings
- Advanced analytics dashboard
- Dark mode support
- Internationalization (i18n)
