import React from 'react';
import type { Quote } from '../types/quote';
import { formatCurrency, formatDate } from '../utils/format';
import { useQuotes } from '../hooks/useQuotes';

interface QuotePreviewProps {
  quote: Quote;
  onNavigate: (page: 'home' | 'form' | 'list' | 'preview') => void;
  onEdit?: (quote: Quote) => void;
}

export function QuotePreview({ quote, onNavigate, onEdit }: QuotePreviewProps) {
  const { addQuote, updateQuote, getQuoteById } = useQuotes();

  const handleSave = () => {
    const existingQuote = getQuoteById(quote.id);
    if (existingQuote) {
      updateQuote(quote);
    } else {
      addQuote(quote);
    }
    alert('見積を保存しました');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleEdit = () => {
    if (onEdit) {
      onEdit(quote);
    }
  };

  return (
    <div>
      {/* 印刷時に非表示になるボタン類 */}
      <div className="mb-6 print:hidden">
        <div className="flex flex-wrap gap-4 justify-center">
          <button
            onClick={handleSave}
            className="bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700 transition-colors"
          >
            この見積を保存
          </button>
          <button
            onClick={handlePrint}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            印刷 / PDF出力
          </button>
          <button
            onClick={handleEdit}
            className="bg-yellow-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-yellow-700 transition-colors"
          >
            編集に戻る
          </button>
          <button
            onClick={() => onNavigate('home')}
            className="bg-gray-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-gray-700 transition-colors"
          >
            トップに戻る
          </button>
        </div>
      </div>

      {/* 印刷可能な見積書 */}
      <div className="max-w-4xl mx-auto bg-white">
        <div className="border border-gray-300 p-8 print:border-0 print:p-4">
          {/* ヘッダー */}
          <div className="text-center mb-8 border-b-2 border-gray-800 pb-4">
            <h1 className="text-2xl font-bold text-gray-800">外壁塗装工事 見積書</h1>
            <p className="text-sm text-gray-600 mt-2">〇〇塗装 見積書（サンプル）</p>
            <p className="text-sm text-gray-600">作成日：{formatDate(quote.createdAt)}</p>
          </div>

          {/* お客様情報 */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b border-gray-300 pb-2">
                お客様情報
              </h2>
              <div className="space-y-2">
                <div className="flex">
                  <span className="w-20 text-gray-600">お客様：</span>
                  <span className="font-medium">{quote.customerName}</span>
                </div>
                {quote.address && (
                  <div className="flex">
                    <span className="w-20 text-gray-600">現場：</span>
                    <span>{quote.address}</span>
                  </div>
                )}
                <div className="flex">
                  <span className="w-20 text-gray-600">建物：</span>
                  <span>{quote.buildingType}</span>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b border-gray-300 pb-2">
                建物情報
              </h2>
              <div className="space-y-2">
                <div className="flex">
                  <span className="w-20 text-gray-600">外周：</span>
                  <span>{quote.perimeter}m</span>
                </div>
                <div className="flex">
                  <span className="w-20 text-gray-600">高さ：</span>
                  <span>{quote.wallHeight}m</span>
                </div>
                <div className="flex">
                  <span className="w-20 text-gray-600">面積：</span>
                  <span className="font-medium">{quote.wallArea}㎡</span>
                </div>
              </div>
            </div>
          </div>

          {/* 見積明細 */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-800 mb-4 border-b border-gray-300 pb-2">
              見積明細
            </h2>
            <table className="w-full border-collapse border border-gray-400">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-400 px-3 py-2 text-left text-sm font-semibold">項目名</th>
                  <th className="border border-gray-400 px-3 py-2 text-right text-sm font-semibold w-16">数量</th>
                  <th className="border border-gray-400 px-3 py-2 text-center text-sm font-semibold w-12">単位</th>
                  <th className="border border-gray-400 px-3 py-2 text-right text-sm font-semibold w-20">単価</th>
                  <th className="border border-gray-400 px-3 py-2 text-right text-sm font-semibold w-24">小計</th>
                </tr>
              </thead>
              <tbody>
                {quote.items
                  .filter(item => item.enabled)
                  .map((item) => (
                    <tr key={item.id}>
                      <td className="border border-gray-400 px-3 py-2 text-sm">{item.name}</td>
                      <td className="border border-gray-400 px-3 py-2 text-right text-sm">
                        {item.quantity.toFixed(1)}
                      </td>
                      <td className="border border-gray-400 px-3 py-2 text-center text-sm">
                        {item.unit}
                      </td>
                      <td className="border border-gray-400 px-3 py-2 text-right text-sm">
                        {formatCurrency(item.unitPrice)}
                      </td>
                      <td className="border border-gray-400 px-3 py-2 text-right text-sm">
                        {formatCurrency(item.subtotal)}
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>

          {/* 金額合計 */}
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              {quote.note && (
                <>
                  <h3 className="text-md font-semibold text-gray-800 mb-2">備考</h3>
                  <p className="text-sm text-gray-700 whitespace-pre-wrap">{quote.note}</p>
                </>
              )}
            </div>

            <div className="space-y-2">
              <div className="flex justify-between border-b pb-2">
                <span className="font-medium">小計</span>
                <span>{formatCurrency(quote.subtotal)}円</span>
              </div>
              <div className="flex justify-between border-b pb-2">
                <span className="font-medium">消費税（10%）</span>
                <span>{formatCurrency(quote.tax)}円</span>
              </div>
              <div className="flex justify-between border-b-2 border-gray-800 pb-2 text-lg font-bold">
                <span>合計（税込）</span>
                <span>{formatCurrency(quote.total)}円</span>
              </div>

              {quote.cost && quote.profit !== undefined && quote.profitRate !== undefined && (
                <div className="mt-4 bg-green-50 p-3 rounded">
                  <h4 className="font-semibold text-green-800 text-sm mb-2">粗利計算（内部資料）</h4>
                  <div className="text-sm space-y-1">
                    <div className="flex justify-between">
                      <span>想定原価</span>
                      <span>{formatCurrency(quote.cost)}円</span>
                    </div>
                    <div className="flex justify-between">
                      <span>粗利額</span>
                      <span className="font-medium">{formatCurrency(quote.profit)}円</span>
                    </div>
                    <div className="flex justify-between">
                      <span>粗利率</span>
                      <span className="font-medium">{quote.profitRate.toFixed(1)}%</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* フッター */}
          <div className="text-center text-sm text-gray-500 border-t border-gray-300 pt-4">
            <p>本見積書の有効期限は発行日から30日間です。</p>
            <p className="mt-2">ご不明な点がございましたら、お気軽にお問い合わせください。</p>
          </div>
        </div>
      </div>
    </div>
  );
}