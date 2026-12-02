import { supabase, isSupabaseConfigured } from '../../lib/supabase.js';
import { hashPin, generateSlug } from '../../lib/security.js';

export async function POST({ request }) {
  if (!isSupabaseConfigured) {
    return new Response(
      JSON.stringify({ error: 'Supabase no está configurado en el servidor.' }),
      { status: 500 }
    );
  }

  try {
    const { creatorName, partnerName, pin } = await request.json();

    if (!creatorName || !partnerName || !pin || String(pin).trim().length < 4) {
      return new Response(
        JSON.stringify({ error: 'Completa ambos nombres y un PIN de al menos 4 caracteres.' }),
        { status: 400 }
      );
    }

    const id = generateSlug(8);
    const pinHash = hashPin(pin);

    const { error } = await supabase.from('calendars').insert({
      id,
      creator_name: String(creatorName).trim(),
      partner_name: String(partnerName).trim(),
      pin_hash: pinHash,
      letters: {}
    });

    if (error) {
      return new Response(JSON.stringify({ error: error.message }), { status: 500 });
    }

    return new Response(JSON.stringify({ id }), { status: 200 });
  } catch {
    return new Response(JSON.stringify({ error: 'Solicitud inválida.' }), { status: 400 });
  }
}
