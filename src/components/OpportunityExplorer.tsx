import { srcset } from '../data/photos';
import { url } from '../lib/url';
import { useMemo, useState } from 'react';
import { opportunities } from '../data/opportunities';

const filters = ['All', 'Speak', 'Build', 'Lead', 'Belong'] as const;
export default function OpportunityExplorer() {
  const [active, setActive] = useState<(typeof filters)[number]>('All');
  const [query, setQuery] = useState('');
  const results = useMemo(() => opportunities.filter((item) => (active === 'All' || item.type === active) && `${item.title} ${item.description}`.toLowerCase().includes(query.toLowerCase())), [active, query]);
  return <>
    <div className="explorer-controls">
      <div className="searchbox" role="search">
        <svg className="searchbox-icon" viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M16 16l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
        <label htmlFor="opp-search" className="sr-only">Search opportunities</label>
        <input id="opp-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={(e) => { if (e.key === 'Escape') setQuery(''); }} placeholder="Search by title or what you want to try" autoComplete="off" enterKeyHint="search" />
        {query && <button type="button" className="searchbox-clear" onClick={() => setQuery('')} aria-label="Clear search"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg></button>}
      </div>
      <div className="filter-row" role="group" aria-label="Opportunity category">{filters.map((filter) => <button type="button" className={active === filter ? 'active' : ''} aria-pressed={active === filter} onClick={() => setActive(filter)} key={filter}>{filter}</button>)}</div>
    </div>
    <p className="result-count" role="status" aria-live="polite">{results.length} {results.length === 1 ? 'place' : 'places'} to begin</p>
    {results.length ? <div className="opportunity-grid">{results.map((item, n) => <article className="opportunity-card" key={item.title}><img src={url(item.image)} srcSet={srcset(item.image)} sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 33vw" width={1400} height={933} loading={n < 3 ? undefined : 'lazy'} decoding="async" alt={item.imageAlt} /><div className="opportunity-card-copy"><span className={`tag tag-${item.type.toLowerCase()}`}>{item.type}</span><h2>{item.title}</h2><p>{item.description}</p><footer><small>{item.time}</small><a href={url(item.link)} aria-label={`Explore ${item.title}`}>Explore</a></footer></div></article>)}</div> : <div className="empty-state"><h2>Nothing quite matches yet.</h2><p>Try a different word or reset the filters.</p><button className="button" onClick={() => { setActive('All'); setQuery(''); }}>Show all opportunities</button></div>}
  </>;
}
