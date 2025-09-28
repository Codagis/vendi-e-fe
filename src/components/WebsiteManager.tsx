import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Switch } from './ui/switch';
import { WebsitePreview } from './WebsitePreview';
import { 
  Globe, 
  Palette, 
  Image as ImageIcon, 
  Settings, 
  Eye, 
  Upload, 
  Trash2, 
  Plus, 
  Edit,
  Monitor,
  Smartphone,
  Tablet,
  Layout,
  Type,
  MousePointer,
  Star,
  Zap,
  Brush,
  Store
} from 'lucide-react';
import { toast } from 'sonner';

interface Banner {
  id: string;
  title: string;
  description: string;
  image_url: string;
  link_url: string;
  button_text: string;
  active: boolean;
  order: number;
  created_at: string;
}

interface Template {
  id: string;
  name: string;
  description: string;
  preview_url: string;
  category: string;
  features: string[];
  is_premium: boolean;
  active: boolean;
}

export function WebsiteManager() {
  const [activeTab, setActiveTab] = useState('templates');
  const [selectedTemplate, setSelectedTemplate] = useState('modern-store');
  const [banners, setBanners] = useState<Banner[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState<Banner | null>(null);
  const [bannerFile, setBannerFile] = useState<File | null>(null);
  const [bannerPreview, setBannerPreview] = useState<string>('');

  // Site configuration state
  const [siteConfig, setSiteConfig] = useState({
    site_name: 'Minha Loja Online',
    tagline: 'Os melhores produtos você encontra aqui',
    logo_url: '',
    primary_color: '#3B82F6',
    secondary_color: '#8B5CF6',
    font_family: 'Inter',
    show_search: true,
    show_wishlist: true,
    show_cart_count: true,
    show_categories_menu: true,
    footer_text: '© 2024 Minha Loja Online. Todos os direitos reservados.',
    contact_email: 'contato@minhaloja.com.br',
    contact_phone: '(11) 99999-9999'
  });

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    link_url: '',
    button_text: 'Saiba Mais',
    active: true
  });

  // Mock templates
  const templates: Template[] = [
    {
      id: 'modern-store',
      name: 'Loja Moderna',
      description: 'Design limpo e moderno, ideal para lojas de roupas e acessórios',
      preview_url: 'https://images.unsplash.com/photo-1687524690542-2659f268cde8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwZWxlY3Ryb25pY3MlMjBzdG9yZSUyMHdlYnNpdGV8ZW58MXx8fHwxNzU4OTk3MjExfDA&ixlib=rb-4.1.0&q=80&w=400&h=300',
      category: 'Fashion',
      features: ['Responsivo', 'Carrinho Ajax', 'Busca Avançada', 'Wishlist'],
      is_premium: false,
      active: selectedTemplate === 'modern-store'
    },
    {
      id: 'tech-hub',
      name: 'Tech Hub',
      description: 'Perfeito para lojas de eletrônicos e tecnologia',
      preview_url: 'https://images.unsplash.com/photo-1577976655502-85300c5ca2cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwZWxlY3Ryb25pY3MlMjBzdG9yZSUyMHdlYnNpdGV8ZW58MXx8fHwxNzU4OTk3MjExfDA&ixlib=rb-4.1.0&q=80&w=400&h=300',
      category: 'Technology',
      features: ['Comparador', 'Reviews', 'Filtros Avançados', 'Chat'],
      is_premium: true,
      active: selectedTemplate === 'tech-hub'
    },
    {
      id: 'minimal-chic',
      name: 'Minimal Chic',
      description: 'Elegante e minimalista, focado na experiência do usuário',
      preview_url: 'https://images.unsplash.com/photo-1613428792678-087d5d14238b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwbGlmZXN0eWxlJTIwZWNvbW1lcmNlfGVufDF8fHx8MTc1ODk5NzIxNnww&ixlib=rb-4.1.0&q=80&w=400&h=300',
      category: 'Lifestyle',
      features: ['Design Clean', 'Loading Rápido', 'SEO Otimizado'],
      is_premium: false,
      active: selectedTemplate === 'minimal-chic'
    },
    {
      id: 'marketplace-pro',
      name: 'Marketplace Pro',
      description: 'Multi-vendedores com painel administrativo completo',
      preview_url: 'https://images.unsplash.com/photo-1502945015378-0e284ca1a5be?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJrZXRwbGFjZSUyMHdlYnNpdGUlMjBkZXNpZ258ZW58MXx8fHwxNzU4OTk3MjE5fDA&ixlib=rb-4.1.0&q=80&w=400&h=300',
      category: 'Marketplace',
      features: ['Multi-vendor', 'Comissões', 'Analytics', 'API Completa'],
      is_premium: true,
      active: selectedTemplate === 'marketplace-pro'
    }
  ];

  // Mock banners
  const mockBanners: Banner[] = [
    {
      id: '1',
      title: 'Mega Promoção de Verão',
      description: 'Até 70% de desconto em toda linha de roupas de verão',
      image_url: 'https://images.unsplash.com/photo-1605333610757-a403ace8fc15?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW1tZXIlMjBzYWxlJTIwcHJvbW90aW9uJTIwYmFubmVyfGVufDF8fHx8MTc1ODk5NzI0OHww&ixlib=rb-4.1.0&q=80&w=800&h=400',
      link_url: '/promocoes/verao',
      button_text: 'Ver Ofertas',
      active: true,
      order: 1,
      created_at: '2024-01-15T09:00:00Z'
    },
    {
      id: '2',
      title: 'Lançamento iPhone 15',
      description: 'Já disponível! Pré-venda com frete grátis',
      image_url: 'https://images.unsplash.com/photo-1621771834698-67f46aa51da8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpcGhvbmUlMjBzbWFydHBob25lJTIwYmFubmVyfGVufDF8fHx8MTc1ODk5NzI1MXww&ixlib=rb-4.1.0&q=80&w=800&h=400',
      link_url: '/produtos/iphone-15',
      button_text: 'Comprar Agora',
      active: true,
      order: 2,
      created_at: '2024-01-14T14:30:00Z'
    }
  ];

  React.useEffect(() => {
    setBanners(mockBanners);
  }, []);

  const handleBannerImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Validate file type
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
      if (!allowedTypes.includes(file.type)) {
        toast.error('Formato de arquivo não suportado. Use JPG, PNG ou WebP.');
        return;
      }

      // Validate file size (5MB max)
      const maxSizeInMB = 5;
      const maxSizeInBytes = maxSizeInMB * 1024 * 1024;
      if (file.size > maxSizeInBytes) {
        toast.error(`Arquivo muito grande. Tamanho máximo: ${maxSizeInMB}MB`);
        return;
      }

      setBannerFile(file);
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setBannerPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      
      toast.success('Imagem carregada com sucesso!');
    }
  };

  const removeBannerImage = () => {
    setBannerFile(null);
    setBannerPreview('');
    const fileInput = document.getElementById('banner-file') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  };

  const handleBannerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // Simulate banner upload
      let imageUrl = editingBanner?.image_url || '';
      
      if (bannerFile) {
        imageUrl = bannerPreview;
        toast.success('Banner carregado com sucesso!');
      }

      const bannerData: Banner = {
        id: editingBanner?.id || Date.now().toString(),
        title: formData.title,
        description: formData.description,
        image_url: imageUrl,
        link_url: formData.link_url,
        button_text: formData.button_text,
        active: formData.active,
        order: editingBanner?.order || banners.length + 1,
        created_at: editingBanner?.created_at || new Date().toISOString()
      };

      if (editingBanner) {
        setBanners(banners.map(b => b.id === editingBanner.id ? bannerData : b));
        toast.success('Banner atualizado com sucesso!');
      } else {
        setBanners([...banners, bannerData]);
        toast.success('Banner criado com sucesso!');
      }

      resetBannerForm();
      setDialogOpen(false);
    } catch (error) {
      toast.error('Erro ao salvar banner');
    }
  };

  const resetBannerForm = () => {
    setFormData({
      title: '',
      description: '',
      link_url: '',
      button_text: 'Saiba Mais',
      active: true
    });
    setBannerFile(null);
    setBannerPreview('');
    setEditingBanner(null);
  };

  const handleEditBanner = (banner: Banner) => {
    setEditingBanner(banner);
    setFormData({
      title: banner.title,
      description: banner.description,
      link_url: banner.link_url,
      button_text: banner.button_text,
      active: banner.active
    });
    setBannerPreview(banner.image_url);
    setDialogOpen(true);
  };

  const handleDeleteBanner = (id: string) => {
    if (confirm('Tem certeza que deseja excluir este banner?')) {
      setBanners(banners.filter(b => b.id !== id));
      toast.success('Banner excluído com sucesso!');
    }
  };

  const toggleBannerStatus = (id: string) => {
    setBanners(banners.map(b => 
      b.id === id ? { ...b, active: !b.active } : b
    ));
    toast.success('Status do banner atualizado!');
  };

  const handleTemplateSelect = (templateId: string) => {
    setSelectedTemplate(templateId);
    toast.success('Template selecionado! As alterações serão aplicadas em breve.');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="flex items-center space-x-2">
            <Globe className="w-6 h-6 text-blue-600" />
            <span>Gerenciar Website</span>
          </h1>
          <p className="text-gray-600 mt-1">
            Configure o visual e conteúdo do seu site de ecommerce
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" className="flex items-center space-x-2">
                <Eye className="w-4 h-4" />
                <span>Visualizar Site</span>
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-[99vw] max-h-[98vh] w-full h-full p-0">
              <DialogHeader className="px-6 py-4 border-b">
                <div className="flex items-center justify-between">
                  <div>
                    <DialogTitle>Preview Completo do Site</DialogTitle>
                    <DialogDescription>
                      Visualização completa e interativa de como seu site ficará para os clientes
                    </DialogDescription>
                  </div>
                </div>
              </DialogHeader>
              <WebsitePreview siteConfig={siteConfig} banners={banners} />
            </DialogContent>
          </Dialog>
          <Button className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
            <Zap className="w-4 h-4" />
            <span>Publicar Alterações</span>
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Template Ativo</CardTitle>
            <Layout className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="font-semibold text-blue-600">
              {templates.find(t => t.id === selectedTemplate)?.name || 'Loja Moderna'}
            </div>
            <p className="text-xs text-gray-600 mt-1">Design responsivo</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Banners Ativos</CardTitle>
            <ImageIcon className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {banners.filter(b => b.active).length}
            </div>
            <p className="text-xs text-gray-600 mt-1">de {banners.length} total</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Dispositivos</CardTitle>
            <Monitor className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="flex items-center space-x-1">
              <Monitor className="w-4 h-4 text-purple-600" />
              <Tablet className="w-4 h-4 text-purple-600" />
              <Smartphone className="w-4 h-4 text-purple-600" />
            </div>
            <p className="text-xs text-gray-600 mt-1">100% responsivo</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Personalização</CardTitle>
            <Brush className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">95%</div>
            <p className="text-xs text-gray-600 mt-1">Configurado</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Card>
        <CardHeader>
          <CardTitle>Configurações do Website</CardTitle>
          <CardDescription>
            Personalize o visual e funcionalidades do seu site
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="templates" className="flex items-center space-x-2">
                <Layout className="w-4 h-4" />
                <span>Templates</span>
              </TabsTrigger>
              <TabsTrigger value="banners" className="flex items-center space-x-2">
                <ImageIcon className="w-4 h-4" />
                <span>Banners</span>
              </TabsTrigger>
              <TabsTrigger value="design" className="flex items-center space-x-2">
                <Palette className="w-4 h-4" />
                <span>Design</span>
              </TabsTrigger>
              <TabsTrigger value="settings" className="flex items-center space-x-2">
                <Settings className="w-4 h-4" />
                <span>Configurações</span>
              </TabsTrigger>
            </TabsList>

            {/* Templates Tab */}
            <TabsContent value="templates" className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3>Escolha um Template</h3>
                  <p className="text-sm text-gray-600">Selecione o design que melhor representa sua marca</p>
                </div>
                <Select defaultValue="all">
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Filtrar por categoria" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Todas as categorias</SelectItem>
                    <SelectItem value="fashion">Fashion</SelectItem>
                    <SelectItem value="technology">Technology</SelectItem>
                    <SelectItem value="lifestyle">Lifestyle</SelectItem>
                    <SelectItem value="marketplace">Marketplace</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                {templates.map((template) => (
                  <Card key={template.id} className={`cursor-pointer transition-all hover:shadow-lg ${
                    template.active ? 'ring-2 ring-blue-500 shadow-lg' : ''
                  }`}>
                    <div className="relative">
                      <img 
                        src={template.preview_url} 
                        alt={template.name}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                      {template.is_premium && (
                        <Badge className="absolute top-2 right-2 bg-gradient-to-r from-yellow-400 to-orange-500">
                          <Star className="w-3 h-3 mr-1" />
                          Premium
                        </Badge>
                      )}
                      {template.active && (
                        <div className="absolute inset-0 bg-blue-500 bg-opacity-20 rounded-t-lg flex items-center justify-center">
                          <Badge className="bg-blue-500 text-white">
                            ✓ Ativo
                          </Badge>
                        </div>
                      )}
                    </div>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{template.name}</CardTitle>
                        <Badge variant="outline">{template.category}</Badge>
                      </div>
                      <CardDescription>{template.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {template.features.map((feature, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                      <Button 
                        className={`w-full ${template.active ? 'bg-green-600 hover:bg-green-700' : ''}`}
                        onClick={() => handleTemplateSelect(template.id)}
                        disabled={template.active}
                      >
                        {template.active ? 'Template Ativo' : 'Selecionar Template'}
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Banners Tab */}
            <TabsContent value="banners" className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3>Banners Promocionais</h3>
                  <p className="text-sm text-gray-600">Gerencie os banners da página inicial</p>
                </div>
                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                  <DialogTrigger asChild>
                    <Button onClick={resetBannerForm} className="flex items-center space-x-2">
                      <Plus className="w-4 h-4" />
                      <span>Novo Banner</span>
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>
                        {editingBanner ? 'Editar Banner' : 'Novo Banner'}
                      </DialogTitle>
                      <DialogDescription>
                        {editingBanner ? 'Edite as informações do banner' : 'Crie um novo banner promocional'}
                      </DialogDescription>
                    </DialogHeader>
                    
                    <form onSubmit={handleBannerSubmit} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="title">Título</Label>
                          <Input
                            id="title"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            placeholder="Título do banner"
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="button_text">Texto do Botão</Label>
                          <Input
                            id="button_text"
                            value={formData.button_text}
                            onChange={(e) => setFormData({ ...formData, button_text: e.target.value })}
                            placeholder="Saiba Mais"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="description">Descrição</Label>
                        <Textarea
                          id="description"
                          value={formData.description}
                          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                          placeholder="Descrição do banner"
                          required
                        />
                      </div>

                      <div>
                        <Label htmlFor="link_url">URL de Destino</Label>
                        <Input
                          id="link_url"
                          value={formData.link_url}
                          onChange={(e) => setFormData({ ...formData, link_url: e.target.value })}
                          placeholder="/promocoes/verao"
                          required
                        />
                      </div>

                      {/* Banner Image Upload */}
                      <div>
                        <Label htmlFor="banner-file">Imagem do Banner</Label>
                        <div className="mt-2 space-y-4">
                          {bannerPreview ? (
                            <div className="relative inline-block group">
                              <img
                                src={bannerPreview}
                                alt="Preview do banner"
                                className="w-full h-48 object-cover rounded-lg border-2 border-gray-200 shadow-sm group-hover:shadow-md transition-shadow"
                              />
                              <button
                                type="button"
                                onClick={removeBannerImage}
                                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600 transition-colors shadow-lg"
                                title="Remover imagem"
                              >
                                ×
                              </button>
                            </div>
                          ) : (
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 hover:bg-blue-50 transition-all duration-200 bg-gray-50 cursor-pointer"
                                 onClick={() => document.getElementById('banner-file')?.click()}>
                              <ImageIcon className="mx-auto h-12 w-12 text-gray-400 mb-3" />
                              <p className="text-sm text-gray-600 mb-1">Nenhuma imagem selecionada</p>
                              <p className="text-xs text-gray-500">Clique aqui para fazer upload da imagem</p>
                              <p className="text-xs text-blue-600 mt-2">Arraste e solte uma imagem aqui</p>
                            </div>
                          )}
                          
                          <div className="flex items-center space-x-2">
                            <Input
                              id="banner-file"
                              type="file"
                              accept=".jpg,.jpeg,.png,.webp"
                              onChange={handleBannerImageChange}
                              className="file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-gradient-to-r file:from-blue-50 file:to-purple-50 file:text-blue-700 hover:file:from-blue-100 hover:file:to-purple-100 file:cursor-pointer cursor-pointer"
                            />
                            {bannerPreview && (
                              <Button
                                type="button"
                                variant="outline"
                                size="sm"
                                onClick={removeBannerImage}
                                className="text-red-600 hover:text-red-700 border-red-200 hover:border-red-300"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            )}
                          </div>
                          <p className="text-xs text-gray-500">
                            Formatos aceitos: JPG, PNG, WebP. Tamanho máximo: 5MB. Resolução recomendada: 1200x400px
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <Switch
                          id="active"
                          checked={formData.active}
                          onCheckedChange={(checked) => setFormData({ ...formData, active: checked })}
                        />
                        <Label htmlFor="active">Banner ativo</Label>
                      </div>

                      <div className="flex justify-end space-x-2 pt-4">
                        <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                          Cancelar
                        </Button>
                        <Button type="submit">
                          {editingBanner ? 'Atualizar' : 'Criar'} Banner
                        </Button>
                      </div>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {banners.map((banner) => (
                  <Card key={banner.id} className={`${banner.active ? 'ring-2 ring-green-200' : 'opacity-75'}`}>
                    <div className="relative">
                      <img 
                        src={banner.image_url} 
                        alt={banner.title}
                        className="w-full h-32 object-cover rounded-t-lg"
                      />
                      <div className="absolute top-2 right-2 flex space-x-1">
                        <Badge className={banner.active ? 'bg-green-500' : 'bg-gray-500'}>
                          {banner.active ? 'Ativo' : 'Inativo'}
                        </Badge>
                      </div>
                    </div>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-base">{banner.title}</CardTitle>
                      <CardDescription className="text-sm line-clamp-2">{banner.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleEditBanner(banner)}
                          >
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => toggleBannerStatus(banner.id)}
                            className={banner.active ? 'text-red-600 hover:text-red-700' : 'text-green-600 hover:text-green-700'}
                          >
                            {banner.active ? 'Desativar' : 'Ativar'}
                          </Button>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDeleteBanner(banner.id)}
                          className="text-red-600 hover:text-red-700 border-red-200 hover:border-red-300"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {banners.length === 0 && (
                  <div className="col-span-full text-center py-12">
                    <ImageIcon className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">Nenhum banner criado</h3>
                    <p className="text-gray-600 mb-4">Crie seu primeiro banner promocional para atrair mais clientes</p>
                    <Button onClick={() => setDialogOpen(true)}>
                      <Plus className="w-4 h-4 mr-2" />
                      Criar Primeiro Banner
                    </Button>
                  </div>
                )}
              </div>
            </TabsContent>

            {/* Design Tab */}
            <TabsContent value="design" className="space-y-6">
              <div>
                <h3>Personalização Visual</h3>
                <p className="text-sm text-gray-600">Customize as cores e tipografia do seu site</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Palette className="w-5 h-5" />
                        <span>Cores do Tema</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="primary_color">Cor Primária</Label>
                          <div className="flex items-center space-x-2">
                            <Input
                              id="primary_color"
                              type="color"
                              value={siteConfig.primary_color}
                              onChange={(e) => setSiteConfig({ ...siteConfig, primary_color: e.target.value })}
                              className="w-16 h-10 p-1 cursor-pointer"
                            />
                            <Input
                              value={siteConfig.primary_color}
                              onChange={(e) => setSiteConfig({ ...siteConfig, primary_color: e.target.value })}
                              className="flex-1"
                            />
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="secondary_color">Cor Secundária</Label>
                          <div className="flex items-center space-x-2">
                            <Input
                              id="secondary_color"
                              type="color"
                              value={siteConfig.secondary_color}
                              onChange={(e) => setSiteConfig({ ...siteConfig, secondary_color: e.target.value })}
                              className="w-16 h-10 p-1 cursor-pointer"
                            />
                            <Input
                              value={siteConfig.secondary_color}
                              onChange={(e) => setSiteConfig({ ...siteConfig, secondary_color: e.target.value })}
                              className="flex-1"
                            />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center space-x-2">
                        <Type className="w-5 h-5" />
                        <span>Tipografia</span>
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div>
                        <Label htmlFor="font_family">Família da Fonte</Label>
                        <Select value={siteConfig.font_family} onValueChange={(value) => setSiteConfig({ ...siteConfig, font_family: value })}>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Inter">Inter (Recomendada)</SelectItem>
                            <SelectItem value="Roboto">Roboto</SelectItem>
                            <SelectItem value="Open Sans">Open Sans</SelectItem>
                            <SelectItem value="Lato">Lato</SelectItem>
                            <SelectItem value="Montserrat">Montserrat</SelectItem>
                            <SelectItem value="Poppins">Poppins</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Preview das Cores</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        <div 
                          className="p-4 rounded-lg text-white"
                          style={{ backgroundColor: siteConfig.primary_color }}
                        >
                          <h4 className="font-semibold">Botão Primário</h4>
                          <p className="text-sm opacity-90">Comprar Agora</p>
                        </div>
                        <div 
                          className="p-4 rounded-lg text-white"
                          style={{ backgroundColor: siteConfig.secondary_color }}
                        >
                          <h4 className="font-semibold">Botão Secundário</h4>
                          <p className="text-sm opacity-90">Saiba Mais</p>
                        </div>
                        <div className="p-4 rounded-lg border-2" style={{ borderColor: siteConfig.primary_color }}>
                          <h4 className="font-semibold" style={{ color: siteConfig.primary_color }}>Link/Destaque</h4>
                          <p className="text-sm text-gray-600">Texto com cor primária</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            {/* Settings Tab */}
            <TabsContent value="settings" className="space-y-6">
              <div>
                <h3>Configurações Gerais</h3>
                <p className="text-sm text-gray-600">Configure informações básicas e funcionalidades do site</p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Informações Básicas</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div>
                        <Label htmlFor="site_name">Nome da Loja</Label>
                        <Input
                          id="site_name"
                          value={siteConfig.site_name}
                          onChange={(e) => setSiteConfig({ ...siteConfig, site_name: e.target.value })}
                          placeholder="Minha Loja Online"
                        />
                      </div>
                      <div>
                        <Label htmlFor="tagline">Slogan</Label>
                        <Input
                          id="tagline"
                          value={siteConfig.tagline}
                          onChange={(e) => setSiteConfig({ ...siteConfig, tagline: e.target.value })}
                          placeholder="Os melhores produtos você encontra aqui"
                        />
                      </div>
                      <div>
                        <Label htmlFor="contact_email">E-mail de Contato</Label>
                        <Input
                          id="contact_email"
                          type="email"
                          value={siteConfig.contact_email}
                          onChange={(e) => setSiteConfig({ ...siteConfig, contact_email: e.target.value })}
                          placeholder="contato@minhaloja.com.br"
                        />
                      </div>
                      <div>
                        <Label htmlFor="contact_phone">Telefone de Contato</Label>
                        <Input
                          id="contact_phone"
                          value={siteConfig.contact_phone}
                          onChange={(e) => setSiteConfig({ ...siteConfig, contact_phone: e.target.value })}
                          placeholder="(11) 99999-9999"
                        />
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Funcionalidades</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="show_search">Mostrar Busca</Label>
                          <p className="text-xs text-gray-600">Barra de pesquisa no cabeçalho</p>
                        </div>
                        <Switch
                          id="show_search"
                          checked={siteConfig.show_search}
                          onCheckedChange={(checked) => setSiteConfig({ ...siteConfig, show_search: checked })}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="show_wishlist">Lista de Desejos</Label>
                          <p className="text-xs text-gray-600">Permitir favoritar produtos</p>
                        </div>
                        <Switch
                          id="show_wishlist"
                          checked={siteConfig.show_wishlist}
                          onCheckedChange={(checked) => setSiteConfig({ ...siteConfig, show_wishlist: checked })}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="show_cart_count">Contador do Carrinho</Label>
                          <p className="text-xs text-gray-600">Mostrar número de itens no carrinho</p>
                        </div>
                        <Switch
                          id="show_cart_count"
                          checked={siteConfig.show_cart_count}
                          onCheckedChange={(checked) => setSiteConfig({ ...siteConfig, show_cart_count: checked })}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="show_categories_menu">Menu de Categorias</Label>
                          <p className="text-xs text-gray-600">Menu dropdown com categorias</p>
                        </div>
                        <Switch
                          id="show_categories_menu"
                          checked={siteConfig.show_categories_menu}
                          onCheckedChange={(checked) => setSiteConfig({ ...siteConfig, show_categories_menu: checked })}
                        />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Rodapé</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div>
                        <Label htmlFor="footer_text">Texto do Rodapé</Label>
                        <Textarea
                          id="footer_text"
                          value={siteConfig.footer_text}
                          onChange={(e) => setSiteConfig({ ...siteConfig, footer_text: e.target.value })}
                          placeholder="© 2024 Minha Loja Online. Todos os direitos reservados."
                          rows={3}
                        />
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div className="flex justify-end space-x-2 pt-6 border-t">
                <Button variant="outline">
                  Restaurar Padrões
                </Button>
                <Button onClick={() => toast.success('Configurações salvas com sucesso!')}>
                  Salvar Configurações
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
