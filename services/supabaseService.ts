
import { createClient } from '@supabase/supabase-js';
import { User, Transaction } from '../types';

// Supabase configuration with provided credentials
const SUPABASE_URL = process.env.SUPABASE_URL || 'https://zrnvjwpczicpwklroqfn.supabase.co';
const SUPABASE_KEY = process.env.SUPABASE_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpybnZqd3BjemljcHdrbHJvcWZuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzExNDc3MTUsImV4cCI6MjA4NjcyMzcxNX0.y_NZGYh3J6fL0vCJWwqkYiEBlHJ01UYcm6Y4hziU0QM';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

export const getUserOnce = async (phone: string): Promise<User | null> => {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('phone', phone)
      .single();

    if (error) {
      if (error.code !== 'PGRST116') {
        console.warn('Supabase fetch error (getUserOnce):', error.message);
      }
      return null;
    }
    return data as User;
  } catch (err) {
    console.error('Supabase connection error:', err);
    return null;
  }
};

export const saveUser = async (user: User) => {
  try {
    const { error } = await supabase
      .from('users')
      .insert([user]);
    
    if (error) {
      console.error('Error saving user to Supabase:', error.message);
      throw error;
    }
  } catch (err) {
    console.error('Supabase save error:', err);
    throw err;
  }
};

export const updateUserDB = async (phone: string, updates: Partial<User>) => {
  try {
    const { error } = await supabase
      .from('users')
      .update(updates)
      .eq('phone', phone);

    if (error) console.error('Error updating user in Supabase:', error.message);
  } catch (err) {
    console.error('Supabase update error:', err);
  }
};

// Real-time subscription for user data
export const syncUser = (phone: string, callback: (user: User) => void) => {
  try {
    const channel = supabase
      .channel('public:users')
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'users',
          filter: `phone=eq.${phone}`,
        },
        (payload) => {
          callback(payload.new as User);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  } catch (err) {
    console.error('Supabase subscription error:', err);
    return () => {};
  }
};

// --- Real Data Functions ---

export const getTeamMembers = async (referralCode: string): Promise<User[]> => {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('referrer', referralCode);
      
    if (error) throw error;
    return data as User[];
  } catch (err) {
    console.error('Error fetching team:', err);
    return [];
  }
};

export const getTransactions = async (phone: string): Promise<Transaction[]> => {
  try {
    const { data, error } = await supabase
      .from('transactions')
      .select('*')
      .eq('userPhone', phone)
      .order('created_at', { ascending: false });
      
    if (error) throw error;
    return data as Transaction[];
  } catch (err) {
    console.error('Error fetching transactions:', err);
    return [];
  }
};

export const createTransaction = async (transaction: Transaction) => {
  try {
    const { error } = await supabase
      .from('transactions')
      .insert([transaction]);
    if (error) throw error;
  } catch (err) {
    console.error('Error creating transaction:', err);
  }
};

// --- ADMIN FUNCTIONS ---

export const getAllUsers = async (): Promise<User[]> => {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .order('joinDate', { ascending: false });
      
    if (error) throw error;
    return data as User[];
  } catch (err) {
    console.error('Error fetching all users:', err);
    return [];
  }
};

export const getAllTransactions = async (): Promise<Transaction[]> => {
  try {
    const { data, error } = await supabase
      .from('transactions')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(100);
      
    if (error) throw error;
    return data as Transaction[];
  } catch (err) {
    console.error('Error fetching all transactions:', err);
    return [];
  }
};
