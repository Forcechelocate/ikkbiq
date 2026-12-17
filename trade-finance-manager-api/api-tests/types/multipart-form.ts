// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
type FormValues = (string | number | boolean | Buffer) | Array<string | number | boolean | Buffer>;

export type MultipartForm = Record<string, FormValues>;
