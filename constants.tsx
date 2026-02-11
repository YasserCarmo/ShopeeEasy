export const DEFAULT_AFFILIATE_ID = "CRIAR_CONTA_AFILIADO";

export const CATEGORIES = [
  { id: 'all', name: 'Ofertas do Dia', icon: 'fa-fire' },
  { id: 'electronics', name: 'Eletrônicos', icon: 'fa-laptop' },
  { id: 'fashion', name: 'Moda', icon: 'fa-shirt' },
  { id: 'home', name: 'Casa', icon: 'fa-kitchen-set' },
  { id: 'beauty', name: 'Beleza', icon: 'fa-sparkles' }
];

export const INITIAL_PRODUCTS = [
  { id: 'p1', name: 'Fone Bluetooth Pro 5 - Versão 2025', price: 39.90, oldPrice: 120.00, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop', category: 'electronics', rating: 4.9, sales: 45000, url: 'https://shopee.com.br/' },
  { id: 'p2', name: 'Smartwatch Ultra Series 9 Titanium', price: 129.90, oldPrice: 380.00, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop', category: 'electronics', rating: 4.8, sales: 15200, url: 'https://shopee.com.br/' },
  { id: 'p3', name: 'Mini Projetor Portátil Cinema HD', price: 249.00, oldPrice: 599.00, image: 'https://images.unsplash.com/photo-1535016120720-40c646bebbbb?w=400&h=400&fit=crop', category: 'electronics', rating: 4.7, sales: 8900, url: 'https://shopee.com.br/' },
  { id: 'p4', name: 'Kit 10 Pares Meias Algodão Premium', price: 29.90, oldPrice: 59.90, image: 'https://loremflickr.com/400/400/socks?lock=4', category: 'fashion', rating: 4.9, sales: 120000, url: 'https://shopee.com.br/' },
  { id: 'p5', name: 'Umidificador de Ar LED RGB', price: 45.00, oldPrice: 89.00, image: 'https://loremflickr.com/400/400/humidifier?lock=5', category: 'home', rating: 4.6, sales: 25000, url: 'https://shopee.com.br/' },
  { id: 'p6', name: 'Câmera de Segurança Wifi 360', price: 89.90, oldPrice: 199.00, image: 'https://loremflickr.com/400/400/security,camera?lock=6', category: 'electronics', rating: 4.8, sales: 18000, url: 'https://shopee.com.br/' },
  { id: 'p7', name: 'Garrafa Térmica Digital Sensor', price: 34.50, oldPrice: 75.00, image: 'https://loremflickr.com/400/400/bottle?lock=7', category: 'home', rating: 4.7, sales: 32000, url: 'https://shopee.com.br/' },
  { id: 'p8', name: 'Kit Maquiagem Profissional 24 Peças', price: 159.00, oldPrice: 299.00, image: 'https://loremflickr.com/400/400/makeup?lock=8', category: 'beauty', rating: 4.9, sales: 5400, url: 'https://shopee.com.br/' },
  { id: 'p9', name: 'Suporte Articulado de Celular', price: 19.90, oldPrice: 45.00, image: 'https://loremflickr.com/400/400/phonestand?lock=9', category: 'electronics', rating: 4.8, sales: 88000, url: 'https://shopee.com.br/' },
  { id: 'p10', name: 'Robô Aspirador Inteligente', price: 189.00, oldPrice: 450.00, image: 'https://loremflickr.com/400/400/vacuum?lock=10', category: 'home', rating: 4.5, sales: 12000, url: 'https://shopee.com.br/' },
  { id: 'p11', name: 'Mochila Impermeável Reforçada', price: 79.90, oldPrice: 159.00, image: 'https://loremflickr.com/400/400/backpack?lock=11', category: 'fashion', rating: 4.7, sales: 21000, url: 'https://shopee.com.br/' },
  { id: 'p12', name: 'Mini Processador Alimentos USB', price: 25.00, oldPrice: 65.00, image: 'https://loremflickr.com/400/400/processor?lock=12', category: 'home', rating: 4.6, sales: 95000, url: 'https://shopee.com.br/' },
  { id: 'p13', name: 'Organizador de Sapatos Closet', price: 42.00, oldPrice: 88.00, image: 'https://loremflickr.com/400/400/closet?lock=13', category: 'home', rating: 4.8, sales: 15000, url: 'https://shopee.com.br/' },
  { id: 'p14', name: 'Lâmpada LED com Sensor Movimento', price: 15.90, oldPrice: 35.00, image: 'https://loremflickr.com/400/400/lamp?lock=14', category: 'home', rating: 4.9, sales: 67000, url: 'https://shopee.com.br/' },
  { id: 'p15', name: 'Fone Gamer com LED RGB e Mic', price: 89.00, oldPrice: 180.00, image: 'https://loremflickr.com/400/400/headset?lock=15', category: 'electronics', rating: 4.7, sales: 9200, url: 'https://shopee.com.br/' },
  { id: 'p16', name: 'Bolsa Feminina Transversal Casual', price: 49.90, oldPrice: 110.00, image: 'https://loremflickr.com/400/400/handbag?lock=16', category: 'fashion', rating: 4.6, sales: 14000, url: 'https://shopee.com.br/' },
  { id: 'p17', name: 'Rolo de Treino Abdominal Fitness', price: 34.90, oldPrice: 70.00, image: 'https://loremflickr.com/400/400/fitness?lock=17', category: 'home', rating: 4.8, sales: 28000, url: 'https://shopee.com.br/' },
  { id: 'p18', name: 'Kit Pincéis Maquiagem 12 unid', price: 29.00, oldPrice: 60.00, image: 'https://loremflickr.com/400/400/brushes?lock=18', category: 'beauty', rating: 4.9, sales: 41000, url: 'https://shopee.com.br/' },
  { id: 'p19', name: 'Tapete Culinário de Silicone', price: 19.90, oldPrice: 39.00, image: 'https://loremflickr.com/400/400/kitchen?lock=19', category: 'home', rating: 4.7, sales: 53000, url: 'https://shopee.com.br/' },
  { id: 'p20', name: 'Case Transparente iPhone Todas', price: 9.90, oldPrice: 25.00, image: 'https://loremflickr.com/400/400/phonecase?lock=20', category: 'electronics', rating: 4.9, sales: 250000, url: 'https://shopee.com.br/' },
  { id: 'p21', name: 'Kit Organizador de Cabos Velcro', price: 12.00, oldPrice: 25.00, image: 'https://loremflickr.com/400/400/cables?lock=21', category: 'electronics', rating: 4.8, sales: 12000, url: 'https://shopee.com.br/' },
  { id: 'p22', name: 'Espelho de Maquiagem com LED', price: 54.90, oldPrice: 110.00, image: 'https://loremflickr.com/400/400/mirror?lock=22', category: 'beauty', rating: 4.7, sales: 8400, url: 'https://shopee.com.br/' },
  { id: 'p23', name: 'Teclado Mecânico RGB Compacto', price: 149.00, oldPrice: 299.00, image: 'https://loremflickr.com/400/400/keyboard?lock=23', category: 'electronics', rating: 4.9, sales: 3200, url: 'https://shopee.com.br/' },
  { id: 'p24', name: 'Ring Light Profissional 26cm', price: 45.00, oldPrice: 99.00, image: 'https://loremflickr.com/400/400/ringlight?lock=24', category: 'electronics', rating: 4.6, sales: 21000, url: 'https://shopee.com.br/' },
  { id: 'p25', name: 'Kit 4 Toalhas Banho Premium', price: 89.90, oldPrice: 180.00, image: 'https://loremflickr.com/400/400/towel?lock=25', category: 'home', rating: 4.8, sales: 6500, url: 'https://shopee.com.br/' },
  { id: 'p26', name: 'Massageador Facial de Quartzo', price: 19.90, oldPrice: 45.00, image: 'https://loremflickr.com/400/400/quartz?lock=26', category: 'beauty', rating: 4.7, sales: 14200, url: 'https://shopee.com.br/' },
  { id: 'p27', name: 'Mini Liquidificador Portátil USB', price: 39.00, oldPrice: 85.00, image: 'https://loremflickr.com/400/400/blender?lock=27', category: 'home', rating: 4.5, sales: 38000, url: 'https://shopee.com.br/' },
  { id: 'p28', name: 'Fita LED RGB 5 Metros com Controle', price: 29.90, oldPrice: 65.00, image: 'https://loremflickr.com/400/400/ledstrip?lock=28', category: 'home', rating: 4.8, sales: 55000, url: 'https://shopee.com.br/' },
  { id: 'p29', name: 'Mouse Gamer 3200 DPI Óptico', price: 35.00, oldPrice: 79.00, image: 'https://loremflickr.com/400/400/mouse?lock=29', category: 'electronics', rating: 4.7, sales: 18000, url: 'https://shopee.com.br/' },
  { id: 'p30', name: 'Almofada Ortopédica para Cadeira', price: 59.00, oldPrice: 130.00, image: 'https://loremflickr.com/400/400/cushion?lock=30', category: 'home', rating: 4.6, sales: 4300, url: 'https://shopee.com.br/' }
];