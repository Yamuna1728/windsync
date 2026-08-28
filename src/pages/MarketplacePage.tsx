import React from 'react';
import { ShoppingBag, Star, CheckCircle2, ShoppingCart, Shield, Truck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { marketplaceProducts } from '../data/mockData';

export const MarketplacePage: React.FC = () => {
  const { addToCart } = useApp();

  return (
    <div className="space-y-6 pb-12">
      
      {/* Header Banner */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <ShoppingBag className="w-5 h-5 text-[#0A84FF]" />
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">
              WindSync Official Hardware & AMC Marketplace
            </h1>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Buy Tulip VAWT kits, LiFePO4 packs, ESP32 IoT gateways & book AMC maintenance across South & West India
          </p>
        </div>

        <div className="px-4 py-2 bg-emerald-50 dark:bg-emerald-950/60 rounded-xl border border-emerald-200 dark:border-emerald-800 text-xs text-emerald-700 dark:text-emerald-300 font-bold flex items-center space-x-2">
          <Truck className="w-4 h-4" />
          <span>Pan-India MSME Delivery & Turnkey Installation</span>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {marketplaceProducts.map((p) => (
          <div
            key={p.id}
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div className="relative h-48 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
                <span className="absolute top-3 right-3 px-2.5 py-1 text-[10px] font-bold rounded-full bg-slate-900/80 text-white backdrop-blur-md">
                  {p.category}
                </span>
              </div>

              <div className="p-5 space-y-3">
                <div className="flex items-center space-x-1 text-amber-500 text-xs font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-500" />
                  <span>{p.rating}</span>
                  <span className="text-slate-400 font-normal">({p.reviewsCount} reviews)</span>
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white leading-tight">
                  {p.name}
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                  {p.description}
                </p>

                <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-1 text-xs">
                  {Object.entries(p.specs).slice(0, 3).map(([k, v]) => (
                    <div key={k} className="flex justify-between text-[11px]">
                      <span className="text-slate-500">{k}:</span>
                      <span className="font-semibold text-slate-800 dark:text-slate-200">{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-5 pt-0 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
              <div>
                <span className="text-[10px] text-slate-400 block font-semibold">Price (Incl GST)</span>
                <span className="text-lg font-black text-[#0A84FF]">
                  ₹{p.priceInr.toLocaleString('en-IN')}
                </span>
              </div>

              <button
                onClick={() => addToCart(p.name)}
                className="px-4 py-2 rounded-xl bg-[#0A84FF] hover:bg-blue-600 text-white font-bold text-xs shadow-sm transition-all flex items-center space-x-1.5"
              >
                <ShoppingCart className="w-3.5 h-3.5" />
                <span>Order Now</span>
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
