import { Label, Address } from './types';

// 0x for EVM addresses, nano_ (or xrb_) for Nano addresses, nothing for Solana.
const RE_ADDRESS_PREFIX = /^(0x|nano_|xrb_)/;

export function extractAddressDigits(address: Address, start: number, end: number): string {
  return address.replace(RE_ADDRESS_PREFIX, '').slice(start, end);
}

export class Formatter {
  formatString: string;

  constructor(_formatString: string) {
    this.formatString = _formatString;
  }

  format(label: Label, address: Address): string {
    const prefix = address.match(RE_ADDRESS_PREFIX)?.[0] ?? '';
    const trimmed = address.replace(RE_ADDRESS_PREFIX, '');
    return this.formatString
      .replace('%p', prefix)
      .replace('%n', label)
      .replace('%a', address)
      .replace(/%(\d+)l/, (_match, digits) => trimmed.slice(0, Number(digits)))
      .replace(/%(\d+)r/, (_match, digits) => trimmed.slice(-Number(digits)))
      .replaceAll(/%(-?\d+)i(\d+)/g, (_match, offset, length) => {
        const startAt = Number(offset) < 0 ? trimmed.length + Number(offset) : Number(offset);
        return trimmed.slice(startAt, startAt + Number(length));
      });
  }
}
