export type QuoteItem = {
  id: string;
  name: string;      // 足場、高圧洗浄など
  enabled: boolean;
  quantity: number;
  unit: string;      // ㎡など
  unitPrice: number;
  subtotal: number;
};

export type BuildingType = "戸建て" | "アパート" | "マンション";

export type Quote = {
  id: string;
  customerName: string;
  address: string;
  buildingType: BuildingType;
  perimeter: number;
  wallHeight: number;
  wallArea: number;
  items: QuoteItem[];
  subtotal: number;
  tax: number;
  total: number;
  cost?: number;
  profit?: number;
  profitRate?: number;
  note?: string;
  createdAt: string; // ISO文字列
};