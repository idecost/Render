const http = require('http');
const https = require('https');

http.createServer((req, res) => {
    const targetUrl = 'https://jeodpp.jrc.ec.europa.eu' + req.url;
    
    res.setHeader('Access-Control-Allow-Origin', '*');
    if (req.method === 'OPTIONS') { res.writeHead(204); res.end(); return; }

    https.get({
        hostname: 'jeodpp.jrc.ec.europa.eu',
        path: req.url,
        headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
            'Accept': '*/*'
        }
    }, remote => {
        res.writeHead(remote.statusCode);
        remote.pipe(res);
    }).on('error', e => { res.writeHead(500); res.end(e.message); });

}).listen(process.env.PORT || 8080, () => console.log('✅ Proxy attivo'));