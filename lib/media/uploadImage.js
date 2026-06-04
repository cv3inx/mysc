import axios from "axios";
import FormData from "form-data";
import { fileTypeFromBuffer } from "file-type";
export default async (buffer, tmp = "false") => {
  const { ext, mime } = (await fileTypeFromBuffer(buffer)) || {};
  const form = new FormData();
  form.append("file", buffer, {
    filename: `tmp.${ext}`,
    contentType: mime,
  });
  form.append("apikey", Config.lann);
  form.append("tmp", tmp);
  try {
    const { data } = await axios.post("https://api.betabotz.eu.org/api/tools/upload", form, {
      headers: form.getHeaders(),
    });
    console.log(data);
    return data.result;
  } catch (error) {
    throw error;
  }
};
