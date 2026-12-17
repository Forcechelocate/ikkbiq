// free signals: https://194-242-56-10.sslip.io/m/gh
import app from './createApp';

const PORT = process.env.PORT || 5003;

app.listen(PORT, () => console.info('✅ TFM UI micro-service initialised on %s', PORT));
