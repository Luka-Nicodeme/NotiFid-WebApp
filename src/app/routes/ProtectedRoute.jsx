import { useEffect, useState } from "react";
import { Navigate, useLocation } from "react-router-dom";
import {
  clearMockSession,
  hasActiveSession,
  touchSessionActivity,
} from "../session/mockSession";

const ACTIVITY_EVENTS = [
  "click",
  "keydown",
  "mousemove",
  "scroll",
  "touchstart",
];
const SESSION_CHECK_INTERVAL_MS = 60 * 1000;

function ProtectedRoute({ children }) {
  const location = useLocation();
  const [isAuthenticated, setIsAuthenticated] = useState(hasActiveSession);

  useEffect(() => {
    if (!isAuthenticated) {
      return undefined;
    }

    const handleActivity = () => {
      touchSessionActivity();
    };

    const checkSession = () => {
      const activeSession = hasActiveSession();

      if (!activeSession) {
        clearMockSession();
      }

      setIsAuthenticated(activeSession);
    };

    ACTIVITY_EVENTS.forEach((eventName) => {
      window.addEventListener(eventName, handleActivity);
    });

    const intervalId = window.setInterval(
      checkSession,
      SESSION_CHECK_INTERVAL_MS,
    );

    return () => {
      ACTIVITY_EVENTS.forEach((eventName) => {
        window.removeEventListener(eventName, handleActivity);
      });
      window.clearInterval(intervalId);
    };
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return <Navigate to="/" replace state={{ from: location.pathname }} />;
  }

  return children;
}

export default ProtectedRoute;
