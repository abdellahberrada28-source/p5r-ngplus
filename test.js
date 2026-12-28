// node test.js <path to a normal DATA.DAT>   (reads it, never writes it)
const assert = require('assert'), fs = require('fs'), crypto_ = require('crypto'), zlib = require('zlib');
const html = fs.readFileSync(__dirname + '/p5r-ngplus.html', 'utf8');
const { convert, crc32, KEY } = new Function(
  html.match(/<script id="core">([\s\S]*?)<\/script>/)[1] + 'return { convert, crc32, KEY };')();

// Independent decrypt with Node's own crypto and zlib.
function open(file) {
  assert.strictEqual(file.readUInt32LE(4), crc32(file.subarray(8)), 'file checksum');
  const d = crypto_.createDecipheriv('aes-256-cbc', KEY, file.subarray(16, 32)).setAutoPadding(false);
  const b = Buffer.concat([file.subarray(0, 32), d.update(file.subarray(32)), d.final()]);
  const hc = b.readUInt16LE(34), start = (hc + 15) & ~15;
  return {
    header: zlib.inflateSync(b.subarray(64, hc)),
    data: zlib.inflateSync(b.subarray(start, start + b.readUInt32LE(40))),
    dataCrc: b.readUInt32LE(48),
  };
}

(async () => {
  assert.strictEqual(crc32(Buffer.from('123456789')), 0x0376e6e7);
  const input = fs.readFileSync(process.argv[2]);
  const output = Buffer.from(await convert(new Uint8Array(input)));
  const before = open(input), after = open(output);
  assert.strictEqual(after.header[11], 1);
  after.header[11] = before.header[11];
  assert.deepStrictEqual(after.header, before.header, 'only the clear byte changes');
  assert.deepStrictEqual(after.data, before.data, 'game data untouched');
  assert.strictEqual(crc32(after.data), after.dataCrc);
  await assert.rejects(convert(new Uint8Array(output)), /already Clear Data/);
  const broken = Uint8Array.from(input); broken[100] ^= 1;
  await assert.rejects(convert(broken), /Checksum/);
  await assert.rejects(convert(new Uint8Array(200)), /not a P5R/);
  console.log('OK', input.length, '->', output.length, 'bytes');
})();
