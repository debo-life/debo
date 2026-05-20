import { mkdir, readFile as fsReadFile, writeFile as fsWriteFile, unlink, stat, readdir } from "node:fs/promises";
import { join, dirname } from "node:path";

const APP_NAME = "debo";

function getAppDataDir(): string {
  const platform = process.platform;
  const home = process.env.HOME ?? process.env.USERPROFILE ?? ".";

  if (platform === "darwin") {
    return join(home, "Library", "Application Support", APP_NAME);
  }
  if (platform === "win32") {
    const appData = process.env.APPDATA ?? join(home, "AppData", "Roaming");
    return join(appData, APP_NAME);
  }
  // Linux and others
  const xdgData = process.env.XDG_DATA_HOME ?? join(home, ".local", "share");
  return join(xdgData, APP_NAME);
}

/** Returns the root path for Debo app data storage. */
export function getStoragePath(): string {
  return getAppDataDir();
}

/** Returns the path for storing source files for a given source ID. */
export function getSourcePath(sourceId: string): string {
  return join(getAppDataDir(), "sources", sourceId);
}

/** Creates a directory (and all parent directories) if it does not exist. */
export async function ensureDir(dirPath: string): Promise<void> {
  await mkdir(dirPath, { recursive: true });
}

/** Writes data to a file, creating parent directories as needed. */
export async function writeLocalFile(
  filePath: string,
  data: Buffer | string
): Promise<void> {
  await ensureDir(dirname(filePath));
  await fsWriteFile(filePath, data);
}

/** Reads a file and returns its contents as a Buffer. */
export async function readLocalFile(filePath: string): Promise<Buffer> {
  return fsReadFile(filePath);
}

/** Deletes a file if it exists. */
export async function deleteFile(filePath: string): Promise<void> {
  try {
    await unlink(filePath);
  } catch (err: unknown) {
    if (err instanceof Error && "code" in err && (err as NodeJS.ErrnoException).code === "ENOENT") {
      return;
    }
    throw err;
  }
}

/** Checks whether a file exists. */
export async function fileExists(filePath: string): Promise<boolean> {
  try {
    await stat(filePath);
    return true;
  } catch {
    return false;
  }
}

/** Lists filenames in a directory. Returns empty array if dir does not exist. */
export async function listFiles(dirPath: string): Promise<string[]> {
  try {
    const entries = await readdir(dirPath, { withFileTypes: true });
    return entries
      .filter((entry) => entry.isFile())
      .map((entry) => entry.name);
  } catch (err: unknown) {
    if (err instanceof Error && "code" in err && (err as NodeJS.ErrnoException).code === "ENOENT") {
      return [];
    }
    throw err;
  }
}
