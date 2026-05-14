/* global React, IconSearch, IconFilter, IconChev */
const { useMemo: useMemoSL } = React;

function severityFor(rate) {
  if (rate >= 50) return { dot: '#dc2626', cls: 'aging-crit' };
  if (rate >= 45) return { dot: '#ea580c', cls: 'aging-high' };
  if (rate >= 40) return { dot: '#f59e0b', cls: 'aging-high' };
  if (rate >= 35) return { dot: '#eab308', cls: 'aging-mid' };
  if (rate >= 30) return { dot: '#84cc16', cls: '' };
  return { dot: '#22c55e', cls: '' };
}

function extinctionBadge(year) {
  if (year === null) return null;
  if (year <= 2030) return <span className="badge crit">{year}</span>;
  if (year <= 2050) return <span className="badge warn">{year}</span>;
  return <span className="badge watch">{year}</span>;
}

function ScreenList({ settlements, filter, setFilter, onOpenDetail }) {
  const totalPop2020 = useMemoSL(() => settlements.reduce((s, d) => s + d.pop2020, 0), [settlements]);
  const totalPop2050 = useMemoSL(() => settlements.reduce((s, d) => s + d.pop2050, 0), [settlements]);
  const genkaiCount   = useMemoSL(() => settlements.filter(d => d.isGenkai2020).length, [settlements]);
  const extinctCount  = useMemoSL(() => settlements.filter(d => d.extinctionYear !== null && d.extinctionYear <= 2050).length, [settlements]);

  const rows = useMemoSL(() => {
    let r = settlements;
    if (filter === 'genkai')  r = r.filter(s => s.isGenkai2020);
    if (filter === 'extinct') r = r.filter(s => s.extinctionYear !== null);
    // Default: sort by aging desc (high risk first) so the user always sees something interesting
    return [...r].sort((a, b) => b.aging2020 - a.aging2020).slice(0, 60);
  }, [settlements, filter]);

  return (
    <div className="app">
      <header className="app-header">
        <div className="row">
          <div>
            <h1>ATLAS</h1>
            <div className="sub">秋田県 集落消滅予測</div>
          </div>
          <button className="iconbtn" aria-label="filter"><IconFilter size={18} /></button>
        </div>
        <label className="search">
          <IconSearch size={16} />
          <input placeholder="集落・市区町村を検索" />
        </label>
      </header>

      <div className="chip-row">
        {[
          { id: 'all',     label: '全て' },
          { id: 'genkai',  label: '限界集落' },
          { id: 'extinct', label: '消滅予測' },
          { id: 'aging',   label: '高齢化50%+' },
          { id: 'tiny',    label: '人口10人未満' },
        ].map(c => (
          <button key={c.id} className="chip" aria-pressed={filter === c.id}
                  onClick={() => setFilter(c.id)}>
            {c.label}
          </button>
        ))}
      </div>

      <div className="scroll">
        <div className="card">
          <h3 className="card-title">秋田県全体 · 2020</h3>
          <div className="stat-grid">
            <div className="stat-cell">
              <div className="label">2020年人口</div>
              <div className="value">{totalPop2020.toLocaleString()}</div>
              <div className="sub">2050: {totalPop2050.toLocaleString()}</div>
            </div>
            <div className="stat-cell crit">
              <div className="label">人口変化率</div>
              <div className="value">{(((totalPop2050 - totalPop2020) / totalPop2020) * 100).toFixed(1)}%</div>
              <div className="sub">2020→2050</div>
            </div>
            <div className="stat-cell">
              <div className="label">限界集落</div>
              <div className="value">{genkaiCount.toLocaleString()}</div>
              <div className="sub">全{settlements.length.toLocaleString()}件</div>
            </div>
            <div className="stat-cell">
              <div className="label">2050年消滅予測</div>
              <div className="value">{extinctCount.toLocaleString()}</div>
              <div className="sub">予測モデル基準</div>
            </div>
          </div>
        </div>

        <div className="section-head" style={{padding:'4px 0 6px'}}>
          <h3>高齢化率順</h3>
          <span className="count">{rows.length} 件</span>
        </div>
        <div className="card" style={{padding:'0 14px'}}>
          <div className="list">
            {rows.slice(0, 12).map(s => {
              const sev = severityFor(s.aging2020);
              return (
                <button
                  key={s.id}
                  className="list-row"
                  onClick={() => onOpenDetail(s)}
                  style={{
                    background: 'none', border: 0, padding: '12px 0',
                    font: 'inherit', color: 'inherit', textAlign: 'left',
                    width: '100%', cursor: 'pointer',
                  }}
                >
                  <span className="severity-dot" style={{background: sev.dot}} />
                  <div className="info">
                    <div className="city">{s.city}</div>
                    <div className="name">{s.location.replace(`${s.city} `, '')}</div>
                  </div>
                  <div className="stats">
                    <div className="pop">{s.pop2020.toLocaleString()}人</div>
                    <div className={`agi ${sev.cls}`}>{s.aging2020.toFixed(1)}%</div>
                  </div>
                  <span className="chev">›</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

window.ScreenList = ScreenList;
window.severityFor = severityFor;
window.extinctionBadge = extinctionBadge;
