import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import OpenAI from 'openai';
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
const ai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function POST(req: Request){
  try{
    const { contact_id } = await req.json();
    const { data: { user } } = await supabase.auth.getUser();
    const { data: contact } = await supabase.from('rel_contacts').select('*').eq('id', contact_id).maybeSingle();
    const prompt = `Suggest one friendly message to send to ${contact?.name||'friend'}.`;
    const res = await ai.chat.completions.create({ model: 'gpt-4o-mini', messages:[{role:'user',content:prompt}], max_tokens:200 });
    return NextResponse.json({ ok: true, ai: res.choices[0].message.content });
  }catch(e:any){ return NextResponse.json({ error: e.message || String(e) }, { status: 500 }); }
}
