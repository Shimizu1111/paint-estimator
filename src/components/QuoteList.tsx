import React, { useState, useMemo } from 'react';
import type { Quote } from '../types/quote';
import { formatCurrency, formatDate } from '../utils/format';
import { useQuotes } from '../hooks/useQuotes';

interface QuoteListProps {
  onNavigate: (page: 'home' | 'form' | 'list' | 'preview', quote?: Quote) => void;
}

export function QuoteList({ onNavigate }: QuoteListProps) {
  const { quotes } = useQuotes();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredQuotes = useMemo(() => {
    if (!searchTerm) return quotes;
    
    return quotes.filter(quote =>
      quote.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (quote.address && quote.address.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [quotes, searchTerm]);

  const sortedQuotes = useMemo(() => {
    return filteredQuotes.sort((a, b) => {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [filteredQuotes]);

  const handlePreviewQuote = (quote: Quote) => {
    onNavigate('preview', quote);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">見積一覧</h2>

        {/* 検索とアクション */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="flex-1 max-w-md">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              お客様名・住所で検索
            </label>
            <input
              type="text"
              placeholder="検索キーワードを入力..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
          
          <div className="flex gap-3">
            <button
              onClick={() => onNavigate('form')}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              新しい見積を作成
            </button>
            <button
              onClick={() => onNavigate('home')}
              className="bg-gray-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-gray-700 transition-colors"
            >
              トップへ戻る
            </button>
          </div>
        </div>

        {/* 検索結果の表示 */}
        <div className="mb-4">
          <p className="text-sm text-gray-600">
            {searchTerm ? (
              <>検索結果: {filteredQuotes.length}件 / 全{quotes.length}件</>
            ) : (
              <>全{quotes.length}件</>
            )}
          </p>
        </div>

        {/* 見積一覧テーブル */}
        {sortedQuotes.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-gray-500 mb-4">
              {searchTerm ? '検索条件に一致する見積が見つかりません' : '保存された見積がありません'}
            </div>
            <button
              onClick={() => onNavigate('form')}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              最初の見積を作成する
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-50">
                  <th className="border border-gray-300 px-4 py-3 text-left font-medium text-gray-700">
                    お客様名
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-left font-medium text-gray-700">
                    現場住所
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-left font-medium text-gray-700">
                    建物タイプ
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-center font-medium text-gray-700">
                    外壁面積
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-right font-medium text-gray-700">
                    合計金額
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-center font-medium text-gray-700">
                    作成日
                  </th>
                  <th className="border border-gray-300 px-4 py-3 text-center font-medium text-gray-700">
                    操作
                  </th>
                </tr>
              </thead>
              <tbody>
                {sortedQuotes.map((quote) => (
                  <tr key={quote.id} className="hover:bg-gray-50">
                    <td className="border border-gray-300 px-4 py-3">
                      <div className="font-medium text-gray-900">{quote.customerName}</div>
                    </td>
                    <td className="border border-gray-300 px-4 py-3 text-gray-700">
                      {quote.address || '-'}
                    </td>
                    <td className="border border-gray-300 px-4 py-3 text-gray-700">
                      {quote.buildingType}
                    </td>
                    <td className="border border-gray-300 px-4 py-3 text-center text-gray-700">
                      {quote.wallArea}㎡
                    </td>
                    <td className="border border-gray-300 px-4 py-3 text-right">
                      <span className="font-medium text-blue-600">
                        {formatCurrency(quote.total)}円
                      </span>
                      {quote.profitRate && (
                        <div className="text-xs text-green-600">
                          粗利率 {quote.profitRate.toFixed(1)}%
                        </div>
                      )}
                    </td>
                    <td className="border border-gray-300 px-4 py-3 text-center text-gray-700">
                      {formatDate(quote.createdAt)}
                    </td>
                    <td className="border border-gray-300 px-4 py-3 text-center">
                      <button
                        onClick={() => handlePreviewQuote(quote)}
                        className="bg-blue-600 text-white px-3 py-1.5 rounded text-sm font-medium hover:bg-blue-700 transition-colors"
                      >
                        プレビュー
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* ページングは今回は実装しないが、データが多くなった場合の考慮点として記載 */}
        {sortedQuotes.length > 20 && (
          <div className="mt-6 text-center text-sm text-gray-500">
            表示件数が多い場合は、検索機能をご利用ください
          </div>
        )}
      </div>
    </div>
  );
}