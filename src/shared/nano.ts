import { blake2b } from '@noble/hashes/blake2b';

// A Nano address is a prefix (nano_, or the legacy xrb_), then 60
// characters of Nano's base32 alphabet: 52 encode 4 padding bits and the
// 32-byte public key, and the last 8 are a 5-byte blake2b checksum of the
// public key, in reverse byte order.
const ALPHABET = '13456789abcdefghijkmnopqrstuwxyz';
const RE_NANO_ADDRESS_EXACT = /^(?:nano|xrb)_[13][13-9a-km-uw-z]{59}$/;

function decodeBase32(chars: string): Uint8Array {
  const bits = Array.from(chars, c => ALPHABET.indexOf(c).toString(2).padStart(5, '0')).join('');
  const bytes = new Uint8Array(Math.floor(bits.length / 8));
  for (let i = 0; i < bytes.length; i++) {
    bytes[i] = parseInt(bits.slice(i * 8, i * 8 + 8), 2);
  }
  return bytes;
}

export function isNanoAddress(address: string): boolean {
  if (typeof address !== 'string' || !RE_NANO_ADDRESS_EXACT.test(address)) {
    return false;
  }
  const body = address.slice(address.indexOf('_') + 1);
  // 4 padding bits + 256 key bits = 260 bits = 52 characters.  Prefixing
  // four zero characters makes it 280 bits = 35 bytes, the key being the
  // last 32.
  const key = decodeBase32('1111' + body.slice(0, 52)).slice(-32);
  const checksum = decodeBase32(body.slice(52));
  const expected = blake2b(key, { dkLen: 5 }).reverse();
  return expected.every((byte, i) => byte === checksum[i]);
}

// The canonical form uses the nano_ prefix; xrb_ addresses are the same
// accounts.
export function getCanonicalNanoAddress(address: string): string | null {
  const lower = typeof address === 'string' ? address.toLowerCase() : '';
  if (!isNanoAddress(lower)) {
    return null;
  }
  return lower.replace(/^xrb_/, 'nano_');
}
