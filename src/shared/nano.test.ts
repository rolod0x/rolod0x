import { getCanonicalNanoAddress, isNanoAddress } from './nano';

// The genesis account, and an account whose public key is the bytes 0x00..0x1f.
const GENESIS = 'nano_3t6k35gi95xu6tergt6p69ck76ogmitsa8mnijtpxm9fkcm736xtoncuohr3';
const COUNTING = 'nano_11131a3ia3a81w61k4id3i8iw5ri46b3871o4rdji8at5eg3t9izij86w3hz';

describe('isNanoAddress', () => {
  it.each([GENESIS, COUNTING, 'xrb_' + GENESIS.slice(5)])('accepts %s', address => {
    expect(isNanoAddress(address)).toBe(true);
  });

  it('rejects a bad checksum', () => {
    expect(isNanoAddress(GENESIS.slice(0, -1) + '1')).toBe(false);
  });

  it('rejects a changed public key', () => {
    expect(isNanoAddress(GENESIS.replace('3t6k', '3t6m'))).toBe(false);
  });

  it.each([
    ['too short', GENESIS.slice(0, -1)],
    ['too long', GENESIS + '1'],
    ['uppercase', GENESIS.toUpperCase()],
    ['bad first character', 'nano_5' + GENESIS.slice(6)],
    ['character outside the alphabet', GENESIS.replace('t6k', 't0k')],
    ['other prefix', 'ban_' + GENESIS.slice(5)],
    ['empty', ''],
  ])('rejects %s', (_name, address) => {
    expect(isNanoAddress(address)).toBe(false);
  });
});

describe('getCanonicalNanoAddress', () => {
  it('keeps a nano_ address', () => {
    expect(getCanonicalNanoAddress(GENESIS)).toBe(GENESIS);
  });

  it('turns the legacy xrb_ prefix into nano_', () => {
    expect(getCanonicalNanoAddress('xrb_' + GENESIS.slice(5))).toBe(GENESIS);
  });

  it('lowercases', () => {
    expect(getCanonicalNanoAddress(GENESIS.toUpperCase())).toBe(GENESIS);
  });

  it('returns null for a bad checksum', () => {
    expect(getCanonicalNanoAddress(GENESIS.slice(0, -1) + '1')).toBeNull();
  });
});
