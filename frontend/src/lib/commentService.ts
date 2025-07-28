import { supabase } from './supabase';
import { TickerComment } from '../types';

export const commentService = {
  // Get all comments for a specific ticker
  async getCommentsByTicker(tickerSymbol: string): Promise<TickerComment[]> {
    try {
      const { data, error } = await supabase
        .from('ticker_comments')
        .select(`
          *,
          user_profile:user_profiles(*)
        `)
        .eq('ticker_symbol', tickerSymbol.toUpperCase())
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    } catch (error) {
      console.error('Error fetching comments:', error);
      throw error;
    }
  },

  // Add a new comment
  async addComment(tickerSymbol: string, content: string): Promise<TickerComment> {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error('User not authenticated');

      const { data, error } = await supabase
        .from('ticker_comments')
        .insert({
          ticker_symbol: tickerSymbol.toUpperCase(),
          user_id: user.id,
          content: content.trim()
        })
        .select(`
          *,
          user_profile:user_profiles(*)
        `)
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error adding comment:', error);
      throw error;
    }
  },

  // Update a comment (user can only update their own)
  async updateComment(commentId: string, content: string): Promise<TickerComment> {
    try {
      const { data, error } = await supabase
        .from('ticker_comments')
        .update({ 
          content: content.trim(),
          updated_at: new Date().toISOString()
        })
        .eq('id', commentId)
        .select(`
          *,
          user_profile:user_profiles(*)
        `)
        .single();

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error updating comment:', error);
      throw error;
    }
  },

  // Delete a comment (user can only delete their own)
  async deleteComment(commentId: string): Promise<void> {
    try {
      const { error } = await supabase
        .from('ticker_comments')
        .delete()
        .eq('id', commentId);

      if (error) throw error;
    } catch (error) {
      console.error('Error deleting comment:', error);
      throw error;
    }
  },

  // Subscribe to real-time comments for a ticker
  subscribeToComments(tickerSymbol: string, callback: (comments: TickerComment[]) => void) {
    const channel = supabase
      .channel(`ticker_comments_${tickerSymbol}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'ticker_comments',
          filter: `ticker_symbol=eq.${tickerSymbol.toUpperCase()}`
        },
        async () => {
          // Refetch comments when there's a change
          try {
            const comments = await this.getCommentsByTicker(tickerSymbol);
            callback(comments);
          } catch (error) {
            console.error('Error in real-time callback:', error);
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }
};