import { useState, useEffect, useRef } from 'react';

const themes = {
  sakura: {
    acc: '#FF69B4',
    acc2: '#C71585',
    bg: '#0d0010',
    inp: '#1a001a',
    txt: '#FFD6EC',
    muted: '#FF9DD4',
    tile: '%23FF69B4',
    hdr: '#FF69B4'
  },
  grape: {
    acc: '#9966ff',
    acc2: '#5c00e6',
    bg: '#1a0b2e',
    inp: '#140024',
    txt: '#e6d8ff',
    muted: '#b394ff',
    tile: '%239966ff',
    hdr: '#391c5c'
  },
  kuromi: {
    acc: '#ff66cc',
    acc2: '#b30086',
    bg: '#0f0f12',
    inp: '#1c0d1e',
    txt: '#ffe6f2',
    muted: '#ff99cc',
    tile: '%23ff66cc',
    hdr: '#1c0d1e'
  }
};

const moodNames = {
  '😊': 'Happy',
  '😌': 'Calm',
  '😢': 'Sad',
  '😤': 'Angry',
  '😴': 'Tired',
  '🥰': 'Loving',
  '😰': 'Anxious',
  '😑': 'Neutral',
  '🤒': 'Sick',
  '✨': 'Vibrant',
  '🤩': 'Excited',
  '😭': 'Overwhelmed',
  '😡': 'Frustrated',
  '🥱': 'Sleepy',
  '🫶': 'Grateful'
};

const defaultSymptoms = [
  'Cramps', 'Bloating', 'Headache', 'Fatigue', 'Back Pain',
  'Breast Tenderness', 'Mood Swings', 'Acne', 'Insomnia',
  'Nausea', 'Hot Flashes', 'Spotting'
];

// High-Performance Dynamic Canvas Backgrounds
function ThemeShader({ theme }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    let width = canvas.width;
    let height = canvas.height;

    // Sakura wind petals
    let sakuraPetals = [];
    const maxSakura = 40;
    for (let i = 0; i < maxSakura; i++) {
      sakuraPetals.push({
        x: Math.random() * width,
        y: Math.random() * height - height,
        r: Math.random() * 6 + 4,
        speed: Math.random() * 1.2 + 0.8,
        swaySpeed: Math.random() * 0.02 + 0.01,
        swayAngle: Math.random() * Math.PI * 2,
        rotSpeed: Math.random() * 0.02 - 0.01,
        rotAngle: Math.random() * Math.PI * 2,
        opacity: Math.random() * 0.4 + 0.4
      });
    }

    // Grape sparkles & dust
    let grapeSparkles = [];
    const maxGrape = 50;
    for (let i = 0; i < maxGrape; i++) {
      grapeSparkles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 2 + 1,
        speed: Math.random() * 0.4 + 0.2,
        opacity: Math.random() * 0.6 + 0.2,
        fadeSpeed: Math.random() * 0.004 + 0.001
      });
    }

    // Kuromi floating particles
    let kuromiParticles = [];
    const maxKuromi = 35;
    for (let i = 0; i < maxKuromi; i++) {
      kuromiParticles.push({
        x: Math.random() * width,
        y: Math.random() * height - height,
        type: ['sparkle', 'heart', 'skull'][Math.floor(Math.random() * 3)],
        size: Math.random() * 5 + 4,
        speedY: Math.random() * 0.6 + 0.4,
        swaySpeed: Math.random() * 0.02 + 0.01,
        swayAngle: Math.random() * Math.PI * 2,
        swayWidth: Math.random() * 0.5 + 0.2,
        rotSpeed: Math.random() * 0.02 - 0.01,
        rotAngle: Math.random() * Math.PI * 2,
        opacity: Math.random() * 0.5 + 0.4
      });
    }

    const draw = () => {
      width = canvas.width;
      height = canvas.height;

      if (theme === 'sakura') {
        ctx.clearRect(0, 0, width, height);
        sakuraPetals.forEach(p => {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotAngle);
          
          ctx.beginPath();
          ctx.fillStyle = `rgba(255, 105, 180, ${p.opacity})`;
          ctx.ellipse(0, 0, p.r, p.r / 1.5, 0, 0, Math.PI * 2);
          ctx.fill();
          
          ctx.beginPath();
          ctx.strokeStyle = `rgba(255, 182, 193, ${p.opacity + 0.2})`;
          ctx.lineWidth = 1;
          ctx.moveTo(-p.r / 2, 0);
          ctx.lineTo(p.r / 2, 0);
          ctx.stroke();
          
          ctx.restore();

          p.y += p.speed;
          p.x += Math.sin(p.swayAngle) * 0.4;
          p.swayAngle += p.swaySpeed;
          p.rotAngle += p.rotSpeed;

          if (p.y > height) {
            p.y = -20;
            p.x = Math.random() * width;
            p.speed = Math.random() * 1.2 + 0.8;
          }
        });
      } else if (theme === 'grape') {
        // Simple dark purple overlay clearing
        ctx.fillStyle = 'rgba(26, 11, 46, 0.25)';
        ctx.fillRect(0, 0, width, height);

        grapeSparkles.forEach(s => {
          ctx.beginPath();
          ctx.fillStyle = `rgba(180, 120, 255, ${s.opacity})`;
          const cx = s.x;
          const cy = s.y;
          // 4-point retro sparkle shape
          ctx.moveTo(cx, cy - s.size * 2);
          ctx.lineTo(cx + s.size / 2, cy - s.size / 2);
          ctx.lineTo(cx + s.size * 2, cy);
          ctx.lineTo(cx + s.size / 2, cy + s.size / 2);
          ctx.lineTo(cx, cy + s.size * 2);
          ctx.lineTo(cx - s.size / 2, cy + s.size / 2);
          ctx.lineTo(cx - s.size * 2, cy);
          ctx.lineTo(cx - s.size / 2, cy - s.size / 2);
          ctx.closePath();
          ctx.fill();

          s.y -= s.speed;
          s.x += Math.sin(s.y / 25) * 0.15;
          s.opacity -= s.fadeSpeed;

          if (s.y < -10 || s.opacity <= 0) {
            s.y = height + 10;
            s.x = Math.random() * width;
            s.opacity = Math.random() * 0.6 + 0.3;
            s.speed = Math.random() * 0.4 + 0.2;
          }
        });
      } else if (theme === 'kuromi') {
        ctx.clearRect(0, 0, width, height);
        kuromiParticles.forEach(p => {
          ctx.save();
          ctx.globalAlpha = p.opacity;
          
          if (p.type === 'sparkle') {
            ctx.beginPath();
            ctx.strokeStyle = '#ff66cc';
            ctx.lineWidth = 1.5;
            ctx.moveTo(p.x - p.size, p.y);
            ctx.lineTo(p.x + p.size, p.y);
            ctx.moveTo(p.x, p.y - p.size);
            ctx.lineTo(p.x, p.y + p.size);
            ctx.stroke();
          } else if (p.type === 'heart') {
            ctx.beginPath();
            ctx.fillStyle = '#b30086';
            ctx.strokeStyle = '#ff66cc';
            ctx.lineWidth = 1;
            const x = p.x, y = p.y, sz = p.size;
            ctx.moveTo(x, y + sz / 4);
            ctx.bezierCurveTo(x, y - sz / 2, x - sz, y - sz / 2, x - sz, y + sz / 4);
            ctx.bezierCurveTo(x - sz, y + sz * 0.9, x, y + sz * 1.3, x, y + sz * 1.5);
            ctx.bezierCurveTo(x, y + sz * 1.3, x + sz, y + sz * 0.9, x + sz, y + sz / 4);
            ctx.bezierCurveTo(x + sz, y - sz / 2, x, y - sz / 2, x, y + sz / 4);
            ctx.fill();
            ctx.stroke();
          } else if (p.type === 'skull') {
            const sx = p.x, sy = p.y, sz = p.size;
            
            // Skull main head circle
            ctx.beginPath();
            ctx.fillStyle = '#ffe6f2';
            ctx.strokeStyle = '#ff66cc';
            ctx.lineWidth = 1;
            ctx.arc(sx, sy, sz, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            
            // Skull jaw rectangle
            ctx.beginPath();
            ctx.fillStyle = '#ffe6f2';
            ctx.strokeStyle = '#ff66cc';
            ctx.rect(sx - sz * 0.5, sy + sz * 0.4, sz, sz * 0.6);
            ctx.fill();
            ctx.stroke();
            
            // Teeth marks
            ctx.beginPath();
            ctx.strokeStyle = '#ff66cc';
            ctx.moveTo(sx - sz * 0.2, sy + sz * 0.7);
            ctx.lineTo(sx - sz * 0.2, sy + sz * 0.95);
            ctx.moveTo(sx, sy + sz * 0.7);
            ctx.lineTo(sx, sy + sz * 0.95);
            ctx.moveTo(sx + sz * 0.2, sy + sz * 0.7);
            ctx.lineTo(sx + sz * 0.2, sy + sz * 0.95);
            ctx.stroke();

            // Black eyes
            ctx.beginPath();
            ctx.fillStyle = '#1c0d1e';
            ctx.arc(sx - sz * 0.35, sy + sz * 0.1, sz * 0.25, 0, Math.PI * 2);
            ctx.arc(sx + sz * 0.35, sy + sz * 0.1, sz * 0.25, 0, Math.PI * 2);
            ctx.fill();
            
            // Nose cavity
            ctx.beginPath();
            ctx.fillStyle = '#1c0d1e';
            ctx.moveTo(sx, sy + sz * 0.35);
            ctx.lineTo(sx - sz * 0.1, sy + sz * 0.55);
            ctx.lineTo(sx + sz * 0.1, sy + sz * 0.55);
            ctx.closePath();
            ctx.fill();
          }

          ctx.restore();

          p.y += p.speedY;
          p.x += Math.sin(p.swayAngle) * p.swayWidth;
          p.swayAngle += p.swaySpeed;
          p.rotAngle += p.rotSpeed;

          if (p.y > height + 20) {
            p.y = -20;
            p.x = Math.random() * width;
            p.speedY = Math.random() * 0.6 + 0.4;
          }
        });
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
        display: 'block'
      }}
    />
  );
}

