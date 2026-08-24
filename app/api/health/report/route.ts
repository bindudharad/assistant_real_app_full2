import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import OpenAI from 'openai';
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
const ai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function GET(){
  try{
    const { data: { user } } = await supabase.auth.getUser();
    const { data: metrics } = await supabase.from('health_metrics').select('*').eq('user_id', user?.id || null).limit(100);
    const prompt = `Create a short JSON wellness summary from these metrics: ${JSON.stringify(metrics)}`;
    const res = await ai.chat.completions.create({ model: 'gpt-4o-mini', messages:[{role:'user',content:prompt}], max_tokens:300 });
    let parsed = {};
    try{ parsed = JSON.parse(res.choices[0].message.content); }catch(e){ parsed = { summary: res.choices[0].message.content } }
    return NextResponse.json({ ok: true, report: parsed });
  }catch(e:any){ return NextResponse.json({ error: e.message || String(e) }, { status: 500 }); }
}
