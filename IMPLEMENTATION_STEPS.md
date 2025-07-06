# Implementation Steps for Asset Card Buy & Discuss Features

This document provides the exact implementation steps needed to add the "Buy" and "Discuss" buttons to the asset cards in the InvestMaroc application.

## Step 1: Update AssetCard Component

File: `src/components/AssetCard.tsx`

Changes needed:
1. Import the MessageCircle icon from lucide-react
2. Add new props to the AssetCardProps interface:
   - `onDiscuss?: (asset: Asset) => void`
   - `showDiscussButton?: boolean`
3. Add the new Discuss button to the button group in the JSX

```tsx
// Import addition
import { Star, Plus, TrendingUp, TrendingDown, MessageCircle } from 'lucide-react';

// Interface update
interface AssetCardProps {
  asset: Asset;
  isInWatchlist?: boolean;
  onWatchlistToggle?: (asset: Asset) => void;
  onBuy?: (asset: Asset) => void;
  onDiscuss?: (asset: Asset) => void;  // New prop
  showBuyButton?: boolean;
  showDiscussButton?: boolean;  // New prop
}

// Component props update
const AssetCard: React.FC<AssetCardProps> = ({
  asset,
  isInWatchlist,
  onWatchlistToggle,
  onBuy,
  onDiscuss,  // New prop
  showBuyButton = false,
  showDiscussButton = false  // New prop with default
}) => {
  // ...existing code...

  // In the JSX, add the new Discuss button after the Buy button:
  <div className="flex items-center space-x-2 flex-shrink-0">
    {/* Existing Watchlist button */}
    {/* ... */}
    
    {/* Buy button */}
    {showBuyButton && onBuy && (
      <button
        onClick={() => onBuy(asset)}
        className="p-2 rounded-xl bg-secondary-500 border-2 border-secondary-500 text-white hover:bg-secondary-600 hover:border-secondary-600 transition-all duration-200 shadow-sm hover:shadow-md"
      >
        <Plus className="w-4 h-4" />
      </button>
    )}
    
    {/* New Discuss button */}
    {showDiscussButton && onDiscuss && (
      <button
        onClick={() => onDiscuss(asset)}
        className="p-2 rounded-xl bg-primary-50 border-2 border-primary-200 text-primary-600 hover:bg-primary-100 hover:border-primary-300 transition-all duration-200 shadow-sm hover:shadow-md"
      >
        <MessageCircle className="w-4 h-4" />
      </button>
    )}
  </div>
```

## Step 2: Create BuyModal Component

Create a new file: `src/components/BuyModal.tsx`

```tsx
import React, { useState } from 'react';
import { Asset } from '../types';
import { X } from 'lucide-react';

interface BuyModalProps {
  asset: Asset;
  onClose: () => void;
  onConfirm: (quantity: number, price: number) => void;
}

const BuyModal: React.FC<BuyModalProps> = ({ asset, onClose, onConfirm }) => {
  const [quantity, setQuantity] = useState(1);
  const [price, setPrice] = useState(asset.price);
  
  const totalCost = quantity * price;
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="glass-effect rounded-2xl shadow-xl border border-white/30 p-6 max-w-md w-full">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-neutral-900">Acheter {asset.symbol}</h2>
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-neutral-100"
          >
            <X className="w-5 h-5 text-neutral-600" />
          </button>
        </div>
        
        <div className="mb-4">
          <p className="text-sm text-neutral-700 mb-1">{asset.name}</p>
          <p className="text-2xl font-bold text-neutral-900">
            {asset.price.toFixed(2)} <span className="text-sm font-normal text-neutral-500">MAD</span>
          </p>
        </div>
        
        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">
              Quantité
            </label>
            <input
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 0))}
              className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">
              Prix d'achat (MAD)
            </label>
            <input
              type="number"
              min="0.01"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(Math.max(0.01, parseFloat(e.target.value) || 0))}
              className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>
        </div>
        
        <div className="bg-neutral-50 p-4 rounded-xl mb-6">
          <div className="flex justify-between mb-2">
            <span className="text-neutral-700">Coût total:</span>
            <span className="font-bold text-neutral-900">{totalCost.toFixed(2)} MAD</span>
          </div>
          <p className="text-xs text-neutral-500">
            Ceci est une simulation. Aucun achat réel ne sera effectué.
          </p>
        </div>
        
        <div className="flex space-x-4">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-2 border border-neutral-300 rounded-lg text-neutral-700 hover:bg-neutral-50"
          >
            Annuler
          </button>
          <button
            onClick={() => onConfirm(quantity, price)}
            className="flex-1 px-4 py-2 bg-secondary-500 text-white rounded-lg hover:bg-secondary-600"
          >
            Confirmer l'achat
          </button>
        </div>
      </div>
    </div>
  );
};

export default BuyModal;
```

## Step 3: Create DiscussModal Component