function App() {
  const [theme, setTheme] = useState('sakura');
  const [activeTab, setActiveTab] = useState('dash');
  
  // Daily Log State
  const [logDate, setLogDate] = useState('2025-06-12');
  const [flowIntensity, setFlowIntensity] = useState('♥♥ Medium');
  const [selectedMood, setSelectedMood] = useState('😌');
  const [selectedSymptoms, setSelectedSymptoms] = useState(['Cramps', 'Headache']);
  const [bbt, setBbt] = useState('36.60');
  const [cervicalMucus, setCervicalMucus] = useState('Egg White');
  const [notes, setNotes] = useState('Feeling really energetic today! Noticed egg-white discharge — ovulation signs looking good ✨');
  
  // Medications State
  const [medsToday, setMedsToday] = useState({
    vitD3: 'Taken',
    magGlycinate: 'Pending'
  });
  
  // Learn accordion state
  const [openArticles, setOpenArticles] = useState({ 0: true });

  // Settings State
  const [selectedLang, setSelectedLang] = useState('English');
  const [fertilityTracking, setFertilityTracking] = useState(true);
  const [notifications, setNotifications] = useState({
    period: true,
    fertile: true,
    dailyLog: true,
    meds: true
  });

  // Export State
  const [exportRange, setExportRange] = useState('Last 6 months');
  const [exportIncludes, setExportIncludes] = useState(['Cycles', 'Daily Logs', 'Medications']);

  useEffect(() => {
    const t = themes[theme];
    if (!t) return;
    const r = document.documentElement.style;
    r.setProperty('--acc', t.acc);
    r.setProperty('--acc2', t.acc2);
    r.setProperty('--bg', t.bg);
    r.setProperty('--inp', t.inp);
    r.setProperty('--txt', t.txt);
    r.setProperty('--muted', t.muted);
    r.setProperty('--glow', t.acc + '80');
    r.setProperty('--hdr', t.hdr);
    r.setProperty('--card', theme === 'sakura' ? 'rgba(13, 0, 16, 0.94)' : theme === 'grape' ? 'rgba(30, 16, 48, 0.94)' : theme === 'kuromi' ? 'rgba(28, 13, 30, 0.94)' : 'rgba(0, 0, 0, 0.94)');
    
    // Body background details managed via CSS theme classes
    document.body.className = `theme-body-${theme}`;
  }, [theme]);

  const toggleArticle = (index) => {
    setOpenArticles(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const toggleSymptom = (symptom) => {
    setSelectedSymptoms(prev =>
      prev.includes(symptom)
        ? prev.filter(s => s !== symptom)
        : [...prev, symptom]
    );
  };

  const toggleExportInclude = (item) => {
    setExportIncludes(prev =>
      prev.includes(item)
        ? prev.filter(x => x !== item)
        : [...prev, item]
    );
  };

  const handleSaveLog = () => {
    alert('🌸 Log saved! (demo mode)');
  };

  const handleMedsAction = (medKey, status) => {
    setMedsToday(prev => ({
      ...prev,
      [medKey]: status
    }));
  };

  // Calendar Marks definitions
  const calMarks = {
    1: 'period', 2: 'period', 3: 'period', 4: 'period', 5: 'period',
    9: 'fertile', 10: 'fertile', 11: 'fertile', 12: 'fertile',
    13: 'ovulation', 14: 'fertile', 15: 'fertile',
    22: 'pms', 23: 'pms', 24: 'pms', 25: 'pms', 26: 'pms', 27: 'pms', 28: 'pms',
    30: 'predicted'
  };
  const mkSymbol = { period: '♥', fertile: '✿', ovulation: '★', pms: '◆', predicted: '♥' };
  const mkColor = { period: '#ff4466', fertile: '#00ddaa', ovulation: '#ffd700', pms: '#9966ff', predicted: 'rgba(255,68,102,.55)' };
  const loggedDays = new Set([5, 6, 7, 8, 9, 10, 11, 12, 13, 14]);

  // Tab mapping helper
  const tabsList = [
    { id: 'dash', label: 'Dashboard', short: 'Home', kuromiLabel: 'HOME' },
    { id: 'cal', label: 'Calendar', short: 'Calendar', kuromiLabel: 'CALENDAR' },
    { id: 'log', label: 'Daily Log', short: 'Daily Log', kuromiLabel: 'DAILY LOG' },
    { id: 'insights', label: 'Insights', short: 'Insights', kuromiLabel: 'INSIGHTS' },
    { id: 'meds', label: 'Medications', short: 'Meds', kuromiLabel: 'MEDS' },
    { id: 'partner', label: 'Partner', short: 'Partner', kuromiLabel: 'PARTNER' },
    { id: 'import', label: 'Import', short: 'Import', kuromiLabel: 'IMPORT' },
    { id: 'export', label: 'Export', short: 'Export', kuromiLabel: 'EXPORT' },
    { id: 'learn', label: 'Learn', short: 'Learn', kuromiLabel: 'LEARN' },
    { id: 'wellness', label: 'Wellness', short: 'Wellness', kuromiLabel: 'WELLNESS' },
    { id: 'settings', label: 'Settings', short: 'Settings', kuromiLabel: 'SETTINGS' }
  ];

  // Core view content mapper to avoid redundant page checks
  const renderActiveTabContent = () => {
    switch (activeTab) {
      case 'dash':
        return (
          <div>
            <div style={{ marginBottom: '12px' }} className="dash-welcome-row">
              <h1 className="glow welcome-text" style={{ fontSize: '1.45rem' }}>Welcome back, Hana! 🌸</h1>
              <div className="current-date-text" style={{ color: 'var(--muted)', fontSize: '.82rem', marginTop: '2px' }}>Thursday, June 12, 2025</div>
            </div>
            <div className="div">✦ ─── ✦ ─── ✦</div>

            <div className="grid2">
              {/* LEFT SIDEBAR */}
              <aside className="sidebar-aside">
                <div className="box profile-box">
                  <div className="boxhdr">🌸 Hana</div>
                  <div className="body" style={{ textAlign: 'center' }}>
                    <div className="profile-pic-container" style={{ width: '78px', height: '78px', borderRadius: '4px', border: '3px solid var(--acc)', boxShadow: '0 0 14px var(--glow)', margin: '0 auto 8px', background: 'var(--inp)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem' }}>🌸</div>
                    <div className="badge online-badge" style={{ justifyContent: 'center', color: '#00ff88', marginBottom: '8px' }}>
                      <span className="online-dot"></span>&nbsp;ONLINE
                    </div>
                    <div><span className="phase ov">⭐ Ovulation Phase</span></div>
                    <div className="phase-desc-sub" style={{ fontSize: '.7rem', color: 'var(--muted)', marginTop: '6px' }}>Day 14 · 14 days until period</div>
                  </div>
                </div>
                <div className="div sidebar-heart-divider">♡ ♡ ♡</div>
                <div className="box links-box">
                  <div className="boxhdr">★ Quick Links</div>
                  <div className="body" style={{ padding: '8px 12px' }}>
                    <button className={`slink ${activeTab === 'dash' ? 'on' : ''}`} onClick={() => setActiveTab('dash')}>🌸 Dashboard</button>
                    <button className={`slink ${activeTab === 'cal' ? 'on' : ''}`} onClick={() => setActiveTab('cal')}>📅 Calendar</button>
                    <button className={`slink ${activeTab === 'log' ? 'on' : ''}`} onClick={() => setActiveTab('log')}>📝 Daily Log</button>
                    <button className={`slink ${activeTab === 'insights' ? 'on' : ''}`} onClick={() => setActiveTab('insights')}>📊 Insights</button>
                    <button className={`slink ${activeTab === 'meds' ? 'on' : ''}`} onClick={() => setActiveTab('meds')}>💊 Medications</button>
                    <button className={`slink ${activeTab === 'learn' ? 'on' : ''}`} onClick={() => setActiveTab('learn')}>📚 Learn</button>
                    <button className={`slink ${activeTab === 'wellness' ? 'on' : ''}`} onClick={() => setActiveTab('wellness')}>🌿 Wellness</button>
                  </div>
                </div>
                <div className="sidebar-ornament" style={{ textAlign: 'center', padding: '8px', fontSize: '.85rem', opacity: '.38' }}>🦋 ★ 🌸 ★ 🦋</div>
                <div className="box banner-box" style={{ border: '1px solid var(--acc)', padding: '9px', textAlign: 'center', fontSize: '.68rem', color: 'var(--muted)', background: 'var(--card)', borderRadius: '2px' }}>
                  <div style={{ fontSize: '.95rem', marginBottom: '4px', fontFamily: 'inherit' }}>Hanasaku 花咲く</div>
                  Track your bloom 🌸<br />
                  <div style={{ marginTop: '5px', opacity: '.6' }}>✦ ✧ ✦ ✧ ✦</div>
                </div>
              </aside>

              {/* MAIN CONTENT */}
              <main className="main-content-area">
                {/* Phase hero */}
                <div className="box phase-hero-box">
                  <div className="boxhdr">⭐ Current Phase</div>
                  <div className="body">
                    <div className="phase-card-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '10px' }}>
                      <div className="phase-stat-card border-green" style={{ border: '2px solid #00ddaa', borderRadius: '4px', padding: '14px', textAlign: 'center', background: 'rgba(0,221,170,.07)', boxShadow: '0 0 12px rgba(0,221,170,.25)' }}>
                        <div style={{ fontSize: '2.2rem', marginBottom: '5px' }}>⭐</div>
                        <div className="phase-stat-title" style={{ color: '#00ddaa', fontSize: '.9rem' }}>Ovulation Phase</div>
                        <div style={{ color: 'var(--muted)', fontSize: '.7rem', marginTop: '3px' }}>Day 14 of cycle</div>
                      </div>
                      <div className="phase-stat-card border-pink" style={{ border: '2px solid var(--acc)', borderRadius: '4px', padding: '14px', textAlign: 'center', background: 'var(--inp)' }}>
                        <div style={{ fontSize: '1.8rem', marginBottom: '4px' }}>🌸</div>
                        <div className="phase-days-num" style={{ color: 'var(--acc)', fontSize: '1.6rem', textShadow: '0 0 8px var(--glow)' }}>14</div>
                        <div style={{ color: 'var(--muted)', fontSize: '.7rem' }}>days until period</div>
                        <div style={{ fontSize: '.65rem', color: 'var(--muted)', marginTop: '2px' }}>Jun 26</div>
                      </div>
                      <div className="phase-stat-card border-orange" style={{ border: '2px solid #00ddaa', borderRadius: '4px', padding: '14px', textAlign: 'center', background: 'rgba(0,221,170,.05)' }}>
                        <div style={{ fontSize: '1.8rem', marginBottom: '4px' }}>✿</div>
                        <div className="phase-stat-title" style={{ color: '#00ddaa', fontSize: '.82rem' }}>Fertile Window</div>
                        <div style={{ color: 'var(--muted)', fontSize: '.68rem', marginTop: '3px' }}>Jun 9 – Jun 15</div>
                        <div style={{ color: '#ffd700', fontSize: '.67rem' }}>★ Ovulation: Jun 13</div>
                      </div>
                    </div>
                    <div className="phase-alert-box" style={{ marginTop: '10px', padding: '9px', background: 'rgba(0,221,170,.06)', border: '1px solid rgba(0,221,170,.3)', borderRadius: '4px', fontSize: '.82rem', color: 'var(--txt)', lineHeight: '1.6' }}>
                      ⭐ Peak fertility window. You may feel your best right now — energy is high and you're at your most vibrant!
                    </div>
                  </div>
                </div>

                <div className="div">★ ─── ★ ─── ★</div>

                {/* Quick log today */}
                <div className="box quick-log-box">
                  <div className="boxhdr">📝 Today's Quick Log <span className="right">✅ Logged today</span></div>
                  <div className="body">
                    <div style={{ fontSize: '.8rem', color: 'var(--muted)', marginBottom: '8px' }}>Today's mood</div>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '10px' }}>
                      {Object.keys(moodNames).slice(0, 7).map(m => {
                        const isSelected = selectedMood === m;
                        return (
                          <span
                            key={m}
                            style={{
                              fontSize: isSelected ? '1.55rem' : '1.3rem',
                              opacity: isSelected ? 1 : '.45',
                              filter: isSelected ? 'drop-shadow(0 0 5px var(--acc))' : 'none',
                              transform: isSelected ? 'scale(1.15)' : 'none',
                              display: 'inline-block',
                              cursor: 'pointer'
                            }}
                            onClick={() => setSelectedMood(m)}
                          >
                            {m}
                          </span>
                        );
                      })}
                    </div>
                    <div className="quick-summary-text" style={{ fontSize: '.78rem', color: 'var(--muted)', marginBottom: '10px' }}>
                      Mood: {selectedMood} · Symptoms: {selectedSymptoms.join(', ') || 'None'} · BBT: {bbt}°C · CM: {cervicalMucus}
                    </div>
                    <button className="btn sm" onClick={() => setActiveTab('log')}>📝 View Full Log</button>
                  </div>
                </div>

                {/* Medications today */}
                <div className="box meds-box">
                  <div className="boxhdr">💊 Today's Medications</div>
                  <div className="body" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div className="med-row-item" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '9px', border: '1px solid var(--acc)', borderRadius: '4px', background: 'var(--inp)' }}>
                      <div>
                        <div style={{ color: 'var(--acc)' }} className="med-title-text">💊 Vitamin D3</div>
                        <div style={{ fontSize: '.72rem', color: 'var(--muted)' }}>1000 IU · Daily · ⏰ 8:00 AM</div>
                      </div>
                      {medsToday.vitD3 === 'Taken' ? (
                        <button className="btn sm" style={{ background: 'linear-gradient(180deg,#00cc44,#008833)', borderColor: '#00cc44' }} onClick={() => handleMedsAction('vitD3', 'Pending')}>✅ Taken</button>
                      ) : (
                        <button className="btn sm ghost" onClick={() => handleMedsAction('vitD3', 'Taken')}>Take</button>
                      )}
                    </div>
                    <div className="med-row-item" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '9px', border: '1px solid rgba(255,105,180,.4)', borderRadius: '4px', background: 'var(--inp)' }}>
                      <div>
                        <div style={{ color: 'var(--acc)' }} className="med-title-text">💊 Magnesium Glycinate</div>
                        <div style={{ fontSize: '.72rem', color: 'var(--muted)' }}>200mg · Luteal Phase · ⏰ 9:00 PM</div>
                      </div>
                      {medsToday.magGlycinate === 'Skipped' ? (
                        <button className="btn sm danger" onClick={() => handleMedsAction('magGlycinate', 'Pending')}>Skipped</button>
                      ) : medsToday.magGlycinate === 'Taken' ? (
                        <button className="btn sm" style={{ background: 'linear-gradient(180deg,#00cc44,#008833)', borderColor: '#00cc44' }} onClick={() => handleMedsAction('magGlycinate', 'Pending')}>✅ Taken</button>
                      ) : (
                        <div style={{ display: 'flex', gap: '4px' }}>
                          <button className="btn sm" style={{ background: 'linear-gradient(180deg,#00cc44,#008833)', borderColor: '#00cc44' }} onClick={() => handleMedsAction('magGlycinate', 'Taken')}>Take</button>
                          <button className="btn sm ghost" onClick={() => handleMedsAction('magGlycinate', 'Skipped')}>Skip</button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Quick actions */}
                <div className="box quick-actions-box">
                  <div className="boxhdr">🌸 Quick Actions</div>
                  <div className="body">
                    <div className="quick-actions-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))', gap: '8px' }}>
                      <button onClick={() => setActiveTab('cal')} className="inp action-grid-btn" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px', padding: '11px 6px', border: '2px solid rgba(255,105,180,.3)', borderRadius: '4px', background: 'var(--inp)', cursor: 'pointer', color: 'var(--muted)', fontSize: '.76rem', transition: 'all .2s' }}><span style={{ fontSize: '1.5rem' }}>📅</span>Calendar</button>
                      <button onClick={() => setActiveTab('insights')} className="inp action-grid-btn" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px', padding: '11px 6px', border: '2px solid rgba(255,105,180,.3)', borderRadius: '4px', background: 'var(--inp)', cursor: 'pointer', color: 'var(--muted)', fontSize: '.76rem', transition: 'all .2s' }}><span style={{ fontSize: '1.5rem' }}>📊</span>Insights</button>
                      <button onClick={() => setActiveTab('import')} className="inp action-grid-btn" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px', padding: '11px 6px', border: '2px solid rgba(255,105,180,.3)', borderRadius: '4px', background: 'var(--inp)', cursor: 'pointer', color: 'var(--muted)', fontSize: '.76rem', transition: 'all .2s' }}><span style={{ fontSize: '1.5rem' }}>📥</span>Import</button>
                      <button onClick={() => setActiveTab('export')} className="inp action-grid-btn" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px', padding: '11px 6px', border: '2px solid rgba(255,105,180,.3)', borderRadius: '4px', background: 'var(--inp)', cursor: 'pointer', color: 'var(--muted)', fontSize: '.76rem', transition: 'all .2s' }}><span style={{ fontSize: '1.5rem' }}>📤</span>Export</button>
                      <button onClick={() => setActiveTab('wellness')} className="inp action-grid-btn" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px', padding: '11px 6px', border: '2px solid rgba(255,105,180,.3)', borderRadius: '4px', background: 'var(--inp)', cursor: 'pointer', color: 'var(--muted)', fontSize: '.76rem', transition: 'all .2s' }}><span style={{ fontSize: '1.5rem' }}>🌿</span>Wellness</button>
                      <button onClick={() => setActiveTab('partner')} className="inp action-grid-btn" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px', padding: '11px 6px', border: '2px solid rgba(255,105,180,.3)', borderRadius: '4px', background: 'var(--inp)', cursor: 'pointer', color: 'var(--muted)', fontSize: '.76rem', transition: 'all .2s' }}><span style={{ fontSize: '1.5rem' }}>💑</span>Partner</button>
                    </div>
                  </div>
                </div>
              </main>
            </div>
            <div className="wrap-footer-ornament" style={{ textAlign: 'center', padding: '14px', opacity: '.35', fontSize: '.88rem' }}>🦋 ★ 🌸 ★ 🦋 ★ 🌸 ★ 🦋</div>
          </div>
        );
      case 'cal':
        return (
          <div>
            <h1 className="glow page-header-glow" style={{ fontSize: '1.35rem', marginBottom: '12px' }}>📅 Cycle Calendar</h1>
            <div className="box calendar-main-box">
              <div className="boxhdr">
                📅 June 2025
                <span className="right" style={{ display: 'flex', gap: '6px' }}>
                  <button className="btn sm ghost" onClick={() => alert('Calendar previous month (demo)')}>← Prev</button>
                  <button className="btn sm" onClick={() => alert('Calendar next month (demo)')}>Next →</button>
                </span>
              </div>
              <div className="body">
                <div className="cal-grid" style={{ marginBottom: '2px' }}>
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                    <div key={d} className="cal-hdr">{d}</div>
                  ))}
                </div>
                <div className="cal-grid">
                  {Array.from({ length: 35 }).map((_, i) => {
                    const day = i + 1;
                    const isOther = day > 30;
                    const isToday = day === 12;
                    const dayClass = `cal-day ${isOther ? 'other' : ''} ${isToday ? 'today' : ''}`;
                    const displayNum = isToday ? '★' : day;
                    const mark = calMarks[day];

                    return (
                      <div
                        key={i}
                        className={dayClass}
                        onClick={() => {
                          if (!isOther) {
                            alert(`Selected date: June ${day}, 2025`);
                          }
                        }}
                      >
                        <span style={{
                          fontSize: '.72rem',
                          fontWeight: isToday ? 900 : 400,
                          color: isToday ? 'var(--acc)' : 'var(--txt)',
                          textShadow: isToday ? '0 0 5px var(--acc)' : 'none'
                        }}>
                          {displayNum}
                        </span>
                        {!isOther && mark && (
                          <span className="mk" style={{ color: mkColor[mark], textShadow: `0 0 3px ${mkColor[mark]}` }}>
                            {mkSymbol[mark]}
                          </span>
                        )}
                        {!isOther && loggedDays.has(day) && (
                          <span style={{ fontSize: '.5rem', color: '#aaaaff' }}>●</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="box legend-box">
              <div className="boxhdr">📖 Legend</div>
              <div className="body" style={{ display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '.78rem' }}><span style={{ color: '#ff4466' }}>♥</span><span style={{ color: 'var(--muted)' }}>Period (logged)</span></div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '.78rem' }}><span style={{ color: 'rgba(255,68,102,.55)' }}>♥</span><span style={{ color: 'var(--muted)' }}>Predicted Period</span></div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '.78rem' }}><span style={{ color: '#00ddaa' }}>✿</span><span style={{ color: 'var(--muted)' }}>Fertile Window</span></div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '.78rem' }}><span style={{ color: '#ffd700' }}>★</span><span style={{ color: 'var(--muted)' }}>Ovulation Day</span></div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '.78rem' }}><span style={{ color: '#9966ff' }}>◆</span><span style={{ color: 'var(--muted)' }}>PMS Window</span></div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '.78rem' }}><span style={{ color: 'var(--acc)' }}>★</span><span style={{ color: 'var(--muted)' }}>Today</span></div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '.78rem' }}><span style={{ color: '#aaaaff', fontSize: '.6rem' }}>●</span><span style={{ color: 'var(--muted)' }}>Day Logged</span></div>
              </div>
            </div>
            <div className="div">♡ ♡ ♡</div>
          </div>
        );
      case 'log':
        return (
          <div>
            <h1 className="glow page-header-glow" style={{ fontSize: '1.35rem', marginBottom: '12px' }}>📝 Daily Log</h1>
            <div className="box date-select-box">
              <div className="boxhdr">📅 Select Date</div>
              <div className="body" style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                <input type="date" className="inp" value={logDate} onChange={(e) => setLogDate(e.target.value)} style={{ maxWidth: '190px' }} />
                <span style={{ color: '#00cc44', fontSize: '.8rem' }}>✅ Log exists — editing</span>
              </div>
            </div>
            <div className="box flow-intensity-box">
              <div className="boxhdr">🩸 Flow Intensity</div>
              <div className="body" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {['○ None', '· Spotting', '♥ Light', '♥♥ Medium', '♥♥♥ Heavy'].map(f => (
                  <button
                    key={f}
                    className={`chip ${flowIntensity === f ? 'on' : ''}`}
                    onClick={() => setFlowIntensity(f)}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
            <div className="box mood-picker-box">
              <div className="boxhdr">😊 Mood — how are you feeling?</div>
              <div className="body">
                <div className="moodg">
                  {Object.keys(moodNames).map(m => (
                    <button
                      key={m}
                      className={`moodbtn ${selectedMood === m ? 'on' : ''}`}
                      onClick={() => setSelectedMood(m)}
                    >
                      {m}
                    </button>
                  ))}
                </div>
                <div style={{ fontSize: '.77rem', color: 'var(--muted)', marginTop: '8px' }} className="selected-mood-label">
                  Selected: {selectedMood} {moodNames[selectedMood] || ''}
                </div>
              </div>
            </div>
            <div className="box symptoms-picker-box">
              <div className="boxhdr">🩺 Symptoms</div>
              <div className="body" style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
                {defaultSymptoms.map(s => (
                  <button
                    key={s}
                    className={`chip ${selectedSymptoms.includes(s) ? 'on' : ''}`}
                    onClick={() => toggleSymptom(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <div className="box fertility-data-box">
              <div className="boxhdr">🌿 Fertility Data <span className="right" style={{ fontSize: '.72rem', color: 'rgba(255,255,255,.7)' }}>Fertility tracking {fertilityTracking ? 'ON' : 'OFF'}</span></div>
              <div className="body fertility-log-fields" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                <div className="fertility-field">
                  <label style={{ display: 'block', marginBottom: '5px', fontSize: '.8rem', color: 'var(--muted)' }}>BBT (°C) <span style={{ fontSize: '.68rem' }}>(optional · 35–42°C)</span></label>
                  <input className="inp" type="number" step="0.01" placeholder="36.60" value={bbt} onChange={(e) => setBbt(e.target.value)} />
                </div>
                <div className="fertility-field">
                  <label style={{ display: 'block', marginBottom: '5px', fontSize: '.8rem', color: 'var(--muted)' }}>Cervical Mucus <span style={{ fontSize: '.68rem' }}>(optional)</span></label>
                  <select className="inp" value={cervicalMucus} onChange={(e) => setCervicalMucus(e.target.value)}>
                    <option>— None —</option>
                    <option>Dry</option>
                    <option>Sticky</option>
                    <option>Creamy</option>
                    <option>Egg White</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="box notes-box">
              <div className="boxhdr">📝 Notes</div>
              <div className="body">
                <textarea className="inp" rows="3" placeholder="How are you feeling today? 🌸" value={notes} onChange={(e) => setNotes(e.target.value)} />
              </div>
            </div>
            <div style={{ textAlign: 'center', margin: '14px 0' }} className="save-log-row">
              <button className="btn" style={{ fontSize: '1rem', padding: '11px 36px' }} onClick={handleSaveLog}>🌸 Save Log</button>
            </div>
            <div className="div">♡ ♡ ♡</div>
          </div>
        );
      case 'insights':
        return (
          <div>
            <h1 className="glow page-header-glow" style={{ fontSize: '1.35rem', marginBottom: '12px' }}>📊 Your Insights</h1>
            <div className="box insights-glance-box">
              <div className="boxhdr">🌸 Your Cycle at a Glance</div>
              <div className="body">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '10px' }} className="insights-stats-grid">
                  <div className="stat"><div className="num">28 <span style={{ fontSize: '.85rem' }}>days</span></div><div className="lbl">Avg cycle length</div></div>
                  <div className="stat"><div className="num">5 <span style={{ fontSize: '.85rem' }}>days</span></div><div className="lbl">Avg period duration</div></div>
                  <div className="stat"><div className="num">8</div><div className="lbl">Cycles tracked</div></div>
                  <div className="stat"><div className="num">63</div><div className="lbl">Days logged</div></div>
                </div>
              </div>
            </div>
            <div className="div">✦ ─── ✦ ─── ✦</div>
            <div className="box trend-chart-box">
              <div className="boxhdr">📈 Cycle Length Trend — Last 8 Cycles</div>
              <div className="body">
                <div className="bar-wrap">
                  {[27, 29, 28, 26, 28, 28, 27, 28].map((v, i) => (
                    <div key={i} className="bar" style={{ height: `${Math.round((v / 29) * 90)}px` }}>
                      <span>{v}</span>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', gap: '4px', marginTop: '4px' }}>
                  {['Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May'].map(m => (
                    <div key={m} style={{ flex: 1, textAlign: 'center', fontSize: '.62rem', color: 'var(--muted)' }} className="bar-lbl">
                      {m}
                    </div>
                  ))}
                </div>
                <div style={{ fontSize: '.72rem', color: 'var(--muted)', marginTop: '8px' }} className="average-trend-text">Average: 27.6 days · Range: 26–29 days · Very regular! 🌸</div>
              </div>
            </div>
            <div className="box symptoms-chart-box">
              <div className="boxhdr">🩺 Most Common Symptoms</div>
              <div className="body sym-chart-rows" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {[
                  ['Cramps', 68], ['Fatigue', 54], ['Bloating', 47], ['Headache', 38], ['Mood Swings', 32], ['Back Pain', 22]
                ].map(([name, pct]) => (
                  <div key={name} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ width: '95px', fontSize: '.75rem', color: 'var(--muted)', textAlign: 'right', flexShrink: 0 }} className="sym-chart-label">{name}</span>
                    <div style={{ flex: 1, height: '10px', background: 'var(--inp)', borderRadius: '999px', overflow: 'hidden' }}>
                      <div style={{ width: `${pct}%`, height: '100%', background: 'linear-gradient(90deg, var(--acc), var(--acc2))', borderRadius: '999px' }} className="sym-chart-fill"></div>
                    </div>
                    <span style={{ fontSize: '.72rem', color: 'var(--acc)', minWidth: '28px' }} className="sym-chart-pct">{pct}%</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="box mood-chart-box">
              <div className="boxhdr">😊 Mood Patterns</div>
              <div className="body mood-chips-container" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {[
                  ['🥰', 18], ['😌', 14], ['😊', 12], ['😴', 9], ['😤', 7], ['😰', 5]
                ].map(([m, c]) => (
                  <div key={m} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '5px 10px', border: '1px solid var(--acc)', borderRadius: '999px', background: 'var(--inp)', fontSize: '.82rem' }} className="mood-stat-chip">
                    <span style={{ fontSize: '1.2rem' }}>{m}</span>
                    <span style={{ color: 'var(--acc)', fontWeight: 700 }}>{c}×</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="div">♡ ♡ ♡</div>
          </div>
        );
      case 'meds':
        return (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }} className="meds-header-row">
              <h1 className="glow page-header-glow" style={{ fontSize: '1.35rem', margin: 0 }}>💊 Medications &amp; Supplements</h1>
              <button className="btn sm" onClick={() => alert('Add medication form (demo mode)')}>+ Add Medication</button>
            </div>

            <div className="box meds-checklist-box">
              <div className="boxhdr">✅ Today's Check-Off — June 12</div>
              <div className="body" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '9px', border: '1px solid var(--acc)', borderRadius: '4px', background: 'var(--inp)' }} className="med-check-item">
                  <div>
                    <div style={{ color: 'var(--acc)' }} className="med-title-text">💊 Vitamin D3</div>
                    <div style={{ fontSize: '.72rem', color: 'var(--muted)' }}>1000 IU · Daily · ⏰ 8:00 AM</div>
                  </div>
                  {medsToday.vitD3 === 'Taken' ? (
                    <button className="btn sm" style={{ background: 'linear-gradient(180deg,#00cc44,#008833)', borderColor: '#00cc44' }} onClick={() => handleMedsAction('vitD3', 'Pending')}>✅ Taken</button>
                  ) : (
                    <button className="btn sm ghost" onClick={() => handleMedsAction('vitD3', 'Taken')}>Take</button>
                  )}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '9px', border: '1px solid rgba(255,105,180,.4)', borderRadius: '4px', background: 'var(--inp)' }} className="med-check-item">
                  <div>
                    <div style={{ color: 'var(--acc)' }} className="med-title-text">💊 Magnesium Glycinate</div>
                    <div style={{ fontSize: '.72rem', color: 'var(--muted)' }}>200mg · Luteal Phase · ⏰ 9:00 PM</div>
                  </div>
                  {medsToday.magGlycinate === 'Skipped' ? (
                    <button className="btn sm danger" onClick={() => handleMedsAction('magGlycinate', 'Pending')}>Skipped</button>
                  ) : medsToday.magGlycinate === 'Taken' ? (
                    <button className="btn sm" style={{ background: 'linear-gradient(180deg,#00cc44,#008833)', borderColor: '#00cc44' }} onClick={() => handleMedsAction('magGlycinate', 'Pending')}>✅ Taken</button>
                  ) : (
                    <div style={{ display: 'flex', gap: '4px' }}>
                      <button className="btn sm" style={{ background: 'linear-gradient(180deg,#00cc44,#008833)', borderColor: '#00cc44' }} onClick={() => handleMedsAction('magGlycinate', 'Taken')}>Take</button>
                      <button className="btn sm ghost" onClick={() => handleMedsAction('magGlycinate', 'Skipped')}>Skip</button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="box meds-list-box">
              <div className="boxhdr">💊 All Medications <span className="right">3 total</span></div>
              <div className="body all-meds-container" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ border: '2px solid var(--acc)', borderRadius: '4px', padding: '11px', background: 'var(--inp)', boxShadow: '0 0 6px var(--glow)' }} className="med-list-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }} className="med-card-row">
                    <div>
                      <div style={{ color: 'var(--acc)', fontSize: '1rem' }} className="med-card-title">💊 Vitamin D3</div>
                      <div style={{ fontSize: '.74rem', color: 'var(--muted)', marginTop: '3px', display: 'flex', gap: '8px', flexWrap: 'wrap' }} className="med-card-details">
                        <span>📦 1000 IU</span><span>🔄 Daily</span><span>⏰ 8:00 AM</span><span style={{ color: '#00cc44' }}>● Active</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '5px', flexShrink: 0 }} className="med-card-controls">
                      <button className="btn sm ghost" onClick={() => alert('Pause (demo)')}>⏸</button>
                      <button className="btn sm" onClick={() => alert('Edit (demo)')}>✏️</button>
                      <button className="btn sm danger" onClick={() => alert('Delete (demo)')}>🗑</button>
                    </div>
                  </div>
                </div>
                <div style={{ border: '2px solid var(--acc)', borderRadius: '4px', padding: '11px', background: 'var(--inp)', boxShadow: '0 0 6px var(--glow)' }} className="med-list-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }} className="med-card-row">
                    <div>
                      <div style={{ color: 'var(--acc)', fontSize: '1rem' }} className="med-card-title">💊 Magnesium Glycinate</div>
                      <div style={{ fontSize: '.74rem', color: 'var(--muted)', marginTop: '3px', display: 'flex', gap: '8px', flexWrap: 'wrap' }} className="med-card-details">
                        <span>📦 200mg</span><span>🔄 Cycle Phase</span><span>🌸 Luteal</span><span>⏰ 9:00 PM</span><span style={{ color: '#00cc44' }}>● Active</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '5px', flexShrink: 0 }} className="med-card-controls">
                      <button className="btn sm ghost" onClick={() => alert('Pause (demo)')}>⏸</button>
                      <button className="btn sm" onClick={() => alert('Edit (demo)')}>✏️</button>
                      <button className="btn sm danger" onClick={() => alert('Delete (demo)')}>🗑</button>
                    </div>
                  </div>
                </div>
                <div style={{ border: '2px solid rgba(255,105,180,.3)', borderRadius: '4px', padding: '11px', background: 'var(--inp)', opacity: '.55' }} className="med-list-card paused">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }} className="med-card-row">
                    <div>
                      <div style={{ color: 'var(--muted)', fontSize: '1rem' }} className="med-card-title">💊 Iron Supplement</div>
                      <div style={{ fontSize: '.74rem', color: 'var(--muted)', marginTop: '3px', display: 'flex', gap: '8px' }} className="med-card-details">
                        <span>📦 18mg</span><span>🔄 Menstrual Phase</span><span style={{ color: '#ffaa00' }}>⏸ Paused</span>
                      </div>
                    </div>
                    <div>
                      <button className="btn sm" style={{ background: 'linear-gradient(180deg,#00cc44,#008833)', borderColor: '#00cc44' }} onClick={() => alert('Resume (demo)')}>▶ Resume</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="div">♡ ♡ ♡</div>
          </div>
        );
      case 'partner':
        return (
          <div>
            <h1 className="glow page-header-glow" style={{ fontSize: '1.35rem', marginBottom: '12px' }}>💑 Partner Mode</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }} className="partner-columns-grid">
              <div>
                <div className="box send-request-box">
                  <div className="boxhdr">💌 Send Partner Request</div>
                  <div className="body">
                    <label style={{ display: 'block', marginBottom: '5px', fontSize: '.8rem', color: 'var(--muted)' }}>Partner's Hanasaku email</label>
                    <input className="inp" type="email" placeholder="partner@example.com" style={{ marginBottom: '10px' }} />
                    <label style={{ display: 'block', marginBottom: '5px', fontSize: '.8rem', color: 'var(--muted)' }}>Permission level</label>
                    <select className="inp" style={{ marginBottom: '12px' }}>
                      <option>View Only — cycle phase &amp; predictions</option>
                      <option>Full Insights — symptoms, moods &amp; history</option>
                    </select>
                    <button className="btn" style={{ width: '100%' }} onClick={() => alert('Request sent! (demo mode) 🌸')}>🌸 Send Request</button>
                    <div style={{ fontSize: '.72rem', color: 'var(--muted)', marginTop: '8px', lineHeight: '1.5' }} className="sub-helper-text">Partner must already have a Hanasaku Partner Account registered with this email.</div>
                  </div>
                </div>
                <div className="box sent-requests-box">
                  <div className="boxhdr">📋 Sent Requests</div>
                  <div className="body sent-requests-list" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px', border: '1px solid rgba(255,105,180,.3)', borderRadius: '4px', background: 'var(--inp)' }} className="request-list-item">
                      <div>
                        <div style={{ color: 'var(--acc)', fontSize: '.9rem' }} className="request-name">Arjun Mehta</div>
                        <div style={{ fontSize: '.7rem', color: '#00cc44' }}>✅ Accepted · Full Insights · Last viewed: today</div>
                      </div>
                      <button className="btn sm danger" onClick={() => alert('Access revoked (demo)')}>Revoke</button>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px', border: '1px solid rgba(255,105,180,.3)', borderRadius: '4px', background: 'var(--inp)' }} className="request-list-item">
                      <div>
                        <div style={{ color: 'var(--acc)', fontSize: '.9rem' }} className="request-name">Mom</div>
                        <div style={{ fontSize: '.7rem', color: '#ffaa00' }}>⏳ Pending</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <div className="partner-preview">
                  <div className="boxhdr partner-preview-hdr" style={{ background: 'linear-gradient(90deg,#9966ff,#7B00D4)', borderBottom: '2px solid #9966ff' }}>💑 Partner Dashboard Preview</div>
                  <div className="body">
                    <div style={{ fontSize: '.75rem', color: 'var(--muted)', textAlign: 'center', marginBottom: '10px' }} className="sub-helper-text">What Arjun sees when he logs in:</div>
                    <div style={{ border: '2px solid #9966ff', borderRadius: '4px', padding: '12px', background: 'rgba(153,102,255,.07)', marginBottom: '10px' }} className="partner-preview-card">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div className="partner-pic" style={{ width: '52px', height: '52px', borderRadius: '50%', border: '3px solid #9966ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.6rem', background: 'rgba(153,102,255,.12)', flexShrink: 0 }}>⭐</div>
                        <div>
                          <div style={{ color: '#9966ff', fontSize: '1.05rem' }} className="partner-preview-phase-title">Ovulation Phase</div>
                          <div style={{ fontSize: '.72rem', color: 'var(--muted)' }} className="partner-preview-days">Day 14 · 14 days until next period</div>
                          <div style={{ fontSize: '.7rem', color: 'var(--muted)', marginTop: '2px' }}>Next period: Jun 26</div>
                        </div>
                      </div>
                    </div>
                    <div style={{ border: '1px solid rgba(153,102,255,.35)', borderRadius: '4px', padding: '10px', background: 'rgba(153,102,255,.05)', fontSize: '.8rem', color: 'var(--txt)', lineHeight: '1.65', marginBottom: '10px' }} className="partner-preview-alert">
                      Colleagues / Partners notice: 💜 Ovulation phase — she's likely feeling vibrant and social. Enjoy it together ⭐
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '.78rem' }} className="partner-mini-stats">
                      <div style={{ border: '1px solid rgba(153,102,255,.3)', borderRadius: '4px', padding: '8px', background: 'var(--inp)', textAlign: 'center' }} className="partner-stat-card">
                        <div style={{ color: 'var(--muted)', marginBottom: '4px' }}>Current Mood</div>
                        <div style={{ fontSize: '1.5rem' }}>🥰</div>
                      </div>
                      <div style={{ border: '1px solid rgba(153,102,255,.3)', borderRadius: '4px', padding: '8px', background: 'var(--inp)' }} className="partner-stat-card">
                        <div style={{ color: 'var(--muted)', marginBottom: '4px', fontSize: '.7rem' }}>Recent Symptoms</div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3px' }}>
                          <span style={{ background: '#9966ff33', border: '1px solid #9966ff66', borderRadius: '999px', padding: '1px 6px', fontSize: '.65rem', color: '#c8a0ff' }}>Cramps</span>
                          <span style={{ background: '#9966ff33', border: '1px solid #9966ff66', borderRadius: '999px', padding: '1px 6px', fontSize: '.65rem', color: '#c8a0ff' }}>Headache</span>
                        </div>
                      </div>
                    </div>
                    <div style={{ fontSize: '.68rem', color: 'var(--muted)', textAlign: 'center', marginTop: '8px', opacity: '.7' }} className="partner-preview-footer-note">Partner cannot edit or log any data 🔒</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="div">♡ ♡ ♡</div>
          </div>
        );
      case 'import':
        return (
          <div>
            <h1 className="glow page-header-glow" style={{ fontSize: '1.35rem', marginBottom: '12px' }}>📥 Import Data</h1>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }} className="import-boxes-container">
              <div className="box import-card" style={{ borderColor: '#FF69B4' }}>
                <div className="boxhdr">🌸 Import from Clue (JSON)</div>
                <div className="body">
                  <div style={{ background: 'rgba(255,105,180,.06)', border: '1px solid rgba(255,105,180,.2)', borderRadius: '4px', padding: '10px', marginBottom: '10px', fontSize: '.78rem', color: 'var(--muted)', lineHeight: '1.7' }} className="import-info-banner">
                    <strong style={{ color: 'var(--acc)' }}>How to export from Clue:</strong><br />
                    Profile → Settings → Export data → Download as JSON → upload here
                  </div>
                  <input type="file" className="inp" accept=".json" style={{ marginBottom: '10px' }} />
                  <button className="btn sm" onClick={() => alert('File parsed! Preview: 12 cycles found. (demo mode)')}>👁 Preview Import</button>
                </div>
              </div>
              <div className="box import-card">
                <div className="boxhdr">🌺 Import from Flo (CSV)</div>
                <div className="body">
                  <div style={{ background: 'rgba(255,105,180,.06)', border: '1px solid rgba(255,105,180,.2)', borderRadius: '4px', padding: '10px', marginBottom: '10px', fontSize: '.78rem', color: 'var(--muted)', lineHeight: '1.7' }} className="import-info-banner">
                    <strong style={{ color: 'var(--acc)' }}>How to export from Flo:</strong><br />
                    Profile → Settings → Export data → Download as CSV → upload here
                  </div>
                  <input type="file" className="inp" accept=".csv" style={{ marginBottom: '10px' }} />
                  <button className="btn sm" onClick={() => alert('CSV parsed! Preview: 9 cycles found. (demo mode)')}>👁 Preview Import</button>
                </div>
              </div>
              <div className="box import-card">
                <div className="boxhdr">🍎 Import from Apple Health (XML)</div>
                <div className="body">
                  <div style={{ background: 'rgba(255,105,180,.06)', border: '1px solid rgba(255,105,180,.2)', borderRadius: '4px', padding: '10px', marginBottom: '10px', fontSize: '.78rem', color: 'var(--muted)', lineHeight: '1.7' }} className="import-info-banner">
                    <strong style={{ color: 'var(--acc)' }}>How to export from Apple Health:</strong><br />
                    iPhone → Health app → Profile picture → Export All Health Data → extract ZIP → upload export.xml
                  </div>
                  <input type="file" className="inp" accept=".xml" style={{ marginBottom: '10px' }} />
                  <button className="btn sm" onClick={() => alert('XML parsed! 18 menstrual flow records found. (demo mode)')}>👁 Preview Import</button>
                </div>
              </div>
              <div className="box import-card">
                <div className="boxhdr">📊 Generic CSV Template</div>
                <div className="body">
                  <p style={{ color: 'var(--muted)', fontSize: '.82rem', lineHeight: '1.6', marginBottom: '10px' }} className="sub-helper-text">
                    Download our template: <code style={{ color: 'var(--acc)', fontSize: '.75rem' }}>cycle_start_date, cycle_end_date, period_duration, flow_intensity, notes</code>
                  </p>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }} className="template-download-row">
                    <button className="btn sm" onClick={() => alert('Template downloaded! (demo mode)')}>⬇️ Download Template</button>
                    <input type="file" className="inp" accept=".csv" style={{ maxWidth: '200px' }} />
                    <button className="btn sm" onClick={() => alert('CSV parsed! Preview: 6 cycles found. (demo mode)')}>👁 Preview</button>
                  </div>
                </div>
              </div>
            </div>
            <div style={{ background: 'rgba(255,105,180,.07)', border: '2px solid var(--acc)', borderRadius: '2px', padding: '14px', marginTop: '4px' }} className="last-import-result-card">
              <div style={{ color: 'var(--acc)', fontSize: '1rem', marginBottom: '6px' }} className="last-import-result-hdr">✅ Last Import Result</div>
              <div style={{ fontSize: '.82rem', display: 'flex', flexDirection: 'column', gap: '5px' }} className="last-import-details">
                <div style={{ color: '#00cc44' }}>✅ 12 cycles imported successfully</div>
                <div style={{ color: '#ffaa00' }}>⚠️ 2 duplicates skipped (already existed)</div>
                <div style={{ color: '#ff4466' }}>❌ 1 error (invalid date format)</div>
              </div>
            </div>
            <div className="div" style={{ marginTop: '12px' }}>♡ ♡ ♡</div>
          </div>
        );
      case 'export':
        return (
          <div>
            <h1 className="glow page-header-glow" style={{ fontSize: '1.35rem', marginBottom: '12px' }}>📤 Export Data</h1>
            <div className="box export-range-box">
              <div className="boxhdr">📅 Date Range</div>
              <div className="body export-chips-container" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {['Last 3 months', 'Last 6 months', 'Last 1 year', 'All time', 'Custom range'].map(r => (
                  <button
                    key={r}
                    className={`btn sm ${exportRange === r ? 'on' : 'ghost'}`}
                    style={exportRange === r ? { border: '2px solid var(--acc)' } : {}}
                    onClick={() => setExportRange(r)}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
            <div className="box export-includes-box">
              <div className="boxhdr">☑️ Include in Export</div>
              <div className="body export-chips-container" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {['Cycles', 'Daily Logs', 'Medications', 'Profile Info'].map(item => {
                  const isOn = exportIncludes.includes(item);
                  return (
                    <button
                      key={item}
                      className={`chip ${isOn ? 'on' : ''}`}
                      onClick={() => toggleExportInclude(item)}
                    >
                      {isOn ? '☑' : '☐'} {item}
                    </button>
                  );
                })}
              </div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px', marginBottom: '12px' }} className="export-options-grid">
              <div className="box export-card" style={{ marginBottom: 0 }}>
                <div className="boxhdr">📦 CSV ZIP Export</div>
                <div className="body">
                  <p style={{ color: 'var(--muted)', fontSize: '.78rem', lineHeight: '1.6', marginBottom: '12px' }} className="sub-helper-text">ZIP archive with cycles.csv, daily_logs.csv, medications.csv + README.txt explaining each column. Perfect for spreadsheets or other apps.</p>
                  <div style={{ fontSize: '.72rem', color: 'var(--muted)', marginBottom: '10px' }} className="sub-helper-text">Estimated size: ~24 KB</div>
                  <button className="btn" style={{ width: '100%' }} onClick={() => alert('ZIP download started! (demo mode) 📦')}>⬇️ Download ZIP</button>
                </div>
              </div>
              <div className="box export-card" style={{ marginBottom: 0 }}>
                <div className="boxhdr">📄 PDF Doctor Report</div>
                <div className="body">
                  <p style={{ color: 'var(--muted)', fontSize: '.78rem', lineHeight: '1.6', marginBottom: '12px' }} className="sub-helper-text">Clean clinical PDF with cover page, cycle summary table, symptom frequency, mood patterns, and medication history. Designed to share with healthcare providers.</p>
                  <div style={{ fontSize: '.72rem', color: 'var(--muted)', marginBottom: '10px' }} className="sub-helper-text">Estimated size: ~180 KB</div>
                  <button className="btn" style={{ width: '100%' }} onClick={() => alert('PDF generation started! (demo mode) 📄')}>⬇️ Download PDF</button>
                </div>
              </div>
            </div>
            <div className="div">♡ ♡ ♡</div>
          </div>
        );
      case 'learn':
        return (
          <div>
            <h1 className="glow page-header-glow" style={{ fontSize: '1.35rem', marginBottom: '5px' }}>📚 Learn with Hanasaku</h1>
            <p style={{ color: 'var(--muted)', fontSize: '.85rem', marginBottom: '14px' }} className="sub-helper-text">Understanding your body 🌸 — No login required · Free forever</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }} className="articles-accordion">
              
              <div className="article" style={{ borderColor: '#FF69B4' }}>
                <div className="article-hdr" onClick={() => toggleArticle(0)}>
                  <span style={{ fontSize: '1.6rem', flexShrink: 0 }}>🌸</span>
                  <h2 style={{ fontSize: '1.05rem', margin: 0 }} className="article-title">What is a Menstrual Cycle?</h2>
                  <span style={{ marginLeft: 'auto', color: '#FF69B4', fontSize: '1.1rem', transition: 'transform .3s', transform: openArticles[0] ? 'rotate(90deg)' : 'rotate(0deg)' }} className="arrow">▸</span>
                </div>
                <div className={`article-body ${openArticles[0] ? 'open' : ''}`}>
                  The menstrual cycle is a natural monthly process in people with uteruses that prepares the body for potential pregnancy each month. The average cycle is 28 days, but anywhere from 21–35 days is completely normal. It starts on the first day of your period and ends the day before your next period begins. Your hormones — estrogen, progesterone, LH, and FSH — rise and fall in a predictable pattern to drive each phase.
                </div>
              </div>

              <div className="article" style={{ borderColor: '#BF5FFF' }}>
                <div className="article-hdr" onClick={() => toggleArticle(1)}>
                  <span style={{ fontSize: '1.6rem', flexShrink: 0 }}>🌕</span>
                  <h2 style={{ fontSize: '1.05rem', margin: 0 }} className="article-title">The 4 Phases of Your Cycle</h2>
                  <span style={{ marginLeft: 'auto', color: '#BF5FFF', fontSize: '1.1rem', transition: 'transform .3s', transform: openArticles[1] ? 'rotate(90deg)' : 'rotate(0deg)' }} className="arrow">▸</span>
                </div>
                <div className={`article-body ${openArticles[1] ? 'open' : ''}`}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '8px', marginBottom: '10px' }} className="article-phase-grid">
                    <div style={{ border: '1px solid rgba(255,68,102,.4)', borderRadius: '4px', padding: '9px', background: 'rgba(255,68,102,.06)' }}><div style={{ color: '#ff4466', fontSize: '.88rem', marginBottom: '3px' }} className="phase-title">🌑 Menstrual — Days 1–5</div><div style={{ fontSize: '.74rem', color: 'var(--muted)' }} className="phase-desc">Uterine lining sheds. Rest, warmth, iron-rich foods. Cramps are normal.</div></div>
                    <div style={{ border: '1px solid rgba(255,170,0,.4)', borderRadius: '4px', padding: '9px', background: 'rgba(255,170,0,.06)' }}><div style={{ color: '#ffaa00', fontSize: '.88rem', marginBottom: '3px' }} className="phase-title">🌱 Follicular — Days 6–13</div><div style={{ fontSize: '.74rem', color: 'var(--muted)' }} className="phase-desc">Estrogen rises, follicles grow. Energy increases, mood lifts. Great for new projects!</div></div>
                    <div style={{ border: '1px solid rgba(0,221,170,.4)', borderRadius: '4px', padding: '9px', background: 'rgba(0,221,170,.06)' }}><div style={{ color: '#00ddaa', fontSize: '.88rem', marginBottom: '3px' }} className="phase-title">⭐ Ovulation — Day ~14</div><div style={{ fontSize: '.74rem', color: 'var(--muted)' }} className="phase-desc">Egg released. Peak fertility, peak energy. You may feel your very best now!</div></div>
                    <div style={{ border: '1px solid rgba(153,102,255,.4)', borderRadius: '4px', padding: '9px', background: 'rgba(153,102,255,.06)' }}><div style={{ color: '#9966ff', fontSize: '.88rem', marginBottom: '3px' }} className="phase-title">🌕 Luteal — Days 15–28</div><div style={{ fontSize: '.74rem', color: 'var(--muted)' }} className="phase-desc">Progesterone rises. Wind down. PMS may appear. Rest and self-care.</div></div>
                  </div>
                </div>
              </div>

              <div className="article" style={{ borderColor: '#00ddaa' }}>
                <div className="article-hdr" onClick={() => toggleArticle(2)}>
                  <span style={{ fontSize: '1.6rem', flexShrink: 0 }}>✿</span>
                  <h2 style={{ fontSize: '1.05rem', margin: 0 }} className="article-title">Fertility &amp; Ovulation</h2>
                  <span style={{ marginLeft: 'auto', color: '#00ddaa', fontSize: '1.1rem', transition: 'transform .3s', transform: openArticles[2] ? 'rotate(90deg)' : 'rotate(0deg)' }} className="arrow">▸</span>
                </div>
                <div className={`article-body ${openArticles[2] ? 'open' : ''}`}>
                  Ovulation happens when an ovary releases a mature egg, usually around day 14 of a 28-day cycle. The egg survives 12–24 hours; sperm can survive up to 5 days. Your fertile window is roughly days 10–16. Signs of ovulation: a slight rise in basal body temperature (BBT) and egg-white cervical mucus. Tracking both gives you the most accurate picture.
                </div>
              </div>

              <div className="article" style={{ borderColor: '#9966ff' }}>
                <div className="article-hdr" onClick={() => toggleArticle(3)}>
                  <span style={{ fontSize: '1.6rem', flexShrink: 0 }}>💜</span>
                  <h2 style={{ fontSize: '1.05rem', margin: 0 }} className="article-title">Understanding PMS</h2>
                  <span style={{ marginLeft: 'auto', color: '#9966ff', fontSize: '1.1rem', transition: 'transform .3s', transform: openArticles[3] ? 'rotate(90deg)' : 'rotate(0deg)' }} className="arrow">▸</span>
                </div>
                <div className={`article-body ${openArticles[3] ? 'open' : ''}`}>
                  Premenstrual Syndrome (PMS) affects up to 75% of people who menstruate. Symptoms typically appear 1–2 weeks before your period: mood swings, bloating, breast tenderness, headaches, and food cravings. Management: regular exercise, reducing caffeine and salt, getting enough sleep, and stress management. Severe PMS may be PMDD — talk to a doctor.
                </div>
              </div>

              <div className="article" style={{ borderColor: '#ffaa00' }}>
                <div className="article-hdr" onClick={() => toggleArticle(4)}>
                  <span style={{ fontSize: '1.6rem', flexShrink: 0 }}>🩺</span>
                  <h2 style={{ fontSize: '1.05rem', margin: 0 }} className="article-title">PCOS &amp; Endometriosis Awareness</h2>
                  <span style={{ marginLeft: 'auto', color: '#ffaa00', fontSize: '1.1rem', transition: 'transform .3s', transform: openArticles[4] ? 'rotate(90deg)' : 'rotate(0deg)' }} className="arrow">▸</span>
                </div>
                <div className={`article-body ${openArticles[4] ? 'open' : ''}`}>
                  <strong style={{ color: 'var(--acc)' }}>PCOS</strong> affects 1 in 10 people of reproductive age: irregular periods, excess androgens, polycystic ovaries. Manageable with lifestyle changes and medical support.<br /><br />
                  <strong style={{ color: 'var(--acc)' }}>Endometriosis</strong> affects ~1 in 10: tissue similar to the uterine lining grows outside the uterus. Severe cramps, pain, heavy bleeding. If your pain disrupts daily life, please seek medical care — it's often under-diagnosed.
                </div>
              </div>

              <div className="article" style={{ borderColor: '#ff9944' }}>
                <div className="article-hdr" onClick={() => toggleArticle(5)}>
                  <span style={{ fontSize: '1.6rem', flexShrink: 0 }}>🏥</span>
                  <h2 style={{ fontSize: '1.05rem', margin: 0 }} className="article-title">When to See a Doctor</h2>
                  <span style={{ marginLeft: 'auto', color: '#ff9944', fontSize: '1.1rem', transition: 'transform .3s', transform: openArticles[5] ? 'rotate(90deg)' : 'rotate(0deg)' }} className="arrow">▸</span>
                </div>
                <div className={`article-body ${openArticles[5] ? 'open' : ''}`}>
                  See a healthcare provider if: periods suddenly become very heavy or very light · cycles shorter than 21 or longer than 35 days · severe cramps interfering with daily life · bleeding between periods · no period for 3+ months (not pregnant) · symptoms suggesting PCOS or endometriosis · fertility concerns after 12 months of trying (6 months if over 35).
                </div>
              </div>

            </div>
            <div className="div" style={{ marginTop: '10px' }}>♡ ♡ ♡</div>
          </div>
        );
      case 'wellness':
        return (
          <div>
            <h1 className="glow page-header-glow" style={{ fontSize: '1.35rem', marginBottom: '5px' }}>🌿 Feel Better</h1>
            <p style={{ color: 'var(--muted)', fontSize: '.85rem', marginBottom: '14px' }} className="sub-helper-text">Cycle-synced self-care, science-backed tips — No login required</p>

            {/* Phase banner */}
            <div style={{ border: '2px solid #00ddaa', borderRadius: '2px', padding: '14px', background: 'rgba(0,221,170,.06)', boxShadow: '0 0 12px rgba(0,221,170,.25)', marginBottom: '12px', textAlign: 'center' }} className="phase-banner-card">
              <div style={{ fontSize: '1.8rem', marginBottom: '6px' }}>⭐</div>
              <div style={{ color: '#00ddaa', fontSize: '1.1rem', marginBottom: '4px' }} className="phase-banner-title">Tips for your current phase: Ovulation</div>
              <p style={{ color: 'var(--txt)', fontSize: '.83rem', lineHeight: '1.6' }} className="phase-banner-text">Peak performance! Great time for HIIT, intense workouts, group fitness. Antioxidant-rich fruits, zinc, and vitamin C support egg release. Enjoy your vibrant energy! ⭐</p>
            </div>

            <div style={{ display: 'grid', gap: '10px' }} className="wellness-articles-list">
              
              <div className="article" style={{ borderColor: '#ff4466' }}>
                <div className="article-hdr" style={{ background: 'rgba(255,68,102,.06)' }} onClick={() => toggleArticle(6)}>
                  <span style={{ fontSize: '1.5rem', flexShrink: 0 }}>🌡️</span>
                  <h2 style={{ fontSize: '1rem', margin: 0 }} className="article-title">Period Pain Relief</h2>
                  <span style={{ marginLeft: 'auto', color: '#ff4466', fontSize: '1.1rem', transition: 'transform .3s', transform: openArticles[6] ? 'rotate(90deg)' : 'rotate(0deg)' }} className="arrow">▸</span>
                </div>
                <div className={`article-body ${openArticles[6] ? 'open' : ''}`}>
                  🔥 Apply a warm heat pad to your lower abdomen for 15–20 minutes<br />🧘 Try gentle yoga: child's pose and supine twist<br />💧 Stay well hydrated — dehydration worsens cramps<br />🍫 Dark chocolate (70%+) has magnesium that may ease cramps<br />🛁 A warm bath relaxes muscles<br />💊 Ibuprofen works best taken at the first sign of cramps, with food
                </div>
              </div>

              <div className="article" style={{ borderColor: '#00ddaa' }}>
                <div className="article-hdr" style={{ background: 'rgba(0,221,170,.05)' }} onClick={() => toggleArticle(7)}>
                  <span style={{ fontSize: '1.5rem', flexShrink: 0 }}>🏃</span>
                  <h2 style={{ fontSize: '1rem', margin: 0 }} className="article-title">Exercise by Phase</h2>
                  <span style={{ marginLeft: 'auto', color: '#00ddaa', fontSize: '1.1rem', transition: 'transform .3s', transform: openArticles[7] ? 'rotate(90deg)' : 'rotate(0deg)' }} className="arrow">▸</span>
                </div>
                <div className={`article-body ${openArticles[7] ? 'open' : ''}`}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '8px' }} className="article-phase-grid">
                    <div style={{ border: '1px solid rgba(255,68,102,.35)', borderRadius: '4px', padding: '8px', background: 'rgba(255,68,102,.05)' }}><div style={{ color: '#ff4466', fontSize: '.82rem', marginBottom: '3px' }} className="phase-title">🌑 Menstrual</div><div style={{ fontSize: '.72rem', color: 'var(--muted)' }} className="phase-desc">Yoga, walking, stretching. Honor your body.</div></div>
                    <div style={{ border: '1px solid rgba(255,170,0,.35)', borderRadius: '4px', padding: '8px', background: 'rgba(255,170,0,.05)' }}><div style={{ color: '#ffaa00', fontSize: '.82rem', marginBottom: '3px' }} className="phase-title">🌱 Follicular</div><div style={{ fontSize: '.72rem', color: 'var(--muted)' }} className="phase-desc">Cardio, strength training, new classes.</div></div>
                    <div style={{ border: '1px solid rgba(0,221,170,.35)', borderRadius: '4px', padding: '8px', background: 'rgba(0,221,170,.05)' }}><div style={{ color: '#00ddaa', fontSize: '.82rem', marginBottom: '3px' }} className="phase-title">⭐ Ovulation</div><div style={{ fontSize: '.72rem', color: 'var(--muted)' }} className="phase-desc">HIIT, intense workouts, group fitness.</div></div>
                    <div style={{ border: '1px solid rgba(153,102,255,.35)', borderRadius: '4px', padding: '8px', background: 'rgba(153,102,255,.05)' }}><div style={{ color: '#9966ff', fontSize: '.82rem', marginBottom: '3px' }} className="phase-title">🌕 Luteal</div><div style={{ fontSize: '.72rem', color: 'var(--muted)' }} className="phase-desc">Pilates, swimming, lighter weights.</div></div>
                  </div>
                </div>
              </div>

              <div className="article" style={{ borderColor: '#ffaa00' }}>
                <div className="article-hdr" style={{ background: 'rgba(255,170,0,.05)' }} onClick={() => toggleArticle(8)}>
                  <span style={{ fontSize: '1.5rem', flexShrink: 0 }}>🥗</span>
                  <h2 style={{ fontSize: '1rem', margin: 0 }} className="article-title">Nutrition by Phase</h2>
                  <span style={{ marginLeft: 'auto', color: '#ffaa00', fontSize: '1.1rem', transition: 'transform .3s', transform: openArticles[8] ? 'rotate(90deg)' : 'rotate(0deg)' }} className="arrow">▸</span>
                </div>
                <div className={`article-body ${openArticles[8] ? 'open' : ''}`}>
                  🌑 <strong style={{ color: '#ff4466' }}>Menstrual:</strong> Iron-rich foods (leafy greens, lentils), anti-inflammatory ginger, dark chocolate for magnesium.<br />
                  🌱 <strong style={{ color: '#ffaa00' }}>Follicular:</strong> Fermented foods, lean proteins, flaxseed to support estrogen.<br />
                  ⭐ <strong style={{ color: '#00ddaa' }}>Ovulation:</strong> Antioxidant-rich fruits, zinc (pumpkin seeds), vitamin C.<br />
                  🌕 <strong style={{ color: '#9966ff' }}>Luteal:</strong> Complex carbs to stabilise mood, calcium-rich foods, reduce caffeine and salt.
                </div>
              </div>

              <div className="article" style={{ borderColor: '#9966ff' }}>
                <div className="article-hdr" style={{ background: 'rgba(153,102,255,.05)' }} onClick={() => toggleArticle(9)}>
                  <span style={{ fontSize: '1.5rem', flexShrink: 0 }}>💜</span>
                  <h2 style={{ fontSize: '1rem', margin: 0 }} className="article-title">Mood &amp; Mental Health</h2>
                  <span style={{ marginLeft: 'auto', color: '#9966ff', fontSize: '1.1rem', transition: 'transform .3s', transform: openArticles[9] ? 'rotate(90deg)' : 'rotate(0deg)' }} className="arrow">▸</span>
                </div>
                <div className={`article-body ${openArticles[9] ? 'open' : ''}`}>
                  📔 Journal your feelings — tracking mood helps identify patterns<br />🌿 5 minutes of mindfulness can reset your nervous system<br />🎵 Music that matches or lifts your mood — both work scientifically<br />☀️ Get outside for natural light, even 10 minutes<br />🐾 Time with pets significantly reduces cortisol<br />🏥 If low mood persists, talk to a provider about PMDD
                </div>
              </div>

              <div className="article" style={{ borderColor: '#BF5FFF' }}>
                <div className="article-hdr" style={{ background: 'rgba(191,95,255,.05)' }} onClick={() => toggleArticle(10)}>
                  <span style={{ fontSize: '1.5rem', flexShrink: 0 }}>🌙</span>
                  <h2 style={{ fontSize: '1rem', margin: 0 }} className="article-title">Sleep Tips During PMS</h2>
                  <span style={{ marginLeft: 'auto', color: '#BF5FFF', fontSize: '1.1rem', transition: 'transform .3s', transform: openArticles[10] ? 'rotate(90deg)' : 'rotate(0deg)' }} className="arrow">▸</span>
                </div>
                <div className={`article-body ${openArticles[10] ? 'open' : ''}`}>
                  🕙 Keep a consistent sleep schedule — even on weekends<br />🌡️ A slightly cooler room (18–20°C) helps during hormonal temperature spikes<br />📵 No screens 45 minutes before bed<br />🛁 Warm bath 1 hour before bed raises then lowers body temperature, inducing sleep<br />🌿 Magnesium glycinate before bed can reduce muscle tension<br />☕ Limit caffeine after 2 PM in your luteal phase
                </div>
              </div>

            </div>
            <div className="div" style={{ marginTop: '10px' }}>♡ ♡ ♡</div>
          </div>
        );
      case 'settings':
        return (
          <div>
            <h1 className="glow page-header-glow" style={{ fontSize: '1.35rem', marginBottom: '12px' }}>⚙️ Settings</h1>
            
            {/* Color Theme */}
            <div className="box theme-selector-box">
              <div className="boxhdr">🎨 Color Theme</div>
              <div className="body theme-btn-row" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <button className={theme === 'sakura' ? 'btn' : 'btn ghost'} onClick={() => setTheme('sakura')}>🌸 Sakura Pink</button>
                <button className={theme === 'grape' ? 'btn' : 'btn ghost'} onClick={() => setTheme('grape')}>💜 Cyber Grape</button>
                <button className={theme === 'kuromi' ? 'btn' : 'btn ghost'} onClick={() => setTheme('kuromi')}>🖤 Kuromi</button>
              </div>
            </div>

            {/* Language */}
            <div className="box lang-selector-box">
              <div className="boxhdr">🌍 Language</div>
              <div className="body lang-chips-container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: '8px' }}>
                {['English', 'हिन्दी', 'मराठी', 'தமிழ்', 'తెలుగు', 'বাংলা', 'ಕನ್ನಡ', 'Español', '日本語'].map(l => (
                  <button
                    key={l}
                    className={`chip ${selectedLang === l ? 'on' : ''}`}
                    onClick={() => setSelectedLang(l)}
                  >
                    {l === 'English' ? '🇬🇧 ' : l === 'हिन्दी' ? '🇮🇳 ' : l === 'मराठी' ? '🇮🇳 ' : l === 'தமிழ்' ? '🇮🇳 ' : l === 'తెలుగు' ? '🇮🇳 ' : l === 'বাংলা' ? '🇮🇳 ' : l === 'ಕನ್ನಡ' ? '🇮🇳 ' : l === 'Español' ? '🇪🇸 ' : '🇯🇵 '}{l}
                  </button>
                ))}
              </div>
            </div>

            {/* Tracking Preferences */}
            <div className="box pref-toggle-box">
              <div className="boxhdr">🌿 Tracking Preferences</div>
              <div className="body">
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }} className="pref-toggle-row">
                  <div className={`tog ${fertilityTracking ? 'on' : ''}`} onClick={() => setFertilityTracking(!fertilityTracking)}>
                    <div className="tog-knob" style={{ left: fertilityTracking ? '22px' : '2px' }}></div>
                  </div>
                  <div>
                    <div style={{ fontSize: '.95rem' }} className="pref-title-text">Fertility Tracking 🌿</div>
                    <div style={{ fontSize: '.75rem', color: 'var(--muted)', marginTop: '3px', lineHeight: '1.5' }} className="sub-helper-text">Track your fertile window, ovulation day, and get fertility-related insights. You can turn this off at any time. Your data is never deleted.</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Notifications */}
            <div className="box notifications-toggle-box">
              <div className="boxhdr">🔔 Notifications</div>
              <div className="body notification-rows-list" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {[
                  { key: 'period', label: 'Period reminder (2 days before)' },
                  { key: 'fertile', label: 'Fertile window starting' },
                  { key: 'dailyLog', label: 'Daily log reminder' },
                  { key: 'meds', label: 'Medication reminders' }
                ].map(n => (
                  <div key={n.key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 0', borderBottom: n.key !== 'meds' ? '1px dotted rgba(255,105,180,.2)' : 'none' }} className="notification-row">
                    <span style={{ fontSize: '.83rem', fontFamily: 'inherit' }} className="notification-label">{n.label}</span>
                    <div className={`tog ${notifications[n.key] ? 'on' : ''}`} onClick={() => setNotifications(prev => ({ ...prev, [n.key]: !prev[n.key] }))}>
                      <div className="tog-knob" style={{ left: notifications[n.key] ? '22px' : '2px' }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Data options */}
            <div className="box settings-data-box">
              <div className="boxhdr">🗂 Data</div>
              <div className="body data-btns-row" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                <button className="btn sm" onClick={() => setActiveTab('import')}>📥 Import Data</button>
                <button className="btn sm" onClick={() => setActiveTab('export')}>📤 Export CSV</button>
                <button className="btn sm" onClick={() => setActiveTab('export')}>📄 Doctor Report PDF</button>
              </div>
            </div>
            <div className="div">♡ ♡ ♡</div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className={`app-container theme-${theme}`}>
      <ThemeShader theme={theme} />

      {theme !== 'kuromi' ? (
        <>
          {/* SAKURA PINK NAV */}
          {theme === 'sakura' && (
            <nav className="topnav">
              <span className="logo">🌸 HANASAKU</span>
              {tabsList.map(tab => (
                <button
                  key={tab.id}
                  className={`tab ${activeTab === tab.id ? 'on' : ''}`}
                  onClick={() => {
                    setActiveTab(tab.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  {tab.id === 'dash' ? `🌸 ${tab.label}` : tab.id === 'cal' ? `📅 ${tab.label}` : tab.id === 'log' ? `📝 ${tab.label}` : tab.id === 'insights' ? `📊 ${tab.label}` : tab.id === 'meds' ? `💊 ${tab.label}` : tab.id === 'partner' ? `💑 ${tab.label}` : tab.id === 'import' ? `📥 ${tab.label}` : tab.id === 'export' ? `📤 ${tab.label}` : tab.id === 'learn' ? `📚 ${tab.label}` : tab.id === 'wellness' ? `🌿 ${tab.label}` : `⚙️ ${tab.label}`}
                </button>
              ))}
            </nav>
          )}

          {/* CYBER GRAPE SPACEHEY NAV */}
          {theme === 'grape' && (
            <div className="spacehey-nav-container">
              <header className="spacehey-header">
                <div className="spacehey-topbar">
                  <span className="spacehey-logo">
                    hanasaku <span style={{ fontSize: '0.72rem', fontWeight: 'normal', opacity: 0.8 }} className="spacehey-logo-tagline">a space for cycle tracking</span>
                  </span>
                  <div className="spacehey-search">
                    <label style={{ fontSize: '0.75rem', color: '#fff', marginRight: '5px' }}>Search Users:</label>
                    <input type="text" className="spacehey-search-input" placeholder="Search..." disabled />
                    <button className="spacehey-search-btn" onClick={() => alert('Search (demo mode)')}>Search</button>
                  </div>
                  <div className="spacehey-links-right">
                    <span className="spacehey-help">Help | LogOut</span>
                  </div>
                </div>
                <nav className="spacehey-subnav">
                  {tabsList.map((tab, idx, arr) => (
                    <span key={tab.id}>
                      <button
                        className={`spacehey-navlink ${activeTab === tab.id ? 'active' : ''}`}
                        onClick={() => {
                          setActiveTab(tab.id);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                      >
                        {tab.short}
                      </button>
                      {idx < arr.length - 1 && <span className="spacehey-divider"> | </span>}
                    </span>
                  ))}
                </nav>
              </header>
            </div>
          )}

          {/* MAIN WRAPPER FOR SAKURA/GRAPE */}
          <div className="wrap">
            {renderActiveTabContent()}
          </div>
        </>
      ) : (
        /* KUROMI MySpace-style layout */
        <div className="wrap">
          <header className="kuromi-header">
            {/* Top row */}
            <div className="kuromi-topbar">
              <span className="kuromi-logo">FriendProject</span>
              <div className="kuromi-search">
                <input type="text" className="kuromi-search-input" placeholder="Search..." disabled />
                <select className="kuromi-search-select" defaultValue="people">
                  <option value="people">People 🌟</option>
                </select>
                <button className="kuromi-search-btn" onClick={() => alert('Search (demo mode)')}>Search</button>
              </div>
              <div className="kuromi-header-right">
                <span>My Account</span> | <span>Sign Out</span>
              </div>
            </div>
            
            {/* Navigation row */}
            <nav className="kuromi-subnav">
              {tabsList.map((tab, idx, arr) => (
                <span key={tab.id}>
                  <button
                    className={`kuromi-navlink ${activeTab === tab.id ? 'active' : ''}`}
                    onClick={() => {
                      setActiveTab(tab.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  >
                    {tab.short}
                  </button>
                  {idx < arr.length - 1 && <span className="kuromi-divider"> | </span>}
                </span>
              ))}
            </nav>
          </header>

          <div className={`kuromi-profile-layout ${activeTab === 'dash' ? 'no-sidebar' : ''}`}>
            {/* Left sidebar column */}
            {activeTab !== 'dash' && (
              <aside className="kuromi-sidebar">
                <div className="box profile-box">
                  <div className="boxhdr">🌸 Hana</div>
                  <div className="body" style={{ textAlign: 'center', padding: '12px' }}>
                    <div className="profile-pic-container" style={{ width: '78px', height: '78px', borderRadius: '4px', border: '3px solid var(--acc)', boxShadow: '0 0 14px var(--glow)', margin: '0 auto 8px', background: 'var(--inp)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem' }}>🌸</div>
                    <div className="badge online-badge" style={{ justifyContent: 'center', color: '#00ff88', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span className="online-dot" style={{ width: '8px', height: '8px', background: '#00ff88', borderRadius: '50%', display: 'inline-block' }}></span>&nbsp;ONLINE
                    </div>
                    <div><span className="phase ov">⭐ Ovulation Phase</span></div>
                    <div className="phase-desc-sub" style={{ fontSize: '.7rem', color: 'var(--muted)', marginTop: '6px' }}>Day 14 · 14 days until period</div>
                  </div>
                </div>
                <div className="div sidebar-heart-divider">♡ ♡ ♡</div>
                <div className="box links-box">
                  <div className="boxhdr">★ Quick Links</div>
                  <div className="body" style={{ padding: '8px 12px' }}>
                    <button className={`slink ${activeTab === 'dash' ? 'on' : ''}`} onClick={() => { setActiveTab('dash'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>🌸 Dashboard</button>
                    <button className={`slink ${activeTab === 'cal' ? 'on' : ''}`} onClick={() => { setActiveTab('cal'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>📅 Calendar</button>
                    <button className={`slink ${activeTab === 'log' ? 'on' : ''}`} onClick={() => { setActiveTab('log'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>📝 Daily Log</button>
                    <button className={`slink ${activeTab === 'insights' ? 'on' : ''}`} onClick={() => { setActiveTab('insights'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>📊 Insights</button>
                    <button className={`slink ${activeTab === 'meds' ? 'on' : ''}`} onClick={() => { setActiveTab('meds'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>💊 Medications</button>
                    <button className={`slink ${activeTab === 'learn' ? 'on' : ''}`} onClick={() => { setActiveTab('learn'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>📚 Learn</button>
                    <button className={`slink ${activeTab === 'wellness' ? 'on' : ''}`} onClick={() => { setActiveTab('wellness'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>🌿 Wellness</button>
                  </div>
                </div>
                <div className="sidebar-ornament" style={{ textAlign: 'center', padding: '8px', fontSize: '.85rem', opacity: '.38' }}>🦋 ★ 🌸 ★ 🦋</div>
                <div className="box banner-box" style={{ border: '1px solid var(--acc)', padding: '9px', textAlign: 'center', fontSize: '.68rem', color: 'var(--muted)', background: 'var(--card)', borderRadius: '2px' }}>
                  <div style={{ fontSize: '.95rem', marginBottom: '4px', fontFamily: 'inherit' }}>Hanasaku 花咲く</div>
                  Track your bloom 🌸<br />
                  <div style={{ marginTop: '5px', opacity: '.6' }}>✦ ✧ ✦ ✧ ✦</div>
                </div>
              </aside>
            )}

            {/* Right main workspace column */}
            <main className="kuromi-main">
              {renderActiveTabContent()}
            </main>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
