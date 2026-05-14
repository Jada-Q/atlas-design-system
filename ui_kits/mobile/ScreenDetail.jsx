/* global React, IconBack, IconShare, severityFor, extinctionBadge */

function ScreenDetail({ settlement: s, onBack }) {
  if (!s) return null;
  const sev = severityFor(s.aging2050);
  // Synthesise an age-pyramid-ish breakdown from known fields.
  // The source product doesn't expose age bands per settlement; we model
  // child / adult / elder from child2020 + aging2020.
  const childPct = s.child2020;
  const elderPct = s.aging2020;
  const adultPct = Math.max(0, 100 - childPct - elderPct);
  const maxPct = Math.max(childPct, elderPct, adultPct);
  const bar = (p) => `${(p / maxPct) * 60}%`;

  return (
    <div className="app">
      <header className="detail-header">
        <button className="back" onClick={onBack}><IconBack size={16}/>戻る</button>
        <div className="city">{s.city}</div>
        <div className="name">{s.location.replace(`${s.city} `, '')}</div>
        <div className="meta">
          {s.isGenkai2020 && <span className="badge warn">限界集落</span>}
          {s.extinctionYear !== null && extinctionBadge(s.extinctionYear)}
          <span style={{marginLeft:'auto'}}><IconShare size={18} /></span>
        </div>
      </header>

      <div className="scroll">
        <div className="card">
          <h3 className="card-title">人口推移</h3>
          <div className="stat-grid">
            <div className="stat-cell">
              <div className="label">2020年</div>
              <div className="value">{s.pop2020.toLocaleString()}</div>
              <div className="sub">基準</div>
            </div>
            <div className="stat-cell">
              <div className="label">2050年</div>
              <div className="value">{s.pop2050.toLocaleString()}</div>
              <div className="sub">{(((s.pop2050 - s.pop2020) / s.pop2020) * 100).toFixed(1)}%</div>
            </div>
            <div className="stat-cell">
              <div className="label">2070年</div>
              <div className="value">{s.pop2070.toLocaleString()}</div>
              <div className="sub">長期予測</div>
            </div>
            <div className="stat-cell crit">
              <div className="label">2020 高齢化率</div>
              <div className="value">{s.aging2020.toFixed(1)}%</div>
              <div className="sub">65歳以上</div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">年齢構成 · 2020年</h3>
          <div className="pyramid">
            <div className="band elder">
              <span className="age">65+</span>
              <span className="bar" style={{width: bar(elderPct)}}></span>
              <span className="v">{elderPct.toFixed(1)}%</span>
            </div>
            <div className="band adult">
              <span className="age">15-64</span>
              <span className="bar" style={{width: bar(adultPct)}}></span>
              <span className="v">{adultPct.toFixed(1)}%</span>
            </div>
            <div className="band child">
              <span className="age">0-14</span>
              <span className="bar" style={{width: bar(childPct)}}></span>
              <span className="v">{childPct.toFixed(1)}%</span>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">予測タイムライン</h3>
          <div className="timeline">
            <div className="step">
              <div className="y">2020 · 基準</div>
              <div className="t">人口 {s.pop2020.toLocaleString()}人 · 高齢化率 {s.aging2020.toFixed(1)}%</div>
            </div>
            {s.genkaiYear !== null && (
              <div className="step warn">
                <div className="y">{s.genkaiYear} · 限界集落到達</div>
                <div className="t">高齢化率が50%を超える予測</div>
              </div>
            )}
            <div className="step">
              <div className="y">2050 · 中期</div>
              <div className="t">人口 {s.pop2050.toLocaleString()}人 · 高齢化率 {s.aging2050.toFixed(1)}%</div>
            </div>
            {s.extinctionYear !== null && (
              <div className="step crit">
                <div className="y">{s.extinctionYear} · 消滅予測</div>
                <div className="t">コホート要因法による推計</div>
              </div>
            )}
            <div className="step">
              <div className="y">2070 · 長期</div>
              <div className="t">人口 {s.pop2070.toLocaleString()}人</div>
            </div>
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">識別情報</h3>
          <div className="kv"><span className="k">市区町村</span><span className="v">{s.city}</span></div>
          <div className="kv"><span className="k">市区町村コード</span><span className="v">{s.muni_code}</span></div>
          <div className="kv"><span className="k">集落ID</span><span className="v">{s.id}</span></div>
          <div className="kv"><span className="k">2020年 子供割合</span><span className="v">{s.child2020.toFixed(1)}%</span></div>
        </div>
      </div>
    </div>
  );
}

window.ScreenDetail = ScreenDetail;
