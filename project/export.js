import fs from "node:fs";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
process.chdir(fileURLToPath(new URL(".", import.meta.url)));
const dir = "src/assets/",
  file = (prefix) =>
    dir +
    fs.readdirSync(dir).find((x) => x.startsWith(prefix) && x.endsWith(".js"));
fs.mkdirSync("models", { recursive: true });
function worker(prefix) {
  let result,
    ctx = { TextDecoder, postMessage: (m) => (result = m) };
  vm.runInNewContext(fs.readFileSync(file(prefix + ".worker"), "utf8"), ctx);
  return (data) => {
    ctx.onmessage({ data });
    if (result.error) throw Error(result.error);
    return result.out || result.home.groups;
  };
}
const prep = worker("prep"),
  inside = worker("interior"),
  parcel = worker("parcel");
const clamp = (x) => Math.max(0, Math.min(1, x));
const u32 = (n) => {
  let b = Buffer.alloc(4);
  b.writeUInt32LE(n);
  return b;
};
const pad = (b, v = 0) =>
  Buffer.concat([b, Buffer.alloc((4 - (b.length % 4)) % 4, v)]);
async function save(id, groups, images = []) {
  const g = {
    asset: { version: "2.0", generator: "Nawara worker export" },
    scene: 0,
    scenes: [{ nodes: [] }],
    nodes: [],
    meshes: [],
    materials: [],
    accessors: [],
    bufferViews: [],
    buffers: [],
  };
  let chunks = [],
    size = 0,
    triangles = 0;
  function view(bytes) {
    let b = pad(Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength));
    chunks.push(b);
    g.bufferViews.push({
      buffer: 0,
      byteOffset: size,
      byteLength: bytes.byteLength,
    });
    size += b.length;
    return g.bufferViews.length - 1;
  }
  function attr(a, k = 3, bounds = false) {
    let o = {
      bufferView: view(a),
      componentType: k === 1 ? 5125 : 5126,
      type: k === 1 ? "SCALAR" : "VEC" + k,
      count: a.length / k,
    };
    g.bufferViews[o.bufferView].target = k === 1 ? 34963 : 34962;
    if (bounds) {
      o.min = [Infinity, Infinity, Infinity];
      o.max = o.min.map(() => -Infinity);
      a.forEach((v, i) => {
        if (!Number.isFinite(v)) throw Error(id);
        let j = i % 3;
        o.min[j] = Math.min(o.min[j], v);
        o.max[j] = Math.max(o.max[j], v);
      });
    }
    return g.accessors.push(o) - 1;
  }
  if (images.length) {
    const sharp = (await import("node:module")).createRequire(import.meta.url)(
      "sharp",
    );
    g.images = [];
    for (let { bytes } of images) {
      const png = await sharp(Buffer.from(bytes)).png().toBuffer();
      g.images.push({ mimeType: "image/png", bufferView: view(png) });
    }
    g.textures = images.map((_, source) => ({ source }));
  }
  for (let [key, m] of Object.entries(groups)) {
    let { position: p, normal: n, index: i, color: c, uv, src: s = {} } = m;
    if (!p?.length || i?.length === 0) continue;
    let name = m.name || s.name || key,
      attributes = { POSITION: attr(p, 3, true) };
    if (n?.length === p.length) {
      for (let j = 0; j < n.length; j += 3) {
        let len = Math.hypot(n[j], n[j + 1], n[j + 2]);
        if (len > 0) {
          for (let k = 0; k < 3; k++) n[j + k] /= len;
        } else n[j + 1] = 1;
      }
      attributes.NORMAL = attr(n);
    }
    if (c?.length === p.length)
      attributes.COLOR_0 = attr(Float32Array.from(c, clamp));
    if (uv?.length === (p.length * 2) / 3) attributes.TEXCOORD_0 = attr(uv, 2);
    if (m.uv1?.length === (p.length * 2) / 3)
      attributes.TEXCOORD_1 = attr(m.uv1, 2);
    let rgb = /^#[a-f0-9]{6}$/i.test(s.color)
      ? s.color
          .slice(1)
          .match(/../g)
          .map((x) => (parseInt(x, 16) / 255) ** 2.2)
      : [1, 1, 1];
    let alpha = s.opacity ?? (/glass/i.test(name) ? 0.4 : 1);
    let mat = {
      name,
      doubleSided: true,
      pbrMetallicRoughness: {
        baseColorFactor: [...rgb, alpha],
        roughnessFactor: s.roughness ?? 0.75,
        metallicFactor: s.metalness ?? 0,
      },
    };
    if (alpha < 1) mat.alphaMode = "BLEND";
    if (m.img != null && attributes.TEXCOORD_0 != null && g.textures?.[m.img])
      mat.pbrMetallicRoughness.baseColorTexture = { index: Number(m.img) };
    let prim = { attributes, material: g.materials.push(mat) - 1 };
    if (i) {
      if (i.some((v) => v >= p.length / 3)) throw Error("index range");
      prim.indices = attr(Uint32Array.from(i), 1);
    }
    triangles += (i?.length ?? p.length / 3) / 3;
    let node = { name, mesh: g.meshes.push({ name, primitives: [prim] }) - 1 };
    if (m.at) node.translation = m.at;
    g.nodes.push(node);
  }
  g.nodes.forEach((node, i) => {
    let parent = groups.find?.((m) => m.name === node.name)?.up,
      up = g.nodes.find((n) => n.name === parent);
    if (up) (up.children ??= []).push(i);
    else g.scenes[0].nodes.push(i);
  });
  g.buffers.push({ byteLength: size });
  let json = pad(Buffer.from(JSON.stringify(g)), 32);
  fs.writeFileSync(
    "models/" + id + ".glb",
    Buffer.concat([
      Buffer.from("glTF"),
      u32(2),
      u32(28 + json.length + size),
      u32(json.length),
      Buffer.from("JSON"),
      json,
      u32(size),
      u32(0x004e4942),
      ...chunks,
    ]),
  );
  console.log(id, g.nodes.length, triangles);
}
for (let id of ["kabul-plaza-12", "darulaman-tower", "villa"]) {
  let model =
    id === "kabul-plaza-12"
      ? undefined
      : (await import("./" + file(id + "-").replace(/\.avif$/, ".js"))).default;
  await save(id, prep({ job: "building", arg: { model } }).meshes);
}
for (let id of ["plaza", "darulaman", "villa0", "villa1", "villa2"])
  await save(id + "-interior", inside({ id }));
