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
import { Plus, Edit, Trash2, Layers, Package, Calendar, Search, Filter, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

interface Batch {
  id: string;
  code: string;
  product_id: string;
  product_name: string;
  product_sku: string;
  supplier_id: string;
  supplier_name: string;
  purchase_date: string;
  expiry_date?: string;
  initial_quantity: number;
  current_quantity: number;
  unit_cost: number;
  total_cost: number;
  status: 'active' | 'expired' | 'depleted' | 'reserved';
  notes?: string;
  created_at: string;
}

export function BatchesManager() {
  const [batches, setBatches] = useState<Batch[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingBatch, setEditingBatch] = useState<Batch | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const [formData, setFormData] = useState({
    code: '',
    product_id: '',
    supplier_id: '',
    purchase_date: '',
    expiry_date: '',
    initial_quantity: '',
    unit_cost: '',
    notes: ''
  });

  // Mock data for products and suppliers
  const products = [
    { id: '1', name: 'iPhone 15 Pro Max', sku: 'IPH15PM256TN' },
    { id: '2', name: 'MacBook Air M2', sku: 'MBAM28256GE' },
    { id: '3', name: 'Camiseta Premium', sku: 'CAMPREMBM' },
    { id: '4', name: 'Sofá 3 Lugares', sku: 'SOF3LRRCZ' }
  ];

  const suppliers = [
    { id: '1', name: 'Apple Distribuidor' },
    { id: '2', name: 'Tech Imports' },
    { id: '3', name: 'Confecções Silva' },
    { id: '4', name: 'Móveis & Cia' }
  ];

  // Mock batch data
  const mockBatches: Batch[] = [
    {
      id: '1',
      code: 'LT001-2024',
      product_id: '1',
      product_name: 'iPhone 15 Pro Max',
      product_sku: 'IPH15PM256TN',
      supplier_id: '1',
      supplier_name: 'Apple Distribuidor',
      purchase_date: '2024-01-15',
      expiry_date: '',
      initial_quantity: 50,
      current_quantity: 25,
      unit_cost: 7500.00,
      total_cost: 375000.00,
      status: 'active',
      notes: 'Lote de produtos Apple original com garantia de 12 meses',
      created_at: '2024-01-15'
    },
    {
      id: '2',
      code: 'LT002-2024',
      product_id: '2',
      product_name: 'MacBook Air M2',
      product_sku: 'MBAM28256GE',
      supplier_id: '2',
      supplier_name: 'Tech Imports',
      purchase_date: '2024-01-10',
      expiry_date: '',
      initial_quantity: 30,
      current_quantity: 15,
      unit_cost: 6800.00,
      total_cost: 204000.00,
      status: 'active',
      notes: 'Notebooks importados com configuração M2 256GB',
      created_at: '2024-01-10'
    },
    {
      id: '3',
      code: 'LT003-2024',
      product_id: '3',
      product_name: 'Camiseta Premium',
      product_sku: 'CAMPREMBM',
      supplier_id: '3',
      supplier_name: 'Confecções Silva',
      purchase_date: '2024-01-20',
      expiry_date: '',
      initial_quantity: 200,
      current_quantity: 0,
      unit_cost: 25.00,
      total_cost: 5000.00,
      status: 'depleted',
      notes: 'Camisetas 100% algodão, tamanhos variados',
      created_at: '2024-01-20'
    },
    {
      id: '4',
      code: 'LT004-2024',
      product_id: '4',
      product_name: 'Sofá 3 Lugares',
      product_sku: 'SOF3LRRCZ',
      supplier_id: '4',
      supplier_name: 'Móveis & Cia',
      purchase_date: '2024-01-08',
      expiry_date: '',
      initial_quantity: 15,
      current_quantity: 8,
      unit_cost: 1200.00,
      total_cost: 18000.00,
      status: 'active',
      notes: 'Sofás retráteis e reclináveis, tecido suede',
      created_at: '2024-01-08'
    },
    {
      id: '5',
      code: 'LT005-2023',
      product_id: '3',
      product_name: 'Camiseta Premium',
      product_sku: 'CAMPREMBM',
      supplier_id: '3',
      supplier_name: 'Confecções Silva',
      purchase_date: '2023-12-15',
      expiry_date: '2024-01-01',
      initial_quantity: 100,
      current_quantity: 25,
      unit_cost: 22.00,
      total_cost: 2200.00,
      status: 'expired',
      notes: 'Lote de final de ano com desconto especial',
      created_at: '2023-12-15'
    }
  ];

  useEffect(() => {
    loadBatches();
  }, []);

  const loadBatches = async () => {
    try {
      setTimeout(() => {
        setBatches(mockBatches);
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error loading batches:', error);
      toast.error('Erro ao carregar lotes');
      setLoading(false);
    }
  };

  const generateBatchCode = () => {
    const year = new Date().getFullYear();
    const month = String(new Date().getMonth() + 1).padStart(2, '0');
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `LT${random}-${year}${month}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const selectedProduct = products.find(p => p.id === formData.product_id);
      const selectedSupplier = suppliers.find(s => s.id === formData.supplier_id);
      const initialQuantity = parseInt(formData.initial_quantity);
      const unitCost = parseFloat(formData.unit_cost);
      
      // Determine status based on expiry and quantity
      let status: Batch['status'] = 'active';
      if (formData.expiry_date && new Date(formData.expiry_date) < new Date()) {
        status = 'expired';
      }

      const batchData = {
        code: formData.code || generateBatchCode(),
        product_id: formData.product_id,
        product_name: selectedProduct?.name || '',
        product_sku: selectedProduct?.sku || '',
        supplier_id: formData.supplier_id,
        supplier_name: selectedSupplier?.name || '',
        purchase_date: formData.purchase_date,
        expiry_date: formData.expiry_date || undefined,
        initial_quantity: initialQuantity,
        current_quantity: editingBatch?.current_quantity || initialQuantity,
        unit_cost: unitCost,
        total_cost: initialQuantity * unitCost,
        status,
        notes: formData.notes
      };

      if (editingBatch) {
        const updatedBatches = batches.map(batch => 
          batch.id === editingBatch.id ? { ...batch, ...batchData } : batch
        );
        setBatches(updatedBatches);
        toast.success('Lote atualizado com sucesso!');
      } else {
        const newBatch: Batch = {
          id: Date.now().toString(),
          ...batchData,
          created_at: new Date().toISOString()
        };
        setBatches([newBatch, ...batches]);
        toast.success('Lote criado com sucesso!');
      }

      resetForm();
      setDialogOpen(false);
    } catch (error) {
      console.error('Error saving batch:', error);
      toast.error('Erro ao salvar lote');
    }
  };

  const handleEdit = (batch: Batch) => {
    setEditingBatch(batch);
    setFormData({
      code: batch.code,
      product_id: batch.product_id,
      supplier_id: batch.supplier_id,
      purchase_date: batch.purchase_date,
      expiry_date: batch.expiry_date || '',
      initial_quantity: batch.initial_quantity.toString(),
      unit_cost: batch.unit_cost.toString(),
      notes: batch.notes || ''
    });
    setDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    const batch = batches.find(b => b.id === id);
    if (batch?.current_quantity > 0) {
      toast.error('Não é possível excluir um lote que ainda possui estoque');
      return;
    }

    if (confirm('Tem certeza que deseja excluir este lote?')) {
      try {
        setBatches(batches.filter(batch => batch.id !== id));
        toast.success('Lote excluído com sucesso!');
      } catch (error) {
        console.error('Error deleting batch:', error);
        toast.error('Erro ao excluir lote');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      code: '',
      product_id: '',
      supplier_id: '',
      purchase_date: '',
      expiry_date: '',
      initial_quantity: '',
      unit_cost: '',
      notes: ''
    });
    setEditingBatch(null);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800';
      case 'expired':
        return 'bg-red-100 text-red-800';
      case 'depleted':
        return 'bg-gray-100 text-gray-800';
      case 'reserved':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active':
        return 'Ativo';
      case 'expired':
        return 'Vencido';
      case 'depleted':
        return 'Esgotado';
      case 'reserved':
        return 'Reservado';
      default:
        return status;
    }
  };

  const filteredBatches = batches.filter(batch => {
    const matchesSearch = batch.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         batch.product_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         batch.supplier_name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || batch.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  // Calculate statistics
  const totalValue = batches.reduce((sum, batch) => sum + (batch.current_quantity * batch.unit_cost), 0);
  const activeBatches = batches.filter(b => b.status === 'active').length;
  const expiredBatches = batches.filter(b => b.status === 'expired').length;
  const totalItems = batches.reduce((sum, batch) => sum + batch.current_quantity, 0);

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
            Gestão de Lotes
          </h1>
          <p className="text-gray-600">Controle de lotes para rastreabilidade e controle de estoque</p>
        </div>
        
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm} className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              <Plus className="w-4 h-4 mr-2" />
              Novo Lote
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingBatch ? 'Editar Lote' : 'Novo Lote'}
              </DialogTitle>
              <DialogDescription>
                {editingBatch ? 'Edite as informações do lote' : 'Registre um novo lote de produtos'}
              </DialogDescription>
            </DialogHeader>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="code">Código do Lote</Label>
                  <Input
                    id="code"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                    placeholder="Deixe vazio para gerar automaticamente"
                  />
                </div>
                <div>
                  <Label htmlFor="purchase_date">Data da Compra</Label>
                  <Input
                    id="purchase_date"
                    type="date"
                    value={formData.purchase_date}
                    onChange={(e) => setFormData({ ...formData, purchase_date: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="product_id">Produto</Label>
                  <Select value={formData.product_id} onValueChange={(value) => setFormData({ ...formData, product_id: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione um produto" />
                    </SelectTrigger>
                    <SelectContent>
                      {products.map((product) => (
                        <SelectItem key={product.id} value={product.id}>
                          {product.name} ({product.sku})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="supplier_id">Fornecedor</Label>
                  <Select value={formData.supplier_id} onValueChange={(value) => setFormData({ ...formData, supplier_id: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione um fornecedor" />
                    </SelectTrigger>
                    <SelectContent>
                      {suppliers.map((supplier) => (
                        <SelectItem key={supplier.id} value={supplier.id}>
                          {supplier.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="initial_quantity">Quantidade Inicial</Label>
                  <Input
                    id="initial_quantity"
                    type="number"
                    value={formData.initial_quantity}
                    onChange={(e) => setFormData({ ...formData, initial_quantity: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="unit_cost">Custo Unitário (R$)</Label>
                  <Input
                    id="unit_cost"
                    type="number"
                    step="0.01"
                    value={formData.unit_cost}
                    onChange={(e) => setFormData({ ...formData, unit_cost: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="expiry_date">Data de Validade (opcional)</Label>
                  <Input
                    id="expiry_date"
                    type="date"
                    value={formData.expiry_date}
                    onChange={(e) => setFormData({ ...formData, expiry_date: e.target.value })}
                  />
                </div>
              </div>

              {formData.initial_quantity && formData.unit_cost && (
                <div className="p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    Valor total do lote: R$ {(parseInt(formData.initial_quantity || '0') * parseFloat(formData.unit_cost || '0')).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </p>
                </div>
              )}

              <div>
                <Label htmlFor="notes">Observações</Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Informações adicionais sobre o lote"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button type="submit">
                  {editingBatch ? 'Atualizar' : 'Criar'} Lote
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Valor Total em Lotes</CardTitle>
            <Package className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-700">R$ {(totalValue / 1000).toFixed(0)}k</div>
            <p className="text-xs text-gray-500">{totalItems} itens total</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Lotes Ativos</CardTitle>
            <Layers className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-700">{activeBatches}</div>
            <p className="text-xs text-gray-500">em operação</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Lotes Vencidos</CardTitle>
            <AlertCircle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-700">{expiredBatches}</div>
            <p className="text-xs text-gray-500">precisam atenção</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Lotes</CardTitle>
            <Calendar className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-700">{batches.length}</div>
            <p className="text-xs text-gray-500">registrados</p>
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
                  placeholder="Buscar por código, produto ou fornecedor..."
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
                  <SelectItem value="active">Ativo</SelectItem>
                  <SelectItem value="expired">Vencido</SelectItem>
                  <SelectItem value="depleted">Esgotado</SelectItem>
                  <SelectItem value="reserved">Reservado</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Batches Table */}
      <Card>
        <CardHeader>
          <CardTitle>Lotes Cadastrados</CardTitle>
          <CardDescription>
            Lista de todos os lotes do sistema ({filteredBatches.length} lotes)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Lote</TableHead>
                <TableHead>Produto</TableHead>
                <TableHead>Fornecedor</TableHead>
                <TableHead>Quantidade</TableHead>
                <TableHead>Valor</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Data de Compra</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredBatches.map((batch) => (
                <TableRow key={batch.id}>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-medium flex items-center space-x-2">
                        <Layers className="h-4 w-4 text-blue-600" />
                        <span>{batch.code}</span>
                      </div>
                      {batch.notes && (
                        <div className="text-xs text-gray-500 max-w-xs truncate">
                          {batch.notes}
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-medium">{batch.product_name}</div>
                      <div className="text-sm text-gray-500">{batch.product_sku}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">{batch.supplier_name}</div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-medium">
                        {batch.current_quantity} / {batch.initial_quantity}
                      </div>
                      <div className="text-xs text-gray-500">
                        {((batch.current_quantity / batch.initial_quantity) * 100).toFixed(0)}% restante
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-medium">
                        R$ {(batch.current_quantity * batch.unit_cost).toLocaleString('pt-BR')}
                      </div>
                      <div className="text-xs text-gray-500">
                        R$ {batch.unit_cost.toFixed(2)} / un.
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(batch.status)}>
                      {getStatusText(batch.status)}
                    </Badge>
                    {batch.expiry_date && (
                      <div className="text-xs text-gray-500 mt-1">
                        Vence: {new Date(batch.expiry_date).toLocaleDateString('pt-BR')}
                      </div>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <Calendar className="h-3 w-3" />
                      <span>{new Date(batch.purchase_date).toLocaleDateString('pt-BR')}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(batch)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className={`text-red-600 hover:text-red-700 ${batch.current_quantity > 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                        onClick={() => handleDelete(batch.id)}
                        disabled={batch.current_quantity > 0}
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
