import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Plus, Edit, Trash2, Store, MapPin, Phone, Mail, Calendar, Building2 } from 'lucide-react';
import { toast } from 'sonner';

interface StoreData {
  id: string;
  name: string;
  code: string;
  description: string;
  address: string;
  city: string;
  state: string;
  zipcode: string;
  phone: string;
  email: string;
  company_id: string;
  company_name: string;
  manager_name: string;
  is_active: boolean;
  created_at: string;
}

export function StoresManager() {
  const [stores, setStores] = useState<StoreData[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingStore, setEditingStore] = useState<StoreData | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    code: '',
    description: '',
    address: '',
    city: '',
    state: '',
    zipcode: '',
    phone: '',
    email: '',
    company_id: '',
    manager_name: '',
    is_active: true
  });

  // Mock companies for demonstration
  const companies = [
    { id: '1', name: 'TechCorp Soluções' },
    { id: '2', name: 'Loja Virtual Plus' },
    { id: '3', name: 'StartupShop' }
  ];

  // Mock data for demonstration
  const mockStores: StoreData[] = [
    {
      id: '1',
      name: 'TechCorp Centro',
      code: 'TC001',
      description: 'Loja principal no centro da cidade',
      address: 'Rua das Flores, 123',
      city: 'São Paulo',
      state: 'SP',
      zipcode: '01234-567',
      phone: '(11) 9999-9999',
      email: 'centro@techcorp.com.br',
      company_id: '1',
      company_name: 'TechCorp Soluções',
      manager_name: 'João Silva',
      is_active: true,
      created_at: '2024-01-15'
    },
    {
      id: '2',
      name: 'TechCorp Shopping',
      code: 'TC002',
      description: 'Filial no shopping center',
      address: 'Shopping Center, Loja 245',
      city: 'São Paulo',
      state: 'SP',
      zipcode: '01234-890',
      phone: '(11) 8888-8888',
      email: 'shopping@techcorp.com.br',
      company_id: '1',
      company_name: 'TechCorp Soluções',
      manager_name: 'Maria Santos',
      is_active: true,
      created_at: '2024-01-20'
    },
    {
      id: '3',
      name: 'Virtual Plus RJ',
      code: 'VP001',
      description: 'Loja física no Rio de Janeiro',
      address: 'Av. Principal, 456',
      city: 'Rio de Janeiro',
      state: 'RJ',
      zipcode: '20123-456',
      phone: '(21) 7777-7777',
      email: 'rj@lojavirtualplus.com.br',
      company_id: '2',
      company_name: 'Loja Virtual Plus',
      manager_name: 'Carlos Oliveira',
      is_active: true,
      created_at: '2024-01-10'
    },
    {
      id: '4',
      name: 'StartupShop BH',
      code: 'SS001',
      description: 'Primeira loja em Belo Horizonte',
      address: 'Rua do Comércio, 789',
      city: 'Belo Horizonte',
      state: 'MG',
      zipcode: '30123-789',
      phone: '(31) 6666-6666',
      email: 'bh@startupshop.com.br',
      company_id: '3',
      company_name: 'StartupShop',
      manager_name: 'Ana Costa',
      is_active: true,
      created_at: '2024-01-25'
    }
  ];

  useEffect(() => {
    loadStores();
  }, []);

  const loadStores = async () => {
    try {
      // Using mock data for demonstration
      setTimeout(() => {
        setStores(mockStores);
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error loading stores:', error);
      toast.error('Erro ao carregar lojas');
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const selectedCompany = companies.find(c => c.id === formData.company_id);
      const storeData = {
        ...formData,
        company_name: selectedCompany?.name || ''
      };

      if (editingStore) {
        // Update existing store
        const updatedStores = stores.map(store => 
          store.id === editingStore.id ? { ...store, ...storeData } : store
        );
        setStores(updatedStores);
        toast.success('Loja atualizada com sucesso!');
      } else {
        // Create new store
        const newStore: StoreData = {
          id: Date.now().toString(),
          ...storeData,
          created_at: new Date().toISOString()
        };
        setStores([newStore, ...stores]);
        toast.success('Loja criada com sucesso!');
      }

      resetForm();
      setDialogOpen(false);
    } catch (error) {
      console.error('Error saving store:', error);
      toast.error('Erro ao salvar loja');
    }
  };

  const handleEdit = (store: StoreData) => {
    setEditingStore(store);
    setFormData({
      name: store.name,
      code: store.code,
      description: store.description,
      address: store.address,
      city: store.city,
      state: store.state,
      zipcode: store.zipcode,
      phone: store.phone,
      email: store.email,
      company_id: store.company_id,
      manager_name: store.manager_name,
      is_active: store.is_active
    });
    setDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Tem certeza que deseja excluir esta loja?')) {
      try {
        setStores(stores.filter(store => store.id !== id));
        toast.success('Loja excluída com sucesso!');
      } catch (error) {
        console.error('Error deleting store:', error);
        toast.error('Erro ao excluir loja');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      code: '',
      description: '',
      address: '',
      city: '',
      state: '',
      zipcode: '',
      phone: '',
      email: '',
      company_id: '',
      manager_name: '',
      is_active: true
    });
    setEditingStore(null);
  };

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
            Gestão de Lojas
          </h1>
          <p className="text-gray-600">Gerencie as lojas físicas e pontos de venda</p>
        </div>
        
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm} className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              <Plus className="w-4 h-4 mr-2" />
              Nova Loja
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingStore ? 'Editar Loja' : 'Nova Loja'}
              </DialogTitle>
              <DialogDescription>
                {editingStore ? 'Edite as informações da loja' : 'Cadastre uma nova loja'}
              </DialogDescription>
            </DialogHeader>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Nome da Loja</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="code">Código da Loja</Label>
                  <Input
                    id="code"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                    placeholder="Ex: TC001"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="description">Descrição</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div>
                <Label htmlFor="company_id">Empresa</Label>
                <Select value={formData.company_id} onValueChange={(value) => setFormData({ ...formData, company_id: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione uma empresa" />
                  </SelectTrigger>
                  <SelectContent>
                    {companies.map((company) => (
                      <SelectItem key={company.id} value={company.id}>
                        {company.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="address">Endereço</Label>
                <Input
                  id="address"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  required
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="city">Cidade</Label>
                  <Input
                    id="city"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="state">Estado</Label>
                  <Input
                    id="state"
                    value={formData.state}
                    onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                    placeholder="SP"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="zipcode">CEP</Label>
                  <Input
                    id="zipcode"
                    value={formData.zipcode}
                    onChange={(e) => setFormData({ ...formData, zipcode: e.target.value })}
                    placeholder="00000-000"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="phone">Telefone</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="(00) 0000-0000"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="email">E-mail</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="manager_name">Gerente da Loja</Label>
                <Input
                  id="manager_name"
                  value={formData.manager_name}
                  onChange={(e) => setFormData({ ...formData, manager_name: e.target.value })}
                  required
                />
              </div>

              <div className="flex items-center justify-between pt-4">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="is_active"
                    checked={formData.is_active}
                    onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                    className="rounded border-gray-300"
                  />
                  <Label htmlFor="is_active">Loja ativa</Label>
                </div>
                
                <div className="flex space-x-2">
                  <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button type="submit">
                    {editingStore ? 'Atualizar' : 'Criar'} Loja
                  </Button>
                </div>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stores Table */}
      <Card>
        <CardHeader>
          <CardTitle>Lojas Cadastradas</CardTitle>
          <CardDescription>
            Lista de todas as lojas do sistema ({stores.length} lojas)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Loja</TableHead>
                <TableHead>Empresa</TableHead>
                <TableHead>Localização</TableHead>
                <TableHead>Contato</TableHead>
                <TableHead>Gerente</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {stores.map((store) => (
                <TableRow key={store.id}>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-medium flex items-center space-x-2">
                        <Store className="h-4 w-4 text-blue-600" />
                        <span>{store.name}</span>
                      </div>
                      <div className="text-sm text-gray-500">
                        Código: {store.code}
                      </div>
                      {store.description && (
                        <div className="text-xs text-gray-400 max-w-xs truncate">
                          {store.description}
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Building2 className="h-4 w-4 text-purple-600" />
                      <span className="text-sm">{store.company_name}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center space-x-1 text-sm">
                        <MapPin className="h-3 w-3 text-gray-400" />
                        <span>{store.city}, {store.state}</span>
                      </div>
                      <div className="text-xs text-gray-500">{store.address}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center space-x-1 text-sm">
                        <Phone className="h-3 w-3 text-gray-400" />
                        <span>{store.phone}</span>
                      </div>
                      <div className="flex items-center space-x-1 text-sm">
                        <Mail className="h-3 w-3 text-gray-400" />
                        <span className="truncate max-w-32">{store.email}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm font-medium">{store.manager_name}</div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={store.is_active ? "default" : "secondary"}>
                      {store.is_active ? 'Ativa' : 'Inativa'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(store)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-red-600 hover:text-red-700"
                        onClick={() => handleDelete(store.id)}
                      >
                        <Trash2 className="w-4 h-4" />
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
