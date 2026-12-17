// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import axios from 'axios';
import { EntraIdConfig } from '../configs/entra-id.config';

type GetAuthCodeUrlResponse = unknown;

export class EntraIdApi {
  private readonly entraIdConfig: EntraIdConfig;

  constructor({ entraIdConfig }: { entraIdConfig: EntraIdConfig }) {
    this.entraIdConfig = entraIdConfig;
  }

  public async getAuthorityMetadataUrl(): Promise<GetAuthCodeUrlResponse> {
    const response = await axios.get<GetAuthCodeUrlResponse>(this.entraIdConfig.authorityMetadataUrl);
    return response.data;
  }
}
