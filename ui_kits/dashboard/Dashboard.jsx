/* global React, StatsCards, SettlementTable, AkitaMap, ExtinctionChart, MunicipalityChart */
const { useState, useEffect } = React;

function Dashboard() {
  const [settlements, setSettlements] = useState([]);
  const [municipalities, setMunicipalities] = useState([]);
  const [selectedCity, setSelectedCity] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('../../assets/data/settlements.json').then(r => r.json()),
      fetch('../../assets/data/municipalities.json').then(r => r.json()),
    ]).then(([s, m]) => {
      setSettlements(s);
      setMunicipalities(m);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div style={{display:'flex',height:'100vh',alignItems:'center',justifyContent:'center',color:'var(--fg-5)'}}>
        Loading data…
      </div>
    );
  }

  return (
    <div className="page" data-screen-label="Dashboard">
      <header className="row">
        <div>
          <h1 className="h1">Project ATLAS</h1>
          <p className="subtitle">
            秋田県 集落消滅予測ダッシュボード
            <span className="meta">Cohort-Component Method | 2015-2020 Census</span>
          </p>
        </div>
        {selectedCity && (
          <button className="dismiss" onClick={() => setSelectedCity(null)}>
            {selectedCity} x
          </button>
        )}
      </header>

      <StatsCards settlements={settlements} />

      <div className="grid-two">
        <AkitaMap onCitySelect={setSelectedCity} selectedCity={selectedCity} />
        <SettlementTable
          settlements={settlements}
          selectedCity={selectedCity}
          onCitySelect={setSelectedCity}
        />
      </div>

      <div className="grid-two">
        <ExtinctionChart settlements={settlements} />
        <MunicipalityChart municipalities={municipalities} />
      </div>

      <footer className="footer">
        Data: e-Stat National Census 2015, 2020 (Ministry of Internal Affairs and Communications) | Model: Cohort-Component Population Projection
      </footer>
    </div>
  );
}

window.Dashboard = Dashboard;
