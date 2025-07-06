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