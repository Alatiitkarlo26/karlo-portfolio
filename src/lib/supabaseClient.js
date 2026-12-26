import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey =
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseKey)
  : null;

export async function submitContactMessage(payload) {
  if (!supabase) {
    return {
      ok: true,
      mode: 'local-preview',
      message:
        'Preview mode active: Supabase keys are not set in .env yet, so your message was validated locally.',
    };
  }

  const { error } = await supabase.from('contact_messages').insert([
    {
      sender_name: payload.name,
      sender_email: payload.email,
      subject: payload.subject,
      message: payload.message,
    },
  ]);

  if (error) {
    return {
      ok: false,
      mode: 'supabase',
      message: error.message || 'Unable to send message right now.',
    };
  }

  return {
    ok: true,
    mode: 'supabase',
    message: 'Your message was sent and saved to Supabase.',
  };
}
