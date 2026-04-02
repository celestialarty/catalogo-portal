import { useState, useEffect } from 'react';
import Head from 'next/head';

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=IBM+Plex+Mono:wght@400;500&family=IBM+Plex+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg:      #0d0d0d;
    --surface: #141414;
    --border:  #2a2a2a;
    --amber:   #f5a623;
    --text:    #e8e8e8;
    --muted:   #666;
    --danger:  #e05252;
    --green:   #4caf7d;
  }

  html, body { height: 100%; }

  body {
    min-height: 100vh;
    background: var(--bg);
    color: var(--text);
    font-family: 'IBM Plex Sans', sans-serif;
    display: flex;
    flex-direction: column;
  }

  #__next { display: flex; flex-direction: column; min-height: 100vh; }

  /* HEADER */
  .header {
    border-bottom: 1px solid var(--border);
    padding: 0 32px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 64px;
    background: var(--surface);
  }
  .logo { font-family: 'Bebas Neue', sans-serif; font-size: 26px; letter-spacing: 3px; color: var(--amber); }
  .logo span { color: var(--text); }
  .header-tag { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: var(--muted); letter-spacing: 2px; border: 1px solid var(--border); padding: 4px 8px; }

  /* MAIN */
  .main { flex: 1; display: flex; align-items: center; justify-content: center; padding: 48px 24px; }
  .public-wrap { width: 100%; max-width: 600px; }
  .admin-wrap  { width: 100%; max-width: 620px; }

  /* STATUS */
  .status-bar { font-family: 'IBM Plex Mono', monospace; font-size: 11px; color: var(--amber); letter-spacing: 2px; text-transform: uppercase; margin-bottom: 28px; display: flex; align-items: center; gap: 8px; }
  .status-dot { width: 8px; height: 8px; background: var(--amber); border-radius: 50%; animation: pulse 2s infinite; }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }

  /* CATALOG CARD */
  .catalog-card { background: var(--surface); border: 1px solid var(--border); padding: 40px; }
  .catalog-label { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: var(--muted); letter-spacing: 3px; text-transform: uppercase; margin-bottom: 10px; }
  .catalog-title { font-family: 'Bebas Neue', sans-serif; font-size: 52px; letter-spacing: 2px; line-height: 1; margin-bottom: 24px; }
  .catalog-meta { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; padding-top: 20px; border-top: 1px solid var(--border); margin-bottom: 32px; }
  .meta-item { display: flex; flex-direction: column; gap: 4px; }
  .meta-key { font-family: 'IBM Plex Mono', monospace; font-size: 9px; color: var(--muted); letter-spacing: 2px; text-transform: uppercase; }
  .meta-val { font-size: 13px; font-weight: 500; }

  /* DOWNLOAD BTN */
  .btn-download {
    width: 100%; background: var(--amber); color: #000; border: none;
    padding: 18px; font-family: 'Bebas Neue', sans-serif; font-size: 22px;
    letter-spacing: 3px; cursor: pointer; transition: all 0.2s;
    display: flex; align-items: center; justify-content: center; gap: 12px;
    text-decoration: none;
  }
  .btn-download:hover { background: #ffc04d; }
  .btn-download:active { transform: scale(0.98); }

  /* EMPTY */
  .empty-state { background: var(--surface); border: 1px solid var(--border); padding: 64px 40px; text-align: center; }
  .empty-icon  { font-size: 48px; margin-bottom: 16px; opacity: 0.4; }
  .empty-title { font-family: 'Bebas Neue', sans-serif; font-size: 32px; letter-spacing: 2px; margin-bottom: 8px; color: var(--muted); }
  .empty-sub   { font-size: 13px; color: var(--muted); }

  /* FOOTER */
  .footer { border-top: 1px solid var(--border); padding: 16px 32px; display: flex; align-items: center; justify-content: space-between; background: var(--surface); }
  .footer-copy { font-size: 11px; color: var(--muted); font-family: 'IBM Plex Mono', monospace; }
  .admin-link { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: var(--border); cursor: pointer; background: none; border: none; transition: color 0.2s; letter-spacing: 1px; }
  .admin-link:hover { color: var(--muted); }

  /* OVERLAY */
  .overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.88); display: flex; align-items: center; justify-content: center; z-index: 100; padding: 24px; }
  .modal { background: var(--surface); border: 1px solid var(--border); width: 100%; max-width: 460px; padding: 40px; }
  .modal-title { font-family: 'Bebas Neue', sans-serif; font-size: 28px; letter-spacing: 2px; margin-bottom: 6px; }
  .modal-sub   { font-size: 13px; color: var(--muted); margin-bottom: 28px; }

  /* FORM */
  .field { margin-bottom: 18px; }
  .field label { display: block; font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: var(--muted); letter-spacing: 2px; text-transform: uppercase; margin-bottom: 8px; }
  .field input[type="password"],
  .input-url {
    width: 100%; background: var(--bg); border: 1px solid var(--border);
    color: var(--text); padding: 12px 16px;
    font-family: 'IBM Plex Mono', monospace; font-size: 13px;
    outline: none; transition: border-color 0.2s;
  }
  .field input[type="password"] { font-size: 14px; }
  .field input:focus, .input-url:focus { border-color: var(--amber); }
  .input-url::placeholder { color: var(--muted); }
  .input-label { font-family: 'IBM Plex Mono', monospace; font-size: 10px; color: var(--muted); letter-spacing: 2px; text-transform: uppercase; margin-bottom: 8px; display: block; }
  .admin-field { margin-bottom: 16px; }

  .btn-primary { width: 100%; background: var(--amber); color: #000; border: none; padding: 14px; font-family: 'Bebas Neue', sans-serif; font-size: 20px; letter-spacing: 3px; cursor: pointer; transition: background 0.2s; }
  .btn-primary:hover { background: #ffc04d; }
  .btn-primary:disabled { background: var(--border); color: var(--muted); cursor: not-allowed; }
  .btn-secondary { width: 100%; background: transparent; color: var(--muted); border: 1px solid var(--border); padding: 12px; font-family: 'IBM Plex Mono', monospace; font-size: 12px; cursor: pointer; margin-top: 12px; transition: all 0.2s; letter-spacing: 1px; }
  .btn-secondary:hover { border-color: var(--muted); color: var(--text); }
  .btn-logout { background: none; border: none; color: var(--muted); font-family: 'IBM Plex Mono', monospace; font-size: 10px; cursor: pointer; letter-spacing: 1px; text-decoration: underline; }
  .btn-logout:hover { color: var(--text); }

  /* MESSAGES */
  .error-msg   { background: rgba(224,82,82,0.1); border: 1px solid rgba(224,82,82,0.3); color: var(--danger); padding: 10px 14px; font-size: 12px; margin-bottom: 16px; font-family: 'IBM Plex Mono', monospace; }
  .success-msg { background: rgba(76,175,125,0.1); border: 1px solid rgba(76,175,125,0.3); color: var(--green);  padding: 10px 14px; font-size: 12px; margin-bottom: 16px; font-family: 'IBM Plex Mono', monospace; }

  /* ADMIN */
  .admin-badge { display: inline-block; background: var(--amber); color: #000; font-family: 'IBM Plex Mono', monospace; font-size: 9px; letter-spacing: 2px; padding: 4px 8px; margin-bottom: 10px; font-weight: 500; }
  .admin-title { font-family: 'Bebas Neue', sans-serif; font-size: 36px; letter-spacing: 2px; margin-bottom: 28px; }
  .section { background: var(--surface); border: 1px solid var(--border); padding: 28px; margin-bottom: 16px; }
  .section-title { font-family: 'Bebas Neue', sans-serif; font-size: 20px; letter-spacing: 2px; margin-bottom: 20px; }
  .hint-box { background: rgba(245,166,35,0.06); border: 1px solid rgba(245,166,35,0.2); padding: 16px; margin-top: 16px; font-size: 12px; color: #a88040; font-family: 'IBM Plex Mono', monospace; line-height: 1.8; }
  .hint-box strong { color: var(--amber); }
  .current-info { background: var(--surface); border: 1px solid var(--border); padding: 20px; margin-top: 16px; }
  .current-row  { display: flex; gap: 8px; align-items: flex-start; margin-bottom: 10px; }
  .current-row:last-child { margin-bottom: 0; }
  .current-key  { font-family: 'IBM Plex Mono', monospace; font-size: 9px; color: var(--muted); letter-spacing: 2px; text-transform: uppercase; min-width: 100px; padding-top: 2px; }
  .current-val  { font-size: 13px; word-break: break-all; }
  .current-val a { color: var(--amber); text-decoration: none; font-size: 12px; }
  .current-val a:hover { text-decoration: underline; }

  @media (max-width: 480px) {
    .header { padding: 0 16px; }
    .header-tag { display: none; }
    .catalog-card, .section { padding: 24px; }
    .catalog-title { font-size: 38px; }
    .catalog-meta { grid-template-columns: 1fr; }
    .footer { padding: 14px 16px; }
    .modal { padding: 28px 20px; }
  }
`;

export default function Home() {
  const [mode, setMode]               = useState('public');
  const [catalog, setCatalog]         = useState(null);
  const [loading, setLoading]         = useState(true);
  const [password, setPassword]       = useState('');
  const [loginError, setLoginError]   = useState('');
  const [driveUrl, setDriveUrl]       = useState('');
  const [catalogName, setCatalogName] = useState('');
  const [saving, setSaving]           = useState(false);
  const [saveMsg, setSaveMsg]         = useState('');
  const [saveError, setSaveError]     = useState('');

  useEffect(() => { fetchCatalog(); }, []);

  async function fetchCatalog() {
    setLoading(true);
    try {
      const res = await fetch('/api/catalog');
      const data = await res.json();
      setCatalog(data.catalog);
    } catch (e) {}
    setLoading(false);
  }

  async function handleLogin() {
    const res = await fetch('/api/catalog', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password, url: '__auth_check__', name: '' }),
    });
    if (res.status === 401) {
      setLoginError('Senha incorreta.');
    } else {
      setMode('admin');
      setLoginError('');
      setPassword('');
    }
  }

  async function handleSave() {
    if (!driveUrl.trim()) { setSaveError('Cole o link do Google Drive.'); return; }
    setSaving(true); setSaveMsg(''); setSaveError('');
    try {
      const res = await fetch('/api/catalog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: localStorage.getItem('adminPwd'), url: driveUrl.trim(), name: catalogName.trim() }),
      });
      if (res.status === 401) { setSaveError('Sessão expirada. Faça login novamente.'); setSaving(false); return; }
      const data = await res.json();
      if (data.error) { setSaveError(data.error); } else {
        setCatalog(data.catalog);
        setSaveMsg('✓ Catálogo publicado! Os representantes já podem baixar a nova versão.');
        setDriveUrl(''); setCatalogName('');
      }
    } catch (e) { setSaveError('Erro ao salvar. Tente novamente.'); }
    setSaving(false);
  }

  async function handleLoginSubmit() {
    const res = await fetch('/api/catalog', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password, url: '__auth_check__', name: '' }),
    });
    if (res.status === 401) {
      setLoginError('Senha incorreta.');
    } else {
      localStorage.setItem('adminPwd', password);
      setMode('admin');
      setLoginError('');
      setPassword('');
    }
  }

  function formatDate(iso) {
    if (!iso) return '—';
    return new Date(iso).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  }

  return (
    <>
      <Head>
        <title>Catálogo Digital — Portal de Representantes</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <style>{STYLES}</style>

      {/* HEADER */}
      <header className="header">
        <div className="logo">CATÁLOGO<span> DIGITAL</span></div>
        <div className="header-tag">PORTAL DE REPRESENTANTES</div>
      </header>

      {/* MAIN */}
      <main className="main">

        {/* PUBLIC */}
        {mode === 'public' && (
          <div className="public-wrap">
            <div className="status-bar">
              <div className="status-dot" />
              {loading ? 'Carregando...' : catalog ? 'Catálogo disponível para download' : 'Nenhum catálogo publicado'}
            </div>
            {!loading && catalog ? (
              <div className="catalog-card">
                <div className="catalog-label">Catálogo Oficial</div>
                <div className="catalog-title">{catalog.name.toUpperCase()}</div>
                <div className="catalog-meta">
                  <div className="meta-item">
                    <span className="meta-key">Atualizado em</span>
                    <span className="meta-val">{formatDate(catalog.updated_at)}</span>
                  </div>
                  <div className="meta-item">
                    <span className="meta-key">Versão</span>
                    <span className="meta-val" style={{ fontFamily: 'IBM Plex Mono, monospace', fontSize: 11 }}>
                      #{String(catalog.version).slice(-6)}
                    </span>
                  </div>
                </div>
                <a className="btn-download" href={catalog.download_url} target="_blank" rel="noopener noreferrer">
                  ↓ BAIXAR CATÁLOGO PDF
                </a>
              </div>
            ) : !loading && (
              <div className="empty-state">
                <div className="empty-icon">📂</div>
                <div className="empty-title">Sem catálogo</div>
                <div className="empty-sub">Nenhum catálogo foi publicado ainda.</div>
              </div>
            )}
          </div>
        )}

        {/* ADMIN */}
        {mode === 'admin' && (
          <div className="admin-wrap">
            <div className="admin-badge">PAINEL ADMIN</div>
            <div className="admin-title">GERENCIAR CATÁLOGO</div>
            {saveMsg && <div className="success-msg">{saveMsg}</div>}
            {saveError && <div className="error-msg">{saveError}</div>}
            <div className="section">
              <div className="section-title">PUBLICAR NOVO LINK</div>
              <div className="admin-field">
                <label className="input-label">Nome do catálogo</label>
                <input className="input-url" type="text" placeholder="Ex: Coleção Verão 2025" value={catalogName} onChange={e => setCatalogName(e.target.value)} />
              </div>
              <div className="admin-field">
                <label className="input-label">Link do Google Drive</label>
                <input className="input-url" type="text" placeholder="https://drive.google.com/file/d/.../view?usp=sharing" value={driveUrl} onChange={e => setDriveUrl(e.target.value)} />
              </div>
              <div className="hint-box">
                <strong>Como pegar o link do Drive:</strong><br />
                1. Suba o PDF no Google Drive<br />
                2. Clique com botão direito → "Compartilhar"<br />
                3. Mude para <strong>"Qualquer pessoa com o link"</strong><br />
                4. Clique em "Copiar link" e cole aqui acima<br /><br />
                <strong>Para atualizar:</strong> cole um novo link e clique em publicar.
              </div>
              <button className="btn-primary" style={{ marginTop: 20 }} onClick={handleSave} disabled={saving}>
                {saving ? 'SALVANDO...' : 'PUBLICAR CATÁLOGO'}
              </button>
            </div>
            {catalog && (
              <div className="current-info">
                <div className="current-row">
                  <span className="current-key">Publicado</span>
                  <span className="current-val">{formatDate(catalog.updated_at)}</span>
                </div>
                <div className="current-row">
                  <span className="current-key">Nome</span>
                  <span className="current-val">{catalog.name}</span>
                </div>
                <div className="current-row">
                  <span className="current-key">Link</span>
                  <span className="current-val">
                    <a href={catalog.view_url} target="_blank" rel="noopener noreferrer">Ver no Drive →</a>
                  </span>
                </div>
              </div>
            )}
            <div style={{ marginTop: 20, textAlign: 'right' }}>
              <button className="btn-logout" onClick={() => { setMode('public'); setSaveMsg(''); setSaveError(''); }}>
                sair do painel admin
              </button>
            </div>
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-copy">© {new Date().getFullYear()} — PORTAL DE CATÁLOGOS</div>
        {mode === 'public' && (
          <button className="admin-link" onClick={() => setMode('login')}>admin</button>
        )}
      </footer>

      {/* LOGIN MODAL */}
      {mode === 'login' && (
        <div className="overlay" onClick={e => { if (e.target.className === 'overlay') setMode('public'); }}>
          <div className="modal">
            <div className="modal-title">ACESSO ADMIN</div>
            <div className="modal-sub">Digite a senha para gerenciar o catálogo.</div>
            {loginError && <div className="error-msg">{loginError}</div>}
            <div className="field">
              <label>Senha</label>
              <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleLoginSubmit()}
                autoFocus
                placeholder="••••••••"
              />
            </div>
            <button className="btn-primary" onClick={handleLoginSubmit}>ENTRAR</button>
            <button className="btn-secondary" onClick={() => { setMode('public'); setPassword(''); setLoginError(''); }}>cancelar</button>
          </div>
        </div>
      )}
    </>
  );
}
