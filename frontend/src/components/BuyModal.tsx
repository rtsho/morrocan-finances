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