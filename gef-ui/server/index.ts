// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import app from './createApp';

const PORT = process.env.PORT || 5006;

app.listen(PORT, () => console.info('✅ GEF UI micro-service initialised on %s', PORT));
