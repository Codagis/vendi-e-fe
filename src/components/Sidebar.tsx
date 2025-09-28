import React from 'react';
import { 
  LayoutDashboard, 
  CreditCard, 
  Building2, 
  Store, 
  Users, 
  UserCog, 
  Tag, 
  Package, 
  Layers, 
  Archive, 
  ShoppingCart, 
  Truck, 
  Receipt, 
  BarChart3, 
  Bell,
  ChevronRight,
  Globe
} from 'lucide-react';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { PageType, MenuItem, MenuSection } from '../types';

interface SidebarProps {
  currentPage: PageType;
  onPageChange: (page: PageType) => void;
}

export function Sidebar({ currentPage, onPageChange }: SidebarProps): JSX.Element {
  const menuItems: MenuSection[] = [
    {
      section: 'Dashboard',
      items: [
        { id: 'dashboard', label: 'Painel Principal', icon: LayoutDashboard },
        { id: 'analytics', label: 'Análises', icon: BarChart3 },
      ]
    },
    {
      section: 'Configuração',
      items: [
        { id: 'plans', label: 'Planos', icon: CreditCard },
        { id: 'companies', label: 'Empresas', icon: Building2 },
        { id: 'stores', label: 'Lojas', icon: Store },
        { id: 'people', label: 'Pessoas', icon: Users },
        { id: 'profiles', label: 'Perfis', icon: UserCog },
      ]
    },
    {
      section: 'Produtos',
      items: [
        { id: 'segments', label: 'Segmentos', icon: Tag },
        { id: 'products', label: 'Produtos', icon: Package },
        { id: 'batches', label: 'Lotes', icon: Layers },
        { id: 'inventory', label: 'Estoque', icon: Archive },
      ]
    },
    {
      section: 'Vendas',
      items: [
        { id: 'orders', label: 'Pedidos', icon: ShoppingCart },
        { id: 'suppliers', label: 'Fornecedores', icon: Truck },
        { id: 'purchases', label: 'Compras', icon: Receipt },
      ]
    },
    {
      section: 'Website',
      items: [
        { id: 'website', label: 'Gerenciar Site', icon: Globe },
      ]
    },
    {
      section: 'Sistema',
      items: [
        { id: 'notifications', label: 'Notificações', icon: Bell },
      ]
    }
  ];

  return (
    <div className="w-64 bg-white border-r border-gray-200 shadow-sm flex flex-col h-full">
      {/* Header */}
      <div className="p-6 flex-shrink-0">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
            <Store className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-semibold text-gray-900">EcommercePro</h1>
            <p className="text-xs text-gray-500">Sistema de Gestão</p>
          </div>
        </div>
      </div>

      {/* Navigation - Scrollable */}
      <nav className="flex-1 overflow-y-auto px-3 pb-4">
        {menuItems.map((section, sectionIndex) => (
          <div key={section.section} className="mb-6">
            <h3 className="px-3 py-2 text-xs uppercase tracking-wider text-gray-500 font-medium">
              {section.section}
            </h3>
            <div className="space-y-1">
              {section.items.map((item) => (
                <Button
                  key={item.id}
                  variant={currentPage === item.id ? "secondary" : "ghost"}
                  className={`w-full justify-start h-9 px-3 ${
                    currentPage === item.id
                      ? "bg-blue-50 text-blue-700 border-r-2 border-blue-600"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                  onClick={() => onPageChange(item.id)}
                >
                  <item.icon className="w-4 h-4 mr-3" />
                  {item.label}
                  {currentPage === item.id && (
                    <ChevronRight className="w-4 h-4 ml-auto" />
                  )}
                </Button>
              ))}
            </div>
            {sectionIndex < menuItems.length - 1 && <Separator className="mt-4" />}
          </div>
        ))}
      </nav>


    </div>
  );
}