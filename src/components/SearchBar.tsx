import React, { useState, useEffect, useRef } from 'react';
import { Search, X, Loader2, AlertCircle } from 'lucide-react';
import { createDebouncedSearch, SearchExecutionResult } from '../lib/search';

export interface SearchBarProps<T = unknown> {
  onResults: (results: T[] | null, error?: string | null) => void;
  searchFn: (query: string, signal: AbortSignal) => Promise<T[]>;
  placeholder?: string;
  debounceMs?: number;
  maxLength?: number;
  clientId?: string;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Accessible, Rate-Limited & Debounced Search Bar.
 * Cancels obsolete requests via AbortController and displays HTTP 429 Retry-After feedback.
 */
export default function SearchBar<T = unknown>({
  onResults,
  searchFn,
  placeholder = 'Rechercher un guide, un héros ou une mécanique...',
  debounceMs = 300,
  maxLength = 100,
  clientId = 'wiki-client',
  className = '',
  style
}: SearchBarProps<T>) {
  const [value, setValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const debouncedRef = useRef(createDebouncedSearch(searchFn, debounceMs, { maxLength }));

  useEffect(() => {
    debouncedRef.current = createDebouncedSearch(searchFn, debounceMs, { maxLength });
    return () => {
      debouncedRef.current.cancel();
    };
  }, [searchFn, debounceMs, maxLength]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawVal = e.target.value;
    setValue(rawVal);
    setErrorMsg(null);

    const trimmed = rawVal.trim();
    if (!trimmed) {
      debouncedRef.current.cancel();
      setLoading(false);
      onResults(null);
      return;
    }

    if (trimmed.length > maxLength) {
      const msg = `Requête limitée à ${maxLength} caractères.`;
      setErrorMsg(msg);
      onResults(null, msg);
      return;
    }

    setLoading(true);

    debouncedRef.current
      .search(rawVal, clientId)
      .then((res: SearchExecutionResult<T>) => {
        setLoading(false);
        if (res.status === 429) {
          const retryAfter = res.headers?.['Retry-After'] || '60';
          const msg = `Trop de requêtes (HTTP 429). Veuillez patienter ${retryAfter}s.`;
          setErrorMsg(msg);
          onResults(null, msg);
        } else if (res.status === 200 && res.data) {
          setErrorMsg(null);
          onResults(res.data);
        } else if (res.error) {
          setErrorMsg(res.error);
          onResults(null, res.error);
        }
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setLoading(false);
          setErrorMsg(err.message || 'Erreur lors de la recherche');
          onResults(null, err.message);
        }
      });
  };

  const handleClear = () => {
    setValue('');
    setErrorMsg(null);
    setLoading(false);
    debouncedRef.current.cancel();
    onResults(null);
  };

  return (
    <div className={`wiki-search-container ${className}`.trim()} style={{ position: 'relative', width: '100%', maxWidth: '640px', ...style }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          background: 'rgba(6, 7, 16, 0.85)',
          border: `1px solid ${errorMsg ? '#ff4d4f' : 'var(--border, rgba(201, 168, 76, 0.3))'}`,
          borderRadius: '8px',
          padding: '0.6rem 0.9rem',
          transition: 'all 0.2s ease',
          boxShadow: '0 2px 8px rgba(0,0,0,0.3)'
        }}
      >
        <Search size={18} style={{ color: 'var(--gold, #C9A84C)', marginRight: '0.6rem', flexShrink: 0 }} />
        <input
          type="text"
          value={value}
          onChange={handleChange}
          placeholder={placeholder}
          maxLength={maxLength + 10}
          aria-label="Recherche"
          style={{
            flex: 1,
            background: 'transparent',
            border: 'none',
            outline: 'none',
            color: 'var(--text-primary, #FFFFFF)',
            fontSize: '0.95rem',
            fontFamily: 'var(--font-body, sans-serif)'
          }}
        />
        {loading && <Loader2 size={16} className="spin" style={{ color: 'var(--gold, #C9A84C)', marginLeft: '0.5rem' }} />}
        {value && !loading && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Effacer la recherche"
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--text-dim, #71717A)',
              padding: 0,
              display: 'flex',
              alignItems: 'center',
              marginLeft: '0.5rem'
            }}
          >
            <X size={16} />
          </button>
        )}
      </div>

      {errorMsg && (
        <div
          role="alert"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            color: '#ff4d4f',
            fontSize: '0.8rem',
            marginTop: '0.4rem',
            paddingLeft: '0.2rem'
          }}
        >
          <AlertCircle size={14} />
          <span>{errorMsg}</span>
        </div>
      )}
    </div>
  );
}
