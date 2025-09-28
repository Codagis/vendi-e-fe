import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Plus, Edit, Trash2, UserCog, Shield, Users, Check, X } from 'lucide-react';
import { toast } from 'sonner';

interface Profile {
  id: string;
  name: string;
  description: string;
  permissions: string[];
  is_active: boolean;
  user_count: number;
  created_at: string;
}

interface Permission {
  id: string;
  name: string;
  description: string;
  category: string;
}

export function ProfilesManager() {
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingProfile, setEditingProfile] = useState<Profile | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    permissions: [] as string[],
    is_active: true
  });

  // Available permissions grouped by category
  const availablePermissions: Permission[] = [
    // Dashboard
    { id: 'dashboard_view', name: 'Visualizar Dashboard', description: 'Acesso ao painel principal', category: 'Dashboard' },
    { id: 'analytics_view', name: 'Visualizar Analytics', description: 'Acesso aos relatórios e análises', category: 'Dashboard' },
    
    // Produtos
    { id: 'products_view', name: 'Visualizar Produtos', description: 'Ver lista de produtos', category: 'Produtos' },
    { id: 'products_create', name: 'Criar Produtos', description: 'Cadastrar novos produtos', category: 'Produtos' },
    { id: 'products_edit', name: 'Editar Produtos', description: 'Modificar produtos existentes', category: 'Produtos' },
    { id: 'products_delete', name: 'Excluir Produtos', description: 'Remover produtos do sistema', category: 'Produtos' },
    
    // Estoque
    { id: 'inventory_view', name: 'Visualizar Estoque', description: 'Ver níveis de estoque', category: 'Estoque' },
    { id: 'inventory_manage', name: 'Gerenciar Estoque', description: 'Ajustar quantidades em estoque', category: 'Estoque' },
    { id: 'inventory_transfer', name: 'Transferir Estoque', description: 'Mover produtos entre lojas', category: 'Estoque' },
    
    // Vendas
    { id: 'orders_view', name: 'Visualizar Pedidos', description: 'Ver lista de pedidos', category: 'Vendas' },
    { id: 'orders_manage', name: 'Gerenciar Pedidos', description: 'Processar e alterar pedidos', category: 'Vendas' },
    { id: 'sales_reports', name: 'Relatórios de Venda', description: 'Gerar relatórios de vendas', category: 'Vendas' },
    
    // Financeiro
    { id: 'financial_view', name: 'Visualizar Financeiro', description: 'Ver dados financeiros', category: 'Financeiro' },
    { id: 'financial_manage', name: 'Gerenciar Financeiro', description: 'Controlar fluxo de caixa', category: 'Financeiro' },
    { id: 'financial_reports', name: 'Relatórios Financeiros', description: 'Gerar relatórios financeiros', category: 'Financeiro' },
    
    // Administração
    { id: 'users_view', name: 'Visualizar Usuários', description: 'Ver lista de usuários', category: 'Administração' },
    { id: 'users_manage', name: 'Gerenciar Usuários', description: 'Criar e editar usuários', category: 'Administração' },
    { id: 'system_config', name: 'Configurações do Sistema', description: 'Alterar configurações gerais', category: 'Administração' },
  ];

  // Mock data for demonstration
  const mockProfiles: Profile[] = [
    {
      id: '1',
      name: 'Cliente',
      description: 'Perfil padrão para clientes da loja',
      permissions: ['dashboard_view'],
      is_active: true,
      user_count: 1250,
      created_at: '2024-01-15'
    },
    {
      id: '2',
      name: 'Lojista',
      description: 'Proprietário ou administrador da loja com acesso total',
      permissions: [
        'dashboard_view', 'analytics_view', 'products_view', 'products_create', 
        'products_edit', 'products_delete', 'inventory_view', 'inventory_manage', 
        'inventory_transfer', 'orders_view', 'orders_manage', 'sales_reports',
        'financial_view', 'financial_manage', 'financial_reports', 'users_view', 
        'users_manage', 'system_config'
      ],
      is_active: true,
      user_count: 3,
      created_at: '2024-01-10'
    },
    {
      id: '3',
      name: 'Gestor de Loja',
      description: 'Gerente responsável pela operação da loja',
      permissions: [
        'dashboard_view', 'analytics_view', 'products_view', 'products_create',
        'products_edit', 'inventory_view', 'inventory_manage', 'orders_view',
        'orders_manage', 'sales_reports', 'users_view'
      ],
      is_active: true,
      user_count: 8,
      created_at: '2024-01-12'
    },
    {
      id: '4',
      name: 'Analista Financeiro',
      description: 'Responsável pela análise financeira e relatórios',
      permissions: [
        'dashboard_view', 'analytics_view', 'orders_view', 'sales_reports',
        'financial_view', 'financial_manage', 'financial_reports'
      ],
      is_active: true,
      user_count: 2,
      created_at: '2024-01-08'
    },
    {
      id: '5',
      name: 'Vendedor',
      description: 'Funcionário responsável pelo atendimento e vendas',
      permissions: [
        'dashboard_view', 'products_view', 'inventory_view', 'orders_view',
        'orders_manage'
      ],
      is_active: true,
      user_count: 15,
      created_at: '2024-01-20'
    },
    {
      id: '6',
      name: 'Consultor',
      description: 'Consultor externo com acesso limitado aos relatórios',
      permissions: [
        'dashboard_view', 'analytics_view', 'sales_reports'
      ],
      is_active: true,
      user_count: 1,
      created_at: '2024-01-25'
    }
  ];

  useEffect(() => {
    loadProfiles();
  }, []);

  const loadProfiles = async () => {
    try {
      setTimeout(() => {
        setProfiles(mockProfiles);
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error loading profiles:', error);
      toast.error('Erro ao carregar perfis');
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      if (editingProfile) {
        const updatedProfiles = profiles.map(profile => 
          profile.id === editingProfile.id ? { ...profile, ...formData } : profile
        );
        setProfiles(updatedProfiles);
        toast.success('Perfil atualizado com sucesso!');
      } else {
        const newProfile: Profile = {
          id: Date.now().toString(),
          ...formData,
          user_count: 0,
          created_at: new Date().toISOString()
        };
        setProfiles([newProfile, ...profiles]);
        toast.success('Perfil criado com sucesso!');
      }

      resetForm();
      setDialogOpen(false);
    } catch (error) {
      console.error('Error saving profile:', error);
      toast.error('Erro ao salvar perfil');
    }
  };

  const handleEdit = (profile: Profile) => {
    setEditingProfile(profile);
    setFormData({
      name: profile.name,
      description: profile.description,
      permissions: profile.permissions,
      is_active: profile.is_active
    });
    setDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    const profile = profiles.find(p => p.id === id);
    if (profile?.user_count > 0) {
      toast.error('Não é possível excluir um perfil que possui usuários associados');
      return;
    }

    if (confirm('Tem certeza que deseja excluir este perfil?')) {
      try {
        setProfiles(profiles.filter(profile => profile.id !== id));
        toast.success('Perfil excluído com sucesso!');
      } catch (error) {
        console.error('Error deleting profile:', error);
        toast.error('Erro ao excluir perfil');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      permissions: [],
      is_active: true
    });
    setEditingProfile(null);
  };

  const togglePermission = (permissionId: string) => {
    setFormData(prev => ({
      ...prev,
      permissions: prev.permissions.includes(permissionId)
        ? prev.permissions.filter(id => id !== permissionId)
        : [...prev.permissions, permissionId]
    }));
  };

  const getPermissionsByCategory = () => {
    const categories: { [key: string]: Permission[] } = {};
    availablePermissions.forEach(permission => {
      if (!categories[permission.category]) {
        categories[permission.category] = [];
      }
      categories[permission.category].push(permission);
    });
    return categories;
  };

  const getProfileColor = (profileName: string) => {
    switch (profileName) {
      case 'Cliente':
        return 'bg-blue-100 text-blue-800';
      case 'Lojista':
        return 'bg-purple-100 text-purple-800';
      case 'Gestor de Loja':
        return 'bg-green-100 text-green-800';
      case 'Analista Financeiro':
        return 'bg-orange-100 text-orange-800';
      case 'Vendedor':
        return 'bg-pink-100 text-pink-800';
      case 'Consultor':
        return 'bg-indigo-100 text-indigo-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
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
            Gestão de Perfis
          </h1>
          <p className="text-gray-600">Configure perfis e permissões de acesso ao sistema</p>
        </div>
        
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm} className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              <Plus className="w-4 h-4 mr-2" />
              Novo Perfil
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>
                {editingProfile ? 'Editar Perfil' : 'Novo Perfil'}
              </DialogTitle>
              <DialogDescription>
                {editingProfile ? 'Edite as informações e permissões do perfil' : 'Crie um novo perfil de acesso'}
              </DialogDescription>
            </DialogHeader>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Nome do Perfil</Label>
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
                  <Label htmlFor="is_active">Perfil ativo</Label>
                </div>
              </div>

              <div>
                <Label htmlFor="description">Descrição</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Descreva as responsabilidades deste perfil"
                  required
                />
              </div>

              <div>
                <Label>Permissões</Label>
                <div className="mt-3 space-y-6">
                  {Object.entries(getPermissionsByCategory()).map(([category, permissions]) => (
                    <div key={category} className="border rounded-lg p-4">
                      <h4 className="font-medium text-gray-900 mb-3 flex items-center space-x-2">
                        <Shield className="h-4 w-4 text-blue-600" />
                        <span>{category}</span>
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {permissions.map((permission) => (
                          <div key={permission.id} className="flex items-start space-x-3">
                            <input
                              type="checkbox"
                              id={permission.id}
                              checked={formData.permissions.includes(permission.id)}
                              onChange={() => togglePermission(permission.id)}
                              className="mt-1 rounded border-gray-300"
                            />
                            <div className="flex-1">
                              <label htmlFor={permission.id} className="text-sm font-medium text-gray-700 cursor-pointer">
                                {permission.name}
                              </label>
                              <p className="text-xs text-gray-500">{permission.description}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-4">
                <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                  Cancelar
                </Button>
                <Button type="submit">
                  {editingProfile ? 'Atualizar' : 'Criar'} Perfil
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Profiles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {profiles.map((profile) => (
          <Card key={profile.id} className="relative">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <UserCog className="h-5 w-5 text-blue-600" />
                  <CardTitle className="text-lg">{profile.name}</CardTitle>
                </div>
                <Badge variant={profile.is_active ? "default" : "secondary"}>
                  {profile.is_active ? 'Ativo' : 'Inativo'}
                </Badge>
              </div>
              <CardDescription>{profile.description}</CardDescription>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Usuários:</span>
                <div className="flex items-center space-x-1">
                  <Users className="h-4 w-4 text-gray-400" />
                  <span className="font-medium">{profile.user_count}</span>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-700">Permissões ({profile.permissions.length}):</p>
                <div className="space-y-1 max-h-32 overflow-y-auto">
                  {profile.permissions.slice(0, 6).map((permissionId) => {
                    const permission = availablePermissions.find(p => p.id === permissionId);
                    return permission ? (
                      <div key={permissionId} className="flex items-center space-x-2 text-xs">
                        <Check className="h-3 w-3 text-green-500" />
                        <span className="text-gray-600">{permission.name}</span>
                      </div>
                    ) : null;
                  })}
                  {profile.permissions.length > 6 && (
                    <div className="text-xs text-gray-500">
                      +{profile.permissions.length - 6} mais permissões
                    </div>
                  )}
                </div>
              </div>

              <div className="flex space-x-2 pt-4">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1"
                  onClick={() => handleEdit(profile)}
                >
                  <Edit className="w-4 h-4 mr-1" />
                  Editar
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className={`text-red-600 hover:text-red-700 ${profile.user_count > 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                  onClick={() => handleDelete(profile.id)}
                  disabled={profile.user_count > 0}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>

              {profile.user_count > 0 && (
                <p className="text-xs text-gray-500 italic">
                  * Perfil não pode ser excluído pois possui usuários associados
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
