import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseKey);

export const internshipService = {
  // Create
  async createInternship(internship: {
    user_id: string;
    company_name: string;
    role: string;
    applied_date?: string;
    status?: string;
    notes?: string;
  }) {
    const { data, error } = await supabase
      .from('internships')
      .insert([internship])
      .select()
      .single();
    return { data, error };
  },

  // Read
  async fetchUserInternships(userId: string) {
    const { data, error } = await supabase
      .from('internships')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    return { data, error };
  },

  // Update
  async updateStatus(id: string, status: string) {
    const { data, error } = await supabase
      .from('internships')
      .update({ status })
      .eq('id', id)
      .select()
      .single();
    return { data, error };
  },

  // Delete
  async deleteInternship(id: string) {
    const { error } = await supabase
      .from('internships')
      .delete()
      .eq('id', id);
    return { error };
  },

  // Logic for records older than 5 days with status 'Applied'
  async getStaleApplications() {
    const fiveDaysAgo = new Date();
    fiveDaysAgo.setDate(fiveDaysAgo.getDate() - 5);
    const dateString = fiveDaysAgo.toISOString().split('T')[0];

    const { data, error } = await supabase
      .from('internships')
      .select('*')
      .eq('status', 'Applied')
      .lt('applied_date', dateString);
    return { data, error };
  }
};
