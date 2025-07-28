import React, { useState } from 'react';
import { Asset } from '../types';
import { X, Send, Trash2, Edit3 } from 'lucide-react';
import { commentService } from '../lib/commentService';
import { TickerComment } from '../types';
import { useAuth } from '../contexts/AuthContext';

interface DiscussModalProps {
  asset: Asset;
  onClose: () => void;
}

const DiscussModal: React.FC<DiscussModalProps> = ({ asset, onClose }) => {
  const { user } = useAuth();
  const [comments, setComments] = useState<TickerComment[]>([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState('');

  // Load comments when modal opens
  React.useEffect(() => {
    loadComments();
    
    // Subscribe to real-time updates
    const unsubscribe = commentService.subscribeToComments(asset.symbol, (updatedComments) => {
      setComments(updatedComments);
    });

    return unsubscribe;
  }, [asset.symbol]);

  const loadComments = async () => {
    try {
      setLoading(true);
      const fetchedComments = await commentService.getCommentsByTicker(asset.symbol);
      setComments(fetchedComments);
    } catch (error) {
      console.error('Failed to load comments:', error);
    } finally {
      setLoading(false);
    }
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    
    try {
      setSubmitting(true);
      const newCommentData = await commentService.addComment(asset.symbol, newComment);
      setComments(prevComments => [newCommentData, ...prevComments]);
      setNewComment('');
    } catch (error) {
      console.error('Failed to add comment:', error);
      alert('Erreur lors de l\'ajout du commentaire');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (comment: TickerComment) => {
    setEditingId(comment.id);
    setEditContent(comment.content);
  };

  const handleSaveEdit = async (commentId: string) => {
    if (!editContent.trim()) return;
    
    try {
      await commentService.updateComment(commentId, editContent);
      setEditingId(null);
      setEditContent('');
      // Comments will be updated via real-time subscription
    } catch (error) {
      console.error('Failed to update comment:', error);
      alert('Erreur lors de la modification du commentaire');
    }
  };

  const handleDelete = async (commentId: string) => {
    if (!confirm('Êtes-vous sûr de vouloir supprimer ce commentaire ?')) return;
    
    try {
      await commentService.deleteComment(commentId);
      // Comments will be updated via real-time subscription
    } catch (error) {
      console.error('Failed to delete comment:', error);
      alert('Erreur lors de la suppression du commentaire');
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('fr-FR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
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
        
        <div className="flex-1 overflow-y-auto mb-4 space-y-4 max-h-96">
          {loading ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
            </div>
          ) : comments.length === 0 ? (
            <div className="text-center py-8 text-neutral-500">
              Soyez le premier à commenter sur {asset.symbol}
            </div>
          ) : (
            comments.map(comment => (
              <div key={comment.id} className="bg-white rounded-xl p-4 shadow-sm">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-neutral-900">
                      {comment.user_profiles.display_name || comment.user_profiles.email.split('@')[0]}
                    </span>
                    {comment.user_id === user?.id && (
                      <span className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded-full">
                        Vous
                      </span>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs text-neutral-500">
                      {formatDate(comment.created_at)}
                      {comment.updated_at !== comment.created_at && (
                        <span className="ml-1">(modifié)</span>
                      )}
                    </span>
                    {comment.user_id === user?.id && (
                      <div className="flex space-x-1">
                        <button
                          onClick={() => handleEdit(comment)}
                          className="p-1 text-neutral-400 hover:text-primary-600 transition-colors"
                        >
                          <Edit3 className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => handleDelete(comment.id)}
                          className="p-1 text-neutral-400 hover:text-danger-600 transition-colors"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                {editingId === comment.id ? (
                  <div className="space-y-2">
                    <textarea
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none"
                      rows={3}
                      maxLength={2000}
                    />
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleSaveEdit(comment.id)}
                        className="px-3 py-1 bg-primary-500 text-white rounded text-sm hover:bg-primary-600"
                      >
                        Sauvegarder
                      </button>
                      <button
                        onClick={() => {
                          setEditingId(null);
                          setEditContent('');
                        }}
                        className="px-3 py-1 bg-neutral-300 text-neutral-700 rounded text-sm hover:bg-neutral-400"
                      >
                        Annuler
                      </button>
                    </div>
                  </div>
                ) : (
                  <p className="text-neutral-700 whitespace-pre-wrap">{comment.content}</p>
                )}
              </div>
            ))
          )}
        </div>
        
        {user ? (
          <form onSubmit={handleSubmit} className="space-y-2">
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Ajouter un commentaire..."
              className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none"
              rows={3}
              maxLength={2000}
            />
            <div className="flex justify-between items-center">
              <span className="text-xs text-neutral-500">
                {newComment.length}/2000 caractères
              </span>
              <button
                type="submit"
                disabled={!newComment.trim() || submitting}
                className="flex items-center space-x-2 px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? 'Envoi...' : 'Envoyer'}</span>
              </button>
            </div>
          </form>
        ) : (
          <div className="text-center py-4 text-neutral-500">
            <p>Connectez-vous pour participer à la discussion</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DiscussModal;
