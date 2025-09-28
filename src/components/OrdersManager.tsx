import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Input } from './ui/input';
import { ShoppingCart, Eye, Package, DollarSign, Calendar, Search, Filter, User, MapPin } from 'lucide-react';
import { toast } from 'sonner';

interface OrderItem {
  id: string;
  product_id: string;
  product_name: string;
  product_sku: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  discount_percentage: number;
  discount_amount: number;
}

interface Order {
  id: string;
  order_number: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  customer_address: string;
  store_id: string;
  store_name: string;
  items: OrderItem[];
  subtotal: number;
  discount_total: number;
  shipping_cost: number;
  total_amount: number;
  payment_method: string;
  payment_status: 'pending' | 'paid' | 'failed' | 'refunded';
  order_status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  sales_source: 'website' | 'store' | 'phone' | 'social_media';
  created_at: string;
  updated_at: string;
}

export function OrdersManager() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedStore, setSelectedStore] = useState('all');

  // Mock stores
  const stores = [
    { id: '1', name: 'TechCorp Centro' },
    { id: '2', name: 'TechCorp Shopping' },
    { id: '3', name: 'Virtual Plus RJ' }
  ];

  // Mock orders data
  const mockOrders: Order[] = [
    {
      id: '1',
      order_number: 'PED-2024-001',
      customer_name: 'João Silva',
      customer_email: 'joao.silva@email.com',
      customer_phone: '(11) 99999-9999',
      customer_address: 'Rua das Flores, 123 - São Paulo/SP',
      store_id: '1',
      store_name: 'TechCorp Centro',
      items: [
        {
          id: '1',
          product_id: '1',
          product_name: 'iPhone 15 Pro Max',
          product_sku: 'IPH15PM256TN',
          quantity: 1,
          unit_price: 9500.00,
          total_price: 9500.00,
          discount_percentage: 0,
          discount_amount: 0
        }
      ],
      subtotal: 9500.00,
      discount_total: 0,
      shipping_cost: 0,
      total_amount: 9500.00,
      payment_method: 'Cartão de Crédito',
      payment_status: 'paid',
      order_status: 'delivered',
      sales_source: 'website',
      created_at: '2024-01-25T10:30:00Z',
      updated_at: '2024-01-26T15:45:00Z'
    },
    {
      id: '2',
      order_number: 'PED-2024-002',
      customer_name: 'Maria Santos',
      customer_email: 'maria.santos@email.com',
      customer_phone: '(11) 88888-8888',
      customer_address: 'Av. Paulista, 456 - São Paulo/SP',
      store_id: '1',
      store_name: 'TechCorp Centro',
      items: [
        {
          id: '2',
          product_id: '2',
          product_name: 'MacBook Air M2',
          product_sku: 'MBAM28256GE',
          quantity: 1,
          unit_price: 8500.00,
          total_price: 7650.00,
          discount_percentage: 10,
          discount_amount: 850.00
        },
        {
          id: '3',
          product_id: '3',
          product_name: 'Camiseta Premium',
          product_sku: 'CAMPREMBM',
          quantity: 2,
          unit_price: 65.00,
          total_price: 130.00,
          discount_percentage: 0,
          discount_amount: 0
        }
      ],
      subtotal: 8630.00,
      discount_total: 850.00,
      shipping_cost: 50.00,
      total_amount: 7830.00,
      payment_method: 'PIX',
      payment_status: 'paid',
      order_status: 'shipped',
      sales_source: 'store',
      created_at: '2024-01-24T14:20:00Z',
      updated_at: '2024-01-25T09:15:00Z'
    },
    {
      id: '3',
      order_number: 'PED-2024-003',
      customer_name: 'Carlos Oliveira',
      customer_email: 'carlos.oliveira@email.com',
      customer_phone: '(21) 77777-7777',
      customer_address: 'Rua do Comércio, 789 - Rio de Janeiro/RJ',
      store_id: '3',
      store_name: 'Virtual Plus RJ',
      items: [
        {
          id: '4',
          product_id: '4',
          product_name: 'Sofá 3 Lugares',
          product_sku: 'SOF3LRRCZ',
          quantity: 1,
          unit_price: 1800.00,
          total_price: 1800.00,
          discount_percentage: 0,
          discount_amount: 0
        }
      ],
      subtotal: 1800.00,
      discount_total: 0,
      shipping_cost: 150.00,
      total_amount: 1950.00,
      payment_method: 'Boleto',
      payment_status: 'pending',
      order_status: 'confirmed',
      sales_source: 'phone',
      created_at: '2024-01-26T11:45:00Z',
      updated_at: '2024-01-26T11:45:00Z'
    },
    {
      id: '4',
      order_number: 'PED-2024-004',
      customer_name: 'Ana Costa',
      customer_email: 'ana.costa@email.com',
      customer_phone: '(31) 66666-6666',
      customer_address: 'Av. Central, 321 - Belo Horizonte/MG',
      store_id: '2',
      store_name: 'TechCorp Shopping',
      items: [
        {
          id: '5',
          product_id: '3',
          product_name: 'Camiseta Premium',
          product_sku: 'CAMPREMBM',
          quantity: 5,
          unit_price: 65.00,
          total_price: 325.00,
          discount_percentage: 15,
          discount_amount: 48.75
        }
      ],
      subtotal: 325.00,
      discount_total: 48.75,
      shipping_cost: 25.00,
      total_amount: 301.25,
      payment_method: 'Cartão de Débito',
      payment_status: 'paid',
      order_status: 'processing',
      sales_source: 'social_media',
      created_at: '2024-01-23T16:30:00Z',
      updated_at: '2024-01-24T08:20:00Z'
    }
  ];

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setTimeout(() => {
        setOrders(mockOrders);
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error loading orders:', error);
      toast.error('Erro ao carregar pedidos');
      setLoading(false);
    }
  };

  const updateOrderStatus = async (orderId: string, newStatus: Order['order_status']) => {
    try {
      const updatedOrders = orders.map(order => 
        order.id === orderId 
          ? { ...order, order_status: newStatus, updated_at: new Date().toISOString() }
          : order
      );
      setOrders(updatedOrders);
      toast.success('Status do pedido atualizado!');
    } catch (error) {
      console.error('Error updating order status:', error);
      toast.error('Erro ao atualizar status');
    }
  };

  const getStatusColor = (status: string, type: 'order' | 'payment' = 'order') => {
    if (type === 'payment') {
      switch (status) {
        case 'paid':
          return 'bg-green-100 text-green-800';
        case 'pending':
          return 'bg-yellow-100 text-yellow-800';
        case 'failed':
          return 'bg-red-100 text-red-800';
        case 'refunded':
          return 'bg-gray-100 text-gray-800';
        default:
          return 'bg-gray-100 text-gray-800';
      }
    }

    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'confirmed':
        return 'bg-blue-100 text-blue-800';
      case 'processing':
        return 'bg-purple-100 text-purple-800';
      case 'shipped':
        return 'bg-indigo-100 text-indigo-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string, type: 'order' | 'payment' = 'order') => {
    if (type === 'payment') {
      switch (status) {
        case 'paid':
          return 'Pago';
        case 'pending':
          return 'Pendente';
        case 'failed':
          return 'Falhou';
        case 'refunded':
          return 'Reembolsado';
        default:
          return status;
      }
    }

    switch (status) {
      case 'pending':
        return 'Pendente';
      case 'confirmed':
        return 'Confirmado';
      case 'processing':
        return 'Processando';
      case 'shipped':
        return 'Enviado';
      case 'delivered':
        return 'Entregue';
      case 'cancelled':
        return 'Cancelado';
      default:
        return status;
    }
  };

  const getSalesSourceColor = (source: string) => {
    switch (source) {
      case 'website':
        return 'bg-blue-100 text-blue-800';
      case 'store':
        return 'bg-green-100 text-green-800';
      case 'phone':
        return 'bg-orange-100 text-orange-800';
      case 'social_media':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getSalesSourceText = (source: string) => {
    switch (source) {
      case 'website':
        return 'Website';
      case 'store':
        return 'Loja Física';
      case 'phone':
        return 'Telefone';
      case 'social_media':
        return 'Redes Sociais';
      default:
        return source;
    }
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.order_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customer_email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || order.order_status === selectedStatus;
    const matchesStore = selectedStore === 'all' || order.store_id === selectedStore;
    return matchesSearch && matchesStatus && matchesStore;
  });

  // Calculate statistics
  const totalRevenue = orders.reduce((sum, order) => sum + order.total_amount, 0);
  const totalOrders = orders.length;
  const pendingOrders = orders.filter(o => o.order_status === 'pending').length;
  const deliveredOrders = orders.filter(o => o.order_status === 'delivered').length;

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
            Gestão de Pedidos
          </h1>
          <p className="text-gray-600">Acompanhe e gerencie todos os pedidos da sua loja</p>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Receita Total</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-700">R$ {(totalRevenue / 1000).toFixed(0)}k</div>
            <p className="text-xs text-gray-500">em {totalOrders} pedidos</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pedidos Pendentes</CardTitle>
            <ShoppingCart className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-700">{pendingOrders}</div>
            <p className="text-xs text-gray-500">aguardando processamento</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pedidos Entregues</CardTitle>
            <Package className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-700">{deliveredOrders}</div>
            <p className="text-xs text-gray-500">concluídos com sucesso</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ticket Médio</CardTitle>
            <Calendar className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-700">R$ {(totalRevenue / totalOrders || 0).toFixed(0)}</div>
            <p className="text-xs text-gray-500">por pedido</p>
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
                  placeholder="Buscar por número do pedido, cliente ou email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="w-48">
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger>
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os status</SelectItem>
                  <SelectItem value="pending">Pendente</SelectItem>
                  <SelectItem value="confirmed">Confirmado</SelectItem>
                  <SelectItem value="processing">Processando</SelectItem>
                  <SelectItem value="shipped">Enviado</SelectItem>
                  <SelectItem value="delivered">Entregue</SelectItem>
                  <SelectItem value="cancelled">Cancelado</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="w-48">
              <Select value={selectedStore} onValueChange={setSelectedStore}>
                <SelectTrigger>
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
          </div>
        </CardContent>
      </Card>

      {/* Orders Table */}
      <Card>
        <CardHeader>
          <CardTitle>Pedidos</CardTitle>
          <CardDescription>
            Lista de todos os pedidos ({filteredOrders.length} pedidos)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Pedido</TableHead>
                <TableHead>Cliente</TableHead>
                <TableHead>Itens</TableHead>
                <TableHead>Valor</TableHead>
                <TableHead>Pagamento</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Origem</TableHead>
                <TableHead>Data</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-medium flex items-center space-x-2">
                        <ShoppingCart className="h-4 w-4 text-blue-600" />
                        <span>{order.order_number}</span>
                      </div>
                      <div className="text-sm text-gray-500">{order.store_name}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-medium flex items-center space-x-2">
                        <User className="h-3 w-3 text-gray-400" />
                        <span>{order.customer_name}</span>
                      </div>
                      <div className="text-sm text-gray-500">{order.customer_email}</div>
                      <div className="text-xs text-gray-400 flex items-center space-x-1">
                        <MapPin className="h-3 w-3" />
                        <span className="truncate max-w-32">{order.customer_address.split(' - ')[1]}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-medium">{order.items.length} item(s)</div>
                      <div className="text-sm text-gray-500">
                        {order.items.slice(0, 2).map(item => item.product_name).join(', ')}
                        {order.items.length > 2 && '...'}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-medium">R$ {order.total_amount.toLocaleString('pt-BR')}</div>
                      {order.discount_total > 0 && (
                        <div className="text-xs text-green-600">
                          Desconto: R$ {order.discount_total.toFixed(2)}
                        </div>
                      )}
                      <div className="text-xs text-gray-500">{order.payment_method}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(order.payment_status, 'payment')}>
                      {getStatusText(order.payment_status, 'payment')}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-2">
                      <Badge className={getStatusColor(order.order_status)}>
                        {getStatusText(order.order_status)}
                      </Badge>
                      <Select
                        value={order.order_status}
                        onValueChange={(value) => updateOrderStatus(order.id, value as Order['order_status'])}
                      >
                        <SelectTrigger className="h-7 text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pending">Pendente</SelectItem>
                          <SelectItem value="confirmed">Confirmado</SelectItem>
                          <SelectItem value="processing">Processando</SelectItem>
                          <SelectItem value="shipped">Enviado</SelectItem>
                          <SelectItem value="delivered">Entregue</SelectItem>
                          <SelectItem value="cancelled">Cancelado</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getSalesSourceColor(order.sales_source)}>
                      {getSalesSourceText(order.sales_source)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm text-gray-500">
                      {new Date(order.created_at).toLocaleDateString('pt-BR')}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => toast.info('Funcionalidade de visualização em desenvolvimento')}
                    >
                      <Eye className="w-4 h-4" />
                    </Button>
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
