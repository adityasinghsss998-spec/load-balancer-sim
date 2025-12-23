const e = require('express');
const a = e();
const p = process.argv[2] || 4001;

a.get('/work', (req, res) => {
    res.json({ id: 's' + p.slice(-1), port: p });
});

a.listen(p);