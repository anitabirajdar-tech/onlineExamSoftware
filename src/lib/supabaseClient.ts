import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

let supabase: SupabaseClient | any;

if (isSupabaseConfigured) {
	// real client when env vars are present
	supabase = createClient(supabaseUrl!, supabaseAnonKey!, {
		auth: {
			storage: AsyncStorage,
			autoRefreshToken: true,
			persistSession: true,
			detectSessionInUrl: false,
		},
	});
} else {
	// Friendly fallback stub so the app doesn't crash when env vars are missing.
	console.warn(
		'EXPO_PUBLIC_SUPABASE_URL or EXPO_PUBLIC_SUPABASE_ANON_KEY not set. Supabase client using fallback stub (admin features disabled).'
	);

	const stubError = (msg = 'Supabase not configured') => new Error(msg);

	const chainable = {
		order: (_col: string, _opts?: any) => ({
			limit: async (_n?: number) => ({ data: [], error: stubError() }),
		}),
	};

	const insertChain = (rows: any[]) => ({
		select: () => ({
			single: async () => ({ data: null, error: stubError() }),
		}),
	});

	const deleteChain = () => ({
		eq: async (_col: string, _val: any) => ({ data: null, error: stubError() }),
	});

	supabase = {
		auth: {
			getUser: async () => ({ data: { user: null } }),
			signInWithPassword: async (_creds: any) => ({ data: null, error: stubError() }),
			signOut: async () => ({ error: null }),
		},
		from: (_table: string) => ({
			select: (_cols?: string) => chainable,
			insert: (rows: any[]) => insertChain(rows),
			delete: () => deleteChain(),
		}),
	};
}

export { supabase };
