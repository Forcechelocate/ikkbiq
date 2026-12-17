// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { BaseMockBuilder } from '@ukef/dtfs2-common/test-helpers';
import { EntraIdConfig } from '../../configs/entra-id.config';

export class EntraIdConfigMockBuilder extends BaseMockBuilder<EntraIdConfig> {
  constructor() {
    super({
      defaultInstance: {
        msalConfig: {
          auth: {
            clientId: 'a-client-id',
          },
        },
        authorityMetadataUrl: 'a-authority-metadata-url',
        scopes: ['a-scope'],
        redirectUri: 'a-redirect-uri',
      },
    });
  }
}
