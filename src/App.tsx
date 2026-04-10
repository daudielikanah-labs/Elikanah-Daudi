/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import BottomNav from './components/BottomNav';
import Dashboard from './components/Dashboard';

export default function App() {
  return (
    <div className="flex min-h-screen bg-background text-on-surface">
      <Sidebar />
      
      <main className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
        <TopBar />
        <Dashboard />
      </main>

      <BottomNav />
    </div>
  );
}
