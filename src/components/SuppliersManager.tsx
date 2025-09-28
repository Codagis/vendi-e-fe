import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Plus, Edit, Trash2, Truck, Phone, Mail, MapPin, Calendar, Search, Building2 } from 'lucide-react';
import { toast } from 'sonner';

interface Supplier {
  id: string;
  name: string;
  cnpj: string;
  contact_person: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipcode: string;
  website?: string;
  notes?: string;
  payment_terms: string;
  lead_time_days: number;
  is_active: boolean;
  total_purchases: number;
  last_purchase_date?: string;
  created_at: string;
}

export function SuppliersManager() {
  const [suppliers, setSuppliers] = useState<Supplier[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    cnpj: '',
    contact_person: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipcode: '',
    website: '',
    notes: '',
    payment_terms: '',
    lead_time_days: '',
    is_active: true
  });

  // Mock suppliers data
  const mockSuppliers: Supplier[] = [
    {
      id: '1',
      name: 'Apple Distribuidor Brasil',
      cnpj: '12.345.678/0001-90',
      contact_person: 'Ricardo Silva',
      email: 'vendas@appledistribuidor.com.br',
      phone: '(11) 99999-9999',
      address: 'Av. das Nações Unidas, 12901',
      city: 'São Paulo',
      state: 'SP',
      zipcode: '04578-000',
      website: 'www.appledistribuidor.com.br',
      notes: 'Distribuidor oficial Apple no Brasil. Produtos com garantia total.',
      payment_terms: '30 dias',
      lead_time_days: 7,
      is_active: true,
      total_purchases: 15,
      last_purchase_date: '2024-01-15',
      created_at: '2023-06-15'
    },
    {
      id: '2',
      name: 'Tech Imports LTDA',
      cnpj: '98.765.432/0001-10',
      contact_person: 'Marina Costa',
      email: 'compras@techimports.com.br',
      phone: '(11) 88888-8888',
      address: 'Rua da Tecnologia, 456',
      city: 'São Paulo',
      state: 'SP',
      zipcode: '01234-567',
      website: 'www.techimports.com.br',
      notes: 'Importadora de eletrônicos com foco em notebooks e acessórios.',
      payment_terms: '21 dias',
      lead_time_days: 14,
      is_active: true,
      total_purchases: 8,
      last_purchase_date: '2024-01-10',
      created_at: '2023-08-20'
    },
    {
      id: '3',
      name: 'Confecções Silva & Cia',
      cnpj: '11.222.333/0001-44',
      contact_person: 'João Silva',
      email: 'joao@confeccoessilva.com.br',
      phone: '(31) 77777-7777',
      address: 'Rua das Confecções, 789',
      city: 'Belo Horizonte',
      state: 'MG',
      zipcode: '30123-456',
      notes: 'Confecção especializada em roupas premium 100% algodão.',
      payment_terms: '15 dias',
      lead_time_days: 10,
      is_active: true,
      total_purchases: 12,
      last_purchase_date: '2024-01-20',
      created_at: '2023-04-10'
    },
    {
      id: '4',
      name: 'Móveis & Decorações LTDA',
      cnpj: '44.555.666/0001-77',
      contact_person: 'Ana Oliveira',
      email: 'ana@moveisedecoracoes.com.br',
      phone: '(21) 66666-6666',
      address: 'Av. Central, 321',
      city: 'Rio de Janeiro',
      state: 'RJ',
      zipcode: '20123-789',
      website: 'www.moveisedecoracoes.com.br',
      notes: 'Fabricante de móveis residenciais e comerciais.',
      payment_terms: '45 dias',
      lead_time_days: 21,
      is_active: true,
      total_purchases: 6,
      last_purchase_date: '2024-01-08',
      created_at: '2023-09-05'
    },
    {
      id: '5',
      name: 'Distribuidora de Livros Sul',
      cnpj: '77.888.999/0001-33',
      contact_person: 'Pedro Santos',
      email: 'pedro@livrossul.com.br',
      phone: '(51) 55555-5555',
      address: 'Rua dos Livros, 654',
      city: 'Porto Alegre',
      state: 'RS',
      zipcode: '90123-456',
      notes: 'Distribuidora regional com amplo catálogo de livros técnicos e literatura.',
      payment_terms: '30 dias',
      lead_time_days: 5,
      is_active: false,
      total_purchases: 3,
      last_purchase_date: '2023-12-15',
      created_at: '2023-11-20'
    }
  ];

  useEffect(() => {
    loadSuppliers();
  }, []);

  const loadSuppliers = async () => {
    try {
      setTimeout(() => {
        setSuppliers(mockSuppliers);
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error loading suppliers:', error);
      toast.error('Erro ao carregar fornecedores');
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const supplierData = {
        ...formData,
        lead_time_days: parseInt(formData.lead_time_days) || 0
      };

      if (editingSupplier) {
        const updatedSuppliers = suppliers.map(supplier => 
          supplier.id === editingSupplier.id ? { ...supplier, ...supplierData } : supplier
        );
        setSuppliers(updatedSuppliers);
        toast.success('Fornecedor atualizado com sucesso!');
      } else {
        const newSupplier: Supplier = {
          id: Date.now().toString(),
          ...supplierData,
          total_purchases: 0,
          created_at: new Date().toISOString()
        };
        setSuppliers([newSupplier, ...suppliers]);
        toast.success('Fornecedor criado com sucesso!');
      }

      resetForm();
      setDialogOpen(false);
    } catch (error) {
      console.error('Error saving supplier:', error);
      toast.error('Erro ao salvar fornecedor');
    }
  };

  const handleEdit = (supplier: Supplier) => {
    setEditingSupplier(supplier);
    setFormData({
      name: supplier.name,
      cnpj: supplier.cnpj,
      contact_person: supplier.contact_person,
      email: supplier.email,
      phone: supplier.phone,
      address: supplier.address,
      city: supplier.city,
      state: supplier.state,
      zipcode: supplier.zipcode,
      website: supplier.website || '',
      notes: supplier.notes || '',
      payment_terms: supplier.payment_terms,
      lead_time_days: supplier.lead_time_days.toString(),
      is_active: supplier.is_active
    });
    setDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    const supplier = suppliers.find(s => s.id === id);
    if (supplier?.total_purchases > 0) {
      toast.error('Não é possível excluir um fornecedor que possui compras registradas');
      return;
    }

    if (confirm('Tem certeza que deseja excluir este fornecedor?')) {
      try {
        setSuppliers(suppliers.filter(supplier => supplier.id !== id));
        toast.success('Fornecedor excluído com sucesso!');
      } catch (error) {
        console.error('Error deleting supplier:', error);
        toast.error('Erro ao excluir fornecedor');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      cnpj: '',
      contact_person: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      zipcode: '',
      website: '',
      notes: '',
      payment_terms: '',
      lead_time_days: '',
      is_active: true
    });
    setEditingSupplier(null);
  };

  const filteredSuppliers = suppliers.filter(supplier =>
    supplier.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    supplier.cnpj.includes(searchTerm) ||
    supplier.contact_person.toLowerCase().includes(searchTerm.toLowerCase()) ||
    supplier.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculate statistics
  const totalSuppliers = suppliers.length;
  const activeSuppliers = suppliers.filter(s => s.is_active).length;
  const totalPurchases = suppliers.reduce((sum, supplier) => sum + supplier.total_purchases, 0);
  const avgLeadTime = suppliers.reduce((sum, supplier) => sum + supplier.lead_time_days, 0) / suppliers.length || 0;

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
            Gestão de Fornecedores
          </h1>
          <p className="text-gray-600">Gerencie seus fornecedores e parceiros comerciais</p>
        </div>
        
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm} className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              <Plus className="w-4 h-4 mr-2" />
              Novo Fornecedor
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingSupplier ? 'Editar Fornecedor' : 'Novo Fornecedor'}
              </DialogTitle>
              <DialogDescription>
                {editingSupplier ? 'Edite as informações do fornecedor' : 'Cadastre um novo fornecedor'}
              </DialogDescription>
            </DialogHeader>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Nome da Empresa</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="cnpj">CNPJ</Label>
                  <Input
                    id="cnpj"
                    value={formData.cnpj}
                    onChange={(e) => setFormData({ ...formData, cnpj: e.target.value })}
                    placeholder="00.000.000/0000-00"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="contact_person">Pessoa de Contato</Label>
                  <Input
                    id="contact_person"
                    value={formData.contact_person}
                    onChange={(e) => setFormData({ ...formData, contact_person: e.target.value })}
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
                  <Label htmlFor="website">Website (opcional)</Label>
                  <Input
                    id="website"
                    value={formData.website}
                    onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                    placeholder="www.exemplo.com.br"
                  />
                </div>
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
                  <Label htmlFor="payment_terms">Prazo de Pagamento</Label>
                  <Input
                    id="payment_terms"
                    value={formData.payment_terms}
                    onChange={(e) => setFormData({ ...formData, payment_terms: e.target.value })}
                    placeholder="Ex: 30 dias"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="lead_time_days">Lead Time (dias)</Label>
                  <Input
                    id="lead_time_days"
                    type="number"
                    value={formData.lead_time_days}
                    onChange={(e) => setFormData({ ...formData, lead_time_days: e.target.value })}
                    placeholder="Ex: 7"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="notes">Observações</Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Informações adicionais sobre o fornecedor"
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
                  <Label htmlFor="is_active">Fornecedor ativo</Label>
                </div>
                
                <div className="flex space-x-2">
                  <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button type="submit">
                    {editingSupplier ? 'Atualizar' : 'Criar'} Fornecedor
                  </Button>
                </div>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Fornecedores</CardTitle>
            <Building2 className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-700">{totalSuppliers}</div>
            <p className="text-xs text-gray-500">cadastrados no sistema</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Fornecedores Ativos</CardTitle>
            <Truck className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-700">{activeSuppliers}</div>
            <p className="text-xs text-gray-500">em operação</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Compras</CardTitle>
            <Calendar className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-700">{totalPurchases}</div>
            <p className="text-xs text-gray-500">realizadas</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Lead Time Médio</CardTitle>
            <Calendar className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-700">{avgLeadTime.toFixed(0)} dias</div>
            <p className="text-xs text-gray-500">tempo de entrega</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Buscar fornecedores por nome, CNPJ, contato ou email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Suppliers Table */}
      <Card>
        <CardHeader>
          <CardTitle>Fornecedores Cadastrados</CardTitle>
          <CardDescription>
            Lista de todos os fornecedores ({filteredSuppliers.length} fornecedores)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Fornecedor</TableHead>
                <TableHead>Contato</TableHead>
                <TableHead>Localização</TableHead>
                <TableHead>Termos Comerciais</TableHead>
                <TableHead>Histórico</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSuppliers.map((supplier) => (
                <TableRow key={supplier.id}>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-medium flex items-center space-x-2">
                        <Truck className="h-4 w-4 text-blue-600" />
                        <span>{supplier.name}</span>
                      </div>
                      <div className="text-sm text-gray-500">{supplier.cnpj}</div>
                      {supplier.website && (
                        <div className="text-xs text-blue-600">{supplier.website}</div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-medium">{supplier.contact_person}</div>
                      <div className="flex items-center space-x-2 text-sm">
                        <Mail className="h-3 w-3 text-gray-400" />
                        <span className="truncate max-w-32">{supplier.email}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <Phone className="h-3 w-3 text-gray-400" />
                        <span>{supplier.phone}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2 text-sm">
                        <MapPin className="h-3 w-3 text-gray-400" />
                        <span>{supplier.city}, {supplier.state}</span>
                      </div>
                      <div className="text-xs text-gray-500 max-w-32 truncate">
                        {supplier.address}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="text-sm">
                        <span className="font-medium">Pagamento:</span> {supplier.payment_terms}
                      </div>
                      <div className="text-sm">
                        <span className="font-medium">Lead Time:</span> {supplier.lead_time_days} dias
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="text-sm font-medium">{supplier.total_purchases} compras</div>
                      {supplier.last_purchase_date && (
                        <div className="text-xs text-gray-500">
                          Última: {new Date(supplier.last_purchase_date).toLocaleDateString('pt-BR')}
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={supplier.is_active ? "default" : "secondary"}>
                      {supplier.is_active ? 'Ativo' : 'Inativo'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(supplier)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className={`text-red-600 hover:text-red-700 ${supplier.total_purchases > 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                        onClick={() => handleDelete(supplier.id)}
                        disabled={supplier.total_purchases > 0}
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
