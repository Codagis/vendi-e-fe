import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Plus, Edit, Trash2, DollarSign, Users, Store, Check } from 'lucide-react';
import { toast } from 'sonner';
import { supabase } from '../lib/supabase';

interface Plan {
  id: string;
  name: string;
  description: string;
  price: number;
  max_companies: number;
  max_stores_per_company: number;
  max_products: number;
  max_users: number;
  features: string[];
  is_active: boolean;
  created_at: string;
}

export function PlansManager() {
  const [plans, setPlans] = useState<Plan[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState<Plan | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    max_companies: '',
    max_stores_per_company: '',
    max_products: '',
    max_users: '',
    features: '',
    is_active: true
  });

  // Mock data for demonstration
  const mockPlans: Plan[] = [
    {
      id: '1',
      name: 'Plano Básico',
      description: 'Ideal para pequenos negócios que estão começando',
      price: 99.90,
      max_companies: 1,
      max_stores_per_company: 1,
      max_products: 100,
      max_users: 3,
      features: ['Dashboard básico', 'Gestão de produtos', 'Relatórios simples', 'Suporte por email'],
      is_active: true,
      created_at: '2024-01-15'
    },
    {
      id: '2',
      name: 'Plano Profissional',
      description: 'Para empresas em crescimento que precisam de mais recursos',
      price: 299.90,
      max_companies: 1,
      max_stores_per_company: 5,
      max_products: 1000,
      max_users: 10,
      features: ['Dashboard avançado', 'Gestão completa', 'Analytics detalhados', 'Integrações', 'Suporte prioritário'],
      is_active: true,
      created_at: '2024-01-15'
    },
    {
      id: '3',
      name: 'Plano Enterprise',
      description: 'Para grandes empresas com múltiplas operações',
      price: 899.90,
      max_companies: 10,
      max_stores_per_company: 50,
      max_products: 10000,
      max_users: 100,
      features: ['Dashboard premium', 'Gestão ilimitada', 'BI avançado', 'API completa', 'Suporte dedicado', 'Onboarding personalizado'],
      is_active: true,
      created_at: '2024-01-15'
    }
  ];

  useEffect(() => {
    loadPlans();
  }, []);

  const loadPlans = async () => {
    try {
      // In a real application, this would fetch from Supabase
      // const { data, error } = await supabase.from('plans').select('*').order('created_at', { ascending: false });
      // if (error) throw error;
      // setPlans(data || []);
      
      // Using mock data for demonstration
      setTimeout(() => {
        setPlans(mockPlans);
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error loading plans:', error);
      toast.error('Erro ao carregar planos');
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const planData = {
        name: formData.name,
        description: formData.description,
        price: parseFloat(formData.price),
        max_companies: parseInt(formData.max_companies),
        max_stores_per_company: parseInt(formData.max_stores_per_company),
        max_products: parseInt(formData.max_products),
        max_users: parseInt(formData.max_users),
        features: formData.features.split(',').map(f => f.trim()),
        is_active: formData.is_active
      };

      if (editingPlan) {
        // Update existing plan
        const updatedPlans = plans.map(plan => 
          plan.id === editingPlan.id ? { ...plan, ...planData } : plan
        );
        setPlans(updatedPlans);
        toast.success('Plano atualizado com sucesso!');
      } else {
        // Create new plan
        const newPlan: Plan = {
          id: Date.now().toString(),
          ...planData,
          created_at: new Date().toISOString()
        };
        setPlans([newPlan, ...plans]);
        toast.success('Plano criado com sucesso!');
      }

      resetForm();
      setDialogOpen(false);
    } catch (error) {
      console.error('Error saving plan:', error);
      toast.error('Erro ao salvar plano');
    }
  };

  const handleEdit = (plan: Plan) => {
    setEditingPlan(plan);
    setFormData({
      name: plan.name,
      description: plan.description,
      price: plan.price.toString(),
      max_companies: plan.max_companies.toString(),
      max_stores_per_company: plan.max_stores_per_company.toString(),
      max_products: plan.max_products.toString(),
      max_users: plan.max_users.toString(),
      features: plan.features.join(', '),
      is_active: plan.is_active
    });
    setDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Tem certeza que deseja excluir este plano?')) {
      try {
        setPlans(plans.filter(plan => plan.id !== id));
        toast.success('Plano excluído com sucesso!');
      } catch (error) {
        console.error('Error deleting plan:', error);
        toast.error('Erro ao excluir plano');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      max_companies: '',
      max_stores_per_company: '',
      max_products: '',
      max_users: '',
      features: '',
      is_active: true
    });
    setEditingPlan(null);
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
            Gestão de Planos
          </h1>
          <p className="text-gray-600">Configure os planos de assinatura do seu ecommerce</p>
        </div>
        
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm} className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              <Plus className="w-4 h-4 mr-2" />
              Novo Plano
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingPlan ? 'Editar Plano' : 'Novo Plano'}
              </DialogTitle>
              <DialogDescription>
                {editingPlan ? 'Edite as informações do plano' : 'Crie um novo plano de assinatura'}
              </DialogDescription>
            </DialogHeader>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Nome do Plano</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="price">Preço (R$)</Label>
                  <Input
                    id="price"
                    type="number"
                    step="0.01"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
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

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="max_companies">Máx. Empresas</Label>
                  <Input
                    id="max_companies"
                    type="number"
                    value={formData.max_companies}
                    onChange={(e) => setFormData({ ...formData, max_companies: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="max_stores_per_company">Máx. Lojas por Empresa</Label>
                  <Input
                    id="max_stores_per_company"
                    type="number"
                    value={formData.max_stores_per_company}
                    onChange={(e) => setFormData({ ...formData, max_stores_per_company: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="max_products">Máx. Produtos</Label>
                  <Input
                    id="max_products"
                    type="number"
                    value={formData.max_products}
                    onChange={(e) => setFormData({ ...formData, max_products: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="max_users">Máx. Usuários</Label>
                  <Input
                    id="max_users"
                    type="number"
                    value={formData.max_users}
                    onChange={(e) => setFormData({ ...formData, max_users: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="features">Funcionalidades (separadas por vírgula)</Label>
                <Textarea
                  id="features"
                  value={formData.features}
                  onChange={(e) => setFormData({ ...formData, features: e.target.value })}
                  placeholder="Dashboard básico, Gestão de produtos, Relatórios"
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
                  <Label htmlFor="is_active">Plano ativo</Label>
                </div>
                
                <div className="flex space-x-2">
                  <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button type="submit">
                    {editingPlan ? 'Atualizar' : 'Criar'} Plano
                  </Button>
                </div>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Plans Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <Card key={plan.id} className="relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4">
              <Badge variant={plan.is_active ? "default" : "secondary"}>
                {plan.is_active ? 'Ativo' : 'Inativo'}
              </Badge>
            </div>
            
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <DollarSign className="h-5 w-5 text-green-600" />
                <span>{plan.name}</span>
              </CardTitle>
              <CardDescription>{plan.description}</CardDescription>
              <div className="text-3xl font-bold text-green-600">
                R$ {plan.price.toFixed(2)}
                <span className="text-sm text-gray-500 font-normal">/mês</span>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4 text-blue-600" />
                  <span>{plan.max_companies} empresa(s)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Store className="h-4 w-4 text-purple-600" />
                  <span>{plan.max_stores_per_company} loja(s)</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4 text-orange-600" />
                  <span>{plan.max_users} usuários</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4 text-green-600" />
                  <span>{plan.max_products} produtos</span>
                </div>
              </div>

              <div className="space-y-2">
                <p className="font-medium text-gray-900">Funcionalidades:</p>
                <div className="space-y-1">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2 text-sm">
                      <Check className="h-3 w-3 text-green-600" />
                      <span className="text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex space-x-2 pt-4">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => handleEdit(plan)}
                >
                  <Edit className="w-4 h-4 mr-1" />
                  Editar
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-red-600 hover:text-red-700"
                  onClick={() => handleDelete(plan.id)}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
