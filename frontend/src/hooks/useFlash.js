import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

// Reads a one-time `flash` message from location.state.
// Clears it immediately so refresh/back doesn't re-show it.
export function useFlash() {
  const location = useLocation();
  const navigate = useNavigate();
  const [flash, setFlash] = useState(location.state?.flash || null);

  useEffect(() => {
    if (location.state?.flash) {
      setFlash(location.state.flash);
      navigate(location.pathname, { replace: true, state: {} });
      const t = setTimeout(() => setFlash(null), 3000);
      return () => clearTimeout(t);
    }
  }, [location, navigate]);

  return [flash, setFlash];
}