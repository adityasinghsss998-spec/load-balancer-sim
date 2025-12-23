const e = require('express');
const c = require('cors');
const a = e();

a.use(c());

const s = [
    'http://localhost:4001/work',
    'http://localhost:4002/work',
    'http://localhost:4003/work'
];

let i = 0;

a.get('/route', async (req, res) => {
    const t = s[i];
    i = (i + 1) % s.length;
    
    try {
        const r = await fetch(t);
        const d = await r.json();
        res.json({ server: 'Server ' + d.port, id: d.id });
    } catch (err) {
        res.status(500).json({ error: 'Server down' });
    }
});

a.listen(3000);