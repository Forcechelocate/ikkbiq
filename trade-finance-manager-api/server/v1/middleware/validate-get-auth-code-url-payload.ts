// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { validateSchema } from '@ukef/dtfs2-common';
import { GET_AUTH_CODE_REQUEST_SCHEMA } from '@ukef/dtfs2-common/schemas';

export const validateGetAuthCodePayloadUrl = validateSchema(GET_AUTH_CODE_REQUEST_SCHEMA);
