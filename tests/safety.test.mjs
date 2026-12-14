import test from "node:test";
import assert from "node:assert/strict";
import { markScene, verifiedElements, safeReplace } from "../src/safety.ts";

const source = [{ id: "same", customData: { keep: true } }];
const ids = new Set(["same"]);
test("reject foreign cache even for identical IDs across three opens", () => {
  const wrong = JSON.stringify(markScene(source, "X"));
  for (const token of ["A", "B", "C"]) {
    for (const raw of [wrong, null, "[]", JSON.stringify(source)])
      assert.equal(verifiedElements(raw, token, ids), null);
    assert.deepEqual(verifiedElements(JSON.stringify(markScene(source, token)), token, ids), source);
  }
});
test("empty scene witness is stripped on first edit", () => {
  const raw = JSON.stringify([...markScene([], "A"), ...source]);
  assert.deepEqual(verifiedElements(raw, "A", new Set(["A"])), source);
});
function file(text) {
  return {name:"test.excalidraw", getFile:async()=>({text:async()=>text}),
    createWritable:async()=>({write:v=>text=v, close:async()=>{}})};
}
test("disk conflict and failed backup leave original intact", async () => {
  const target=file("external"), backup=file("");
  const dir={getDirectoryHandle:async()=>({getFileHandle:async()=>backup})};
  const replace=base=>safeReplace(dir,target,base,"new","conflict");
  await assert.rejects(replace("old"),/conflict/);
  await assert.rejects(safeReplace({},target,"external","new","conflict"));
  assert.equal(await (await target.getFile()).text(),"external");
  await replace("external");
  assert.equal(await (await backup.getFile()).text(),"external");
  assert.equal(await (await target.getFile()).text(),"new");
});