Create a new file: `src/components/DiscussModal.tsx`

```tsx
import React, { useState } from 'react';
import { Asset } from '../types';
import { X, Send } from 'lucide-react';

interface DiscussModalProps {
  asset: Asset;
  onClose: () => void;
}

// Mock data for discussions
const mockComments = [
  {
    id: '1',
    user: 'Karim',
    text: 'Je pense que cette action va monter dans les prochains jours.',
    timestamp: '2025-07-05T14:30:00Z'
  },
  {
    id: '2',
    user: 'Fatima',
    text: 'Les résultats trimestriels sont excellents!',
    timestamp: '2025-07-05T16:45:00Z'
  }
];

const DiscussModal: React.FC<DiscussModalProps> = ({ asset, onClose }) => {
  const [comments, setComments] = useState(mockComments);
  const [newComment, setNewComment] = useState('');
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    
    const comment = {
      id: Date.now().toString(),
      user: 'Vous',
      text: newComment,
      timestamp: new Date().toISOString()
    };
    
    setComments([...comments, comment]);
    setNewComment('');
  };
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="glass-effect rounded-2xl shadow-xl border border-white/30 p-6 max-w-2xl w-full max-h-[80vh] flex flex-col">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-neutral-900">Discussion: {asset.symbol}</h2>
            <p className="text-sm text-neutral-700">{asset.name}</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-neutral-100"
          >
            <X className="w-5 h-5 text-neutral-600" />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto mb-4 space-y-4">
          {comments.map(comment => (
            <div key={comment.id} className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex justify-between mb-2">
                <span className="font-semibold text-neutral-900">{comment.user}</span>
                <span className="text-xs text-neutral-500">
                  {new Date(comment.timestamp).toLocaleString('fr-FR')}
                </span>
              </div>
              <p className="text-neutral-700">{comment.text}</p>
            </div>
          ))}
          
          {comments.length === 0 && (
            <div className="text-center py-8 text-neutral-500">
              Soyez le premier à commenter sur {asset.symbol}
            </div>
          )}
        </div>
        
        <form onSubmit={handleSubmit} className="flex space-x-2">
          <input
            type="text"
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Ajouter un commentaire..."
            className="flex-1 px-4 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          />
          <button
            type="submit"
            className="p-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  );
};

export default DiscussModal;
```

## Step 4: Update Dashboard Page

File: `src/pages/Dashboard.tsx`

Changes needed:
1. Import the new components and icons
2. Add state for modals and selected asset
3. Add handlers for Buy and Discuss buttons
4. Update the AssetCard usage to include the new props
5. Add the modal components to the JSX

```tsx
// New imports
import { BarChart3, Coins, TrendingUp, Search, Sparkles, Filter, MessageCircle, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import BuyModal from '../components/BuyModal';
import DiscussModal from '../components/DiscussModal';

const Dashboard: React.FC = () => {
  // Existing state
  const [marketData, setMarketData] = useState<MarketData>(mockMarketData);
  const [assets, setAssets] = useState<Asset[]>(mockAssets);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  
  // New state and hooks
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [buyModalOpen, setBuyModalOpen] = useState(false);
  const [discussModalOpen, setDiscussModalOpen] = useState(false);
  
  // Handler for Buy button
  const handleBuy = (asset: Asset) => {
    if (!user) {
      // Redirect to auth if not logged in
      navigate('/auth');
      return;
    }
    
    // Open buy modal
    setSelectedAsset(asset);
    setBuyModalOpen(true);
  };
  
  // Handler for Discuss button
  const handleDiscuss = (asset: Asset) => {
    // Open discuss modal
    setSelectedAsset(asset);
    setDiscussModalOpen(true);
  };

  // In the Assets Grid section, update the AssetCard usage:
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {filteredAssets.map(asset => (
      <AssetCard 
        key={asset.id} 
        asset={asset}
        showBuyButton={true}
        showDiscussButton={true}
        onBuy={handleBuy}
        onDiscuss={handleDiscuss}
      />
    ))}
  </div>
  
  // Add the modals at the end of the return statement:
  {/* Buy Modal */}
  {buyModalOpen && selectedAsset && (
    <BuyModal 
      asset={selectedAsset}
      onClose={() => setBuyModalOpen(false)}
      onConfirm={(quantity, price) => {
        // For now, just close the modal
        console.log(`Buy ${quantity} of ${selectedAsset.symbol} at ${price} MAD`);
        setBuyModalOpen(false);
      }}
    />
  )}
  
  {/* Discuss Modal */}
  {discussModalOpen && selectedAsset && (
    <DiscussModal 
      asset={selectedAsset}
      onClose={() => setDiscussModalOpen(false)}
    />
  )}
```

## Next Steps

After implementing these UI changes, we'll need to switch to Code mode to actually implement the changes. The backend integration will be handled in a future phase.