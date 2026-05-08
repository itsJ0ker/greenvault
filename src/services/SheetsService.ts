import { GoogleSpreadsheet, GoogleSpreadsheetWorksheet } from 'google-spreadsheet';
import { JWT } from 'google-auth-library';

const SCOPES = [
  'https://www.googleapis.com/auth/spreadsheets',
  'https://www.googleapis.com/auth/drive.file',
];

export class SheetsService {
  private static instance: SheetsService;
  private doc: GoogleSpreadsheet | null = null;
  private initialized = false;

  private constructor() {}

  public static getInstance(): SheetsService {
    if (!SheetsService.instance) {
      SheetsService.instance = new SheetsService();
    }
    return SheetsService.instance;
  }

  private async initialize() {
    if (this.initialized) return;

    const email = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
    const key = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n');
    const sheetId = process.env.GOOGLE_SHEET_ID;

    if (!email || !key || !sheetId) {
      throw new Error('Google Sheets credentials missing');
    }

    const auth = new JWT({
      email,
      key,
      scopes: SCOPES,
    });

    this.doc = new GoogleSpreadsheet(sheetId, auth);
    await this.doc.loadInfo();
    this.initialized = true;
  }

  private async getSheet(title: string): Promise<GoogleSpreadsheetWorksheet> {
    await this.initialize();
    let sheet = this.doc?.sheetsByTitle[title];
    
    // If not found, try reloading info once
    if (!sheet) {
      await this.doc?.loadInfo();
      sheet = this.doc?.sheetsByTitle[title];
    }

    if (!sheet) {
      throw new Error(`Sheet "${title}" not found`);
    }
    return sheet;
  }

  public async getRows<T>(sheetTitle: string): Promise<T[]> {
    const sheet = await this.getSheet(sheetTitle);
    const rows = await sheet.getRows();
    return rows.map((row) => row.toObject() as unknown as T);
  }

  public async addRow(sheetTitle: string, data: any): Promise<void> {
    const sheet = await this.getSheet(sheetTitle);
    await sheet.addRow(data);
  }

  public async updateRow(
    sheetTitle: string,
    keyColumn: string,
    keyValue: string,
    data: any
  ): Promise<void> {
    const sheet = await this.getSheet(sheetTitle);
    const rows = await sheet.getRows();
    console.log(`Searching for row in ${sheetTitle} where ${keyColumn} = ${keyValue}`);
    
    const row = rows.find((r) => {
      const val = r.get(keyColumn);
      return String(val) === String(keyValue);
    });

    if (row) {
      console.log(`Row found! Updating data...`);
      Object.assign(row, data);
      await row.save();
      console.log(`Row saved successfully.`);
    } else {
      console.warn(`Row NOT found in ${sheetTitle} with ${keyColumn}=${keyValue}`);
      // Log some IDs to debug
      const sampleIds = rows.slice(0, 3).map(r => r.get(keyColumn));
      console.log(`Sample IDs in sheet: ${sampleIds.join(', ')}`);
    }
  }

  public async deleteRow(
    sheetTitle: string,
    keyColumn: string,
    keyValue: string
  ): Promise<void> {
    const sheet = await this.getSheet(sheetTitle);
    const rows = await sheet.getRows();
    const row = rows.find((r) => r.get(keyColumn) === keyValue);
    if (row) {
      await row.delete();
    }
  }

  public async ensureSheetExists(title: string, headerValues: string[]): Promise<void> {
    await this.initialize();
    if (!this.doc?.sheetsByTitle[title]) {
      await this.doc?.addSheet({ title, headerValues });
      // Reload info to ensure sheetsByTitle is updated
      await this.doc?.loadInfo();
    }
  }

  // Batch operations
  public async addRows(sheetTitle: string, data: any[]): Promise<void> {
    const sheet = await this.getSheet(sheetTitle);
    await sheet.addRows(data);
  }
}

export const sheetsService = SheetsService.getInstance();
