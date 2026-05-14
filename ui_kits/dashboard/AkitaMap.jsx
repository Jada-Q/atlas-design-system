/* global React, L */
const { useEffect: useEffectMap, useRef: useRefMap, useState: useStateMap } = React;

function getColor(avgAging) {
  if (avgAging >= 50) return '#dc2626';
  if (avgAging >= 45) return '#ea580c';
  if (avgAging >= 40) return '#f59e0b';
  if (avgAging >= 35) return '#eab308';
  if (avgAging >= 30) return '#84cc16';
  return '#22c55e';
}

function AkitaMap({ onCitySelect, selectedCity }) {
  const containerRef = useRefMap(null);
  const mapRef = useRefMap(null);
  const geoLayerRef = useRefMap(null);
  const dataRef = useRefMap(null);
  const [ready, setReady] = useStateMap(false);

  // initialize the map once
  useEffectMap(() => {
    if (mapRef.current) return;
    const map = L.map(containerRef.current, {
      center: [39.72, 140.1],
      zoom: 8,
      scrollWheelZoom: true,
      fadeAnimation: false,
    });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);
    mapRef.current = map;

    fetch('../../assets/data/akita_municipalities.geojson')
      .then(r => r.json())
      .then(data => { dataRef.current = data; setReady(true); });

    return () => { map.remove(); mapRef.current = null; };
  }, []);

  // re-render the GeoJSON layer whenever selection changes
  useEffectMap(() => {
    if (!ready || !mapRef.current || !dataRef.current) return;
    if (geoLayerRef.current) geoLayerRef.current.remove();

    const layer = L.geoJSON(dataRef.current, {
      style: (feature) => {
        const props = feature.properties || {};
        const aging = props.avgAging ?? 30;
        const isSelected = selectedCity && props.name === selectedCity;
        return {
          fillColor: getColor(aging),
          weight: isSelected ? 3 : 1,
          opacity: 1,
          color: isSelected ? '#1d4ed8' : '#fff',
          fillOpacity: isSelected ? 0.9 : 0.7,
        };
      },
      onEachFeature: (feature, layerInst) => {
        const props = feature.properties || {};
        if (!props.name) return;
        layerInst.bindTooltip(
          `<div style="font-size:13px;line-height:1.4">
            <strong>${props.name}</strong><br/>
            人口: ${props.pop2020?.toLocaleString() ?? '-'}<br/>
            2050年: ${props.pop2050?.toLocaleString() ?? '-'} (${props.changeRate ?? 0}%)<br/>
            平均高齢化率: ${props.avgAging ?? 0}%<br/>
            限界集落: ${props.genkaiCount ?? 0}件<br/>
            消滅予測: ${props.extinctCount ?? 0}件
          </div>`,
          { sticky: true }
        );
        layerInst.on('click', () => {
          onCitySelect(selectedCity === props.name ? null : (props.name ?? null));
        });
      },
    }).addTo(mapRef.current);
    geoLayerRef.current = layer;
  }, [ready, selectedCity, onCitySelect]);

  const legend = [
    { color: '#22c55e', label: '<30%' },
    { color: '#84cc16', label: '30-35%' },
    { color: '#eab308', label: '35-40%' },
    { color: '#f59e0b', label: '40-45%' },
    { color: '#ea580c', label: '45-50%' },
    { color: '#dc2626', label: '50%+' },
  ];

  return (
    <div className="card map-shell">
      <div id="map" ref={containerRef}></div>
      <div className="legend-strip">
        <span>平均高齢化率:</span>
        {legend.map(l => (
          <span key={l.label} className="item">
            <span className="sw" style={{ background: l.color }} />{l.label}
          </span>
        ))}
      </div>
    </div>
  );
}

window.AkitaMap = AkitaMap;