for (let project of JSON.parse(fs.readFileSync("src/projects/list.json"))) {
  let model = parcel({
    key: project.slug,
    project,
    bytes: new Uint8Array(fs.readFileSync("src/projects/" + project.model)),
  });
  await save(project.slug, model.meshes, model.images);
}
await save("crane", prep({ job: "crane" }));
let { land, town } = prep({ job: "land", arg: false });
let position = [],
  index = [],
  color = [];
for (let k = 0; k < town.matrix.length / 16; k++) {
  let m = town.matrix.subarray(k * 16, k * 16 + 16);
  for (let x of [-0.5, 0.5])
    for (let y of [0, 1])
      for (let z of [-0.5, 0.5])
        for (let j = 0; j < 3; j++) {
          position.push(m[j] * x + m[j + 4] * y + m[j + 8] * z + m[j + 12]);
          color.push(town.color[3 * k + j]);
        }
  for (let v of [
    0, 1, 3, 0, 3, 2, 4, 6, 7, 4, 7, 5, 0, 4, 5, 0, 5, 1, 2, 3, 7, 2, 7, 6, 0,
    2, 6, 0, 6, 4, 1, 5, 7, 1, 7, 3,
  ])
    index.push(8 * k + v);
}
await save("landscape", {
  land,
  town: {
    position: new Float32Array(position),
    color: new Float32Array(color),
    index,
  },
});
