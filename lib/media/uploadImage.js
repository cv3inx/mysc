import axios from "axios";
import FormData from "form-data";
import __ft from "file-type";
const { fromBuffer } = __ft;
export default async (buffer, tmp = "false") => {
  const { ext, mime } = (await fromBuffer(buffer)) || {};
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
