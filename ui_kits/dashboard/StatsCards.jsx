/* global React */
function StatsCards({ settlements }) {
  const totalPop2020 = settlements.reduce((s, d) => s + d.pop2020, 0);
  const totalPop2050 = settlements.reduce((s, d) => s + d.pop2050, 0);
  const genkaiCount = settlements.filter(d => d.isGenkai2020).length;
  const extinctBy2050 = settlements.filter(d => d.extinctionYear !== null && d.extinctionYear <= 2050).length;
  const extinctBy2100 = settlements.filter(d => d.extinctionYear !== null).length;

  const cards = [
    { label: '集落数',         value: settlements.length.toLocaleString(),     sub: '分析対象' },
    { label: '2020年人口',     value: totalPop2020.toLocaleString(),           sub: `2050年予測: ${totalPop2050.toLocaleString()}` },
    { label: '人口変化率',     value: `${(((totalPop2050 - totalPop2020) / totalPop2020) * 100).toFixed(1)}%`, sub: '2020→2050' },
    { label: '限界集落',       value: genkaiCount.toLocaleString(),            sub: `全体の${((genkaiCount / settlements.length) * 100).toFixed(1)}%` },
    { label: '2050年消滅予測', value: extinctBy2050.toLocaleString(),          sub: `2100年まで: ${extinctBy2100}` },
  ];

  return (
    <div className="grid-stats">
      {cards.map(c => (
        <div key={c.label} className="card pad stat">
          <div className="label">{c.label}</div>
          <div className="value">{c.value}</div>
          <div className="sub">{c.sub}</div>
        </div>
      ))}
    </div>
  );
}

window.StatsCards = StatsCards;
