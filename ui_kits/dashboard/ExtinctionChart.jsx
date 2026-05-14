/* global React, Recharts */
const { useMemo: useMemoEC } = React;

function ExtinctionChart({ settlements }) {
  const { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } = Recharts;

  const data = useMemoEC(() => {
    const decades = {};
    for (let y = 2020; y <= 2100; y += 10) decades[`${y}s`] = 0;
    for (const s of settlements) {
      if (s.extinctionYear === null) continue;
      const dec = Math.floor(s.extinctionYear / 10) * 10;
      const k = `${dec}s`;
      if (k in decades) decades[k]++;
    }
    return Object.entries(decades).map(([name, count]) => ({ name, count }));
  }, [settlements]);

  return (
    <div className="card pad">
      <h3 className="card-title">消滅予測タイムライン（10年ごと）</h3>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f4f4f5" />
          <XAxis dataKey="name" tick={{ fontSize: 11 }} />
          <YAxis tick={{ fontSize: 11 }} />
          <Tooltip formatter={(value) => [`${value} 集落`, '消滅予測数']} />
          <Bar dataKey="count" fill="#ef4444" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

window.ExtinctionChart = ExtinctionChart;
