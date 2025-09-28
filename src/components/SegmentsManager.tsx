import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Plus, Edit, Trash2, Tag, Package, TrendingUp, Search } from 'lucide-react';
import { toast } from 'sonner';

interface Segment {
  id: string;
  name: string;
  description: string;
  color: string;
  icon: string;
  product_count: number;
  total_revenue: number;
  is_active: boolean;
  created_at: string;
}

export function SegmentsManager() {
  const [segments, setSegments] = useState<Segment[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingSegment, setEditingSegment] = useState<Segment | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    color: '#3B82F6',
    icon: 'package',
    is_active: true
  });

  // Available colors for segments
  const availableColors = [
    '#3B82F6', '#10B981', '#F59E0B', '#EF4444', 
    '#8B5CF6', '#F97316', '#06B6D4', '#84CC16',
    '#EC4899', '#6366F1', '#14B8A6', '#F97316'
  ];

  // Available icons
  const availableIcons = [
    'package', 'tag', 'smartphone', 'laptop', 'shirt', 
    'home', 'book', 'utensils', 'car', 'music'
  ];

  // Mock data for demonstration
  const mockSegments: Segment[] = [
    {
      id: '1',
      name: 'Eletrônicos',
      description: 'Produtos eletrônicos e tecnologia',
      color: '#3B82F6',
      icon: 'smartphone',
      product_count: 45,
      total_revenue: 425000,
      is_active: true,
      created_at: '2024-01-15'
    },
    {
      id: '2',
      name: 'Roupas',
      description: 'Vestuário e acessórios de moda',
      color: '#EC4899',
      icon: 'shirt',
      product_count: 120,
      total_revenue: 180000,
      is_active: true,
      created_at: '2024-01-10'
    },
    {
      id: '3',
      name: 'Casa e Decoração',
      description: 'Móveis, decoração e itens para casa',
      color: '#F59E0B',
      icon: 'home',
      product_count: 78,
      total_revenue: 95000,
      is_active: true,
      created_at: '2024-01-20'
    },
    {
      id: '4',
      name: 'Livros',
      description: 'Livros, e-books e material educativo',
      color: '#10B981',
      icon: 'book',
      product_count: 230,
      total_revenue: 45000,
      is_active: true,
      created_at: '2024-01-08'
    },
    {
      id: '5',
      name: 'Alimentícios',
      description: 'Alimentos, bebidas e produtos gourmet',
      color: '#EF4444',
      icon: 'utensils',
      product_count: 156,
      total_revenue: 67000,
      is_active: true,
      created_at: '2024-01-12'
    },
    {
      id: '6',
      name: 'Esportes',
      description: 'Equipamentos e roupas esportivas',
      color: '#8B5CF6',
      icon: 'package',
      product_count: 89,
      total_revenue: 125000,
      is_active: false,
      created_at: '2024-01-25'
    }
  ];

  useEffect(() => {
    loadSegments();
  }, []);

  const loadSegments = async () => {
    try {
      setTimeout(() => {
        setSegments(mockSegments);
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error loading segments:', error);
      toast.error('Erro ao carregar segmentos');
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (editingSegment) {
        const updatedSegments = segments.map(segment => 
          segment.id === editingSegment.id ? { ...segment, ...formData } : segment
        );
        setSegments(updatedSegments);
        toast.success('Segmento atualizado com sucesso!');
      } else {
        const newSegment: Segment = {
          id: Date.now().toString(),
          ...formData,
          product_count: 0,
          total_revenue: 0,
          created_at: new Date().toISOString()
        };
        setSegments([newSegment, ...segments]);
        toast.success('Segmento criado com sucesso!');
      }

      resetForm();
      setDialogOpen(false);
    } catch (error) {
      console.error('Error saving segment:', error);
      toast.error('Erro ao salvar segmento');
    }
  };

  const handleEdit = (segment: Segment) => {
    setEditingSegment(segment);
    setFormData({
      name: segment.name,
      description: segment.description,
      color: segment.color,
      icon: segment.icon,
      is_active: segment.is_active
    });
    setDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    const segment = segments.find(s => s.id === id);
    if (segment?.product_count > 0) {
      toast.error('Não é possível excluir um segmento que possui produtos associados');
      return;
    }

    if (confirm('Tem certeza que deseja excluir este segmento?')) {
      try {
        setSegments(segments.filter(segment => segment.id !== id));
        toast.success('Segmento excluído com sucesso!');
      } catch (error) {
        console.error('Error deleting segment:', error);
        toast.error('Erro ao excluir segmento');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      color: '#3B82F6',
      icon: 'package',
      is_active: true
    });
    setEditingSegment(null);
  };

  const filteredSegments = segments.filter(segment =>
    segment.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    segment.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculate statistics
  const totalProducts = segments.reduce((sum, segment) => sum + segment.product_count, 0);
  const totalRevenue = segments.reduce((sum, segment) => sum + segment.total_revenue, 0);
  const activeSegments = segments.filter(s => s.is_active).length;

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
            Gestão de Segmentos
          </h1>
          <p className="text-gray-600">Organize seus produtos por categorias e segmentos</p>
        </div>
        
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm} className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              <Plus className="w-4 h-4 mr-2" />
              Novo Segmento
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingSegment ? 'Editar Segmento' : 'Novo Segmento'}
              </DialogTitle>
              <DialogDescription>
                {editingSegment ? 'Edite as informações do segmento' : 'Crie um novo segmento de produtos'}
              </DialogDescription>
            </DialogHeader>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Nome do Segmento</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div className="flex items-center space-x-2 pt-6">
                  <input
                    type="checkbox"
                    id="is_active"
                    checked={formData.is_active}
                    onChange={(e) => setFormData({ ...formData, is_active: e.target.checked })}
                    className="rounded border-gray-300"
                  />
                  <Label htmlFor="is_active">Segmento ativo</Label>
                </div>
              </div>

              <div>
                <Label htmlFor="description">Descrição</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Descreva este segmento de produtos"
                  required
                />
              </div>

              <div>
                <Label>Cor do Segmento</Label>
                <div className="grid grid-cols-6 gap-2 mt-2">
                  {availableColors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      className={`w-8 h-8 rounded-full border-2 ${
                        formData.color === color ? 'border-gray-800' : 'border-gray-300'
                      }`}
                      style={{ backgroundColor: color }}
                      onClick={() => setFormData({ ...formData, color })}
                    />
                  ))}
                </div>
              </div>

              <div>
                <Label>Ícone do Segmento</Label>
                <div className="grid grid-cols-5 gap-2 mt-2">
                  {availableIcons.map((icon) => (
                    <button
                      key={icon}
                      type="button"
                      className={`p-3 rounded-lg border-2 flex items-center justify-center ${
                        formData.icon === icon 
                          ? 'border-blue-500 bg-blue-50' 
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                      onClick={() => setFormData({ ...formData, icon })}
                    >
                      <div className="w-5 h-5" style={{ color: formData.color }}>
                        {icon === 'package' && <Package className="w-5 h-5" />}
                        {icon === 'tag' && <Tag className="w-5 h-5" />}
                        {icon === 'smartphone' && <div className="w-5 h-5 bg-current rounded" />}
                        {icon === 'laptop' && <div className="w-5 h-3 bg-current rounded" />}
                        {icon === 'shirt' && <div className="w-4 h-5 bg-current rounded-t-full" />}
                        {icon === 'home' && <div className="w-5 h-4 bg-current" style={{ clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)' }} />}
                        {icon === 'book' && <div className="w-4 h-5 bg-current rounded-sm" />}
                        {icon === 'utensils' && <div className="w-1 h-5 bg-current rounded" />}
                        {icon === 'car' && <div className="w-5 h-3 bg-current rounded-full" />}
                        {icon === 'music' && <div className="w-4 h-4 bg-current rounded-full" />}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button type="submit">
                  {editingSegment ? 'Atualizar' : 'Criar'} Segmento
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Produtos</CardTitle>
            <Package className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-700">{totalProducts}</div>
            <p className="text-xs text-gray-500">produtos catalogados</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Receita Total</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-700">R$ {(totalRevenue / 1000).toFixed(0)}k</div>
            <p className="text-xs text-gray-500">em todos os segmentos</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Segmentos Ativos</CardTitle>
            <Tag className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-700">{activeSegments}</div>
            <p className="text-xs text-gray-500">de {segments.length} total</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Buscar segmentos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Segments Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSegments.map((segment) => (
          <Card key={segment.id} className="relative overflow-hidden">
            <div 
              className="absolute top-0 left-0 w-full h-1"
              style={{ backgroundColor: segment.color }}
            />
            
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div 
                    className="p-2 rounded-lg"
                    style={{ backgroundColor: segment.color + '20' }}
                  >
                    <div style={{ color: segment.color }}>
                      {segment.icon === 'package' && <Package className="w-5 h-5" />}
                      {segment.icon === 'tag' && <Tag className="w-5 h-5" />}
                      {segment.icon !== 'package' && segment.icon !== 'tag' && <Package className="w-5 h-5" />}
                    </div>
                  </div>
                  <div>
                    <CardTitle className="text-lg">{segment.name}</CardTitle>
                    <CardDescription>{segment.description}</CardDescription>
                  </div>
                </div>
                <Badge variant={segment.is_active ? "default" : "secondary"}>
                  {segment.is_active ? 'Ativo' : 'Inativo'}
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="font-bold text-lg text-gray-900">{segment.product_count}</div>
                  <div className="text-gray-600">Produtos</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="font-bold text-lg text-green-700">R$ {(segment.total_revenue / 1000).toFixed(0)}k</div>
                  <div className="text-gray-600">Receita</div>
                </div>
              </div>

              <div className="flex space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => handleEdit(segment)}
                >
                  <Edit className="w-4 h-4 mr-1" />
                  Editar
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className={`text-red-600 hover:text-red-700 ${segment.product_count > 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                  onClick={() => handleDelete(segment.id)}
                  disabled={segment.product_count > 0}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>

              {segment.product_count > 0 && (
                <p className="text-xs text-gray-500 italic">
                  * Segmento não pode ser excluído pois possui produtos associados
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
