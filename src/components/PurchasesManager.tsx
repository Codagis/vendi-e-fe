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
import { Plus, Edit, Trash2, Receipt, Package, DollarSign, Calendar, Search, Filter, Truck, Bell } from 'lucide-react';
import { toast } from 'sonner';

interface PurchaseItem {
  id: string;
  product_id: string;
  product_name: string;
  product_sku: string;
  quantity: number;
  unit_cost: number;
  total_cost: number;
}

interface Purchase {
  id: string;
  purchase_number: string;
  supplier_id: string;
  supplier_name: string;
  purchase_date: string;
  expected_delivery: string;
  actual_delivery?: string;
  items: PurchaseItem[];
  subtotal: number;
  shipping_cost: number;
  tax_amount: number;
  total_amount: number;
  payment_method: string;
  payment_status: 'pending' | 'paid' | 'overdue' | 'cancelled';
  delivery_status: 'pending' | 'in_transit' | 'delivered' | 'partial';
  invoice_file_url?: string;
  invoice_file_name?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export function PurchasesManager() {
  const [purchases, setPurchases] = useState<Purchase[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingPurchase, setEditingPurchase] = useState<Purchase | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');

  const [formData, setFormData] = useState({
    supplier_id: '',
    purchase_date: '',
    expected_delivery: '',
    payment_method: '',
    shipping_cost: '',
    tax_amount: '',
    notes: ''
  });

  const [invoiceFile, setInvoiceFile] = useState<File | null>(null);
  const [invoicePreview, setInvoicePreview] = useState<string>('');

  // Mock suppliers and products
  const suppliers = [
    { id: '1', name: 'Apple Distribuidor Brasil' },
    { id: '2', name: 'Tech Imports LTDA' },
    { id: '3', name: 'Confecções Silva & Cia' },
    { id: '4', name: 'Móveis & Decorações LTDA' }
  ];

  const products = [
    { id: '1', name: 'iPhone 15 Pro Max', sku: 'IPH15PM256TN' },
    { id: '2', name: 'MacBook Air M2', sku: 'MBAM28256GE' },
    { id: '3', name: 'Camiseta Premium', sku: 'CAMPREMBM' },
    { id: '4', name: 'Sofá 3 Lugares', sku: 'SOF3LRRCZ' }
  ];

  // Mock purchases data
  const mockPurchases: Purchase[] = [
    {
      id: '1',
      purchase_number: 'COMP-2024-001',
      supplier_id: '1',
      supplier_name: 'Apple Distribuidor Brasil',
      purchase_date: '2024-01-15',
      expected_delivery: '2024-01-22',
      actual_delivery: '2024-01-21',
      items: [
        {
          id: '1',
          product_id: '1',
          product_name: 'iPhone 15 Pro Max',
          product_sku: 'IPH15PM256TN',
          quantity: 50,
          unit_cost: 7500.00,
          total_cost: 375000.00
        }
      ],
      subtotal: 375000.00,
      shipping_cost: 0,
      tax_amount: 0,
      total_amount: 375000.00,
      payment_method: 'Transferência Bancária',
      payment_status: 'paid',
      delivery_status: 'delivered',
      invoice_file_url: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400',
      invoice_file_name: 'nota_fiscal_001.pdf',
      notes: 'Compra de reposição de estoque para lançamento',
      created_at: '2024-01-15T09:00:00Z',
      updated_at: '2024-01-21T14:30:00Z'
    },
    {
      id: '2',
      purchase_number: 'COMP-2024-002',
      supplier_id: '2',
      supplier_name: 'Tech Imports LTDA',
      purchase_date: '2024-01-10',
      expected_delivery: '2024-01-24',
      actual_delivery: '2024-01-23',
      items: [
        {
          id: '2',
          product_id: '2',
          product_name: 'MacBook Air M2',
          product_sku: 'MBAM28256GE',
          quantity: 30,
          unit_cost: 6800.00,
          total_cost: 204000.00
        }
      ],
      subtotal: 204000.00,
      shipping_cost: 500.00,
      tax_amount: 0,
      total_amount: 204500.00,
      payment_method: 'Boleto Bancário',
      payment_status: 'paid',
      delivery_status: 'delivered',
      invoice_file_url: 'demo-pdf-url',
      invoice_file_name: 'nf_002_macbooks.pdf',
      notes: 'Notebooks para venda corporativa',
      created_at: '2024-01-10T11:20:00Z',
      updated_at: '2024-01-23T16:45:00Z'
    },
    {
      id: '3',
      purchase_number: 'COMP-2024-003',
      supplier_id: '3',
      supplier_name: 'Confecções Silva & Cia',
      purchase_date: '2024-01-20',
      expected_delivery: '2024-01-30',
      items: [
        {
          id: '3',
          product_id: '3',
          product_name: 'Camiseta Premium',
          product_sku: 'CAMPREMBM',
          quantity: 200,
          unit_cost: 25.00,
          total_cost: 5000.00
        }
      ],
      subtotal: 5000.00,
      shipping_cost: 150.00,
      tax_amount: 0,
      total_amount: 5150.00,
      payment_method: 'PIX',
      payment_status: 'paid',
      delivery_status: 'in_transit',
      notes: 'Coleção verão - cores variadas',
      created_at: '2024-01-20T14:15:00Z',
      updated_at: '2024-01-25T10:30:00Z'
    },
    {
      id: '4',
      purchase_number: 'COMP-2024-004',
      supplier_id: '4',
      supplier_name: 'Móveis & Decorações LTDA',
      purchase_date: '2024-01-08',
      expected_delivery: '2024-01-29',
      items: [
        {
          id: '4',
          product_id: '4',
          product_name: 'Sofá 3 Lugares',
          product_sku: 'SOF3LRRCZ',
          quantity: 15,
          unit_cost: 1200.00,
          total_cost: 18000.00
        }
      ],
      subtotal: 18000.00,
      shipping_cost: 800.00,
      tax_amount: 0,
      total_amount: 18800.00,
      payment_method: 'Cartão de Crédito',
      payment_status: 'pending',
      delivery_status: 'pending',
      notes: 'Móveis para showroom da loja',
      created_at: '2024-01-08T16:45:00Z',
      updated_at: '2024-01-08T16:45:00Z'
    }
  ];

  useEffect(() => {
    loadPurchases();
  }, []);

  const loadPurchases = async () => {
    try {
      setTimeout(() => {
        setPurchases(mockPurchases);
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error loading purchases:', error);
      toast.error('Erro ao carregar compras');
      setLoading(false);
    }
  };

  const generatePurchaseNumber = () => {
    const year = new Date().getFullYear();
    const month = String(new Date().getMonth() + 1).padStart(2, '0');
    const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
    return `COMP-${year}-${random}`;
  };

  const handleInvoiceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      const allowedTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
      if (!allowedTypes.includes(file.type)) {
        toast.error('Formato de arquivo não suportado. Use PDF, JPG ou PNG.');
        return;
      }

      // Validate file size (10MB max)
      const maxSizeInMB = 10;
      const maxSizeInBytes = maxSizeInMB * 1024 * 1024;
      if (file.size > maxSizeInBytes) {
        toast.error(`Arquivo muito grande. Tamanho máximo: ${maxSizeInMB}MB`);
        return;
      }

      setInvoiceFile(file);
      
      // For PDF files, don't create a preview
      if (file.type === 'application/pdf') {
        setInvoicePreview('pdf');
      } else {
        // For image files, create a preview
        const reader = new FileReader();
        reader.onloadend = () => {
          setInvoicePreview(reader.result as string);
        };
        reader.readAsDataURL(file);
      }
      
      toast.success('Nota fiscal carregada com sucesso!');
    }
  };

  const removeInvoice = () => {
    setInvoiceFile(null);
    setInvoicePreview('');
    // Reset the file input
    const fileInput = document.getElementById('invoice-file') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const selectedSupplier = suppliers.find(s => s.id === formData.supplier_id);
      const subtotal = 0; // This would be calculated from items
      const shippingCost = parseFloat(formData.shipping_cost) || 0;
      const taxAmount = parseFloat(formData.tax_amount) || 0;

      // Simulate invoice upload - in real app, upload to storage service
      let invoiceUrl = editingPurchase?.invoice_file_url || '';
      let invoiceFileName = editingPurchase?.invoice_file_name || '';
      
      if (invoiceFile) {
        // In a real application, you would upload to a storage service like Supabase Storage
        invoiceUrl = invoicePreview === 'pdf' ? 'demo-pdf-url' : invoicePreview;
        invoiceFileName = invoiceFile.name;
        toast.success('Nota fiscal carregada com sucesso!');
      }

      const purchaseData = {
        purchase_number: generatePurchaseNumber(),
        supplier_id: formData.supplier_id,
        supplier_name: selectedSupplier?.name || '',
        purchase_date: formData.purchase_date,
        expected_delivery: formData.expected_delivery,
        items: [], // Would be populated from a separate form
        subtotal,
        shipping_cost: shippingCost,
        tax_amount: taxAmount,
        total_amount: subtotal + shippingCost + taxAmount,
        payment_method: formData.payment_method,
        payment_status: 'pending' as const,
        delivery_status: 'pending' as const,
        invoice_file_url: invoiceUrl,
        invoice_file_name: invoiceFileName,
        notes: formData.notes
      };

      if (editingPurchase) {
        const updatedPurchases = purchases.map(purchase => 
          purchase.id === editingPurchase.id 
            ? { ...purchase, ...purchaseData, updated_at: new Date().toISOString() }
            : purchase
        );
        setPurchases(updatedPurchases);
        toast.success('Compra atualizada com sucesso!');
      } else {
        const newPurchase: Purchase = {
          id: Date.now().toString(),
          ...purchaseData,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        };
        setPurchases([newPurchase, ...purchases]);
        toast.success('Compra criada com sucesso!');
      }

      resetForm();
      setDialogOpen(false);
    } catch (error) {
      console.error('Error saving purchase:', error);
      toast.error('Erro ao salvar compra');
    }
  };

