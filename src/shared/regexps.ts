// EVM regexps
//
// These spell out both cases rather than using the i flag, so that they
// can be combined with the case-sensitive Solana regexp.
export const RE_EVM_ADDRESS = /0x[0-9a-fA-F]{40}\b/;
export const RE_EVM_BYTES32 = /\b(0x)?[0-9a-fA-F]{64}\b/;

// Solana regexps
export const RE_SOLANA_ADDRESS = /\b[1-9A-HJ-NP-Za-km-z]{32,44}\b/;

// Nano regexps (nano_ or the legacy xrb_ prefix, then 60 base32 characters)
export const RE_NANO_ADDRESS = /\b(?:nano|xrb)_[13][13-9a-km-uw-z]{59}\b/;

// Combined regexps
export const RE_ADDRESSES_OR_BYTES32 = new RegExp(
  `(${RE_EVM_ADDRESS.source}|${RE_EVM_BYTES32.source}|${RE_NANO_ADDRESS.source}|${RE_SOLANA_ADDRESS.source})`,
);
