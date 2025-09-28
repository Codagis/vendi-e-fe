import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Plus, Edit, Trash2, Users, Mail, Phone, Calendar, Building2, UserCog, Search, Filter } from 'lucide-react';
import { toast } from 'sonner';

interface Person {
  id: string;
  name: string;
  email: string;
  phone: string;
  cpf: string;
  profile_id: string;
  profile_name: string;
  company_id?: string;
  company_name?: string;
  is_active: boolean;
  created_at: string;
}

export function PeopleManager() {
  const [people, setPeople] = useState<Person[]>([]);
  const [loading, setLoading] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingPerson, setEditingPerson] = useState<Person | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProfile, setSelectedProfile] = useState('all');

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    cpf: '',
    profile_id: '',
    company_id: '',
    is_active: true
  });

  // Mock profiles
  const profiles = [
    { id: '1', name: 'Cliente' },
    { id: '2', name: 'Lojista' },
    { id: '3', name: 'Gestor de Loja' },
    { id: '4', name: 'Analista Financeiro' },
    { id: '5', name: 'Vendedor' },
    { id: '6', name: 'Consultor' }
  ];

  // Mock companies
  const companies = [
    { id: '1', name: 'TechCorp Soluções' },
    { id: '2', name: 'Loja Virtual Plus' },
    { id: '3', name: 'StartupShop' }
  ];

  // Mock data
  const mockPeople: Person[] = [
    {
      id: '1',
      name: 'João Silva',
      email: 'joao.silva@email.com',
      phone: '(11) 99999-9999',
      cpf: '123.456.789-00',
      profile_id: '1',
      profile_name: 'Cliente',
      is_active: true,
      created_at: '2024-01-15'
    },
    {
      id: '2',
      name: 'Maria Santos',
      email: 'maria@techcorp.com.br',
      phone: '(11) 88888-8888',
      cpf: '987.654.321-00',
      profile_id: '2',
      profile_name: 'Lojista',
      company_id: '1',
      company_name: 'TechCorp Soluções',
      is_active: true,
      created_at: '2024-01-10'
    },
    {
      id: '3',
      name: 'Carlos Oliveira',
      email: 'carlos@techcorp.com.br',
      phone: '(11) 77777-7777',
      cpf: '456.789.123-00',
      profile_id: '3',
      profile_name: 'Gestor de Loja',
      company_id: '1',
      company_name: 'TechCorp Soluções',
      is_active: true,
      created_at: '2024-01-12'
    },
    {
      id: '4',
      name: 'Ana Costa',
      email: 'ana@lojavirtualplus.com.br',
      phone: '(21) 66666-6666',
      cpf: '789.123.456-00',
      profile_id: '4',
      profile_name: 'Analista Financeiro',
      company_id: '2',
      company_name: 'Loja Virtual Plus',
      is_active: true,
      created_at: '2024-01-08'
    },
    {
      id: '5',
      name: 'Pedro Fernandes',
      email: 'pedro@startupshop.com.br',
      phone: '(31) 55555-5555',
      cpf: '321.654.987-00',
      profile_id: '5',
      profile_name: 'Vendedor',
      company_id: '3',
      company_name: 'StartupShop',
      is_active: true,
      created_at: '2024-01-20'
    },
    {
      id: '6',
      name: 'Lucia Almeida',
      email: 'lucia.almeida@email.com',
      phone: '(11) 44444-4444',
      cpf: '654.987.321-00',
      profile_id: '1',
      profile_name: 'Cliente',
      is_active: true,
      created_at: '2024-01-25'
    }
  ];

  useEffect(() => {
    loadPeople();
  }, []);

  const loadPeople = async () => {
    try {
      setTimeout(() => {
        setPeople(mockPeople);
        setLoading(false);
      }, 500);
    } catch (error) {
      console.error('Error loading people:', error);
      toast.error('Erro ao carregar pessoas');
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const selectedProfile = profiles.find(p => p.id === formData.profile_id);
      const selectedCompany = companies.find(c => c.id === formData.company_id);
      
      const personData = {
        ...formData,
        profile_name: selectedProfile?.name || '',
        company_name: selectedCompany?.name || ''
      };

      if (editingPerson) {
        const updatedPeople = people.map(person => 
          person.id === editingPerson.id ? { ...person, ...personData } : person
        );
        setPeople(updatedPeople);
        toast.success('Pessoa atualizada com sucesso!');
      } else {
        const newPerson: Person = {
          id: Date.now().toString(),
          ...personData,
          created_at: new Date().toISOString()
        };
        setPeople([newPerson, ...people]);
        toast.success('Pessoa criada com sucesso!');
      }

      resetForm();
      setDialogOpen(false);
    } catch (error) {
      console.error('Error saving person:', error);
      toast.error('Erro ao salvar pessoa');
    }
  };

  const handleEdit = (person: Person) => {
    setEditingPerson(person);
    setFormData({
      name: person.name,
      email: person.email,
      phone: person.phone,
      cpf: person.cpf,
      profile_id: person.profile_id,
      company_id: person.company_id || '',
      is_active: person.is_active
    });
    setDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (confirm('Tem certeza que deseja excluir esta pessoa?')) {
      try {
        setPeople(people.filter(person => person.id !== id));
        toast.success('Pessoa excluída com sucesso!');
      } catch (error) {
        console.error('Error deleting person:', error);
        toast.error('Erro ao excluir pessoa');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      cpf: '',
      profile_id: '',
      company_id: '',
      is_active: true
    });
    setEditingPerson(null);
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

  const filteredPeople = people.filter(person => {
    const matchesSearch = person.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         person.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         person.cpf.includes(searchTerm);
    const matchesProfile = selectedProfile === 'all' || person.profile_id === selectedProfile;
    return matchesSearch && matchesProfile;
  });

  // Statistics
  const totalClients = people.filter(p => p.profile_name === 'Cliente').length;
  const totalEmployees = people.filter(p => p.profile_name !== 'Cliente').length;
  const activeUsers = people.filter(p => p.is_active).length;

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
            Gestão de Pessoas
          </h1>
          <p className="text-gray-600">Gerencie clientes e funcionários do sistema</p>
        </div>
        
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={resetForm} className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
              <Plus className="w-4 h-4 mr-2" />
              Nova Pessoa
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingPerson ? 'Editar Pessoa' : 'Nova Pessoa'}
              </DialogTitle>
              <DialogDescription>
                {editingPerson ? 'Edite as informações da pessoa' : 'Cadastre uma nova pessoa no sistema'}
              </DialogDescription>
            </DialogHeader>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Nome Completo</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="cpf">CPF</Label>
                  <Input
                    id="cpf"
                    value={formData.cpf}
                    onChange={(e) => setFormData({ ...formData, cpf: e.target.value })}
                    placeholder="000.000.000-00"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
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
                <div>
                  <Label htmlFor="phone">Telefone</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="(00) 00000-0000"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="profile_id">Perfil</Label>
                <Select value={formData.profile_id} onValueChange={(value: string) => setFormData({ ...formData, profile_id: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione um perfil" />
                  </SelectTrigger>
                  <SelectContent>
                    {profiles.map((profile) => (
                      <SelectItem key={profile.id} value={profile.id}>
                        {profile.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {formData.profile_id !== '1' && ( // Se não for cliente
                <div>
                  <Label htmlFor="company_id">Empresa (opcional para funcionários)</Label>
                  <Select value={formData.company_id} onValueChange={(value: string) => setFormData({ ...formData, company_id: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Selecione uma empresa" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">Nenhuma empresa</SelectItem>
                      {companies.map((company) => (
                        <SelectItem key={company.id} value={company.id}>
                          {company.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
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
                  <Label htmlFor="is_active">Usuário ativo</Label>
                </div>
                
                <div className="flex space-x-2">
                  <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                    Cancelar
                  </Button>
                  <Button type="submit">
                    {editingPerson ? 'Atualizar' : 'Criar'} Pessoa
                  </Button>
                </div>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total de Clientes</CardTitle>
            <Users className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-700">{totalClients}</div>
            <p className="text-xs text-gray-500">usuários registrados</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Funcionários</CardTitle>
            <UserCog className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-700">{totalEmployees}</div>
            <p className="text-xs text-gray-500">colaboradores internos</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Usuários Ativos</CardTitle>
            <Calendar className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-700">{activeUsers}</div>
            <p className="text-xs text-gray-500">de {people.length} total</p>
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
                  placeholder="Buscar por nome, email ou CPF..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="w-48">
              <Select value={selectedProfile} onValueChange={setSelectedProfile}>
                <SelectTrigger>
                  <Filter className="h-4 w-4 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos os perfis</SelectItem>
                  {profiles.map((profile) => (
                    <SelectItem key={profile.id} value={profile.id}>
                      {profile.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* People Table */}
      <Card>
        <CardHeader>
          <CardTitle>Pessoas Cadastradas</CardTitle>
          <CardDescription>
            Lista de todas as pessoas do sistema ({filteredPeople.length} pessoas)
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>Contato</TableHead>
                <TableHead>Perfil</TableHead>
                <TableHead>Empresa</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Cadastro</TableHead>
                <TableHead className="text-right">Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPeople.map((person) => (
                <TableRow key={person.id}>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="font-medium flex items-center space-x-2">
                        <Users className="h-4 w-4 text-blue-600" />
                        <span>{person.name}</span>
                      </div>
                      <div className="text-sm text-gray-500">{person.cpf}</div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2 text-sm">
                        <Mail className="h-3 w-3 text-gray-400" />
                        <span>{person.email}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-sm">
                        <Phone className="h-3 w-3 text-gray-400" />
                        <span>{person.phone}</span>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getProfileColor(person.profile_name)}>
                      {person.profile_name}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {person.company_name ? (
                      <div className="flex items-center space-x-2 text-sm">
                        <Building2 className="h-3 w-3 text-gray-400" />
                        <span>{person.company_name}</span>
                      </div>
                    ) : (
                      <span className="text-gray-400 text-sm">-</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <Badge variant={person.is_active ? "default" : "secondary"}>
                      {person.is_active ? 'Ativo' : 'Inativo'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                      <Calendar className="h-3 w-3" />
                      <span>{new Date(person.created_at).toLocaleDateString('pt-BR')}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(person)}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-red-600 hover:text-red-700"
                        onClick={() => handleDelete(person.id)}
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
