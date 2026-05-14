/* global React, Recharts */
const { useMemo: useMemoMC } = React;

function MunicipalityChart({ municipalities }) {
  const { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } = Recharts;

  const data = useMemoMC(() => {
    return [...municipalities]
      .sort((a, b) => b.pop2020 - a.pop2020)
      .slice(0, 15)
      .map(m => ({
        shortName: m.name,
        pop2020: m.pop2020,
        pop2050: m.pop2050,
      }));
  }, [municipalities]);

  return (
    <div className="card pad">
      <h3 className="card-title">市区町村別人口推移（2020→2050）</h3>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f4f4f5" />
          <XAxis dataKey="shortName" tick={{ fontSize: 10 }} interval={0} angle={-30} textAnchor="end" height={50} />
          <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
          <Tooltip formatter={(value) => [Number(value).toLocaleString(), '']} />
          <Legend wrapperStyle={{ fontSize: 11 }} />
          <Bar dataKey="pop2020" name="2020年" fill="#3b82f6" radius={[2, 2, 0, 0]} />
          <Bar dataKey="pop2050" name="2050年" fill="#93c5fd" radius={[2, 2, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

window.MunicipalityChart = MunicipalityChart;
