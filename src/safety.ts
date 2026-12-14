type ElementData = {
  id: string;
  isDeleted?: boolean;
  customData?: Record<string, unknown>;
  fileId?: string;
};

const key = "__betterWorkspaceSession";
const valid = (e: ElementData) => e && typeof e.id === "string" && e.id.length > 0;

export function markScene(elements: ElementData[], token: string) {
  if (!token || !elements.every(valid)) throw new Error("Invalid scene");
  // Empty documents need a witness too. Never serialize it to the workspace.
  if (!elements.some(e => !e.isDeleted)) {
    return [...elements, {
      id: token, type: "rectangle", x: 0, y: 0, width: 1, height: 1,
      opacity: 0, locked: true, strokeColor: "transparent", backgroundColor: "transparent",
      customData: { [key]: token },
    }];
  }
  return elements.map(e => ({
    ...e, customData: { ...e.customData, [key]: token },
  }));
}

export function verifiedElements(raw: string | null, token: string, original: Set<string>) {
  const elements: ElementData[] = JSON.parse(raw ?? "null");
  if (!token || !Array.isArray(elements) || !elements.every(valid)) return null;
  if (!elements.some(e => !e.isDeleted && original.has(e.id) && e.customData?.[key] === token)) return null;
  return elements.filter(e => !e.isDeleted && e.id !== token).map(e => {
    if (!e.customData || !(key in e.customData)) return e;
    const copy = { ...e, customData: { ...e.customData } };
    delete copy.customData[key];
    if (!Object.keys(copy.customData).length) delete (copy as ElementData).customData;
    return copy;
  });
}

export async function writeText(handle: FileSystemFileHandle, content: string) {
  const stream = await handle.createWritable();
  try {
    await stream.write(content);
    await stream.close();
  } catch (error) {
    await stream.abort().catch(() => undefined);
    throw error;
  }
}

export async function safeReplace(directory: FileSystemDirectoryHandle, handle: FileSystemFileHandle,
  baseline: string, next: string, conflict: string) {
  const check = async () => {
    if (await (await handle.getFile()).text() !== baseline) throw new Error(conflict);
  };
  await check();
  const folder = await directory.getDirectoryHandle(".better-excalidraw-backups", { create: true });
  const backup = await folder.getFileHandle(
    Date.now() + "-" + crypto.randomUUID() + "-" + handle.name.slice(-60), { create: true });
  await writeText(backup, baseline);
  if (await (await backup.getFile()).text() !== baseline) throw new Error(conflict);
  await check();
  await writeText(handle, next);
}
