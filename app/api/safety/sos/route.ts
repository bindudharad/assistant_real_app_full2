import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);

export async function POST(req: Request){
  try{
    const body = await req.json();
    // minimal: create event row
    const { data: { user } } = await supabase.auth.getUser();
    const userId = user?.id || null;
    const { data, error } = await supabase.from('safety_events').insert({
      user_id: userId,
      event_type: 'sos',
      detail: body
    }).select().single();
    if(error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ ok: true, event: data });
  }catch(e:any){
    return NextResponse.json({ error: e.message || String(e) }, { status: 500 });
  }
}
