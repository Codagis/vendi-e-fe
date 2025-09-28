import { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { PlansManager } from './components/PlansManager';
import { CompaniesManager } from './components/CompaniesManager';
import { StoresManager } from './components/StoresManager';
import { PeopleManager } from './components/PeopleManager';
import { ProfilesManager } from './components/ProfilesManager';
import { SegmentsManager } from './components/SegmentsManager';
import { ProductsManager } from './components/ProductsManager';
import { BatchesManager } from './components/BatchesManager';
import { InventoryManager } from './components/InventoryManager';
import { OrdersManager } from './components/OrdersManager';
import { SuppliersManager } from './components/SuppliersManager';
import { PurchasesManager } from './components/PurchasesManager';
import { Analytics } from './components/Analytics';
import { Notifications } from './components/Notifications';
import { WebsiteManager } from './components/WebsiteManager';
import { Toaster } from './components/ui/sonner';
import { PageType } from './types';

export default function App(): JSX.Element {
  const [currentPage, setCurrentPage] = useState<PageType>('dashboard');

  const renderPage = (): JSX.Element => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'plans':
        return <PlansManager />;
      case 'companies':
        return <CompaniesManager />;
      case 'stores':
        return <StoresManager />;
      case 'people':
        return <PeopleManager />;
      case 'profiles':
        return <ProfilesManager />;
      case 'segments':
        return <SegmentsManager />;
      case 'products':
        return <ProductsManager />;
      case 'batches':
        return <BatchesManager />;
      case 'inventory':
        return <InventoryManager />;
      case 'orders':
        return <OrdersManager />;
      case 'suppliers':
        return <SuppliersManager />;
      case 'purchases':
        return <PurchasesManager />;
      case 'analytics':
        return <Analytics />;
      case 'website':
        return <WebsiteManager />;
      case 'notifications':
        return <Notifications />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="h-full">
        <Sidebar currentPage={currentPage} onPageChange={setCurrentPage} />
      </div>
      <main className="flex-1 overflow-auto">
        <div className="p-6">
          {renderPage()}
        </div>
      </main>
      <Toaster />
    </div>
  );
}