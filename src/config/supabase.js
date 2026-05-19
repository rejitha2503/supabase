import { createClient } from "@supabase/supabase-js";

const supabaseurl = process.env.supabase_url;
const supabasekey = process.env.supabase_key;

const supabase = createClient(supabaseurl, supabasekey);

export default supabase;