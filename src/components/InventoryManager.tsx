import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Plus, Edit, Trash2, Package, AlertTriangle, Search, Filter, Bell, TrendingDown, TrendingUp, Archive } from 'lucide-react';
import { toast } from 'sonner';
import { Progress } from './ui/progress';

interface InventoryItem {
  id: string;
  product_id: string;
  product_name: string;
  product_sku: string;
  store_id: string;
  store_name: string;
  batch_id: string;
  batch_code: string;
  current_quantity: number;
  reserved_quantity: number;
  available_quantity: number;
  min_stock: number;
  max_stock: number;
  unit_cost: number;
  total_value: number;
  last_movement: string;
  status: 'available' | 'low_stock' | 'out_of_stock' | 'overstock';
  notify_users: string[];
  created_at: string;
}

export function InventoryManager() {
  const [inventory, setInventory] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStore, setSelectedStore] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const [formData, setFormData] = useState({
    product_id: '',
    store_id: '',
    batch_id: '',
    current_quantity: '',
    min_stock: '',
    max_stock: '',
    unit_cost: ''
  });

  // Mock data for stores and products
  const stores = [
    { id: '1', name: 'TechCorp Centro' },
    { id: '2', name: 'TechCorp Shopping' },
    { id: '3', name: 'Virtual Plus RJ' }
  ];

  const products = [
    { id: '1', name: 'iPhone 15 Pro Max', sku: 'IPH15PM256TN' },
    { id: '2', name: 'MacBook Air M2', sku: 'MBAM28256GE' },
    { id: '3', name: 'Camiseta Premium', sku: 'CAMPREMBM' }
  ];

  const batches = [
    { id: '1', code: 'LT001-2024', product_id: '1' },
    { id: '2', code: 'LT002-2024', product_id: '2' },
    { id: '3', code: 'LT003-2024', product_id: '3' }
  ];

  // Mock inventory data
  const mockInventory: InventoryItem[] = [
    {
      id: '1',
      product_id: '1',
      product_name: 'iPhone 15 Pro Max',
      product_sku: 'IPH15PM256TN',
      store_id: '1',
      store_name: 'TechCorp Centro',
      batch_id: '1',
      batch_code: 'LT001-2024',
      current_quantity: 8,
      reserved_quantity: 2,
      available_quantity: 6,
      min_stock: 10,
      max_stock: 50,
      unit_cost: 7500.00,
      total_value: 60000.00,
      last_movement: '2024-01-25',
      status: 'low_stock',
      notify_users: ['joao@techcorp.com.br', 'maria@techcorp.com.br'],
      created_at: '2024-01-15'
    },
    {
      id: '2',
      product_id: '2',
      product_name: 'MacBook Air M2',
      product_sku: 'MBAM28256GE',
      store_id: '1',
      store_name: 'TechCorp Centro',
      batch_id: '2',
      batch_code: 'LT002-2024',
      current_quantity: 15,
      reserved_quantity: 3,
      available_quantity: 12,
      min_stock: 5,
      max_stock: 30,
      unit_cost: 6800.00,
      total_value: 102000.00,
      last_movement: '2024-01-24',
      status: 'available',
      notify_users: [],
      created_at: '2024-01-10'
    },
    {
      id: '3',
      product_id: '3',
      product_name: 'Camiseta Premium',
      product_sku: 'CAMPREMBM',
      store_id: '2',
      store_name: 'TechCorp Shopping',
      batch_id: '3',
      batch_code: 'LT003-2024',
      current_quantity: 0,
      reserved_quantity: 0,
      available_quantity: 0,
      min_stock: 50,
      max_stock: 200,
      unit_cost: 25.00,
      total_value: 0.00,
      last_movement: '2024-01-20',
      status: 'out_of_stock',
      notify_users: ['carlos@techcorp.com.br'],
      created_at: '2024-01-08'
    },
    {
      id: '4',
      product_id: '1',
      product_name: 'iPhone 15 Pro Max',
      product_sku: 'IPH15PM256TN',
      store_id: '3',
      store_name: 'Virtual Plus RJ',
      batch_id: '1',
      batch_code: 'LT001-2024',
      current_quantity: 25,
      reserved_quantity: 5,
      available_quantity: 20,
      min_stock: 10,
      max_stock: 30,
      unit_cost: 7500.00,
      total_value: 187500.00,
      last_movement: '2024-01-26',
      status: 'available',
      notify_users: [],
      created_at: '2024-01-12'
    }
  ];

  useEffect(() => {
    loadInventory();
  }, []);

  const loadInventory = async () => {
    try {
      // Using mock data for demonstration
      setTimeout(() => {
        setInventory(mockInventory);
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error loading inventory:', error);
      toast.error('Erro ao carregar estoque');
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-green-100 text-green-800';
      case 'low_stock':
        return 'bg-yellow-100 text-yellow-800';
      case 'out_of_stock':
        return 'bg-red-100 text-red-800';
      case 'overstock':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'available':
        return 'Disponível';
      case 'low_stock':
        return 'Estoque baixo';
      case 'out_of_stock':
        return 'Sem estoque';
      case 'overstock':
        return 'Excesso';
      default:
        return status;
    }
  };

  const handleNotifyRestock = async (itemId: string) => {
    try {
      // In a real application, this would send email notifications
      toast.success('Notificações de reposição enviadas!');
    } catch (error) {
      console.error('Error sending notifications:', error);
      toast.error('Erro ao enviar notificações');
    }
  };

  const handleAdjustStock = async (itemId: string, newQuantity: number) => {
    try {
      const updatedInventory = inventory.map(item => {
        if (item.id === itemId) {
          const available = newQuantity - item.reserved_quantity;
          let status: InventoryItem['status'] = 'available';
          
          if (newQuantity === 0) {
            status = 'out_of_stock';
          } else if (newQuantity <= item.min_stock) {
            status = 'low_stock';
          } else if (newQuantity >= item.max_stock) {
            status = 'overstock';
          }

          return {
            ...item,
            current_quantity: newQuantity,
            available_quantity: available,
            total_value: newQuantity * item.unit_cost,
            status,
            last_movement: new Date().toISOString().split('T')[0]
          };
        }
        return item;
      });

      setInventory(updatedInventory);
      toast.success('Estoque ajustado com sucesso!');
    } catch (error) {
      console.error('Error adjusting stock:', error);
      toast.error('Erro ao ajustar estoque');
    }
  };

  const filteredInventory = inventory.filter(item => {
    const matchesSearch = item.product_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.product_sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.store_name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStore = selectedStore === 'all' || item.store_id === selectedStore;
    const matchesStatus = selectedStatus === 'all' || item.status === selectedStatus;
    return matchesSearch && matchesStore && matchesStatus;
  });

  // Calculate summary stats
  const totalValue = inventory.reduce((sum, item) => sum + item.total_value, 0);
  const lowStockCount = inventory.filter(item => item.status === 'low_stock').length;
  const outOfStockCount = inventory.filter(item => item.status === 'out_of_stock').length;
  const totalItems = inventory.reduce((sum, item) => sum + item.current_quantity, 0);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            Controle de Estoque
          </h1>
          <p className="text-gray-600">Gerencie o estoque de todas as suas lojas</p>
        </div>
        
        <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
          <Plus className="w-4 h-4 mr-2" />
          Ajuste de Estoque
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Valor Total em Estoque</CardTitle>
            <Package className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-700">R$ {(totalValue / 1000).toFixed(0)}k</div>
            <p className="text-xs text-gray-500">{totalItems} itens total</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Estoque Baixo</CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-700">{lowStockCount}</div>
            <p className="text-xs text-gray-500">produtos precisam reposição</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Sem Estoque</CardTitle>
            <TrendingDown className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-700">{outOfStockCount}</div>
            <p className="text-xs text-gray-500">produtos indisponíveis</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Lojas Ativas</CardTitle>
            <Archive className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-700">{stores.length}</div>
            <p className="text-xs text-gray-500">pontos de venda</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Buscar por produto, SKU ou loja..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="w-48">
              <Select value={selectedStore} onValueChange={setSelectedStore}>
                <SelectTrigger>
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas as lojas</SelectItem>
                  {stores.map((store) => (
                    <SelectItem key={store.id} value={store.id}>
                      {store.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="w-48">
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os status</SelectItem>
                  <SelectItem value="available">Disponível</SelectItem>
                  <SelectItem value="low_stock">Estoque baixo</SelectItem>
                  <SelectItem value="out_of_stock">Sem estoque</SelectItem>
                  <SelectItem value="overstock">Excesso</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Inventory Table */}
      <Card>
        <CardHeader>
          <CardTitle>Estoque por Produto e Loja</CardTitle>
          <CardDescription>
            Controle detalhado do estoque ({filteredInventory.length} itens)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Produto</TableHead>
                <TableHead>Loja</TableHead>
                <TableHead>Lote</TableHead>
                <TableHead>Estoque</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Valor</TableHead>
                <TableHead>Última Movimentação</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredInventory.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-medium">{item.product_name}</div>
                      <div className="text-sm text-gray-500">{item.product_sku}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">{item.store_name}</div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-blue-600">
                      {item.batch_code}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span>Atual: {item.current_quantity}</span>
                        <span className="text-gray-500">Disponível: {item.available_quantity}</span>
                      </div>
                      <div className="text-xs text-gray-500">
                        Reservado: {item.reserved_quantity} | Mín: {item.min_stock} | Máx: {item.max_stock}
                      </div>
                      <Progress 
                        value={(item.current_quantity / item.max_stock) * 100} 
                        className="h-1"
                      />
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(item.status)}>
                      {getStatusText(item.status)}
                    </Badge>
                    {item.notify_users.length > 0 && (
                      <div className="flex items-center space-x-1 mt-1 text-xs text-orange-600">
                        <Bell className="h-3 w-3" />
                        <span>{item.notify_users.length} usuário(s) cadastrado(s)</span>
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-medium">R$ {item.total_value.toLocaleString('pt-BR')}</div>
                      <div className="text-xs text-gray-500">
                        R$ {item.unit_cost.toFixed(2)} por unidade
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm text-gray-500">
                      {new Date(item.last_movement).toLocaleDateString('pt-BR')}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end space-x-2">
                      {(item.status === 'low_stock' || item.status === 'out_of_stock') && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-orange-600 hover:text-orange-700"
                          onClick={() => handleNotifyRestock(item.id)}
                        >
                          <Bell className="w-4 h-4" />
                        </Button>
                      )}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          const newQuantity = prompt('Nova quantidade:', item.current_quantity.toString());
                          if (newQuantity !== null) {
                            handleAdjustStock(item.id, parseInt(newQuantity) || 0);
                          }
                        }}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
