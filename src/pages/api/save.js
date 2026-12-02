import { supabase, isSupabaseConfigured } from '../../lib/supabase.js';
import { hashPin } from '../../lib/security.js';

export async function POST({ request }) {
  if (!isSupabaseConfigured) {
    return new Response(JSON.stringify({ error: 'Supabase no configurado.' }), { status: 500 });
  }

  try {
    const { id, pin, letters } = await request.json();

    const { data, error: fetchErr } = await supabase
      .from('calendars')
      .select('pin_hash')
      .eq('id', id)
      .single();

    if (fetchErr || !data || data.pin_hash !== hashPin(pin)) {
      return new Response(JSON.stringify({ error: 'No autorizado.' }), { status: 401 });
    }

    const { error: updateErr } = await supabase
      .from('calendars')
      .update({
        letters,
        updated_at: new Date().toISOString()
      })
      .eq('id', id);

    if (updateErr) {
      return new Response(JSON.stringify({ error: updateErr.message }), { status: 500 });
    }

    return new Response(JSON.stringify({ ok: true }), { status: 200 });
  } catch {
    return new Response(JSON.stringify({ error: 'Error al procesar guardado.' }), { status: 400 });
  }
}
