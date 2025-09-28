import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Store, 
  Search, 
  Heart, 
  ShoppingCart, 
  Star,
  Truck,
  Shield,
  RotateCcw,
  Monitor,
  Tablet,
  Smartphone,
  Zap,
  Filter,
  SortDesc
} from 'lucide-react';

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

interface SiteConfig {
  site_name: string;
  tagline: string;
  logo_url: string;
  primary_color: string;
  secondary_color: string;
  font_family: string;
  show_search: boolean;
  show_wishlist: boolean;
  show_cart_count: boolean;
  show_categories_menu: boolean;
  footer_text: string;
  contact_email: string;
  contact_phone: string;
}

interface WebsitePreviewProps {
  siteConfig: SiteConfig;
  banners: Banner[];
}

export function WebsitePreview({ siteConfig, banners }: WebsitePreviewProps) {
  const [deviceType, setDeviceType] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');

  const getDeviceClass = () => {
    switch (deviceType) {
      case 'mobile':
        return 'max-w-sm mx-auto';
      case 'tablet':
        return 'max-w-3xl mx-auto';
      default:
        return 'w-full';
    }
  };

  const getGridCols = () => {
    switch (deviceType) {
      case 'mobile':
        return 'grid-cols-1';
      case 'tablet':
        return 'grid-cols-2';
      default:
        return 'grid-cols-4';
    }
  };

  return (
    <div className="flex-1 bg-gray-50 overflow-hidden">
      {/* Device Selector */}
      <div className="bg-white border-b px-6 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
            <Button
              variant={deviceType === 'desktop' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setDeviceType('desktop')}
              className="h-8 px-3"
            >
              <Monitor className="w-4 h-4" />
            </Button>
            <Button
              variant={deviceType === 'tablet' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setDeviceType('tablet')}
              className="h-8 px-3"
            >
              <Tablet className="w-4 h-4" />
            </Button>
            <Button
              variant={deviceType === 'mobile' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setDeviceType('mobile')}
              className="h-8 px-3"
            >
              <Smartphone className="w-4 h-4" />
            </Button>
          </div>
          <div className="text-sm text-gray-600">
            Preview: {deviceType === 'desktop' ? 'Desktop' : deviceType === 'tablet' ? 'Tablet' : 'Mobile'}
          </div>
        </div>
        
        {/* Browser Controls */}
        <div className="flex items-center space-x-3">
          <div className="flex space-x-1">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          </div>
          <div className="bg-gray-100 rounded px-4 py-1 text-sm text-gray-600 min-w-0">
            www.{siteConfig.site_name.toLowerCase().replace(/\s+/g, '')}.com.br
          </div>
        </div>
      </div>

      {/* Website Content */}
      <div className="h-full overflow-y-auto bg-white">
        <div className={`${getDeviceClass()} transition-all duration-300`}>
          {/* Header */}
          <header className="bg-white shadow-sm border-b sticky top-0 z-10">
            <div className="px-4 sm:px-6 lg:px-8">
              <div className="flex items-center justify-between h-16">
                <div className="flex items-center space-x-4">
                  <div 
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-white shadow-md"
                    style={{ backgroundColor: siteConfig.primary_color }}
                  >
                    <Store className="w-6 h-6" />
                  </div>
                  <div>
                    <h1 className="font-bold text-xl text-gray-900">{siteConfig.site_name}</h1>
                    {deviceType !== 'mobile' && (
                      <p className="text-sm text-gray-600">{siteConfig.tagline}</p>
                    )}
                  </div>
                </div>
                
                {deviceType !== 'mobile' && siteConfig.show_search && (
                  <div className="flex-1 max-w-md mx-8">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="text"
                        placeholder="Buscar produtos..."
                        className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                )}
                
                <div className="flex items-center space-x-3">
                  {siteConfig.show_wishlist && (
                    <Button variant="ghost" size="sm" className="p-2">
                      <Heart className="w-5 h-5" />
                    </Button>
                  )}
                  <Button variant="ghost" size="sm" className="p-2 relative">
                    <ShoppingCart className="w-5 h-5" />
                    {siteConfig.show_cart_count && (
                      <span 
                        className="absolute -top-1 -right-1 w-5 h-5 text-xs text-white rounded-full flex items-center justify-center"
                        style={{ backgroundColor: siteConfig.secondary_color }}
                      >
                        3
                      </span>
                    )}
                  </Button>
                </div>
              </div>
              
              {/* Categories Menu */}
              {siteConfig.show_categories_menu && (
                <div className="border-t bg-gray-50">
                  <div className="flex items-center space-x-8 py-3">
                    <span className="text-sm font-medium text-gray-700 hover:text-blue-600 cursor-pointer">Eletrônicos</span>
                    <span className="text-sm font-medium text-gray-700 hover:text-blue-600 cursor-pointer">Roupas & Moda</span>
                    <span className="text-sm font-medium text-gray-700 hover:text-blue-600 cursor-pointer">Casa & Jardim</span>
                    <span className="text-sm font-medium text-gray-700 hover:text-blue-600 cursor-pointer">Esportes</span>
                    <span className="text-sm font-medium text-gray-700 hover:text-blue-600 cursor-pointer">Beleza</span>
                  </div>
                </div>
              )}
            </div>
          </header>

          {/* Mobile Search */}
          {deviceType === 'mobile' && siteConfig.show_search && (
            <div className="p-4 bg-gray-50 border-b">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Buscar produtos..."
                  className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          )}

          {/* Main Content */}
          <main className="px-4 sm:px-6 lg:px-8 py-6 space-y-8">
            {/* Hero Banners */}
            {banners.filter(b => b.active).length > 0 && (
              <section>
                <div className={`grid gap-6 ${deviceType === 'mobile' ? 'grid-cols-1' : 'grid-cols-1'}`}>
                  {banners.filter(b => b.active).slice(0, deviceType === 'mobile' ? 1 : 2).map((banner) => (
                    <div key={banner.id} className="relative rounded-xl overflow-hidden shadow-lg group">
                      <img 
                        src={banner.image_url} 
                        alt={banner.title}
                        className="w-full h-48 sm:h-64 lg:h-80 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent flex items-center">
                        <div className="p-6 sm:p-8 lg:p-12 text-white max-w-lg">
                          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-3">{banner.title}</h2>
                          <p className="text-sm sm:text-base lg:text-lg opacity-90 mb-6">{banner.description}</p>
                          <Button 
                            className="text-white font-semibold hover:scale-105 transition-transform"
                            style={{ backgroundColor: siteConfig.primary_color }}
                          >
                            {banner.button_text}
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Product Categories */}
            <section>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
                {[
                  { name: 'Smartphones', icon: '📱', color: 'bg-blue-100 text-blue-600' },
                  { name: 'Laptops', icon: '💻', color: 'bg-purple-100 text-purple-600' },
                  { name: 'Headphones', icon: '🎧', color: 'bg-green-100 text-green-600' },
                  { name: 'Cameras', icon: '📷', color: 'bg-orange-100 text-orange-600' },
                  { name: 'Gaming', icon: '🎮', color: 'bg-red-100 text-red-600' },
                  { name: 'Watches', icon: '⌚', color: 'bg-indigo-100 text-indigo-600' }
                ].map((category) => (
                  <Card key={category.name} className="p-4 text-center hover:shadow-md transition-shadow cursor-pointer">
                    <div className={`w-12 h-12 rounded-full ${category.color} flex items-center justify-center text-2xl mx-auto mb-2`}>
                      {category.icon}
                    </div>
                    <p className="text-sm font-medium">{category.name}</p>
                  </Card>
                ))}
              </div>
            </section>

            {/* Featured Products */}
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Produtos em Destaque</h2>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <Filter className="w-4 h-4 mr-2" />
                    Filtrar
                  </Button>
                  <Button variant="outline" size="sm">
                    <SortDesc className="w-4 h-4 mr-2" />
                    Ordenar
                  </Button>
                </div>
              </div>
              
              <div className={`grid ${getGridCols()} gap-6`}>
                {[
                  { name: 'iPhone 15 Pro', price: 'R$ 7.999,90', originalPrice: 'R$ 8.499,90', image: '📱', rating: 4.8, reviews: 124 },
                  { name: 'MacBook Air M2', price: 'R$ 9.999,90', originalPrice: 'R$ 10.999,90', image: '💻', rating: 4.9, reviews: 89 },
                  { name: 'AirPods Pro', price: 'R$ 2.199,90', originalPrice: 'R$ 2.499,90', image: '🎧', rating: 4.7, reviews: 256 },
                  { name: 'Apple Watch', price: 'R$ 2.999,90', originalPrice: 'R$ 3.299,90', image: '⌚', rating: 4.6, reviews: 167 }
                ].map((product, index) => (
                  <Card key={index} className="group hover:shadow-lg transition-all duration-300 cursor-pointer">
                    <div className="aspect-square bg-gray-100 rounded-t-lg flex items-center justify-center text-6xl group-hover:bg-gray-50 transition-colors">
                      {product.image}
                    </div>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="secondary" className="text-xs">Novo</Badge>
                        <div className="flex items-center space-x-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span className="text-sm text-gray-600">{product.rating}</span>
                        </div>
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                        {product.name}
                      </h3>
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-green-600">{product.price}</span>
                          <span className="text-sm text-gray-500 line-through">{product.originalPrice}</span>
                        </div>
                        <p className="text-xs text-gray-500">{product.reviews} avaliações</p>
                      </div>
                      <div className="mt-4 space-y-2">
                        <Button 
                          className="w-full font-semibold"
                          style={{ backgroundColor: siteConfig.primary_color }}
                        >
                          Comprar Agora
                        </Button>
                        <Button variant="outline" className="w-full text-sm">
                          <Heart className="w-4 h-4 mr-2" />
                          Favoritar
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Features Section */}
            <section className="bg-gray-50 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-12">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Truck className="w-8 h-8 text-green-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Frete Grátis</h3>
                  <p className="text-sm text-gray-600">Em compras acima de R$ 199</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Compra Segura</h3>
                  <p className="text-sm text-gray-600">Seus dados protegidos</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <RotateCcw className="w-8 h-8 text-orange-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">Devolução Fácil</h3>
                  <p className="text-sm text-gray-600">7 dias para trocar ou devolver</p>
                </div>
              </div>
            </section>
          </main>

          {/* Footer */}
          <footer className="bg-gray-900 text-white -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
              <div>
                <div className="flex items-center space-x-2 mb-4">
                  <div 
                    className="w-8 h-8 rounded flex items-center justify-center"
                    style={{ backgroundColor: siteConfig.primary_color }}
                  >
                    <Store className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-bold text-lg">{siteConfig.site_name}</span>
                </div>
                <p className="text-gray-400 text-sm mb-4">{siteConfig.tagline}</p>
                <div className="space-y-2 text-sm">
                  <p className="text-gray-400">{siteConfig.contact_email}</p>
                  <p className="text-gray-400">{siteConfig.contact_phone}</p>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Produtos</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>Eletrônicos</li>
                  <li>Smartphones</li>
                  <li>Computadores</li>
                  <li>Acessórios</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Atendimento</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>Central de Ajuda</li>
                  <li>Fale Conosco</li>
                  <li>Política de Privacidade</li>
                  <li>Termos de Uso</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-semibold mb-4">Redes Sociais</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                  <li>Facebook</li>
                  <li>Instagram</li>
                  <li>Twitter</li>
                  <li>YouTube</li>
                </ul>
              </div>
            </div>
            
            <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
              <p>{siteConfig.footer_text}</p>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}

function PreviewDeviceSelector() {
  return (
    <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
      <Button variant="default" size="sm" className="h-8 px-3">
        <Monitor className="w-4 h-4" />
      </Button>
      <Button variant="ghost" size="sm" className="h-8 px-3">
        <Tablet className="w-4 h-4" />
      </Button>
      <Button variant="ghost" size="sm" className="h-8 px-3">
        <Smartphone className="w-4 h-4" />
      </Button>
    </div>
  );
}
