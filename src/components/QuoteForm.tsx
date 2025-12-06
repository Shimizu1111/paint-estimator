import React, { useState, useMemo } from 'react';
import type { Quote, QuoteItem, BuildingType } from '../types/quote';
import { formatCurrency } from '../utils/format';

interface QuoteFormProps {
  onNavigate: (page: 'home' | 'form' | 'list' | 'preview', quote?: Quote) => void;
  initialQuote?: Quote;
}

const defaultItems: Omit<QuoteItem, 'id' | 'subtotal'>[] = [
  { name: '足場', enabled: true, quantity: 0, unit: '㎡', unitPrice: 1000 },
  { name: '高圧洗浄', enabled: true, quantity: 0, unit: '㎡', unitPrice: 200 },
  { name: '下塗り', enabled: true, quantity: 0, unit: '㎡', unitPrice: 800 },
  { name: '中塗り', enabled: true, quantity: 0, unit: '㎡', unitPrice: 900 },
  { name: '上塗り', enabled: true, quantity: 0, unit: '㎡', unitPrice: 900 },
  { name: '付帯部塗装', enabled: false, quantity: 0, unit: 'm', unitPrice: 1500 },
];

export function QuoteForm({ onNavigate, initialQuote }: QuoteFormProps) {
  const [customerName, setCustomerName] = useState(initialQuote?.customerName || '');
  const [address, setAddress] = useState(initialQuote?.address || '');
  const [buildingType, setBuildingType] = useState<BuildingType>(initialQuote?.buildingType || '戸建て');
  const [note, setNote] = useState(initialQuote?.note || '');
  const [perimeter, setPerimeter] = useState(initialQuote?.perimeter || 0);
  const [wallHeight, setWallHeight] = useState(initialQuote?.wallHeight || 0);
  const [cost, setCost] = useState(initialQuote?.cost || 0);
  
  const [items, setItems] = useState<QuoteItem[]>(() => {
    if (initialQuote?.items) {
      return initialQuote.items;
    }
    return defaultItems.map((item, index) => ({
      ...item,
      id: String(index + 1),
      subtotal: item.quantity * item.unitPrice
    }));
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const wallArea = useMemo(() => {
    return perimeter * wallHeight;
  }, [perimeter, wallHeight]);

  const updateItemQuantityBasedOnArea = (item: QuoteItem, newArea: number): QuoteItem => {
    if (item.unit === '㎡') {
      return {
        ...item,
        quantity: newArea,
        subtotal: newArea * item.unitPrice
      };
    }
    return item;
  };

  React.useEffect(() => {
    setItems(prevItems =>
      prevItems.map(item => updateItemQuantityBasedOnArea(item, wallArea))
    );
  }, [wallArea]);

  const updateItem = (id: string, updates: Partial<QuoteItem>) => {
    setItems(prevItems =>
      prevItems.map(item => {
        if (item.id === id) {
          const updatedItem = { ...item, ...updates };
          return {
            ...updatedItem,
            subtotal: updatedItem.quantity * updatedItem.unitPrice
          };
        }
        return item;
      })
    );
  };

  const calculations = useMemo(() => {
    const subtotal = items
      .filter(item => item.enabled)
      .reduce((sum, item) => sum + item.subtotal, 0);
    const tax = Math.floor(subtotal * 0.1);
    const total = subtotal + tax;
    const profit = cost > 0 ? total - cost : 0;
    const profitRate = cost > 0 && total > 0 ? (profit / total) * 100 : 0;

    return { subtotal, tax, total, profit, profitRate };
  }, [items, cost]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!customerName.trim()) {
      newErrors.customerName = 'お客様名を入力してください';
    }
    if (perimeter <= 0) {
      newErrors.perimeter = '外周は0より大きい値を入力してください';
    }
    if (wallHeight <= 0) {
      newErrors.wallHeight = '壁の高さは0より大きい値を入力してください';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handlePreview = () => {
    if (!validateForm()) return;

    const quote: Quote = {
      id: initialQuote?.id || `quote-${Date.now()}`,
      customerName,
      address,
      buildingType,
      perimeter,
      wallHeight,
      wallArea,
      items,
      subtotal: calculations.subtotal,
      tax: calculations.tax,
      total: calculations.total,
      cost: cost > 0 ? cost : undefined,
      profit: cost > 0 ? calculations.profit : undefined,
      profitRate: cost > 0 ? calculations.profitRate : undefined,
      note: note || undefined,
      createdAt: initialQuote?.createdAt || new Date().toISOString()
    };

    onNavigate('preview', quote);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">見積作成</h2>

        {/* 基本情報 */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">基本情報</h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                お客様名 <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.customerName ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.customerName && (
                <p className="text-red-500 text-sm mt-1">{errors.customerName}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                現場住所
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                建物タイプ
              </label>
              <select
                value={buildingType}
                onChange={(e) => setBuildingType(e.target.value as BuildingType)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="戸建て">戸建て</option>
                <option value="アパート">アパート</option>
                <option value="マンション">マンション</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                任意メモ
              </label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>
        </div>

        {/* 外壁面積計算 */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">外壁面積計算</h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                外周（m） <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                min="0"
                step="0.1"
                value={perimeter}
                onChange={(e) => setPerimeter(Number(e.target.value))}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.perimeter ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.perimeter && (
                <p className="text-red-500 text-sm mt-1">{errors.perimeter}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                壁の高さ（m） <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                min="0"
                step="0.1"
                value={wallHeight}
                onChange={(e) => setWallHeight(Number(e.target.value))}
                className={`w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.wallHeight ? 'border-red-500' : 'border-gray-300'
                }`}
              />
              {errors.wallHeight && (
                <p className="text-red-500 text-sm mt-1">{errors.wallHeight}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                外壁面積（㎡）
              </label>
              <input
                type="text"
                value={wallArea.toFixed(1)}
                readOnly
                className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
              />
            </div>
          </div>
        </div>

        {/* 工事項目 */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">工事項目</h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-300 px-4 py-2 text-left">含める</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">項目名</th>
                  <th className="border border-gray-300 px-4 py-2 text-right">数量</th>
                  <th className="border border-gray-300 px-4 py-2 text-left">単位</th>
                  <th className="border border-gray-300 px-4 py-2 text-right">単価（円）</th>
                  <th className="border border-gray-300 px-4 py-2 text-right">小計（円）</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id} className={item.enabled ? '' : 'opacity-50'}>
                    <td className="border border-gray-300 px-4 py-2">
                      <input
                        type="checkbox"
                        checked={item.enabled}
                        onChange={(e) => updateItem(item.id, { enabled: e.target.checked })}
                        className="w-4 h-4"
                      />
                    </td>
                    <td className="border border-gray-300 px-4 py-2">{item.name}</td>
                    <td className="border border-gray-300 px-4 py-2">
                      <input
                        type="number"
                        min="0"
                        step="0.1"
                        value={item.quantity}
                        onChange={(e) => updateItem(item.id, { quantity: Number(e.target.value) })}
                        disabled={!item.enabled}
                        className="w-full px-2 py-1 text-right border border-gray-200 rounded disabled:bg-gray-50"
                      />
                    </td>
                    <td className="border border-gray-300 px-4 py-2">{item.unit}</td>
                    <td className="border border-gray-300 px-4 py-2">
                      <input
                        type="number"
                        min="0"
                        value={item.unitPrice}
                        onChange={(e) => updateItem(item.id, { unitPrice: Number(e.target.value) })}
                        disabled={!item.enabled}
                        className="w-full px-2 py-1 text-right border border-gray-200 rounded disabled:bg-gray-50"
                      />
                    </td>
                    <td className="border border-gray-300 px-4 py-2 text-right">
                      {formatCurrency(item.subtotal)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 金額計算 */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">金額・粗利計算</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <div className="flex justify-between items-center border-b pb-2">
                <span className="font-medium">小計</span>
                <span className="text-lg">{formatCurrency(calculations.subtotal)}円</span>
              </div>
              <div className="flex justify-between items-center border-b pb-2">
                <span className="font-medium">消費税（10%）</span>
                <span className="text-lg">{formatCurrency(calculations.tax)}円</span>
              </div>
              <div className="flex justify-between items-center border-b-2 border-gray-400 pb-2">
                <span className="text-xl font-bold">合計（税込）</span>
                <span className="text-xl font-bold text-blue-600">
                  {formatCurrency(calculations.total)}円
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  想定原価（円）
                </label>
                <input
                  type="number"
                  min="0"
                  value={cost}
                  onChange={(e) => setCost(Number(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              {cost > 0 && (
                <div className="space-y-2 bg-green-50 p-4 rounded-lg">
                  <div className="flex justify-between">
                    <span className="font-medium">粗利額</span>
                    <span className="font-bold text-green-600">
                      {formatCurrency(calculations.profit)}円
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">粗利率</span>
                    <span className="font-bold text-green-600">
                      {calculations.profitRate.toFixed(1)}%
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* ボタン */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={handlePreview}
            className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            見積プレビューへ
          </button>
          <button
            onClick={() => onNavigate('home')}
            className="bg-gray-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-gray-700 transition-colors"
          >
            トップへ戻る
          </button>
        </div>
      </div>
    </div>
  );
}