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
import { Plus, Edit, Trash2, Package, Barcode, DollarSign, TrendingUp, Search, Filter } from 'lucide-react';
import { toast } from 'sonner';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Product {
  id: string;
  name: string;
  description: string;
  sku: string;
  barcode: string;
  segment_id: string;
  segment_name: string;
  supplier_cost: number;
  sale_price: number;
  margin_percentage: number;
  stock_quantity: number;
  min_stock: number;
  is_active: boolean;
  created_at: string;
  image_url?: string;
}

export function ProductsManager() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSegment, setSelectedSegment] = useState('all');

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    sku: '',
    barcode: '',
    segment_id: '',
    supplier_cost: '',
    sale_price: '',
    min_stock: '',
    is_active: true
  });

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [isDragOver, setIsDragOver] = useState(false);

  // Mock segments for demonstration
  const segments = [
    { id: '1', name: 'Eletrônicos' },
    { id: '2', name: 'Roupas' },
    { id: '3', name: 'Casa e Decoração' },
    { id: '4', name: 'Livros' }
  ];

  // Mock data for demonstration
  const mockProducts: Product[] = [
    {
      id: '1',
      name: 'iPhone 15 Pro Max',
      description: 'Smartphone Apple iPhone 15 Pro Max 256GB - Titânio Natural',
      sku: 'IPH15PM256TN',
      barcode: '7891234567890',
      segment_id: '1',
      segment_name: 'Eletrônicos',
      supplier_cost: 7500.00,
      sale_price: 9500.00,
      margin_percentage: 26.7,
      stock_quantity: 25,
      min_stock: 10,
      is_active: true,
      created_at: '2024-01-15',
      image_url: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=150'
    },
    {
      id: '2',
      name: 'MacBook Air M2',
      description: 'Apple MacBook Air 13" M2 8GB 256GB SSD - Cinza Espacial',
      sku: 'MBAM28256GE',
      barcode: '7891234567891',
      segment_id: '1',
      segment_name: 'Eletrônicos',
      supplier_cost: 6800.00,
      sale_price: 8500.00,
      margin_percentage: 25.0,
      stock_quantity: 15,
      min_stock: 5,
      is_active: true,
      created_at: '2024-01-10',
      image_url: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=150'
    },
    {
      id: '3',
      name: 'Camiseta Premium',
      description: 'Camiseta 100% algodão premium - Azul Marinho - Tamanho M',
      sku: 'CAMPREMBM',
      barcode: '7891234567892',
      segment_id: '2',
      segment_name: 'Roupas',
      supplier_cost: 25.00,
      sale_price: 65.00,
      margin_percentage: 160.0,
      stock_quantity: 150,
      min_stock: 50,
      is_active: true,
      created_at: '2024-01-20',
      image_url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=150'
    },
    {
      id: '4',
      name: 'Sofá 3 Lugares',
      description: 'Sofá retrátil e reclinável 3 lugares - Tecido suede cinza',
      sku: 'SOF3LRRCZ',
      barcode: '7891234567893',
      segment_id: '3',
      segment_name: 'Casa e Decoração',
      supplier_cost: 1200.00,
      sale_price: 1800.00,
      margin_percentage: 50.0,
      stock_quantity: 8,
      min_stock: 5,
      is_active: true,
      created_at: '2024-01-08',
      image_url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=150'
    },
    {
      id: '5',
      name: 'Como Fazer Amigos',
      description: 'Livro "Como Fazer Amigos e Influenciar Pessoas" - Dale Carnegie',
      sku: 'LIVCOMOAIP',
      barcode: '7891234567894',
      segment_id: '4',
      segment_name: 'Livros',
      supplier_cost: 20.00,
      sale_price: 45.00,
      margin_percentage: 125.0,
      stock_quantity: 75,
      min_stock: 20,
      is_active: true,
      created_at: '2024-01-12',
      image_url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=150'
    }
  ];

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      // Using mock data for demonstration
      setTimeout(() => {
        setProducts(mockProducts);
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error loading products:', error);
      toast.error('Erro ao carregar produtos');
      setLoading(false);
    }
  };

  const calculateMargin = (cost: number, price: number) => {
    if (cost === 0) return 0;
    return ((price - cost) / cost) * 100;
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
      if (!allowedTypes.includes(file.type)) {
        toast.error('Formato de arquivo não suportado. Use JPG, PNG ou GIF.');
        return;
      }

      // Validate file size (5MB max)
      const maxSizeInMB = 5;
      const maxSizeInBytes = maxSizeInMB * 1024 * 1024;
      if (file.size > maxSizeInBytes) {
        toast.error(`Arquivo muito grande. Tamanho máximo: ${maxSizeInMB}MB`);
        return;
      }

      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      toast.success('Imagem carregada com sucesso!');
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview('');
    // Reset the file input
    const fileInput = document.getElementById('product-image') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      // Simulate file input change
      const event = {
        target: {
          files: [file]
        }
      } as any;
      handleImageChange(event);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const selectedSegment = segments.find(s => s.id === formData.segment_id);
      const supplierCost = parseFloat(formData.supplier_cost);
      const salePrice = parseFloat(formData.sale_price);
      const margin = calculateMargin(supplierCost, salePrice);

      // Simulate image upload - in real app, upload to storage service
      let imageUrl = editingProduct?.image_url || '';
      if (imageFile) {
        // In a real application, you would upload to a storage service like Supabase Storage
        imageUrl = imagePreview; // Using preview URL for demo
        toast.success('Imagem do produto carregada com sucesso!');
      }

      const productData = {
        ...formData,
        segment_name: selectedSegment?.name || '',
        supplier_cost: supplierCost,
        sale_price: salePrice,
        margin_percentage: margin,
        min_stock: parseInt(formData.min_stock),
        stock_quantity: editingProduct?.stock_quantity || 0,
        image_url: imageUrl
      };

      if (editingProduct) {
        // Update existing product
        const updatedProducts = products.map(product => 
          product.id === editingProduct.id ? { ...product, ...productData } : product
        );
        setProducts(updatedProducts);
        toast.success('Produto atualizado com sucesso!');
      } else {
        // Create new product
        const newProduct: Product = {
          id: Date.now().toString(),
          ...productData,
          stock_quantity: 0,
          created_at: new Date().toISOString()
        };
        setProducts([newProduct, ...products]);
        toast.success('Produto criado com sucesso!');
      }

      resetForm();
      setDialogOpen(false);
    } catch (error) {
      console.error('Error saving product:', error);
      toast.error('Erro ao salvar produto');
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      sku: product.sku,
      barcode: product.barcode,
      segment_id: product.segment_id,
      supplier_cost: product.supplier_cost.toString(),
      sale_price: product.sale_price.toString(),
      min_stock: product.min_stock.toString(),
      is_active: product.is_active
    });
    // Load existing image if available
    if (product.image_url) {
      setImagePreview(product.image_url);
    } else {
      setImagePreview('');
    }
    setImageFile(null);
    setDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Tem certeza que deseja excluir este produto?')) {
      try {
        setProducts(products.filter(product => product.id !== id));
        toast.success('Produto excluído com sucesso!');
      } catch (error) {
        console.error('Error deleting product:', error);
        toast.error('Erro ao excluir produto');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      sku: '',
      barcode: '',
      segment_id: '',
      supplier_cost: '',
      sale_price: '',
      min_stock: '',
      is_active: true
    });
    setImageFile(null);
    setImagePreview('');
    setIsDragOver(false);
    setEditingProduct(null);
    // Reset file input
    const fileInput = document.getElementById('product-image') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.barcode.includes(searchTerm);
    const matchesSegment = selectedSegment === 'all' || product.segment_id === selectedSegment;
    return matchesSearch && matchesSegment;
  });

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
            Gestão de Produtos
          </h1>
          <p className="text-gray-600">Cadastre e gerencie todos os produtos da sua loja</p>
        </div>
        
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm} className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              <Plus className="w-4 h-4 mr-2" />
              Novo Produto
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingProduct ? 'Editar Produto' : 'Novo Produto'}
              </DialogTitle>
              <DialogDescription>
                {editingProduct ? 'Edite as informações do produto' : 'Cadastre um novo produto no catálogo'}
              </DialogDescription>
            </DialogHeader>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Nome do Produto</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="sku">SKU</Label>
                  <Input
                    id="sku"
                    value={formData.sku}
                    onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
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
                  required
                />
              </div>

              {/* Image Upload Section */}
              <div>
                <Label htmlFor="product-image">Imagem do Produto</Label>
                <div className="mt-2 space-y-4">
                  {imagePreview ? (
                    <div className="relative inline-block group">
                      <img
                        src={imagePreview}
                        alt="Preview do produto"
                        className="w-32 h-32 object-cover rounded-lg border-2 border-gray-200 shadow-sm group-hover:shadow-md transition-shadow"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 rounded-lg transition-all duration-200"></div>
                      <button
                        type="button"
                        onClick={removeImage}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600 transition-colors shadow-lg"
                        title="Remover imagem"
                      >
                        ×
                      </button>
                      <div className="absolute bottom-2 left-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        Click para ampliar
                      </div>
                    </div>
                  ) : (
                    <div 
                      className={`border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 cursor-pointer ${
                        isDragOver 
                          ? 'border-blue-500 bg-blue-100' 
                          : 'border-gray-300 bg-gray-50 hover:border-blue-400 hover:bg-blue-50'
                      }`}
                      onClick={() => document.getElementById('product-image')?.click()}
                      onDragOver={handleDragOver}
                      onDragLeave={handleDragLeave}
                      onDrop={handleDrop}
                    >
                      <Package className={`mx-auto h-12 w-12 mb-3 ${isDragOver ? 'text-blue-500' : 'text-gray-400'}`} />
                      <p className={`text-sm mb-1 ${isDragOver ? 'text-blue-700' : 'text-gray-600'}`}>
                        {isDragOver ? 'Solte a imagem aqui' : 'Nenhuma imagem selecionada'}
                      </p>
                      <p className="text-xs text-gray-500">Clique aqui ou use o botão abaixo para adicionar uma foto</p>
                      <p className={`text-xs mt-2 ${isDragOver ? 'text-blue-700' : 'text-blue-600'}`}>
                        Arraste e solte uma imagem aqui
                      </p>
                    </div>
                  )}
                  
                  <div className="flex items-center space-x-2">
                    <div className="relative flex-1">
                      <Input
                        id="product-image"
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-gradient-to-r file:from-blue-50 file:to-purple-50 file:text-blue-700 hover:file:from-blue-100 hover:file:to-purple-100 file:cursor-pointer cursor-pointer border-2 border-dashed border-gray-300 hover:border-blue-400 transition-colors"
                      />
                    </div>
                    {imagePreview && (
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={removeImage}
                        className="text-red-600 hover:text-red-700 border-red-200 hover:border-red-300"
                      >
                        <Trash2 className="w-4 h-4 mr-1" />
                        Remover
                      </Button>
                    )}
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>Formatos aceitos: JPG, PNG, GIF. Tamanho máximo: 5MB</span>
                    {imageFile && (
                      <span className="text-blue-600 bg-blue-50 px-2 py-1 rounded">
                        📎 {imageFile.name}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="barcode">Código de Barras</Label>
                  <Input
                    id="barcode"
                    value={formData.barcode}
                    onChange={(e) => setFormData({ ...formData, barcode: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="segment_id">Segmento</Label>
                  <Select value={formData.segment_id} onValueChange={(value) => setFormData({ ...formData, segment_id: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione um segmento" />
                    </SelectTrigger>
                    <SelectContent>
                      {segments.map((segment) => (
                        <SelectItem key={segment.id} value={segment.id}>
                          {segment.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="supplier_cost">Custo do Fornecedor (R$)</Label>
                  <Input
                    id="supplier_cost"
                    type="number"
                    step="0.01"
                    value={formData.supplier_cost}
                    onChange={(e) => setFormData({ ...formData, supplier_cost: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="sale_price">Preço de Venda (R$)</Label>
                  <Input
                    id="sale_price"
                    type="number"
                    step="0.01"
                    value={formData.sale_price}
                    onChange={(e) => setFormData({ ...formData, sale_price: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="min_stock">Estoque Mínimo</Label>
                  <Input
                    id="min_stock"
                    type="number"
                    value={formData.min_stock}
                    onChange={(e) => setFormData({ ...formData, min_stock: e.target.value })}
                    required
                  />
                </div>
              </div>

              {formData.supplier_cost && formData.sale_price && (
                <div className="p-3 bg-green-50 rounded-lg">
                  <p className="text-sm text-green-800">
                    Margem de lucro: {calculateMargin(parseFloat(formData.supplier_cost), parseFloat(formData.sale_price)).toFixed(1)}%
                  </p>
                </div>
              )}

              <div className="flex items-center justify-between pt-4">
                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="is_active"
                    checked={formData.is_active}
                    onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                    className="rounded border-gray-300"
                  />
                  <Label htmlFor="is_active">Produto ativo</Label>
                </div>
                
                <div className="flex space-x-2">
                  <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button type="submit">
                    {editingProduct ? 'Atualizar' : 'Criar'} Produto
                  </Button>
                </div>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Buscar por nome, SKU ou código de barras..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="w-48">
              <Select value={selectedSegment} onValueChange={setSelectedSegment}>
                <SelectTrigger>
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os segmentos</SelectItem>
                  {segments.map((segment) => (
                    <SelectItem key={segment.id} value={segment.id}>
                      {segment.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Products Table */}
      <Card>
        <CardHeader>
          <CardTitle>Produtos Cadastrados</CardTitle>
          <CardDescription>
            Lista de todos os produtos do catálogo ({filteredProducts.length} produtos)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Produto</TableHead>
                <TableHead>Código</TableHead>
                <TableHead>Segmento</TableHead>
                <TableHead>Preços</TableHead>
                <TableHead>Estoque</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>
                    <div className="flex items-center space-x-3">
                      {product.image_url ? (
                        <ImageWithFallback
                          src={product.image_url}
                          alt={product.name}
                          className="w-12 h-12 rounded-lg object-cover"
                        />
                      ) : (
                        <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                          <Package className="h-6 w-6 text-gray-400" />
                        </div>
                      )}
                      <div>
                        <div className="font-medium text-gray-900">{product.name}</div>
                        <div className="text-sm text-gray-500 max-w-xs truncate">{product.description}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="text-sm font-medium">{product.sku}</div>
                      <div className="flex items-center space-x-1 text-xs text-gray-500">
                        <Barcode className="h-3 w-3" />
                        <span>{product.barcode}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-blue-600">
                      {product.segment_name}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center space-x-1">
                        <DollarSign className="h-3 w-3 text-green-600" />
                        <span className="font-medium">R$ {product.sale_price.toFixed(2)}</span>
                      </div>
                      <div className="text-xs text-gray-500">
                        Custo: R$ {product.supplier_cost.toFixed(2)}
                      </div>
                      <div className="flex items-center space-x-1 text-xs">
                        <TrendingUp className="h-3 w-3 text-green-500" />
                        <span className="text-green-600">{product.margin_percentage.toFixed(1)}% margem</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-medium">{product.stock_quantity} un.</div>
                      <div className="text-xs text-gray-500">
                        Mín: {product.min_stock}
                      </div>
                      {product.stock_quantity <= product.min_stock && (
                        <Badge variant="destructive" className="text-xs">
                          Estoque baixo
                        </Badge>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={product.is_active ? "default" : "secondary"}>
                      {product.is_active ? 'Ativo' : 'Inativo'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(product)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-red-600 hover:text-red-700"
                        onClick={() => handleDelete(product.id)}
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
