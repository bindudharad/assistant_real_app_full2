/**
 * Worker: simple notification sender simulator.
 * Run with: node workers/notificationSender.js
 */
const { createClient } = require('@supabase/supabase-js');
const fetch = require('node-fetch');
const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

async function run(){
  const { data: rows } = await supabase.from('safety_notifications').select('id,event_id,contact_id').eq('sent', false).limit(20);
  for(const r of rows||[]){
    console.log('Would send notification for', r.id);
    await supabase.from('safety_notifications').update({ sent:true, sent_at: new Date().toISOString() }).eq('id', r.id);
  }
  process.exit(0);
}

run().catch(e=>{ console.error(e); process.exit(1); });
