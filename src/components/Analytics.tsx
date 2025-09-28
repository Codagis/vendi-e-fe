import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell, 
  LineChart, 
  Line, 
  Area, 
  AreaChart,
  ComposedChart
} from 'recharts';
import { 
  TrendingUp, 
  TrendingDown, 
  Eye, 
  ShoppingCart, 
  Target, 
  Package, 
  DollarSign,
  Users,
  Calendar,
  Filter
} from 'lucide-react';

export function Analytics() {
  const [selectedPeriod, setSelectedPeriod] = useState('30');

  // Mock analytics data
  const salesData = [
    { name: 'Jan', vendas: 65000, visualizacoes: 12500, conversao: 5.2 },
    { name: 'Fev', vendas: 45000, visualizacoes: 11200, conversao: 4.0 },
    { name: 'Mar', vendas: 78000, visualizacoes: 15600, conversao: 5.0 },
    { name: 'Abr', vendas: 82000, visualizacoes: 18900, conversao: 4.3 },
    { name: 'Mai', vendas: 95000, visualizacoes: 21300, conversao: 4.5 },
    { name: 'Jun', vendas: 125000, visualizacoes: 25600, conversao: 4.9 },
  ];

  const topProductsData = [
    { 
      name: 'iPhone 15 Pro', 
      vendas: 45, 
      receita: 427500, 
      visualizacoes: 2340, 
      conversao: 1.9,
      lucro: 85500
    },
    { 
      name: 'MacBook Air M2', 
      vendas: 23, 
      receita: 195500, 
      visualizacoes: 1890, 
      conversao: 1.2,
      lucro: 39100
    },
    { 
      name: 'AirPods Pro', 
      vendas: 67, 
      receita: 23450, 
      visualizacoes: 3200, 
      conversao: 2.1,
      lucro: 8207
    },
    { 
      name: 'iPad Pro', 
      vendas: 31, 
      receita: 116250, 
      visualizacoes: 2100, 
      conversao: 1.5,
      lucro: 29062
    },
    { 
      name: 'Apple Watch', 
      vendas: 52, 
      receita: 91000, 
      visualizacoes: 2800, 
      conversao: 1.9,
      lucro: 22750
    }
  ];

  const worstProductsData = [
    { 
      name: 'Teclado Mecânico', 
      vendas: 3, 
      receita: 897, 
      visualizacoes: 450, 
      conversao: 0.7,
      lucro: 179
    },
    { 
      name: 'Monitor 4K', 
      vendas: 5, 
      receita: 7500, 
      visualizacoes: 890, 
      conversao: 0.6,
      lucro: 1500
    },
    { 
      name: 'Webcam HD', 
      vendas: 8, 
      receita: 2400, 
      visualizacoes: 670, 
      conversao: 1.2,
      lucro: 480
    }
  ];

  const categoryData = [
    { name: 'Eletrônicos', value: 65, color: '#3B82F6', vendas: 425000 },
    { name: 'Roupas', value: 25, color: '#10B981', vendas: 180000 },
    { name: 'Casa', value: 15, color: '#F59E0B', vendas: 95000 },
    { name: 'Livros', value: 12, color: '#EF4444', vendas: 45000 },
  ];

  const conversionFunnelData = [
    { step: 'Visualizações', value: 25600, percentage: 100 },
    { step: 'Produtos Vistos', value: 15400, percentage: 60.2 },
    { step: 'Adicionados ao Carrinho', value: 4200, percentage: 16.4 },
    { step: 'Iniciaram Checkout', value: 2800, percentage: 10.9 },
    { step: 'Compraram', value: 1250, percentage: 4.9 }
  ];

  const revenueBySource = [
    { source: 'Site Direto', revenue: 485000, percentage: 52 },
    { source: 'Google Ads', revenue: 230000, percentage: 25 },
    { source: 'Facebook Ads', revenue: 125000, percentage: 13 },
    { source: 'Email Marketing', revenue: 95000, percentage: 10 }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
            Analytics & Relatórios
          </h1>
          <p className="text-gray-600">Análise detalhada do desempenho da sua loja</p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Filter className="h-4 w-4 text-gray-500" />
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7">Últimos 7 dias</SelectItem>
              <SelectItem value="30">Últimos 30 dias</SelectItem>
              <SelectItem value="90">Últimos 90 dias</SelectItem>
              <SelectItem value="365">Último ano</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Visão Geral</TabsTrigger>
          <TabsTrigger value="products">Produtos</TabsTrigger>
          <TabsTrigger value="conversion">Conversão</TabsTrigger>
          <TabsTrigger value="revenue">Receita</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* KPI Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Receita Total</CardTitle>
                <DollarSign className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">R$ 935.000</div>
                <div className="flex items-center space-x-1 text-sm">
                  <TrendingUp className="h-3 w-3 text-green-500" />
                  <span className="text-green-600">+12.5%</span>
                  <span className="text-gray-500">vs período anterior</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Produtos Mais Visualizados</CardTitle>
                <Eye className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">25.600</div>
                <div className="flex items-center space-x-1 text-sm">
                  <TrendingUp className="h-3 w-3 text-green-500" />
                  <span className="text-green-600">+8.3%</span>
                  <span className="text-gray-500">visualizações</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Taxa de Conversão</CardTitle>
                <Target className="h-4 w-4 text-purple-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">4.9%</div>
                <div className="flex items-center space-x-1 text-sm">
                  <TrendingUp className="h-3 w-3 text-green-500" />
                  <span className="text-green-600">+0.4%</span>
                  <span className="text-gray-500">vs período anterior</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Produtos Vendidos</CardTitle>
                <Package className="h-4 w-4 text-orange-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">1.256</div>
                <div className="flex items-center space-x-1 text-sm">
                  <TrendingUp className="h-3 w-3 text-green-500" />
                  <span className="text-green-600">+15.2%</span>
                  <span className="text-gray-500">unidades</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sales Trend */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="col-span-2">
              <CardHeader>
                <CardTitle>Tendência de Vendas</CardTitle>
                <CardDescription>Vendas vs Visualizações dos últimos 6 meses</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <ComposedChart data={salesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis yAxisId="left" />
                    <YAxis yAxisId="right" orientation="right" />
                    <Tooltip />
                    <Bar yAxisId="left" dataKey="vendas" fill="#3B82F6" />
                    <Line yAxisId="right" type="monotone" dataKey="visualizacoes" stroke="#10B981" strokeWidth={2} />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Vendas por Categoria</CardTitle>
                <CardDescription>Distribuição de receita</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  {categoryData.map((item, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: item.color }}
                        />
                        <span>{item.name}</span>
                      </div>
                      <span className="font-medium">R$ {(item.vendas / 1000).toFixed(0)}k</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="products" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Top Products */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                  <span>Produtos Mais Vendidos</span>
                </CardTitle>
                <CardDescription>Top 5 produtos por receita</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {topProductsData.map((product, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                          <span className="text-green-700 font-bold text-sm">#{index + 1}</span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{product.name}</p>
                          <div className="flex items-center space-x-4 text-xs text-gray-600">
                            <span>{product.vendas} vendas</span>
                            <span>{product.visualizacoes} views</span>
                            <span>{product.conversao}% conversão</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-green-700">R$ {(product.receita / 1000).toFixed(0)}k</p>
                        <p className="text-xs text-gray-600">Lucro: R$ {(product.lucro / 1000).toFixed(0)}k</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Worst Products */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingDown className="h-5 w-5 text-red-600" />
                  <span>Produtos com Baixo Desempenho</span>
                </CardTitle>
                <CardDescription>Produtos que precisam de atenção</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {worstProductsData.map((product, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                          <TrendingDown className="h-4 w-4 text-red-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{product.name}</p>
                          <div className="flex items-center space-x-4 text-xs text-gray-600">
                            <span>{product.vendas} vendas</span>
                            <span>{product.visualizacoes} views</span>
                            <span>{product.conversao}% conversão</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-red-700">R$ {product.receita.toLocaleString('pt-BR')}</p>
                        <p className="text-xs text-gray-600">Lucro: R$ {product.lucro}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="conversion" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Funil de Conversão</CardTitle>
              <CardDescription>Acompanhe o comportamento dos usuários no processo de compra</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {conversionFunnelData.map((step, index) => (
                  <div key={index} className="relative">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">{step.step}</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-gray-600">{step.value.toLocaleString()}</span>
                        <Badge variant="outline">{step.percentage.toFixed(1)}%</Badge>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-300"
                        style={{ width: `${step.percentage}%` }}
                      />
                    </div>
                    {index < conversionFunnelData.length - 1 && (
                      <div className="flex justify-center my-2">
                        <div className="w-px h-4 bg-gray-300" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="revenue" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Receita por Fonte</CardTitle>
                <CardDescription>Como seus clientes chegam até você</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {revenueBySource.map((source, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium">{source.source}</span>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm">R$ {(source.revenue / 1000).toFixed(0)}k</span>
                          <Badge variant="outline">{source.percentage}%</Badge>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-green-500 to-blue-600 h-2 rounded-full"
                          style={{ width: `${source.percentage}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Resumo Financeiro</CardTitle>
                <CardDescription>Análise de custos e lucro</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <DollarSign className="h-6 w-6 text-green-600 mx-auto mb-2" />
                      <p className="text-2xl font-bold text-green-900">R$ 935k</p>
                      <p className="text-sm text-green-700">Receita Bruta</p>
                    </div>
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <Package className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                      <p className="text-2xl font-bold text-blue-900">R$ 650k</p>
                      <p className="text-sm text-blue-700">Custo dos Produtos</p>
                    </div>
                  </div>
                  
                  <div className="text-center p-6 bg-gradient-to-br from-purple-50 to-blue-50 rounded-lg">
                    <TrendingUp className="h-8 w-8 text-purple-600 mx-auto mb-3" />
                    <p className="text-3xl font-bold text-purple-900">R$ 285k</p>
                    <p className="text-sm text-purple-700 mb-2">Lucro Líquido</p>
                    <Badge className="bg-purple-100 text-purple-800">30.5% margem</Badge>
                  </div>

                  <div className="text-xs text-gray-500 text-center">
                    * Não inclui custos operacionais e impostos
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
