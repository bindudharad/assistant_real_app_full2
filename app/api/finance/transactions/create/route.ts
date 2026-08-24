import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);

export async function POST(req: Request){
  try{
    const body = await req.json();
    const { data: { user } } = await supabase.auth.getUser();
    const payload = { user_id: user?.id || null, amount: body.amount, merchant: body.merchant, category: body.category || 'others', type: body.type || 'expense' };
    const { data, error } = await supabase.from('finance_transactions').insert(payload).select().single();
    if(error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ ok: true, transaction: data });
  }catch(e:any){ return NextResponse.json({ error: e.message || String(e) }, { status: 500 }); }
}
