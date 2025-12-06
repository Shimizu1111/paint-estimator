import { useState, useEffect } from 'react';
import type { Quote, QuoteItem } from '../types/quote';

const STORAGE_KEY = 'quotes';

function createSampleQuote(): Quote {
  const sampleItems: QuoteItem[] = [
    {
      id: '1',
      name: '足場',
      enabled: true,
      quantity: 100,
      unit: '㎡',
      unitPrice: 1000,
      subtotal: 100000
    },
    {
      id: '2',
      name: '高圧洗浄',
      enabled: true,
      quantity: 100,
      unit: '㎡',
      unitPrice: 200,
      subtotal: 20000
    },
    {
      id: '3',
      name: '下塗り',
      enabled: true,
      quantity: 100,
      unit: '㎡',
      unitPrice: 800,
      subtotal: 80000
    },
    {
      id: '4',
      name: '中塗り',
      enabled: true,
      quantity: 100,
      unit: '㎡',
      unitPrice: 900,
      subtotal: 90000
    },
    {
      id: '5',
      name: '上塗り',
      enabled: true,
      quantity: 100,
      unit: '㎡',
      unitPrice: 900,
      subtotal: 90000
    },
    {
      id: '6',
      name: '付帯部塗装',
      enabled: true,
      quantity: 50,
      unit: 'm',
      unitPrice: 1500,
      subtotal: 75000
    }
  ];

  const subtotal = sampleItems.reduce((sum, item) => sum + item.subtotal, 0);
  const tax = Math.floor(subtotal * 0.1);
  const total = subtotal + tax;

  return {
    id: 'sample-1',
    customerName: '田中太郎様',
    address: '東京都渋谷区神宮前1-1-1',
    buildingType: '戸建て',
    perimeter: 40,
    wallHeight: 2.5,
    wallArea: 100,
    items: sampleItems,
    subtotal,
    tax,
    total,
    cost: 350000,
    profit: total - 350000,
    profitRate: ((total - 350000) / total) * 100,
    note: 'サンプル見積です',
    createdAt: new Date().toISOString()
  };
}

export function useQuotes() {
  const [quotes, setQuotes] = useState<Quote[]>([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setQuotes(JSON.parse(stored));
      } else {
        const sampleQuote = createSampleQuote();
        const initialQuotes = [sampleQuote];
        setQuotes(initialQuotes);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(initialQuotes));
      }
    } catch (error) {
      console.error('Failed to load quotes from localStorage:', error);
      const sampleQuote = createSampleQuote();
      setQuotes([sampleQuote]);
    }
  }, []);

  const addQuote = (quote: Quote) => {
    const newQuotes = [...quotes, quote];
    setQuotes(newQuotes);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newQuotes));
  };

  const updateQuote = (updatedQuote: Quote) => {
    const newQuotes = quotes.map(quote =>
      quote.id === updatedQuote.id ? updatedQuote : quote
    );
    setQuotes(newQuotes);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newQuotes));
  };

  const getQuoteById = (id: string): Quote | undefined => {
    return quotes.find(quote => quote.id === id);
  };

  const deleteQuote = (id: string) => {
    const newQuotes = quotes.filter(quote => quote.id !== id);
    setQuotes(newQuotes);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newQuotes));
  };

  return {
    quotes,
    addQuote,
    updateQuote,
    getQuoteById,
    deleteQuote
  };
}