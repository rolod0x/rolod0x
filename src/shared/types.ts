export type Label = string;
export type Address = string;
export type Comment = string;
export enum AddressType {
  EVM = 'EVM',
  Solana = 'Solana',
  Nano = 'Nano',
}

export interface AddressLabel {
  address: Address;
  label: Label;
}

export interface LabelComment {
  label: Label;
  comment?: Comment;
}

export type LabelMap = Map<Address, LabelComment>;

export interface AddressLabelComment extends LabelComment {
  address: Address;
}

export type ParsedEntries = AddressLabelComment[];
