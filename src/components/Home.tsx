import React from 'react';

interface HomeProps {
  onNavigate: (page: 'home' | 'form' | 'list' | 'preview') => void;
}

export function Home({ onNavigate }: HomeProps) {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white rounded-lg shadow-md p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            外壁塗装・リフォーム向け かんたん見積シミュレーター
          </h2>
          <p className="text-lg text-gray-600 mb-6">
            効率的な見積作成で、お客様との信頼関係を築き、業務効率を向上させます
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="bg-red-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-red-800 mb-4">現場でよくある課題</h3>
            <ul className="space-y-3 text-red-700">
              <li className="flex items-start">
                <span className="inline-block w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                毎回、外壁の面積や金額を電卓で計算するのが大変
              </li>
              <li className="flex items-start">
                <span className="inline-block w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                担当者ごとに見積フォーマットがバラバラ
              </li>
              <li className="flex items-start">
                <span className="inline-block w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                粗利が感覚でしか分からない
              </li>
            </ul>
          </div>

          <div className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-xl font-semibold text-blue-800 mb-4">このツールでできること</h3>
            <ul className="space-y-3 text-blue-700">
              <li className="flex items-start">
                <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                外周と高さから外壁面積を自動計算
              </li>
              <li className="flex items-start">
                <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                よく使う工事項目（足場・塗装など）をテンプレ化
              </li>
              <li className="flex items-start">
                <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                粗利のシミュレーション
              </li>
              <li className="flex items-start">
                <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                過去の見積データの保存・参照
              </li>
              <li className="flex items-start">
                <span className="inline-block w-2 h-2 bg-blue-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                印刷・PDF出力で提案書として活用
              </li>
            </ul>
          </div>
        </div>

        <div className="text-center space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('form')}
              className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              新しい見積を作成
            </button>
            <button
              onClick={() => onNavigate('list')}
              className="bg-gray-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-gray-700 transition-colors"
            >
              見積一覧を見る
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-6">
            ※ デモ版のため、データはブラウザのローカルストレージに保存されます
          </p>
        </div>
      </div>
    </div>
  );
}