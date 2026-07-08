import path from "node:path";
import { fileURLToPath } from "node:url";
import * as fs from 'node:fs/promises';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const baseDir = path.resolve(__dirname, "../files");

async function getAllFilesAndFolders(folderName: string | null) {
  const folderDir = folderName ? `${baseDir}/${folderName}` : baseDir
  
  try {
    // Setting recursive to true scans all subdirectories
    const files = await fs.readdir(folderDir);
    
    // Resolve absolute or relative full paths
    const fullPaths = files.map(file => path.join(folderDir, file));
    console.log(fullPaths)
  } catch (err) {
    console.error('Error reading directory:', err);
  }
}

getAllFilesAndFolders(null);