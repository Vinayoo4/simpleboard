import {
  GetSettingsResponse,
  UpdateSettingsInput,
  UpdateSettingsResponse,
  GetBusinessProfileResponse,
  UpdateBusinessProfileInput,
  UpdateBusinessProfileResponse,
  ExportDataInput,
  ExportDataResponse,
  ImportDataInput,
  ImportDataResponse,
  ResetDataInput,
  ResetDataResponse,
  DataHealthResponse
} from './dto';

export interface SettingsServiceContract {
  getSettings(): Promise<GetSettingsResponse>;
  updateSettings(input: UpdateSettingsInput): Promise<UpdateSettingsResponse>;
  getBusinessProfile(): Promise<GetBusinessProfileResponse>;
  updateBusinessProfile(input: UpdateBusinessProfileInput): Promise<UpdateBusinessProfileResponse>;
  exportData(input?: ExportDataInput): Promise<ExportDataResponse>;
  importData(input: ImportDataInput): Promise<ImportDataResponse>;
  resetData(input: ResetDataInput): Promise<ResetDataResponse>;
  getDataHealth(): Promise<DataHealthResponse>;
}
