import path from "node:path";
import { fileURLToPath } from "node:url";
import * as fs from "node:fs/promises";

export class FileSystemService {
  static async getAllFilesAndFolders(folderName: string | null) {
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);
    const baseDir = path.resolve(__dirname, "../../../files");
    const folderDir = folderName ? `${baseDir}/${folderName}` : baseDir;

    try {
      // Setting recursive to true scans all subdirectories
      const directoryContent = await fs.readdir(folderDir);

      const directoryData: {
        currentFolder: string;
        folders: string[];
        files: string[];
      } = {
        currentFolder: folderName ? folderName : "Home",
        folders: [],
        files: [],
      };

      // Populate directoryData
      for (let directoryItem of directoryContent) {
        if ((await fs.lstat(path.join(folderDir, directoryItem))).isDirectory()) {
          directoryData.folders.push(directoryItem);
          console.log(directoryItem);
        } else {
          directoryData.files.push(directoryItem);
        }
      }

      return directoryData;
    } catch (err) {
      console.error("Error reading directory:", err);
    }
  }
}
