import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

function convertDriveUrl(url) {
  const match = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (match) return `https://drive.google.com/uc?export=download&id=${match[1]}`;
  return url;
}

function getViewUrl(url) {
  const match = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (match) return `https://drive.google.com/file/d/${match[1]}/view`;
  return url;
}

export default async function handler(req, res) {
  // GET — fetch current catalog
  if (req.method === 'GET') {
    const { data, error } = await supabase
      .from('catalog')
      .select('*')
      .order('id', { ascending: false })
      .limit(1)
      .single();

    if (error && error.code !== 'PGRST116') {
      return res.status(500).json({ error: error.message });
    }
    return res.status(200).json({ catalog: data || null });
  }

  // POST — save new catalog link (admin only)
  if (req.method === 'POST') {
    const { password, url, name } = req.body;

    if (password !== process.env.ADMIN_PASSWORD) {
      return res.status(401).json({ error: 'Senha incorreta.' });
    }

    if (!url) {
      return res.status(400).json({ error: 'URL é obrigatória.' });
    }

    const payload = {
      name: name || 'Catálogo Completo',
      url,
      download_url: convertDriveUrl(url),
      view_url: getViewUrl(url),
      updated_at: new Date().toISOString(),
      version: Date.now(),
    };

    // Delete old records, insert new one
    await supabase.from('catalog').delete().neq('id', 0);
    const { data, error } = await supabase.from('catalog').insert(payload).select().single();

    if (error) return res.status(500).json({ error: error.message });
    return res.status(200).json({ catalog: data });
  }

  res.status(405).json({ error: 'Method not allowed' });
}
