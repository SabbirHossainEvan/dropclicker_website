import { Store, ShoppingBag } from 'lucide-react';

export default function ShopifyEmptyState({ onConnect }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center max-w-md mx-auto">
      <div className="w-32 h-32 bg-blue-50 rounded-full flex items-center justify-center mb-8">
        <Store size={64} strokeWidth={1.2} className="text-blue-500" />
      </div>
      <h2 className="text-2xl font-black text-gray-900 mb-3">No Shopify Store Connected</h2>
      <p className="text-sm text-gray-400 leading-relaxed mb-10">
        Connect your Shopify store to start pushing products and syncing orders across your dashboard.
      </p>
      <button 
        onClick={onConnect}
        className="bg-blue-600 text-white font-black px-8 py-4 rounded-2xl flex items-center gap-3 shadow-xl shadow-blue-100 hover:bg-blue-700 transition-all active:scale-95"
      >
        <ShoppingBag size={20} />
        Connect Shopify
      </button>
    </div>
  );
}