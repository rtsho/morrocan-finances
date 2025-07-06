# Technical Plan: Asset Card Buy & Discuss Features

## Overview

This document outlines the technical implementation plan for adding "Buy" and "Discuss" buttons to the asset cards in the "Valeurs Mobilières" section of the InvestMaroc application.

## 1. AssetCard Component Modifications

### Current State

The `AssetCard` component already has support for a "Buy" button through:
- `onBuy` prop (callback function)
- `showBuyButton` prop (boolean flag)

However, the "Discuss" functionality is entirely new and needs to be added.

### Proposed Changes

```tsx
// Updated AssetCardProps interface
interface AssetCardProps {
  asset: Asset;
  isInWatchlist?: boolean;
  onWatchlistToggle?: (asset: Asset) => void;
  onBuy?: (asset: Asset) => void;
  onDiscuss?: (asset: Asset) => void;  // New prop
  showBuyButton?: boolean;
  showDiscussButton?: boolean;  // New prop
}
```

### UI Implementation

The buttons should be added to the existing button group in the top-right corner of the card. We'll modify the JSX as follows:

```tsx
<div className="flex items-center space-x-2 flex-shrink-0">
  {/* Existing Watchlist button */}
  {onWatchlistToggle && (
    <button
      onClick={() => onWatchlistToggle(asset)}
      className={`p-2 rounded-xl border-2 transition-all duration-200 shadow-sm hover:shadow-md ${
        isInWatchlist
          ? 'bg-accent-500 border-accent-500 text-white hover:bg-accent-600'
          : 'bg-white border-neutral-200 text-neutral-400 hover:text-accent-500 hover:border-accent-400 hover:bg-accent-50'
      }`}
    >
      <Star className={`w-4 h-4 ${isInWatchlist ? 'fill-current' : ''}`} />
    </button>
  )}
  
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

## 2. Dashboard Page Integration

The Dashboard page will need to be updated to pass the new props to the AssetCard components:

```tsx
// In Dashboard.tsx
import { MessageCircle, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const Dashboard: React.FC = () => {
  // Existing state and hooks
  const { user } = useAuth();
  const navigate = useNavigate();
  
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
    // Open discuss modal or navigate to discussion page
    setSelectedAsset(asset);
    setDiscussModalOpen(true);
  };
  
  // New state for modals
  const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
  const [buyModalOpen, setBuyModalOpen] = useState(false);
  const [discussModalOpen, setDiscussModalOpen] = useState(false);
  
  // In the render section, update the AssetCard usage:
  return (
    <div className="space-y-20 animate-fade-in">
      {/* ... existing code ... */}
      
      {/* Assets Grid */}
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
      
      {/* Buy Modal */}
      {buyModalOpen && selectedAsset && (
        <BuyModal 
          asset={selectedAsset}
          onClose={() => setBuyModalOpen(false)}
          onConfirm={(quantity, price) => {
            // Handle buy confirmation
            // Add to portfolio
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
    </div>
  );
};
```

## 3. New Modal Components

### BuyModal Component

Create a new component for the buy functionality:

```tsx
// src/components/BuyModal.tsx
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

### DiscussModal Component

Create a new component for the discuss functionality:

```tsx
// src/components/DiscussModal.tsx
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

## 4. Backend Considerations

### Portfolio Management

For the Buy functionality to be fully implemented, we'll need to:

1. Create a new table in Supabase for portfolio holdings:
   ```sql
   CREATE TABLE portfolio_holdings (
     id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
     user_id UUID REFERENCES auth.users NOT NULL,
     asset_id TEXT NOT NULL,
     quantity NUMERIC NOT NULL,
     purchase_price NUMERIC NOT NULL,
     purchase_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );
   
   -- Add RLS policies
   CREATE POLICY "Users can view their own holdings"
     ON portfolio_holdings
     FOR SELECT
     USING (auth.uid() = user_id);
   
   CREATE POLICY "Users can insert their own holdings"
     ON portfolio_holdings
     FOR INSERT
     WITH CHECK (auth.uid() = user_id);
   ```

2. Create a service function to add holdings:
   ```typescript
   // src/lib/portfolioService.ts
   import { supabase } from './supabase';
   import { Asset, PortfolioHolding } from '../types';
   
   export const addToPortfolio = async (
     asset: Asset,
     quantity: number,
     purchasePrice: number
   ): Promise<PortfolioHolding | null> => {
     const { data, error } = await supabase
       .from('portfolio_holdings')
       .insert({
         asset_id: asset.id,
         quantity,
         purchase_price: purchasePrice
       })
       .select('*')
       .single();
     
     if (error) {
       console.error('Error adding to portfolio:', error);
       return null;
     }
     
     return {
       ...data,
       asset
     } as PortfolioHolding;
   };
   ```

### Discussion System

For the Discuss functionality, we'll need:

1. Create a new table in Supabase for comments:
   ```sql
   CREATE TABLE asset_comments (
     id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
     user_id UUID REFERENCES auth.users NOT NULL,
     asset_id TEXT NOT NULL,
     comment TEXT NOT NULL,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );
   
   -- Add RLS policies
   CREATE POLICY "Anyone can view comments"
     ON asset_comments
     FOR SELECT
     USING (true);
   
   CREATE POLICY "Authenticated users can add comments"
     ON asset_comments
     FOR INSERT
     WITH CHECK (auth.uid() = user_id);
   ```

2. Create service functions for comments:
   ```typescript
   // src/lib/discussionService.ts
   import { supabase } from './supabase';
   
   export const getComments = async (assetId: string) => {
     const { data, error } = await supabase
       .from('asset_comments')
       .select(`
         id,
         comment,
         created_at,
         user_id,
         profiles:user_id (
           username,
           avatar_url
         )
       `)
       .eq('asset_id', assetId)
       .order('created_at', { ascending: false });
     
     if (error) {
       console.error('Error fetching comments:', error);
       return [];
     }
     
     return data;
   };
   
   export const addComment = async (assetId: string, comment: string) => {
     const { data, error } = await supabase
       .from('asset_comments')
       .insert({
         asset_id: assetId,
         comment
       })
       .select()
       .single();
     
     if (error) {
       console.error('Error adding comment:', error);
       return null;
     }
     
     return data;
   };
   ```

## 5. Implementation Plan

### Phase 1: UI Components
1. Update the AssetCard component with the new props and UI
2. Create the BuyModal component
3. Create the DiscussModal component
4. Update the Dashboard page to use the new components

### Phase 2: Backend Integration
1. Set up the portfolio_holdings table in Supabase
2. Implement the portfolio service functions
3. Set up the asset_comments table in Supabase
4. Implement the discussion service functions

### Phase 3: Testing & Refinement
1. Test the buy flow with mock data
2. Test the discussion system with mock data
3. Integrate with real backend once available
4. Add loading states and error handling

## 6. Future Enhancements

- **Real-time updates**: Use Supabase's real-time subscriptions to update comments as they are added
- **Rich text formatting**: Allow markdown or basic formatting in comments
- **Comment reactions**: Allow users to like or react to comments
- **Notifications**: Notify users when someone replies to their comments
- **Advanced filtering**: Filter discussions by date, popularity, etc.
- **Portfolio performance tracking**: Track the performance of purchased assets over time