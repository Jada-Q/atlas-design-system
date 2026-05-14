/* global React, ReactDOM, IOSDevice, ScreenList, ScreenMap, ScreenDetail, IconList, IconMap, IconBars */
const { useState: useStateApp, useEffect: useEffectApp } = React;

function TabBar({ tab, setTab }) {
  const tabs = [
    { id: 'list', label: '一覧',     icon: IconList },
    { id: 'map',  label: 'マップ',   icon: IconMap },
    { id: 'data', label: 'データ',   icon: IconBars },
  ];
  return (
    <div className="tabbar">
      {tabs.map(t => {
        const Ico = t.icon;
        return (
          <button key={t.id} className="tab" aria-pressed={tab === t.id} onClick={() => setTab(t.id)}>
            <Ico size={22} />
            {t.label}
          </button>
        );
      })}
    </div>
  );
}

function MobileApp() {
  const [settlements, setSettlements] = useStateApp([]);
  const [loaded, setLoaded] = useStateApp(false);
  const [filter, setFilter] = useStateApp('genkai');

  useEffectApp(() => {
    fetch('../../assets/data/settlements.json')
      .then(r => r.json())
      .then(d => { setSettlements(d); setLoaded(true); });
  }, []);

  if (!loaded) {
    return (
      <div style={{padding:80,color:'#666',fontFamily:'system-ui'}}>
        Loading data…
      </div>
    );
  }

  // Pre-pick an interesting settlement for the detail screen:
  // a high-aging, extinction-predicted one with a real genkai year.
  const detailPick =
    settlements
      .filter(s => s.extinctionYear !== null && s.genkaiYear !== null && s.aging2020 >= 55 && s.pop2020 >= 15)
      .sort((a, b) => a.extinctionYear - b.extinctionYear)[0] ?? settlements[0];

  const phones = [
    {
      caption: { title: 'List · 一覧', sub: 'KPIs · severity-ranked settlements' },
      tab: 'list',
      content: (
        <div style={{position:'relative',height:'100%'}}>
          <ScreenList settlements={settlements} filter={filter} setFilter={setFilter} onOpenDetail={()=>{}} />
          <TabBar tab="list" setTab={()=>{}} />
        </div>
      ),
    },
    {
      caption: { title: 'Map · マップ', sub: 'Choropleth · tap municipality sheet' },
      tab: 'map',
      content: (
        <div style={{position:'relative',height:'100%'}}>
          <ScreenMap />
          <TabBar tab="map" setTab={()=>{}} />
        </div>
      ),
    },
    {
      caption: { title: 'Detail · 集落詳細', sub: 'Stats · age bands · timeline' },
      tab: 'detail',
      content: (
        <div style={{position:'relative',height:'100%'}}>
          <ScreenDetail settlement={detailPick} onBack={()=>{}} />
        </div>
      ),
    },
  ];

  return (
    <div className="stage">
      {phones.map((p, i) => (
        <div key={i} data-screen-label={`0${i+1} ${p.caption.title}`}>
          <IOSDevice width={390} height={844}>
            {p.content}
          </IOSDevice>
          <div className="stage-caption">
            <b>{p.caption.title}</b>
            {p.caption.sub}
          </div>
        </div>
      ))}
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('stage'));
root.render(<MobileApp />);
