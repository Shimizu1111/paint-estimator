import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Home } from './components/Home';
import { QuoteForm } from './components/QuoteForm';
import { QuotePreview } from './components/QuotePreview';
import { QuoteList } from './components/QuoteList';
import type { Quote } from './types/quote';

type Page = 'home' | 'form' | 'list' | 'preview';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [currentQuote, setCurrentQuote] = useState<Quote | null>(null);
  const [editingQuote, setEditingQuote] = useState<Quote | null>(null);

  const handleNavigate = (page: Page, quote?: Quote) => {
    setCurrentPage(page);
    if (quote) {
      setCurrentQuote(quote);
    }
    if (page !== 'preview') {
      setCurrentQuote(null);
    }
    if (page !== 'form') {
      setEditingQuote(null);
    }
  };

  const handleEditQuote = (quote: Quote) => {
    setEditingQuote(quote);
    setCurrentPage('form');
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={handleNavigate} />;
      
      case 'form':
        return (
          <QuoteForm 
            onNavigate={handleNavigate} 
            initialQuote={editingQuote || undefined}
          />
        );
      
      case 'list':
        return <QuoteList onNavigate={handleNavigate} />;
      
      case 'preview':
        if (!currentQuote) {
          // プレビューページに直接アクセスした場合、ホームに戻す
          setCurrentPage('home');
          return <Home onNavigate={handleNavigate} />;
        }
        return (
          <QuotePreview 
            quote={currentQuote} 
            onNavigate={handleNavigate}
            onEdit={handleEditQuote}
          />
        );
      
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <Layout>
      {renderCurrentPage()}
    </Layout>
  );
}

export default App;