
import React, { useState, useEffect, useCallback } from 'react';
import { CATEGORIES, INITIAL_PRODUCTS, DEFAULT_AFFILIATE_ID } from './constants';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import { getSmartProducts } from './services/geminiService';

const App: React.FC = () => {
  const [affiliateId, setAffiliateId] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const urlId = params.get('id');
    if (urlId) return urlId;
    return localStorage.getItem('shope_id') || DEFAULT_AFFILIATE_ID;
  });
  
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [footerClicks, setFooterClicks] = useState(0);
  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [category, setCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [showExportGuide, setShowExportGuide] = useState(false);

  useEffect(() => {
    if (affiliateId !== DEFAULT_AFFILIATE_ID) {
      localStorage.setItem('shope_id', affiliateId);
    }
  }, [affiliateId]);

  const fetchProducts = async (q: string, p: number, append: boolean = false) => {
    if (!process.env.API_KEY) return;
    
    if (append) setLoadingMore(true);
    else setLoading(true);

    try {
      const searchQuery = q || "melhores achadinhos shopee brasil 2025 ofertas";
      const results = await getSmartProducts(searchQuery, p);
      
      if (results.length > 0) {
        setProducts(prev => append ? [...prev, ...results] : results);
      } else if (!append) {
        setProducts(INITIAL_PRODUCTS);
      }
    } catch (e) {
      console.error(e);
      if (!append) setProducts(INITIAL_PRODUCTS);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  };

  useEffect(() => {
    fetchProducts("", 1);
  }, []);

  const handleSearch = useCallback((q: string) => {
    setSearch(q);
    setPage(1);
    fetchProducts(q, 1);
  }, []);

  const loadMore = () => {
    const nextPage = page + 1;
    setPage(nextPage);
    const q = search || CATEGORIES.find(c => c.id === category)?.name || "";
    fetchProducts(q, nextPage, true);
  };

  const handleFooterClick = () => {
    const newClicks = footerClicks + 1;
    if (newClicks >= 5) {
      setIsAdminMode(true);
      setFooterClicks(0);
      alert("🔒 Modo Editor Ativado! Agora você pode configurar seu ID de afiliado e gerar seu link da Bio.");
    } else {
      setFooterClicks(newClicks);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f5f5f5]">
      {isAdminMode && (
        <div className="fixed bottom-6 right-6 z-[100] md:bottom-8 md:right-8">
           <button 
            onClick={() => setShowExportGuide(true)}
            className="bg-[#2b6cb0] text-white px-6 py-4 rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-3 font-bold uppercase text-[11px] tracking-widest border-2 border-white/20"
          >
            <i className="fas fa-share-nodes"></i>
            <span>Gerar Link da Bio</span>
          </button>
        </div>
      )}

      <Header 
        affiliateId={affiliateId} 
        onSetId={setAffiliateId} 
        onSearch={handleSearch}
        isAdminMode={isAdminMode}
      />

      {showExportGuide && (
        <div className="fixed inset-0 bg-black/80 z-[200] flex items-center justify-center p-4 backdrop-blur-md">
          <div className="bg-white rounded-[2rem] max-w-md w-full p-10 shadow-2xl relative animate-in fade-in zoom-in duration-300">
            <button onClick={() => setShowExportGuide(false)} className="absolute top-8 right-8 text-gray-400 hover:text-black transition-colors">
              <i className="fas fa-times text-xl"></i>
            </button>
            <div className="text-center mb-8">
              <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
                <i className="fas fa-link"></i>
              </div>
              <h2 className="text-2xl font-black uppercase italic text-gray-900">Seu Link da Bio</h2>
              <p className="text-gray-500 text-sm mt-2">Copie e use no seu Instagram/TikTok para ganhar comissões!</p>
            </div>
            
            <div className="space-y-6">
              <div className="bg-gray-50 p-4 rounded-2xl border-2 border-dashed border-gray-200 break-all font-mono text-[11px] text-gray-600 text-center">
                {window.location.origin}{window.location.pathname}?id={affiliateId}
              </div>
              
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(`${window.location.origin}${window.location.pathname}?id=${affiliateId}`);
                  alert("Link copiado com sucesso!");
                }}
                className="w-full bg-[#ee4d2d] text-white py-4 rounded-2xl font-black uppercase text-xs tracking-[0.2em] shadow-lg shadow-orange-200 hover:-translate-y-1 transition-all"
              >
                Copiar Agora
              </button>
              
              <button 
                onClick={() => setIsAdminMode(false)} 
                className="w-full text-gray-400 text-[10px] uppercase font-bold tracking-widest hover:text-gray-600"
              >
                Sair do Modo Editor
              </button>
            </div>
          </div>
        </div>
      )}

      <nav className="bg-white border-b sticky top-[72px] md:top-[80px] z-30 overflow-x-auto no-scrollbar shadow-sm">
        <div className="max-w-7xl mx-auto flex">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => { setCategory(cat.id); handleSearch(cat.id === 'all' ? '' : cat.name); }}
              className={`px-6 py-5 flex items-center gap-2 border-b-2 transition-all whitespace-nowrap ${
                category === cat.id ? 'border-[#ee4d2d] text-[#ee4d2d]' : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <i className={`fas ${cat.icon} text-[10px]`}></i>
              <span className="text-[11px] font-black uppercase tracking-widest">{cat.name}</span>
            </button>
          ))}
        </div>
      </nav>

      <main className="max-w-7xl mx-auto w-full p-4 md:p-8 flex-grow">
        <div className="mb-8 md:mb-12 rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-[#ee4d2d] via-[#f53d2d] to-[#ff7337] text-white p-10 md:p-20 relative shadow-2xl group">
           <div className="z-10 relative">
              <span className="inline-block bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.3em] mb-6">Coleção 2025</span>
              <h2 className="text-5xl md:text-8xl font-black italic uppercase leading-tight tracking-tighter">
                Achadinhos<br/>
                <span className="text-yellow-300 drop-shadow-lg">Shopee</span>
              </h2>
              <p className="text-sm md:text-xl opacity-90 font-medium italic mt-6 max-w-xl leading-relaxed">
                As melhores ofertas e os produtos mais vendidos da Shopee Brasil, selecionados diariamente com inteligência artificial.
              </p>
           </div>
           {/* Decorative elements */}
           <div className="absolute top-[-10%] right-[-5%] w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
           <div className="absolute bottom-[-20%] left-[10%] w-96 h-96 bg-orange-400/20 rounded-full blur-3xl"></div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6">
          {loading ? (
            [...Array(12)].map((_, i) => (
              <div key={i} className="animate-pulse bg-white aspect-[2/3.2] rounded-xl border border-gray-100 p-4">
                <div className="bg-gray-100 aspect-square rounded-lg mb-4"></div>
                <div className="bg-gray-100 h-3 w-full rounded-full mb-2"></div>
                <div className="bg-gray-100 h-3 w-2/3 rounded-full mb-6"></div>
                <div className="bg-gray-100 h-6 w-1/2 rounded-full"></div>
              </div>
            ))
          ) : (
            products.map((p, idx) => (
              <ProductCard key={`${p.id}-${idx}`} product={p} affiliateId={affiliateId} />
            ))
          )}
        </div>

        <div className="mt-16 mb-24 flex flex-col items-center">
          <button 
            onClick={loadMore}
            disabled={loadingMore}
            className="group bg-white text-[#ee4d2d] border-2 border-[#ee4d2d] hover:bg-[#ee4d2d] hover:text-white px-16 py-5 rounded-full font-black shadow-xl hover:shadow-orange-200 hover:-translate-y-1 active:scale-95 transition-all disabled:opacity-50 uppercase text-[12px] tracking-[0.2em] flex items-center gap-4"
          >
            {loadingMore ? (
              <><i className="fas fa-circle-notch animate-spin"></i> Atualizando...</>
            ) : (
              <>Explorar Mais Ofertas <i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i></>
            )}
          </button>
          <p className="mt-6 text-gray-400 text-[10px] font-bold uppercase tracking-widest">Atualizado há poucos minutos</p>
        </div>
      </main>

      <footer 
        onClick={handleFooterClick}
        className="bg-white border-t border-gray-100 py-12 text-center cursor-pointer select-none transition-colors hover:bg-gray-50"
      >
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-center gap-2 mb-6 opacity-40 grayscale group-hover:grayscale-0 transition-all">
             <div className="bg-gray-400 text-white w-6 h-6 rounded flex items-center justify-center text-[10px] font-black">S</div>
             <span className="font-black italic uppercase tracking-tighter text-gray-500">ShopeeHub</span>
          </div>
          <p className="text-[10px] uppercase font-black tracking-[0.3em] text-gray-400 italic">
            Achadinhos Shopee &copy; 2025 • Todos os Direitos Reservados
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
