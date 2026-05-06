import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import Link from 'next/link';
import './globals.css';

export const metadata = {
  title: 'Notification System',
  description: 'Campus Hiring Evaluation - Frontend Track',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, backgroundColor: '#f5f5f5' }}>
        <AppBar position="sticky">
          <Toolbar>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>
              📬 Notification System
            </Typography>
            <Link href="/" passHref legacyBehavior>
              <Button color="inherit" sx={{ mr: 2 }}>
                All Notifications
              </Button>
            </Link>
            <Link href="/priority" passHref legacyBehavior>
              <Button color="inherit">
                Priority View
              </Button>
            </Link>
          </Toolbar>
        </AppBar>
        <Box sx={{ pt: 2 }}>
          {children}
        </Box>
      </body>
    </html>
  );
}
