// Server-side XS-Pedia price-list proxy. Keep the API key in deployment environment variables.
module.exports = async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const apiKey = process.env.XS_PEDIA_APIKEY || process.env.XS_PEDIA_API_KEY;
  const baseUrl = (process.env.XS_PEDIA_BASE_URL || 'https://xs-pedia.my.id').replace(/\/$/, '');
  if (!apiKey) {
    return res.status(500).json({ success: false, message: 'API key XS-Pedia belum dikonfigurasi di Environment Variables.' });
  }

  try {
    const code = String(req.query?.code || '').trim().slice(0, 80);
    const params = new URLSearchParams();
    if (code) params.set('code', code);
    const target = `${baseUrl}/h2h/layanan/price-list${params.size ? `?${params.toString()}` : ''}`;
    const upstream = await fetch(target, {
      method: 'GET',
      headers: { 'X-APIKEY': apiKey, 'Accept': 'application/json' },
      cache: 'no-store'
    });
    const payload = await upstream.json().catch(() => null);
    if (!upstream.ok || !payload || payload.success !== true) {
      return res.status(upstream.status >= 400 ? upstream.status : 502).json({
        success: false,
        message: payload?.message || `Gagal mengambil daftar harga XS-Pedia (HTTP ${upstream.status}).`
      });
    }
    res.setHeader('Cache-Control', 's-maxage=60, stale-while-revalidate=300');
    return res.status(200).json(payload);
  } catch (error) {
    console.error('XS-Pedia price-list error:', error?.message || error);
    return res.status(502).json({ success: false, message: 'Tidak dapat terhubung ke layanan XS-Pedia.' });
  }
};
