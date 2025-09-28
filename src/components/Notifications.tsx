import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Bell, Mail, Users, Package, AlertTriangle, Check, X, Search, Calendar, Eye } from 'lucide-react';
import { toast } from 'sonner';

interface Notification {
  id: string;
  type: 'stock_alert' | 'restock_request' | 'order_update' | 'system' | 'promotion';
  title: string;
  message: string;
  recipient_email: string;
  recipient_name: string;
  product_id?: string;
  product_name?: string;
  status: 'pending' | 'sent' | 'failed' | 'read';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  created_at: string;
  sent_at?: string;
  read_at?: string;
}

interface RestockSubscription {
  id: string;
  user_email: string;
  user_name: string;
  product_id: string;
  product_name: string;
  product_sku: string;
  subscribed_at: string;
  is_active: boolean;
}

export function Notifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [subscriptions, setSubscriptions] = useState<RestockSubscription[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');

  // Mock notifications data
  const mockNotifications: Notification[] = [
    {
      id: '1',
      type: 'stock_alert',
      title: 'Estoque Baixo - iPhone 15 Pro Max',
      message: 'O produto iPhone 15 Pro Max está com estoque baixo (8 unidades). Considere fazer uma nova compra.',
      recipient_email: 'joao@techcorp.com.br',
      recipient_name: 'João Silva',
      product_id: '1',
      product_name: 'iPhone 15 Pro Max',
      status: 'sent',
      priority: 'high',
      created_at: '2024-01-26T08:30:00Z',
      sent_at: '2024-01-26T08:31:00Z'
    },
    {
      id: '2',
      type: 'restock_request',
      title: 'Produto Disponível - Camiseta Premium',
      message: 'O produto Camiseta Premium que você solicitou está novamente disponível em estoque!',
      recipient_email: 'cliente@email.com',
      recipient_name: 'Ana Costa',
      product_id: '3',
      product_name: 'Camiseta Premium',
      status: 'sent',
      priority: 'medium',
      created_at: '2024-01-25T14:20:00Z',
      sent_at: '2024-01-25T14:21:00Z',
      read_at: '2024-01-25T15:30:00Z'
    },
    {
      id: '3',
      type: 'order_update',
      title: 'Pedido Enviado - #PED-2024-002',
      message: 'Seu pedido #PED-2024-002 foi enviado e está a caminho. Código de rastreamento: BR123456789.',
      recipient_email: 'maria.santos@email.com',
      recipient_name: 'Maria Santos',
      status: 'sent',
      priority: 'medium',
      created_at: '2024-01-25T09:15:00Z',
      sent_at: '2024-01-25T09:16:00Z',
      read_at: '2024-01-25T11:45:00Z'
    },
    {
      id: '4',
      type: 'stock_alert',
      title: 'Produto Sem Estoque - Camiseta Premium',
      message: 'O produto Camiseta Premium está sem estoque. Há 3 clientes na lista de "avise-me".',
      recipient_email: 'maria@techcorp.com.br',
      recipient_name: 'Maria Santos',
      product_id: '3',
      product_name: 'Camiseta Premium',
      status: 'pending',
      priority: 'urgent',
      created_at: '2024-01-26T10:00:00Z'
    },
    {
      id: '5',
      type: 'system',
      title: 'Backup Realizado com Sucesso',
      message: 'O backup automático dos dados foi realizado com sucesso às 02:00 de hoje.',
      recipient_email: 'admin@techcorp.com.br',
      recipient_name: 'Administrador',
      status: 'sent',
      priority: 'low',
      created_at: '2024-01-26T02:00:00Z',
      sent_at: '2024-01-26T02:01:00Z'
    },
    {
      id: '6',
      type: 'promotion',
      title: 'Nova Promoção - MacBook Air M2',
      message: 'Aproveite 10% de desconto no MacBook Air M2 por tempo limitado!',
      recipient_email: 'todos@newsletter.com',
      recipient_name: 'Lista de Newsletter',
      product_id: '2',
      product_name: 'MacBook Air M2',
      status: 'pending',
      priority: 'low',
      created_at: '2024-01-26T12:00:00Z'
    }
  ];

  // Mock subscriptions data
  const mockSubscriptions: RestockSubscription[] = [
    {
      id: '1',
      user_email: 'cliente1@email.com',
      user_name: 'Roberto Silva',
      product_id: '3',
      product_name: 'Camiseta Premium',
      product_sku: 'CAMPREMBM',
      subscribed_at: '2024-01-20T10:30:00Z',
      is_active: true
    },
    {
      id: '2',
      user_email: 'cliente2@email.com',
      user_name: 'Fernanda Costa',
      product_id: '3',
      product_name: 'Camiseta Premium',
      product_sku: 'CAMPREMBM',
      subscribed_at: '2024-01-22T14:15:00Z',
      is_active: true
    },
    {
      id: '3',
      user_email: 'cliente3@email.com',
      user_name: 'Carlos Oliveira',
      product_id: '1',
      product_name: 'iPhone 15 Pro Max',
      product_sku: 'IPH15PM256TN',
      subscribed_at: '2024-01-24T16:45:00Z',
      is_active: true
    },
    {
      id: '4',
      user_email: 'cliente4@email.com',
      user_name: 'Luciana Almeida',
      product_id: '2',
      product_name: 'MacBook Air M2',
      product_sku: 'MBAM28256GE',
      subscribed_at: '2024-01-15T09:20:00Z',
      is_active: false
    }
  ];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setTimeout(() => {
        setNotifications(mockNotifications);
        setSubscriptions(mockSubscriptions);
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error loading notifications:', error);
      toast.error('Erro ao carregar notificações');
      setLoading(false);
    }
  };

  const sendNotification = async (id: string) => {
    try {
      const updatedNotifications = notifications.map(notification => 
        notification.id === id 
          ? { ...notification, status: 'sent' as const, sent_at: new Date().toISOString() }
          : notification
      );
      setNotifications(updatedNotifications);
      toast.success('Notificação enviada com sucesso!');
    } catch (error) {
      console.error('Error sending notification:', error);
      toast.error('Erro ao enviar notificação');
    }
  };

  const markAsRead = async (id: string) => {
    try {
      const updatedNotifications = notifications.map(notification => 
        notification.id === id 
          ? { ...notification, status: 'read' as const, read_at: new Date().toISOString() }
          : notification
      );
      setNotifications(updatedNotifications);
      toast.success('Notificação marcada como lida!');
    } catch (error) {
      console.error('Error marking as read:', error);
      toast.error('Erro ao marcar como lida');
    }
  };

  const deleteNotification = async (id: string) => {
    if (confirm('Tem certeza que deseja excluir esta notificação?')) {
      try {
        setNotifications(notifications.filter(notification => notification.id !== id));
        toast.success('Notificação excluída com sucesso!');
      } catch (error) {
        console.error('Error deleting notification:', error);
        toast.error('Erro ao excluir notificação');
      }
    }
  };

  const removeSubscription = async (id: string) => {
    if (confirm('Tem certeza que deseja remover esta inscrição?')) {
      try {
        setSubscriptions(subscriptions.filter(sub => sub.id !== id));
        toast.success('Inscrição removida com sucesso!');
      } catch (error) {
        console.error('Error removing subscription:', error);
        toast.error('Erro ao remover inscrição');
      }
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'stock_alert':
        return 'bg-orange-100 text-orange-800';
      case 'restock_request':
        return 'bg-green-100 text-green-800';
      case 'order_update':
        return 'bg-blue-100 text-blue-800';
      case 'system':
        return 'bg-gray-100 text-gray-800';
      case 'promotion':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeText = (type: string) => {
    switch (type) {
      case 'stock_alert':
        return 'Alerta de Estoque';
      case 'restock_request':
        return 'Reposição';
      case 'order_update':
        return 'Pedido';
      case 'system':
        return 'Sistema';
      case 'promotion':
        return 'Promoção';
      default:
        return type;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'bg-red-100 text-red-800';
      case 'high':
        return 'bg-orange-100 text-orange-800';
      case 'medium':
        return 'bg-yellow-100 text-yellow-800';
      case 'low':
        return 'bg-green-100 text-green-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityText = (priority: string) => {
    switch (priority) {
      case 'urgent':
        return 'Urgente';
      case 'high':
        return 'Alta';
      case 'medium':
        return 'Média';
      case 'low':
        return 'Baixa';
      default:
        return priority;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'sent':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
      case 'read':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'sent':
        return 'Enviada';
      case 'pending':
        return 'Pendente';
      case 'failed':
        return 'Falha';
      case 'read':
        return 'Lida';
      default:
        return status;
    }
  };

  const filteredNotifications = notifications.filter(notification => {
    const matchesSearch = notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         notification.recipient_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         notification.recipient_email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'all' || notification.type === selectedType;
    const matchesStatus = selectedStatus === 'all' || notification.status === selectedStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  // Calculate statistics
  const totalNotifications = notifications.length;
  const pendingNotifications = notifications.filter(n => n.status === 'pending').length;
  const sentNotifications = notifications.filter(n => n.status === 'sent').length;
  const activeSubscriptions = subscriptions.filter(s => s.is_active).length;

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
            Central de Notificações
          </h1>
          <p className="text-gray-600">Gerencie notificações e comunicações do sistema</p>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Notificações</CardTitle>
            <Bell className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-700">{totalNotifications}</div>
            <p className="text-xs text-gray-500">registradas no sistema</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pendentes</CardTitle>
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-700">{pendingNotifications}</div>
            <p className="text-xs text-gray-500">aguardando envio</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Enviadas</CardTitle>
            <Mail className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-700">{sentNotifications}</div>
            <p className="text-xs text-gray-500">entregues</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Inscrições Ativas</CardTitle>
            <Users className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-700">{activeSubscriptions}</div>
            <p className="text-xs text-gray-500">"avise-me" ativos</p>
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
                  placeholder="Buscar notificações..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="w-48">
              <Select value={selectedType} onValueChange={setSelectedType}>
                <SelectTrigger>
                  <SelectValue placeholder="Tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os tipos</SelectItem>
                  <SelectItem value="stock_alert">Alerta de Estoque</SelectItem>
                  <SelectItem value="restock_request">Reposição</SelectItem>
                  <SelectItem value="order_update">Pedido</SelectItem>
                  <SelectItem value="system">Sistema</SelectItem>
                  <SelectItem value="promotion">Promoção</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="w-48">
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger>
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os status</SelectItem>
                  <SelectItem value="pending">Pendente</SelectItem>
                  <SelectItem value="sent">Enviada</SelectItem>
                  <SelectItem value="failed">Falha</SelectItem>
                  <SelectItem value="read">Lida</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Notifications Table */}
      <Card>
        <CardHeader>
          <CardTitle>Notificações</CardTitle>
          <CardDescription>
            Lista de todas as notificações ({filteredNotifications.length} notificações)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Notificação</TableHead>
                <TableHead>Destinatário</TableHead>
                <TableHead>Tipo</TableHead>
                <TableHead>Prioridade</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Data</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredNotifications.map((notification) => (
                <TableRow key={notification.id}>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-medium flex items-center space-x-2">
                        <Bell className="h-4 w-4 text-blue-600" />
                        <span>{notification.title}</span>
                      </div>
                      <div className="text-sm text-gray-500 max-w-md">
                        {notification.message}
                      </div>
                      {notification.product_name && (
                        <div className="flex items-center space-x-2 text-xs">
                          <Package className="h-3 w-3 text-gray-400" />
                          <span className="text-gray-500">{notification.product_name}</span>
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-medium">{notification.recipient_name}</div>
                      <div className="text-sm text-gray-500">{notification.recipient_email}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getTypeColor(notification.type)}>
                      {getTypeText(notification.type)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={getPriorityColor(notification.priority)}>
                      {getPriorityText(notification.priority)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <Badge className={getStatusColor(notification.status)}>
                        {getStatusText(notification.status)}
                      </Badge>
                      {notification.read_at && (
                        <div className="text-xs text-gray-500">
                          Lida: {new Date(notification.read_at).toLocaleString('pt-BR')}
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2 text-sm">
                        <Calendar className="h-3 w-3 text-gray-400" />
                        <span>{new Date(notification.created_at).toLocaleDateString('pt-BR')}</span>
                      </div>
                      {notification.sent_at && (
                        <div className="text-xs text-gray-500">
                          Enviada: {new Date(notification.sent_at).toLocaleString('pt-BR')}
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end space-x-2">
                      {notification.status === 'pending' && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-green-600 hover:text-green-700"
                          onClick={() => sendNotification(notification.id)}
                        >
                          <Mail className="w-4 h-4" />
                        </Button>
                      )}
                      {notification.status === 'sent' && !notification.read_at && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-blue-600 hover:text-blue-700"
                          onClick={() => markAsRead(notification.id)}
                        >
                          <Check className="w-4 h-4" />
                        </Button>
                      )}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => toast.info('Visualização detalhada em desenvolvimento')}
                      >
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-red-600 hover:text-red-700"
                        onClick={() => deleteNotification(notification.id)}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Restock Subscriptions */}
      <Card>
        <CardHeader>
          <CardTitle>Inscrições "Avise-me quando chegar"</CardTitle>
          <CardDescription>
            Usuários que solicitaram notificação de reposição de produtos
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Usuário</TableHead>
                <TableHead>Produto</TableHead>
                <TableHead>Data da Inscrição</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {subscriptions.map((subscription) => (
                <TableRow key={subscription.id}>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-medium">{subscription.user_name}</div>
                      <div className="text-sm text-gray-500">{subscription.user_email}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-medium">{subscription.product_name}</div>
                      <div className="text-sm text-gray-500">{subscription.product_sku}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2 text-sm">
                      <Calendar className="h-3 w-3 text-gray-400" />
                      <span>{new Date(subscription.subscribed_at).toLocaleDateString('pt-BR')}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={subscription.is_active ? "default" : "secondary"}>
                      {subscription.is_active ? 'Ativa' : 'Inativa'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-red-600 hover:text-red-700"
                      onClick={() => removeSubscription(subscription.id)}
                    >
                      <X className="w-4 h-4" />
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
