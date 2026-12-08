import React, { useState } from 'react';
import JSZip from 'jszip';

export function CountersUploadModal({ isOpen, onClose, onCountersLoaded, loadedCount }) {
  const [statusText, setStatusText] = useState('');
  const [busy, setBusy] = useState(false);

  if (!isOpen) return null;

  const processZipFile = async (file) => {
    setBusy(true);
    setStatusText(`Extracting ${file.name}...`);
    try {
      const zip = await JSZip.loadAsync(file);
      const imageMap = {};
      let count = 0;

      const entries = Object.values(zip.files).filter(
        (entry) => !entry.dir && /\.(png|jpg|jpeg|gif|webp)$/i.test(entry.name)
      );

      for (const entry of entries) {
        const blob = await entry.async('blob');
        const url = URL.createObjectURL(blob);
        const baseName = entry.name.split('/').pop().toLowerCase();
        imageMap[baseName] = url;
        count++;
      }

      onCountersLoaded(imageMap, count);
      setStatusText(`Mounted ${count} counter & card assets from ${file.name}.`);
    } catch (err) {
      setStatusText(`Error reading ZIP: ${err.message}`);
    } finally {
      setBusy(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) processZipFile(file);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="panel-title">
          <span>📦 MOUNT COMBAT VOL. 1 COUNTERS.ZIP</span>
          <button className="btn" onClick={onClose}>
            ✕ Close
          </button>
        </div>

        <p style={{ fontSize: '0.8rem', lineHeight: 1.5, margin: '0 0 0.75rem' }}>
          Select your <strong>Combat Vol. 1 Counters.zip</strong> archive. All 700+ soldier counters, status
          markers, dice faces, and front/back character cards are indexed locally in your browser.
        </p>

        <div className="dropzone-box">
          <input type="file" accept=".zip" onChange={handleFileChange} disabled={busy} />
          <div style={{ fontSize: '0.75rem', color: '#a8b39e', marginTop: '0.5rem' }}>
            {loadedCount > 0
              ? `Currently active: ${loadedCount} indexed counter & character card images.`
              : 'No counter archive mounted yet.'}
          </div>
        </div>

        {statusText && (
          <div style={{ fontSize: '0.78rem', color: '#c5a059', fontWeight: 700, marginTop: '0.5rem' }}>
            {statusText}
          </div>
        )}
      </div>
    </div>
  );
}

export function MapsUploadModal({ isOpen, onClose, maps, onAddMaps, onSelectMap }) {
  const [statusText, setStatusText] = useState('');

  if (!isOpen) return null;

  const handleFiles = async (fileList) => {
    const files = Array.from(fileList || []);
    if (!files.length) return;

    const newMaps = [];
    for (const f of files) {
      if (/\.zip$/i.test(f.name)) {
        const zip = await JSZip.loadAsync(f);
        const imgs = Object.values(zip.files).filter(
          (entry) => !entry.dir && /\.(png|jpg|jpeg|webp)$/i.test(entry.name)
        );
        for (const entry of imgs) {
          const blob = await entry.async('blob');
          const base = entry.name.split('/').pop();
          newMaps.push({
            id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            name: base.replace(/\.[^.]+$/, ''),
            code: base.slice(0, 10).toUpperCase(),
            src: URL.createObjectURL(blob),
            description: `Imported from ${f.name}`
          });
        }
      } else if (/\.(png|jpg|jpeg|webp)$/i.test(f.name)) {
        newMaps.push({
          id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          name: f.name.replace(/\.[^.]+$/, ''),
          code: f.name.slice(0, 10).toUpperCase(),
          src: URL.createObjectURL(f),
          description: 'Custom imported tactical map'
        });
      }
    }

    if (newMaps.length > 0) {
      onAddMaps(newMaps);
      setStatusText(`Added ${newMaps.length} map(s) to tactical board switcher.`);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="panel-title">
          <span>🗺️ TACTICAL MAPS MANAGER</span>
          <button className="btn" onClick={onClose}>
            ✕ Close
          </button>
        </div>

        <p style={{ fontSize: '0.8rem', lineHeight: 1.5, margin: '0 0 0.75rem' }}>
          Maps 1–4 are pre-bundled in <code>public/maps/</code>. You can also load additional map JPEGs/PNGs or a
          Maps <code>.ZIP</code> archive here.
        </p>

        <div className="dropzone-box">
          <input
            type="file"
            accept=".zip,image/png,image/jpeg,image/webp"
            multiple
            onChange={(e) => handleFiles(e.target.files)}
          />
        </div>

        {statusText && (
          <div style={{ fontSize: '0.78rem', color: '#c5a059', fontWeight: 700, marginBottom: '0.6rem' }}>
            {statusText}
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.78rem' }}>
          {maps.map((m) => (
            <div
              key={m.id}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                background: '#161a13',
                padding: '0.4rem 0.6rem',
                borderRadius: '3px',
                border: '1px solid #3a4233'
              }}
            >
              <span>
                <strong>{m.code}</strong> — {m.name}
              </span>
              <button
                className="btn"
                style={{ padding: '0.18rem 0.5rem', fontSize: '0.7rem' }}
                onClick={() => {
                  onSelectMap(m.id);
                  onClose();
                }}
              >
                Activate
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
