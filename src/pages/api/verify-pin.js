import { supabase, isSupabaseConfigured } from '../../lib/supabase.js';
import { hashPin } from '../../lib/security.js';

export async function POST({ request }) {
  if (!isSupabaseConfigured) {
    return new Response(JSON.stringify({ error: 'Supabase no configurado.' }), { status: 500 });
  }

  try {
    const { id, pin } = await request.json();
    const { data, error } = await supabase
      .from('calendars')
      .select('pin_hash')
      .eq('id', id)
      .single();

    if (error || !data || data.pin_hash !== hashPin(pin)) {
      return new Response(JSON.stringify({ ok: false }), { status: 401 });
    }

    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  } catch {
    return new Response(JSON.stringify({ ok: false }), { status: 400 });
  }
}
