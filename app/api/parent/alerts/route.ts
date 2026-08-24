import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);

export async function GET(){
  try{
    const { data: { user } } = await supabase.auth.getUser();
    const { data, error } = await supabase.from('parent_alerts').select('*').eq('parent_user_id', user?.id || null).order('created_at', {ascending:false}).limit(200);
    if(error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ ok: true, alerts: data });
  }catch(e:any){ return NextResponse.json({ error: e.message || String(e) }, { status: 500 }); }
}
