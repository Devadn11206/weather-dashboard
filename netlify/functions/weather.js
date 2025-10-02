const fetch = require('node-fetch');

exports.handler = async function (event) {
    // Accepts queries: q (city) OR lat & lon, and units
    const params = event.queryStringParameters || {};
    const { q, lat, lon, units } = params;
    const apiKey = process.env.OPENWEATHER_API_KEY;
    if (!apiKey) {
        return { statusCode: 500, body: JSON.stringify({ message: 'API key not configured' }) };
    }
    let url;
    if (q) {
        url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(q)}&units=${units || 'metric'}&appid=${apiKey}`;
    } else if (lat && lon) {
        url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=${units || 'metric'}&appid=${apiKey}`;
    } else {
        return { statusCode: 400, body: JSON.stringify({ message: 'Missing parameters' }) };
    }
    try {
        const resp = await fetch(url);
        const text = await resp.text();
        return { statusCode: resp.status, body: text };
    } catch (err) {
        return { statusCode: 500, body: JSON.stringify({ message: 'Proxy error', error: err.message }) };
    }
};
