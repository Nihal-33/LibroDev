'use client';

import { useEffect } from 'react';
import { ADMIN_AUTH_EVENT, fetchAdminSession } from '@/lib/admin-auth';

export default function SecurityGuard() {
  useEffect(() => {
    let active = true;
    let isOwner = false;

    const handleContextMenu = (e: MouseEvent) => {
      if (!isOwner) {
        e.preventDefault();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isOwner) return;

      const key = (e.key || '').toUpperCase();
      // F12 key
      if (e.key === 'F12') {
        e.preventDefault();
        return;
      }
      // Ctrl+Shift+I / J / C (DevTools inspect/console)
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (key === 'I' || key === 'J' || key === 'C')) {
        e.preventDefault();
        return;
      }
      // Ctrl+U / Cmd+Option+U (view page source)
      if ((e.ctrlKey || e.metaKey) && key === 'U') {
        e.preventDefault();
      }
    };

    const syncAdminStatus = async () => {
      const sess = await fetchAdminSession();
      if (!active) return;
      isOwner = Boolean(sess?.user?.user_metadata?.role === 'admin');
    };

    void syncAdminStatus();
    window.addEventListener(ADMIN_AUTH_EVENT, syncAdminStatus);
    window.addEventListener('contextmenu', handleContextMenu);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      active = false;
      window.removeEventListener(ADMIN_AUTH_EVENT, syncAdminStatus);
      window.removeEventListener('contextmenu', handleContextMenu);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return null;
}
