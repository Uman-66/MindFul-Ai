import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Box, Button, Typography } from '@mui/material';

import AppShell from './components/AppShell';
import Welcome from './pages/Welcome';
import SignIn from './pages/SignIn';
import Today from './pages/Today';
import Journal from './pages/Journal';
import Voice from './pages/Voice';
import Context from './pages/Context';
import CheckinDone from './pages/CheckinDone';
import Dashboard from './pages/Dashboard';
import EntryDetail from './pages/EntryDetail';
import Support from './pages/Support';
import Settings from './pages/Settings';
import Crisis from './pages/Crisis';

function NotFound() {
  return (
    <Box sx={{ textAlign: 'center', py: 8 }}>
      <Typography variant="h1" component="h1">
        Page not found
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mt: 1, mb: 3 }}>
        This page does not exist.
      </Typography>
      <Button variant="contained" href="/today">
        Go to Today
      </Button>
    </Box>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/signin" element={<SignIn />} />

        <Route
          path="/today"
          element={
            <AppShell>
              <Today />
            </AppShell>
          }
        />
        <Route
          path="/checkin/journal"
          element={
            <AppShell>
              <Journal />
            </AppShell>
          }
        />
        <Route
          path="/checkin/voice"
          element={
            <AppShell>
              <Voice />
            </AppShell>
          }
        />
        <Route
          path="/checkin/context"
          element={
            <AppShell>
              <Context />
            </AppShell>
          }
        />
        <Route
          path="/checkin/done"
          element={
            <AppShell>
              <CheckinDone />
            </AppShell>
          }
        />
        <Route
          path="/dashboard"
          element={
            <AppShell>
              <Dashboard />
            </AppShell>
          }
        />
        <Route
          path="/dashboard/entry/:id"
          element={
            <AppShell>
              <EntryDetail />
            </AppShell>
          }
        />
        <Route
          path="/support"
          element={
            <AppShell>
              <Support />
            </AppShell>
          }
        />
        <Route
          path="/settings"
          element={
            <AppShell>
              <Settings />
            </AppShell>
          }
        />
        <Route
          path="/support/crisis"
          element={
            <AppShell>
              <Crisis />
            </AppShell>
          }
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
