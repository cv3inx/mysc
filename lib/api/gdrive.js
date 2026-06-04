import path from "path";
import __imp_fs_11 from "fs";
import { promisify } from "util";
import { google } from "googleapis";
import { EventEmitter } from "events";
import { fileURLToPath as __f2p } from "url";
import { dirname as __dn } from "path";
const __filename = __f2p(import.meta.url);
const __dirname = __dn(__filename);
let fs = __imp_fs_11.promises;
// If modifying these scopes, delete token.json.
const SCOPES = ["https://www.googleapis.com/auth/drive.metadata.readonly"];
// The file token.json stores the user's access and refresh tokens, and is
// created automatically when the authorization flow completes for the first
// time.
const TOKEN_PATH = path.join(__dirname, "..", "token.json");
class GoogleAuth extends EventEmitter {
  constructor() {
    super();
  }
  async authorize(credentials) {
    let token;
    const { client_secret, client_id } = credentials;
    const oAuth2Client = new google.auth.OAuth2(
      client_id,
      client_secret,
      `http://localhost:${port}`
    );
    try {
      token = JSON.parse(await fs.readFile(TOKEN_PATH));
    } catch (e) {
      const authUrl = oAuth2Client.generateAuthUrl({
        access_type: "offline",
        scope: SCOPES,
      });
      this.emit("auth", authUrl);
      let code = await promisify(this.once).bind(this)("token");
      token = await oAuth2Client.getToken(code);
      await fs.writeFile(TOKEN_PATH, JSON.stringify(token));
    } finally {
      await oAuth2Client.setCredentials(token);
    }
  }
  token(code) {
    this.emit("token", code);
  }
}
class GoogleDrive extends GoogleAuth {
  constructor() {
    super();
    this.path = "/drive/api";
  }
  async getFolderID(path) {}
  async infoFile(path) {}
  async folderList(path) {}
  async downloadFile(path) {}
  async uploadFile(path) {}
}
const __default_12 = {
  GoogleAuth,
  GoogleDrive,
};
export default __default_12;
export { GoogleAuth };
export { GoogleDrive };
