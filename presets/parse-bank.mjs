const slotCount = 60;
const presetWords = 758;
const endMarker = 0xafb1aca7;
const presetNames = new TextDecoder("windows-1252");

function decodeName(buffer, offset) {
  return presetNames.decode(new Uint8Array(buffer, offset, 8)).replace(/[\0 ]+$/g, "");
}

export function parseCurrentPreset(buffer) {
  const data = new DataView(buffer);
  if (data.byteLength < 16 || data.getUint32(0) !== 0x58504352 ||
      data.getUint32(8, true) + 16 !== data.byteLength) {
    throw new Error("Invalid XPCR configuration");
  }
  const end = data.byteLength - 4;
  let active;
  let offset = 12;
  while (offset + 16 <= end) {
    const length = data.getUint32(offset + 8, true);
    if (offset + 16 + length > end) {
      throw new Error("Truncated configuration section");
    }
    if (data.getUint32(offset) === 0x58435552) {
      if (active || length !== 16 + presetWords * 2 ||
          data.getUint32(offset + 12 + length, true) !== 0xadaabca7) {
        throw new Error("Invalid current preset");
      }
      const index = data.getUint32(offset + 12, true);
      active = {
        slot: index < slotCount ? index + 1 : null,
        name: decodeName(buffer, offset + 18),
        nameBytes: new Uint8Array(buffer.slice(offset + 18, offset + 28)),
        parameters: new Uint8Array(buffer.slice(offset + 28, offset + 12 + length)),
        offset: offset + 12,
      };
    }
    offset += 16 + length;
  }
  if (!active || offset !== end || data.getUint32(end, true) !== 0xadbcafa7) {
    throw new Error("Invalid configuration footer or missing current preset");
  }
  return active;
}

export function parseBank(buffer) {
  const data = new DataView(buffer);
  let offset = 72;

  function take(size) {
    const start = offset;
    offset += size;
    if (offset > data.byteLength) {
      throw new Error("Truncated preset bank");
    }
    return start;
  }

  if (data.byteLength < offset || data.getUint32(0) !== 0x58534e50 ||
      data.getUint32(4, true) !== 1 || data.getUint32(8, true) + 16 !== data.byteLength) {
    throw new Error("Invalid XSNP preset bank");
  }

  const presets = [];
  let slot = data.getUint32(take(4), true);
  if (slot < slotCount) {
    const readPreset = (nameOffset, parameters) => ({
      slot: slot + 1,
      name: decodeName(buffer, nameOffset),
      nameBytes: new Uint8Array(buffer.slice(nameOffset, nameOffset + 10)),
      parameters,
      locked: Boolean(data.getUint8(12 + slot) & 1),
    });
    const firstName = take(10);
    const start = take(presetWords * 2);
    let parameters = new Uint8Array(buffer.slice(start, start + presetWords * 2));
    presets.push(readPreset(firstName, parameters));

    while (true) {
      const next = data.getUint16(take(2), true);
      if (next === 0) {
        break;
      }
      if (next <= slot || next >= slotCount) {
        throw new Error("Invalid preset slot");
      }
      slot = next;
      const nameOffset = take(10);
      parameters = parameters.slice();

      let remaining = presetWords;
      while (remaining > 0) {
        const skip = data.getUint16(take(2), true);
        remaining -= skip;
        if (remaining === 0) {
          break;
        }
        const literals = data.getUint16(take(2), true);
        remaining -= literals;
        if (remaining < 0 || skip + literals === 0) {
          throw new Error("Invalid preset data");
        }
        const literalOffset = take(literals * 2);
        const position = (presetWords - remaining - literals) * 2;
        parameters.set(new Uint8Array(buffer, literalOffset, literals * 2), position);
      }
      presets.push(readPreset(nameOffset, parameters));
    }
  } else if (slot !== slotCount) {
    throw new Error("Invalid first preset slot");
  }
  if (data.getUint32(take(4), true) !== endMarker || offset !== data.byteLength) {
    throw new Error("Invalid preset bank terminator");
  }
  return presets;
}

export function prepareRecall(snapshot, preset) {
  const active = parseCurrentPreset(snapshot);
  const result = snapshot.slice(0);
  const data = new DataView(result);
  data.setUint32(active.offset, preset.slot - 1, true);
  const bytes = new Uint8Array(result);
  bytes.set(preset.nameBytes, active.offset + 6);
  bytes.set(preset.parameters, active.offset + 16);
  return result;
}

function delta(previous, next) {
  const equal = position =>
    previous[position * 2] === next[position * 2] &&
    previous[position * 2 + 1] === next[position * 2 + 1];
  const encoded = [];
  let position = 0;
  while (position < presetWords) {
    let start = position;
    while (position < presetWords && equal(position)) {
      position++;
    }
    const skip = position - start;
    encoded.push(skip & 255, skip >> 8);
    if (position === presetWords) {
      break;
    }
    start = position;
    let lastChange = position;
    while (position < presetWords && position - lastChange <= 3) {
      if (!equal(position)) {
        lastChange = position;
      }
      position++;
    }
    position = lastChange + 1;
    const count = position - start;
    encoded.push(count & 255, count >> 8, ...next.subarray(start * 2, position * 2));
  }
  return encoded;
}

export function encodeBank(original, presets) {
  const encoded = Array.from(new Uint8Array(original, 0, 72));
  let previous;
  for (const preset of [...presets].sort((a, b) => a.slot - b.slot)) {
    encoded.push(preset.slot - 1, 0);
    if (!previous) {
      encoded.push(0, 0);
    }
    encoded.push(...preset.nameBytes);
    for (const value of previous ? delta(previous, preset.parameters) : preset.parameters) {
      encoded.push(value);
    }
    previous = preset.parameters;
  }
  encoded.push(...(previous ? [0, 0] : [60, 0, 0, 0]), 0xa7, 0xac, 0xb1, 0xaf);
  const result = new Uint8Array(encoded).buffer;
  new DataView(result).setUint32(8, result.byteLength - 16, true);
  return result;
}

export function bytesEqual(left, right) {
  return left.length === right.length && left.every((value, index) => value === right[index]);
}
