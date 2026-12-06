'use client';

import React, { useEffect } from 'react';
import { ADMIN_USERNAME, getAdminSession } from '@/lib/admin-auth';

export default function SecurityGuard() {
  useEffect(() => {
    // Check if user is the owner (username: developer@73019 or debug search param is set)
    const isOwnerBypass = () => {
      if (typeof window === 'undefined') return false;
      const params = new URLSearchParams(window.location.search);
      if (params.get('debug') === 'owner') return true;

      if (getAdminSession()?.user?.email === ADMIN_USERNAME) return true;

      // Check session email from localStorage auth key
      try {
        const stored = localStorage.getItem('sb-qxbslcosgchqdntmoknq-auth-token');
        if (stored) {
          const auth = JSON.parse(stored);
          if (auth?.user?.email === ADMIN_USERNAME) return true;
        }
      } catch (e) {
        // ignore
      }
      return false;
    };

    if (isOwnerBypass()) {
      console.log('SecurityGuard: Owner bypass active. DevTools protections disabled.');
      return;
    }

    // Disable Right-Click Context Menu
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    // Disable Inspection Hotkeys
    const handleKeyDown = (e: KeyboardEvent) => {
      // F12 key
      if (e.key === 'F12' || e.keyCode === 123) {
        e.preventDefault();
        return false;
      }
      // Ctrl+Shift+I (inspect element)
      if (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.keyCode === 73)) {
        e.preventDefault();
        return false;
      }
      // Ctrl+Shift+J (console panel)
      if (e.ctrlKey && e.shiftKey && (e.key === 'J' || e.keyCode === 74)) {
        e.preventDefault();
        return false;
      }
      // Ctrl+Shift+C (inspect layout element)
      if (e.ctrlKey && e.shiftKey && (e.key === 'C' || e.keyCode === 67)) {
        e.preventDefault();
        return false;
      }
      // Ctrl+U (view page source)
      if (e.ctrlKey && (e.key === 'U' || e.keyCode === 85)) {
        e.preventDefault();
        return false;
      }
    };

    // Periodic debugger execution loop to crash devtools execution panel
    const debuggerInterval = setInterval(() => {
      const startTime = performance.now();
      // debugger statement pauses thread if DevTools is open
      (function() {
        return function(a: any) {}
      })()("bugger");
      
      const endTime = performance.now();
      // If execution paused due to debugger statement, elapsed time will be high
      if (endTime - startTime > 100) {
        // DevTools is open
        console.clear();
        document.body.innerHTML = `
          <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;background-color:#0F172A;color:#EF4444;font-family:sans-serif;text-align:center;padding:24px;">
            <h1 style="font-size:24px;font-weight:bold;margin-bottom:12px;">Inspection Blocked</h1>
            <p style="color:#94A3B8;font-size:14px;max-width:400px;line-height:1.6;">
              Source code inspection is restricted to the platform owner. Access DevTools has been disabled for safety parameters.
            </p>
          </div>
        `;
      }
    }, 1000);

    window.addEventListener('contextmenu', handleContextMenu);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('contextmenu', handleContextMenu);
      window.removeEventListener('keydown', handleKeyDown);
      clearInterval(debuggerInterval);
    };
  }, []);

  return null;
}
