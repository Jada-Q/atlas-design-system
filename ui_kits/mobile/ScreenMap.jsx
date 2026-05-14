/* global React, L */
const { useEffect: useEffectSM, useRef: useRefSM, useState: useStateSM } = React;

function colorFor(avgAging) {
  if (avgAging >= 50) return '#dc2626';
  if (avgAging >= 45) return '#ea580c';
  if (avgAging >= 40) return '#f59e0b';
  if (avgAging >= 35) return '#eab308';
  if (avgAging >= 30) return '#84cc16';
  return '#22c55e';
}

const LEGEND = [
  { color: '#22c55e', label: '<30' },
  { color: '#84cc16', label: '30-35' },
  { color: '#eab308', label: '35-40' },
  { color: '#f59e0b', label: '40-45' },
  { color: '#ea580c', label: '45-50' },
  { color: '#dc2626', label: '50+' },
];

function ScreenMap({ instanceId }) {
  const containerRef = useRefSM(null);
  const mapRef = useRefSM(null);
  const dataRef = useRefSM(null);
  const layerRef = useRefSM(null);
  const fittedRef = useRefSM(false);
  const [selected, setSelected] = useStateSM(null);

  useEffectSM(() => {
    if (mapRef.current) return;
    const map = L.map(containerRef.current, {
      center: [39.72, 140.1],
      zoom: 8,
      zoomControl: false,
      attributionControl: false,
      fadeAnimation: false,
    });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OSM',
    }).addTo(map);
    mapRef.current = map;

    fetch('../../assets/data/akita_municipalities.geojson')
      .then(r => r.json())
      .then(data => {
        dataRef.current = data;
        // Make sure the map measured itself correctly before we project
        // any GeoJSON onto it. Inside a flex/iOS-frame layout, the map
        // container may be 0×0 on the first paint.
        setTimeout(() => {
          mapRef.current && mapRef.current.invalidateSize();
          renderLayer();
        }, 80);
      });

    return () => { map.remove(); mapRef.current = null; };
  }, []);

  function renderLayer() {
    if (!mapRef.current || !dataRef.current) return;
    if (layerRef.current) layerRef.current.remove();
    const layer = L.geoJSON(dataRef.current, {
      style: (f) => {
        const props = f.properties || {};
        const isSel = selected && props.name === selected.name;
        return {
          fillColor: colorFor(props.avgAging ?? 30),
          weight: isSel ? 3 : 1,
          opacity: 1,
          color: isSel ? '#1d4ed8' : '#fff',
          fillOpacity: isSel ? 0.9 : 0.7,
        };
      },
      onEachFeature: (f, l) => {
        l.on('click', () => setSelected(f.properties));
      },
    }).addTo(mapRef.current);
    layerRef.current = layer;
    // Fit once to the choropleth's actual bounds.
    if (!fittedRef.current && layer.getBounds().isValid()) {
      const b = layer.getBounds();
      // Sanity check: Akita lat ~39–40, lng ~139–141. If the geojson has stray
      // antimeridian features, the bounds blow up — fall back to fixed view.
      const span = b.getNorth() - b.getSouth();
      if (span < 5) {
        mapRef.current.fitBounds(b, { padding: [16, 16] });
      } else {
        mapRef.current.setView([39.72, 140.4], 8);
      }
      fittedRef.current = true;
    }
  }

  // re-render layer when selection changes
  useEffectSM(() => { renderLayer(); }, [selected]);

  return (
    <div className="app" style={{background:'#000'}}>
      <div className="map-screen">
        <div id="m-map" ref={containerRef}></div>

        <div className="map-overlay-top">
          <div>
            <div className="title">秋田県マップ</div>
            <div className="meta">タップで市区町村の詳細</div>
          </div>
          <div style={{fontSize:11,color:'var(--fg-5)'}}>2020年</div>
        </div>

        {selected ? (
          <div className="muni-sheet" onClick={() => setSelected(null)}>
            <div className="name">{selected.name}</div>
            <div className="meta">人口 {selected.pop2020?.toLocaleString() ?? '-'} 人 · 2050予測 {selected.pop2050?.toLocaleString() ?? '-'} 人 ({selected.changeRate ?? 0}%)</div>
            <div className="quad">
              <div>
                <div className="k">平均高齢化率</div>
                <div className="v" style={{color: colorFor(selected.avgAging ?? 0)}}>{selected.avgAging ?? 0}%</div>
              </div>
              <div>
                <div className="k">集落数</div>
                <div className="v">{selected.areas ?? '-'}</div>
              </div>
              <div>
                <div className="k">限界集落</div>
                <div className="v" style={{color:'#ea580c'}}>{selected.genkaiCount ?? 0}</div>
                <div className="vs">件</div>
              </div>
              <div>
                <div className="k">消滅予測</div>
                <div className="v" style={{color:'#dc2626'}}>{selected.extinctCount ?? 0}</div>
                <div className="vs">件</div>
              </div>
            </div>
          </div>
        ) : (
          <div className="map-overlay-legend">
            <span style={{color:'var(--fg-3)',fontWeight:500}}>平均高齢化率%</span>
            {LEGEND.map(l => (
              <span key={l.label} className="item">
                <span className="sw" style={{background: l.color}} />{l.label}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

window.ScreenMap = ScreenMap;