  const handleEdit = (purchase: Purchase) => {
    setEditingPurchase(purchase);
    setFormData({
      supplier_id: purchase.supplier_id,
      purchase_date: purchase.purchase_date,
      expected_delivery: purchase.expected_delivery,
      payment_method: purchase.payment_method,
      shipping_cost: purchase.shipping_cost.toString(),
      tax_amount: purchase.tax_amount.toString(),
      notes: purchase.notes || ''
    });
    
    // Load existing invoice if available
    if (purchase.invoice_file_url) {
      if (purchase.invoice_file_name?.toLowerCase().endsWith('.pdf')) {
        setInvoicePreview('pdf');
      } else {
        setInvoicePreview(purchase.invoice_file_url);
      }
    } else {
      setInvoicePreview('');
    }
    setInvoiceFile(null);
    
    setDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Tem certeza que deseja excluir esta compra?')) {
      try {
        setPurchases(purchases.filter(purchase => purchase.id !== id));
        toast.success('Compra excluída com sucesso!');
      } catch (error) {
        console.error('Error deleting purchase:', error);
        toast.error('Erro ao excluir compra');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      supplier_id: '',
      purchase_date: '',
      expected_delivery: '',
      payment_method: '',
      shipping_cost: '',
      tax_amount: '',
      notes: ''
    });
    setInvoiceFile(null);
    setInvoicePreview('');
    setEditingPurchase(null);
    // Reset file input
    const fileInput = document.getElementById('invoice-file') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  };

  const updateDeliveryStatus = async (purchaseId: string, newStatus: Purchase['delivery_status']) => {
    try {
      const updatedPurchases = purchases.map(purchase => {
        if (purchase.id === purchaseId) {
          const updatedPurchase = { 
            ...purchase, 
            delivery_status: newStatus, 
            updated_at: new Date().toISOString() 
          };
          
          // If delivered, set actual delivery date
          if (newStatus === 'delivered' && !purchase.actual_delivery) {
            updatedPurchase.actual_delivery = new Date().toISOString().split('T')[0];
          }
          
          return updatedPurchase;
        }
        return purchase;
      });
      
      setPurchases(updatedPurchases);
      toast.success('Status de entrega atualizado!');
      
      // If delivered, trigger stock update notification
      if (newStatus === 'delivered') {
        toast.success('Estoque atualizado! Usuários com "avise-me" foram notificados por email.');
      }
    } catch (error) {
      console.error('Error updating delivery status:', error);
      toast.error('Erro ao atualizar status');
    }
  };

  const getStatusColor = (status: string, type: 'payment' | 'delivery' = 'delivery') => {
    if (type === 'payment') {
      switch (status) {
        case 'paid':
          return 'bg-green-100 text-green-800';
        case 'pending':
          return 'bg-yellow-100 text-yellow-800';
        case 'overdue':
          return 'bg-red-100 text-red-800';
        case 'cancelled':
          return 'bg-gray-100 text-gray-800';
        default:
          return 'bg-gray-100 text-gray-800';
      }
    }

    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'in_transit':
        return 'bg-blue-100 text-blue-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'partial':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string, type: 'payment' | 'delivery' = 'delivery') => {
    if (type === 'payment') {
      switch (status) {
        case 'paid':
          return 'Pago';
        case 'pending':
          return 'Pendente';
        case 'overdue':
          return 'Vencido';
        case 'cancelled':
          return 'Cancelado';
        default:
          return status;
      }
    }

    switch (status) {
      case 'pending':
        return 'Pendente';
      case 'in_transit':
        return 'Em Trânsito';
      case 'delivered':
        return 'Entregue';
      case 'partial':
        return 'Parcial';
      default:
        return status;
    }
  };

  const filteredPurchases = purchases.filter(purchase => {
    const matchesSearch = purchase.purchase_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         purchase.supplier_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         purchase.items.some(item => 
                           item.product_name.toLowerCase().includes(searchTerm.toLowerCase())
                         );
    const matchesStatus = selectedStatus === 'all' || purchase.delivery_status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  // Calculate statistics
  const totalValue = purchases.reduce((sum, purchase) => sum + purchase.total_amount, 0);
  const totalPurchases = purchases.length;
  const pendingDeliveries = purchases.filter(p => p.delivery_status === 'pending').length;
  const deliveredPurchases = purchases.filter(p => p.delivery_status === 'delivered').length;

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
            Gestão de Compras
          </h1>
          <p className="text-gray-600">Controle completo das compras com fornecedores</p>
        </div>
        
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm} className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              <Plus className="w-4 h-4 mr-2" />
              Nova Compra
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingPurchase ? 'Editar Compra' : 'Nova Compra'}
              </DialogTitle>
              <DialogDescription>
                {editingPurchase ? 'Edite as informações da compra' : 'Registre uma nova compra com fornecedor'}
              </DialogDescription>
            </DialogHeader>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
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
                  <Label htmlFor="expected_delivery">Entrega Prevista</Label>
                  <Input
                    id="expected_delivery"
                    type="date"
                    value={formData.expected_delivery}
                    onChange={(e) => setFormData({ ...formData, expected_delivery: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="payment_method">Forma de Pagamento</Label>
                  <Select value={formData.payment_method} onValueChange={(value) => setFormData({ ...formData, payment_method: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Transferência Bancária">Transferência Bancária</SelectItem>
                      <SelectItem value="Boleto Bancário">Boleto Bancário</SelectItem>
                      <SelectItem value="PIX">PIX</SelectItem>
                      <SelectItem value="Cartão de Crédito">Cartão de Crédito</SelectItem>
                      <SelectItem value="Cheque">Cheque</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="shipping_cost">Frete (R$)</Label>
                  <Input
                    id="shipping_cost"
                    type="number"
                    step="0.01"
                    value={formData.shipping_cost}
                    onChange={(e) => setFormData({ ...formData, shipping_cost: e.target.value })}
                    placeholder="0.00"
                  />
                </div>
                <div>
                  <Label htmlFor="tax_amount">Impostos (R$)</Label>
                  <Input
                    id="tax_amount"
                    type="number"
                    step="0.01"
                    value={formData.tax_amount}
                    onChange={(e) => setFormData({ ...formData, tax_amount: e.target.value })}
                    placeholder="0.00"
                  />
                </div>
              </div>

              {/* Invoice Upload Section */}
              <div>
                <Label htmlFor="invoice-file">Nota Fiscal</Label>
                <div className="mt-2 space-y-4">
                  {invoicePreview ? (
                    <div className="border rounded-lg p-4 bg-gray-50">
                      {invoicePreview === 'pdf' ? (
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                            <Receipt className="w-6 h-6 text-red-600" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900">
                              {invoiceFile?.name}
                            </p>
                            <p className="text-xs text-gray-500">
                              Arquivo PDF • {invoiceFile ? (invoiceFile.size / 1024 / 1024).toFixed(2) : '0'} MB
                            </p>
                          </div>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={removeInvoice}
                            className="text-red-600 hover:text-red-700 border-red-200 hover:border-red-300"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      ) : (
                        <div className="relative inline-block group">
                          <img
                            src={invoicePreview}
                            alt="Preview da nota fiscal"
                            className="w-32 h-32 object-cover rounded-lg border-2 border-gray-200 shadow-sm group-hover:shadow-md transition-shadow"
                          />
                          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 rounded-lg transition-all duration-200"></div>
                          <button
                            type="button"
                            onClick={removeInvoice}
                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600 transition-colors shadow-lg"
                            title="Remover nota fiscal"
                          >
                            ×
                          </button>
                          <div className="absolute bottom-2 left-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                            Nota Fiscal
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 hover:bg-blue-50 transition-all duration-200 bg-gray-50 cursor-pointer"
                         onClick={() => document.getElementById('invoice-file')?.click()}>
                      <Receipt className="mx-auto h-12 w-12 text-gray-400 mb-3" />
                      <p className="text-sm text-gray-600 mb-1">Nenhuma nota fiscal selecionada</p>
                      <p className="text-xs text-gray-500">Clique aqui para fazer upload da nota fiscal</p>
                      <p className="text-xs text-blue-600 mt-2">Arraste e solte um arquivo aqui</p>
                    </div>
                  )}
                  
                  <div className="flex items-center space-x-2">
                    <div className="relative flex-1">
                      <Input
                        id="invoice-file"
                        type="file"
                        accept=".pdf,.jpg,.jpeg,.png"
                        onChange={handleInvoiceChange}
                        className="file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-gradient-to-r file:from-green-50 file:to-blue-50 file:text-green-700 hover:file:from-green-100 hover:file:to-blue-100 file:cursor-pointer cursor-pointer border-2 border-dashed border-gray-300 hover:border-blue-400 transition-colors"
                      />
                    </div>
                    {invoicePreview && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={removeInvoice}
                        className="text-red-600 hover:text-red-700 border-red-200 hover:border-red-300"
                      >
                        <Trash2 className="w-4 h-4 mr-1" />
                        Remover
                      </Button>
                    )}
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>Formatos aceitos: PDF, JPG, PNG. Tamanho máximo: 10MB</span>
                    {invoiceFile && (
                      <span className="text-green-600 bg-green-50 px-2 py-1 rounded">
                        📎 {invoiceFile.name}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div>
                <Label htmlFor="notes">Observações</Label>
                <Textarea
                  id="notes"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Informações adicionais sobre a compra"
                />
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button type="submit">
                  {editingPurchase ? 'Atualizar' : 'Criar'} Compra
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
            <CardTitle className="text-sm font-medium">Valor Total Comprado</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-700">R$ {(totalValue / 1000).toFixed(0)}k</div>
            <p className="text-xs text-gray-500">em {totalPurchases} compras</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Entregas Pendentes</CardTitle>
            <Truck className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-700">{pendingDeliveries}</div>
            <p className="text-xs text-gray-500">aguardando entrega</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Entregas Concluídas</CardTitle>
            <Package className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-700">{deliveredPurchases}</div>
            <p className="text-xs text-gray-500">recebidas</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ticket Médio</CardTitle>
            <Receipt className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-700">R$ {(totalValue / totalPurchases || 0).toFixed(0)}</div>
            <p className="text-xs text-gray-500">por compra</p>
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
                  placeholder="Buscar por número da compra, fornecedor ou produto..."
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
                  <SelectItem value="in_transit">Em Trânsito</SelectItem>
                  <SelectItem value="delivered">Entregue</SelectItem>
                  <SelectItem value="partial">Parcial</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Purchases Table */}
      <Card>
        <CardHeader>
          <CardTitle>Compras Registradas</CardTitle>
          <CardDescription>
            Lista de todas as compras ({filteredPurchases.length} compras)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Compra</TableHead>
                <TableHead>Fornecedor</TableHead>
                <TableHead>Itens</TableHead>
                <TableHead>Valor</TableHead>
                <TableHead>Pagamento</TableHead>
                <TableHead>Entrega</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Nota Fiscal</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPurchases.map((purchase) => (
                <TableRow key={purchase.id}>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-medium flex items-center space-x-2">
                        <Receipt className="h-4 w-4 text-blue-600" />
                        <span>{purchase.purchase_number}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <Calendar className="h-3 w-3" />
                        <span>{new Date(purchase.purchase_date).toLocaleDateString('pt-BR')}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-medium">{purchase.supplier_name}</div>
                      <div className="text-sm text-gray-500">{purchase.payment_method}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-medium">{purchase.items.length} item(s)</div>
                      <div className="text-sm text-gray-500">
                        {purchase.items.slice(0, 2).map(item => item.product_name).join(', ')}
                        {purchase.items.length > 2 && '...'}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-medium">R$ {purchase.total_amount.toLocaleString('pt-BR')}</div>
                      {purchase.shipping_cost > 0 && (
                        <div className="text-xs text-gray-500">
                          Frete: R$ {purchase.shipping_cost.toFixed(2)}
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(purchase.payment_status, 'payment')}>
                      {getStatusText(purchase.payment_status, 'payment')}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="text-sm">
                        Prevista: {new Date(purchase.expected_delivery).toLocaleDateString('pt-BR')}
                      </div>
                      {purchase.actual_delivery && (
                        <div className="text-xs text-green-600">
                          Entregue: {new Date(purchase.actual_delivery).toLocaleDateString('pt-BR')}
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-2">
                      <Badge className={getStatusColor(purchase.delivery_status)}>
                        {getStatusText(purchase.delivery_status)}
                      </Badge>
                      <Select
                        value={purchase.delivery_status}
                        onValueChange={(value) => updateDeliveryStatus(purchase.id, value as Purchase['delivery_status'])}
                      >
                        <SelectTrigger className="h-7 text-xs">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="pending">Pendente</SelectItem>
                          <SelectItem value="in_transit">Em Trânsito</SelectItem>
                          <SelectItem value="delivered">Entregue</SelectItem>
                          <SelectItem value="partial">Parcial</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      {purchase.invoice_file_url ? (
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                            <Receipt className="w-4 h-4 text-green-600" />
                          </div>
                          <div>
                            <div className="text-xs text-green-600 font-medium">Anexada</div>
                            {purchase.invoice_file_name && (
                              <div className="text-xs text-gray-500 truncate max-w-20" title={purchase.invoice_file_name}>
                                {purchase.invoice_file_name}
                              </div>
                            )}
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center space-x-2">
                          <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
                            <Receipt className="w-4 h-4 text-gray-400" />
                          </div>
                          <div className="text-xs text-gray-500">
                            Não anexada
                          </div>
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end space-x-2">
                      {purchase.delivery_status === 'delivered' && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-green-600 hover:text-green-700"
                          onClick={() => toast.success('Notificações enviadas para usuários interessados!')}
                        >
                          <Bell className="w-4 h-4" />
                        </Button>
                      )}
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(purchase)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-red-600 hover:text-red-700"
                        onClick={() => handleDelete(purchase.id)}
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
