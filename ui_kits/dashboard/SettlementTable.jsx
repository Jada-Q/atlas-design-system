/* global React */
const { useState: useStateST, useMemo: useMemoST } = React;

function SettlementTable({ settlements, selectedCity, onCitySelect }) {
  const [sortKey, setSortKey] = useStateST('extinctionYear');
  const [sortAsc, setSortAsc] = useStateST(true);
  const [filter, setFilter] = useStateST('all');

  const cities = useMemoST(() => {
    const set = new Set(settlements.map(s => s.city));
    return Array.from(set).sort();
  }, [settlements]);

  const filtered = useMemoST(() => {
    let data = settlements;
    if (selectedCity) data = data.filter(s => s.city === selectedCity);
    if (filter === 'genkai')  data = data.filter(s => s.isGenkai2020);
    if (filter === 'extinct') data = data.filter(s => s.extinctionYear !== null);
    return data;
  }, [settlements, selectedCity, filter]);

  const sorted = useMemoST(() => {
    return [...filtered].sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (av === null && bv === null) return 0;
      if (av === null) return 1;
      if (bv === null) return -1;
      return sortAsc ? av - bv : bv - av;
    });
  }, [filtered, sortKey, sortAsc]);

  function toggleSort(key) {
    if (sortKey === key) setSortAsc(!sortAsc);
    else { setSortKey(key); setSortAsc(true); }
  }

  function agingClass(rate) {
    if (rate >= 50) return 'aging-crit';
    if (rate >= 40) return 'aging-high';
    if (rate >= 30) return 'aging-mid';
    return '';
  }

  function extinctionBadge(year) {
    if (year === null) return <span className="dash">—</span>;
    if (year <= 2030) return <span className="badge crit">{year}</span>;
    if (year <= 2050) return <span className="badge warn">{year}</span>;
    return <span className="badge watch">{year}</span>;
  }

  const arrow = sortAsc ? ' ↑' : ' ↓';

  return (
    <div className="card table-shell">
      <div className="table-bar">
        <select
          className="select-native"
          value={selectedCity ?? ''}
          onChange={e => onCitySelect(e.target.value || null)}
        >
          <option value="">全市区町村</option>
          {cities.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <div style={{display:'flex',gap:4}}>
          {['all','genkai','extinct'].map(f => (
            <button
              key={f}
              className="chip"
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f === 'all' ? '全て' : f === 'genkai' ? '限界集落' : '消滅予測'}
            </button>
          ))}
        </div>
        <span className="count">{sorted.length.toLocaleString()} / {settlements.length.toLocaleString()} 件</span>
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>集落名</th>
              <th className="num" onClick={() => toggleSort('pop2020')}>人口2020{sortKey === 'pop2020' && arrow}</th>
              <th className="num" onClick={() => toggleSort('pop2050')}>人口2050{sortKey === 'pop2050' && arrow}</th>
              <th className="num" onClick={() => toggleSort('aging2020')}>65+% 2020{sortKey === 'aging2020' && arrow}</th>
              <th className="num" onClick={() => toggleSort('aging2050')}>65+% 2050{sortKey === 'aging2050' && arrow}</th>
              <th className="num" onClick={() => toggleSort('extinctionYear')}>消滅予測{sortKey === 'extinctionYear' && arrow}</th>
            </tr>
          </thead>
          <tbody>
            {sorted.slice(0, 200).map(s => (
              <tr key={s.id}>
                <td><span className="name">{s.location}</span></td>
                <td className="num">{s.pop2020.toLocaleString()}</td>
                <td className="num">{s.pop2050.toLocaleString()}</td>
                <td className={`num ${agingClass(s.aging2020)}`}>{s.aging2020.toFixed(1)}%</td>
                <td className={`num ${agingClass(s.aging2050)}`}>{s.aging2050.toFixed(1)}%</td>
                <td className="num">{extinctionBadge(s.extinctionYear)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {sorted.length > 200 && (
          <div className="row-overflow">上位200件を表示中（全{sorted.length.toLocaleString()}件）</div>
        )}
      </div>
    </div>
  );
}

window.SettlementTable = SettlementTable;
