// src/server.js
const app = require('./app');
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`API ON http://localhost:${PORT}`));
