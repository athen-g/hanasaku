import { useState, useEffect } from 'react';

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
    acc: '#BF5FFF',
    acc2: '#7B00D4',
    bg: '#1a0030',
    inp: '#0d0020',
    txt: '#E8D6FF',
    muted: '#C89FFF',
    tile: '%23BF5FFF',
    hdr: 'linear-gradient(90deg, #BF5FFF, #7B00D4)'
  },
  matrix: {
    acc: '#39FF14',
    acc2: '#008000',
    bg: '#000000',
    inp: '#001000',
    txt: '#C8FFB8',
    muted: '#80FF60',
    tile: '%2339FF14',
    hdr: '#0a1a00'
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
    r.setProperty('--card', 'rgba(0, 0, 0, 0.92)');
    document.body.style.backgroundColor = t.bg;
    document.body.style.backgroundImage = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Ccircle cx='5' cy='5' r='1' fill='${t.tile}' opacity='0.3'/%3E%3Cpath d='M20 18L22 20L20 22L18 20Z' fill='${t.tile}' opacity='0.2'/%3E%3C/svg%3E")`;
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

  return (
    <>
      {/* Floating petals */}
      <span className="petal p1">🌸</span>
      <span className="petal p2">✿</span>
      <span className="petal p3">🌸</span>
      <span className="petal p4">🌸</span>
      <span className="petal p5">✿</span>
      <span className="petal p6">🌸</span>
      <span className="petal p7">🌺</span>
      <span className="petal p8">✿</span>

      {/* Corner stars */}
      <span className="cstar cs-tl">✦</span>
      <span className="cstar cs-tr">✦</span>
      <span className="cstar cs-bl">✦</span>
      <span className="cstar cs-br">✦</span>

      {/* TOP NAV */}
      <nav className="topnav">
        <span className="logo">🌸 HANASAKU</span>
        {[
          { id: 'dash', label: '🌸 Dashboard' },
          { id: 'cal', label: '📅 Calendar' },
          { id: 'log', label: '📝 Daily Log' },
          { id: 'insights', label: '📊 Insights' },
          { id: 'meds', label: '💊 Medications' },
          { id: 'partner', label: '💑 Partner' },
          { id: 'import', label: '📥 Import' },
          { id: 'export', label: '📤 Export' },
          { id: 'learn', label: '📚 Learn' },
          { id: 'wellness', label: '🌿 Wellness' },
          { id: 'settings', label: '⚙️ Settings' }
        ].map(tab => (
          <button
            key={tab.id}
            className={`tab ${activeTab === tab.id ? 'on' : ''}`}
            onClick={() => {
              setActiveTab(tab.id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* PAGE CONTAINER */}
      <div className="wrap">

        {/* ──────── DASHBOARD ──────── */}
        {activeTab === 'dash' && (
          <div>
            <div style={{ marginBottom: '10px' }}>
              <h1 className="glow" style={{ fontSize: '1.4rem' }}>Welcome back, Priya! 🌸</h1>
              <div style={{ color: 'var(--muted)', fontSize: '.82rem', marginTop: '2px' }}>Thursday, June 12, 2025</div>
            </div>
            <div className="div">✦ ─── ✦ ─── ✦</div>

            <div className="grid2">
              {/* LEFT SIDEBAR */}
              <aside>
                <div className="box">
                  <div className="boxhdr">🌸 Priya</div>
                  <div className="body" style={{ textAlign: 'center' }}>
                    <div style={{ width: '78px', height: '78px', borderRadius: '4px', border: '3px solid var(--acc)', boxShadow: '0 0 14px var(--glow)', margin: '0 auto 8px', background: 'var(--inp)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem' }}>🌸</div>
                    <div className="badge" style={{ justifyContent: 'center', color: '#00ff88', marginBottom: '8px' }}>
                      <span className="online-dot"></span>&nbsp;ONLINE
                    </div>
                    <div><span className="phase ov">⭐ Ovulation Phase</span></div>
                    <div style={{ fontSize: '.7rem', color: 'var(--muted)', marginTop: '6px' }}>Day 14 · 14 days until period</div>
                  </div>
                </div>
                <div className="div">♡ ♡ ♡</div>
                <div className="box">
                  <div className="boxhdr">★ Quick Links</div>
                  <div className="body" style={{ padding: '8px 12px' }}>
                    <button className="slink on" onClick={() => setActiveTab('dash')}>🌸 Dashboard</button>
                    <button className="slink" onClick={() => setActiveTab('cal')}>📅 Calendar</button>
                    <button className="slink" onClick={() => setActiveTab('log')}>📝 Daily Log</button>
                    <button className="slink" onClick={() => setActiveTab('insights')}>📊 Insights</button>
                    <button className="slink" onClick={() => setActiveTab('meds')}>💊 Medications</button>
                    <button className="slink" onClick={() => setActiveTab('learn')}>📚 Learn</button>
                    <button className="slink" onClick={() => setActiveTab('wellness')}>🌿 Wellness</button>
                  </div>
                </div>
                <div style={{ textAlign: 'center', padding: '8px', fontSize: '.85rem', opacity: '.38' }}>🦋 ★ 🌸 ★ 🦋</div>
                <div style={{ border: '1px solid var(--acc)', padding: '9px', textAlign: 'center', fontSize: '.68rem', color: 'var(--muted)', background: 'var(--card)', borderRadius: '2px' }}>
                  <div style={{ fontSize: '.95rem', marginBottom: '4px' }}>🌸 Hanasaku 花咲く</div>
                  Track your bloom 🌸<br />
                  <div style={{ marginTop: '5px', opacity: '.6' }}>✦ ✧ ✦ ✧ ✦</div>
                </div>
              </aside>

              {/* MAIN CONTENT */}
              <main>
                {/* Phase hero */}
                <div className="box">
                  <div className="boxhdr">⭐ Current Phase</div>
                  <div className="body">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '10px' }}>
                      <div style={{ border: '2px solid #00ddaa', borderRadius: '4px', padding: '14px', textAlign: 'center', background: 'rgba(0,221,170,.07)', boxShadow: '0 0 12px rgba(0,221,170,.25)' }}>
                        <div style={{ fontSize: '2.2rem', marginBottom: '5px' }}>⭐</div>
                        <div style={{ fontFamily: "'Fredoka One', cursive", color: '#00ddaa', fontSize: '.9rem' }}>Ovulation Phase</div>
                        <div style={{ color: 'var(--muted)', fontSize: '.7rem', marginTop: '3px' }}>Day 14 of cycle</div>
                      </div>
                      <div style={{ border: '2px solid var(--acc)', borderRadius: '4px', padding: '14px', textAlign: 'center', background: 'var(--inp)' }}>
                        <div style={{ fontSize: '1.8rem', marginBottom: '4px' }}>🌸</div>
                        <div style={{ fontFamily: "'Fredoka One', cursive", color: 'var(--acc)', fontSize: '1.6rem', textShadow: '0 0 8px var(--glow)' }}>14</div>
                        <div style={{ color: 'var(--muted)', fontSize: '.7rem' }}>days until period</div>
                        <div style={{ fontSize: '.65rem', color: 'var(--muted)', marginTop: '2px' }}>Jun 26</div>
                      </div>
                      <div style={{ border: '2px solid #00ddaa', borderRadius: '4px', padding: '14px', textAlign: 'center', background: 'rgba(0,221,170,.05)' }}>
                        <div style={{ fontSize: '1.8rem', marginBottom: '4px' }}>✿</div>
                        <div style={{ fontFamily: "'Fredoka One', cursive", color: '#00ddaa', fontSize: '.82rem' }}>Fertile Window</div>
                        <div style={{ color: 'var(--muted)', fontSize: '.68rem', marginTop: '3px' }}>Jun 9 – Jun 15</div>
                        <div style={{ color: '#ffd700', fontSize: '.67rem' }}>★ Ovulation: Jun 13</div>
                      </div>
                    </div>
                    <div style={{ marginTop: '10px', padding: '9px', background: 'rgba(0,221,170,.06)', border: '1px solid rgba(0,221,170,.3)', borderRadius: '4px', fontSize: '.82rem', color: 'var(--txt)', lineHeight: '1.6' }}>
                      ⭐ Peak fertility window. You may feel your best right now — energy is high and you're at your most vibrant!
                    </div>
                  </div>
                </div>

                <div className="div">★ ─── ★ ─── ★</div>

                {/* Quick log today */}
                <div className="box">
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
                    <div style={{ fontSize: '.78rem', color: 'var(--muted)', marginBottom: '10px' }}>
                      Mood: {selectedMood} · Symptoms: {selectedSymptoms.join(', ') || 'None'} · BBT: {bbt}°C · CM: {cervicalMucus}
                    </div>
                    <button className="btn sm" onClick={() => setActiveTab('log')}>📝 View Full Log</button>
                  </div>
                </div>

                {/* Medications today */}
                <div className="box">
                  <div className="boxhdr">💊 Today's Medications</div>
                  <div className="body" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '9px', border: '1px solid var(--acc)', borderRadius: '4px', background: 'var(--inp)' }}>
                      <div>
                        <div style={{ fontFamily: "'Fredoka One', cursive", color: 'var(--acc)' }}>💊 Vitamin D3</div>
                        <div style={{ fontSize: '.72rem', color: 'var(--muted)' }}>1000 IU · Daily · ⏰ 8:00 AM</div>
                      </div>
                      {medsToday.vitD3 === 'Taken' ? (
                        <button className="btn sm" style={{ background: 'linear-gradient(180deg,#00cc44,#008833)', borderColor: '#00cc44' }} onClick={() => handleMedsAction('vitD3', 'Pending')}>✅ Taken</button>
                      ) : (
                        <button className="btn sm ghost" onClick={() => handleMedsAction('vitD3', 'Taken')}>Take</button>
                      )}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '9px', border: '1px solid rgba(255,105,180,.4)', borderRadius: '4px', background: 'var(--inp)' }}>
                      <div>
                        <div style={{ fontFamily: "'Fredoka One', cursive", color: 'var(--acc)' }}>💊 Magnesium Glycinate</div>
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
                <div className="box">
                  <div className="boxhdr">🌸 Quick Actions</div>
                  <div className="body">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(110px, 1fr))', gap: '8px' }}>
                      <button onClick={() => setActiveTab('cal')} className="inp" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px', padding: '11px 6px', border: '2px solid rgba(255,105,180,.3)', borderRadius: '4px', background: 'var(--inp)', cursor: 'pointer', color: 'var(--muted)', fontFamily: "'Nunito', sans-serif", fontSize: '.76rem', transition: 'all .2s' }}><span style={{ fontSize: '1.5rem' }}>📅</span>Calendar</button>
                      <button onClick={() => setActiveTab('insights')} className="inp" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px', padding: '11px 6px', border: '2px solid rgba(255,105,180,.3)', borderRadius: '4px', background: 'var(--inp)', cursor: 'pointer', color: 'var(--muted)', fontFamily: "'Nunito', sans-serif", fontSize: '.76rem', transition: 'all .2s' }}><span style={{ fontSize: '1.5rem' }}>📊</span>Insights</button>
                      <button onClick={() => setActiveTab('import')} className="inp" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px', padding: '11px 6px', border: '2px solid rgba(255,105,180,.3)', borderRadius: '4px', background: 'var(--inp)', cursor: 'pointer', color: 'var(--muted)', fontFamily: "'Nunito', sans-serif", fontSize: '.76rem', transition: 'all .2s' }}><span style={{ fontSize: '1.5rem' }}>📥</span>Import</button>
                      <button onClick={() => setActiveTab('export')} className="inp" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px', padding: '11px 6px', border: '2px solid rgba(255,105,180,.3)', borderRadius: '4px', background: 'var(--inp)', cursor: 'pointer', color: 'var(--muted)', fontFamily: "'Nunito', sans-serif", fontSize: '.76rem', transition: 'all .2s' }}><span style={{ fontSize: '1.5rem' }}>📤</span>Export</button>
                      <button onClick={() => setActiveTab('wellness')} className="inp" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px', padding: '11px 6px', border: '2px solid rgba(255,105,180,.3)', borderRadius: '4px', background: 'var(--inp)', cursor: 'pointer', color: 'var(--muted)', fontFamily: "'Nunito', sans-serif", fontSize: '.76rem', transition: 'all .2s' }}><span style={{ fontSize: '1.5rem' }}>🌿</span>Wellness</button>
                      <button onClick={() => setActiveTab('partner')} className="inp" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px', padding: '11px 6px', border: '2px solid rgba(255,105,180,.3)', borderRadius: '4px', background: 'var(--inp)', cursor: 'pointer', color: 'var(--muted)', fontFamily: "'Nunito', sans-serif", fontSize: '.76rem', transition: 'all .2s' }}><span style={{ fontSize: '1.5rem' }}>💑</span>Partner</button>
                    </div>
                  </div>
                </div>
              </main>
            </div>
            <div style={{ textAlign: 'center', padding: '14px', opacity: '.35', fontSize: '.88rem' }}>🦋 ★ 🌸 ★ 🦋 ★ 🌸 ★ 🦋</div>
          </div>
        )}

        {/* ──────── CALENDAR ──────── */}
        {activeTab === 'cal' && (
          <div>
            <h1 className="glow" style={{ fontSize: '1.3rem', marginBottom: '12px' }}>📅 Cycle Calendar</h1>
            <div className="box">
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
            <div className="box">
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
        )}

        {/* ──────── DAILY LOG ──────── */}
        {activeTab === 'log' && (
          <div>
            <h1 className="glow" style={{ fontSize: '1.3rem', marginBottom: '12px' }}>📝 Daily Log</h1>
            <div className="box">
              <div className="boxhdr">📅 Select Date</div>
              <div className="body" style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                <input type="date" className="inp" value={logDate} onChange={(e) => setLogDate(e.target.value)} style={{ maxWidth: '190px' }} />
                <span style={{ color: '#00cc44', fontSize: '.8rem', fontFamily: "'Nunito', sans-serif" }}>✅ Log exists — editing</span>
              </div>
            </div>
            <div className="box">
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
            <div className="box">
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
                <div style={{ fontSize: '.77rem', color: 'var(--muted)', marginTop: '8px', fontFamily: "'Nunito', sans-serif" }}>
                  Selected: {selectedMood} {moodNames[selectedMood] || ''}
                </div>
              </div>
            </div>
            <div className="box">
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
            <div className="box">
              <div className="boxhdr">🌿 Fertility Data <span className="right" style={{ fontSize: '.72rem', color: 'rgba(255,255,255,.7)' }}>Fertility tracking {fertilityTracking ? 'ON' : 'OFF'}</span></div>
              <div className="body" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '5px', fontSize: '.8rem', color: 'var(--muted)' }}>BBT (°C) <span style={{ fontSize: '.68rem' }}>(optional · 35–42°C)</span></label>
                  <input className="inp" type="number" step="0.01" placeholder="36.60" value={bbt} onChange={(e) => setBbt(e.target.value)} />
                </div>
                <div>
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
            <div className="box">
              <div className="boxhdr">📝 Notes</div>
              <div className="body">
                <textarea className="inp" rows="3" placeholder="How are you feeling today? 🌸" value={notes} onChange={(e) => setNotes(e.target.value)} />
              </div>
            </div>
            <div style={{ textAlign: 'center', margin: '14px 0' }}>
              <button className="btn" style={{ fontSize: '1rem', padding: '11px 36px' }} onClick={handleSaveLog}>🌸 Save Log</button>
            </div>
            <div className="div">♡ ♡ ♡</div>
          </div>
        )}

        {/* ──────── INSIGHTS ──────── */}
        {activeTab === 'insights' && (
          <div>
            <h1 className="glow" style={{ fontSize: '1.3rem', marginBottom: '12px' }}>📊 Your Insights</h1>
            <div className="box">
              <div className="boxhdr">🌸 Your Cycle at a Glance</div>
              <div className="body">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '10px' }}>
                  <div className="stat"><div className="num">28 <span style={{ fontSize: '.85rem' }}>days</span></div><div className="lbl">Avg cycle length</div></div>
                  <div className="stat"><div className="num">5 <span style={{ fontSize: '.85rem' }}>days</span></div><div className="lbl">Avg period duration</div></div>
                  <div className="stat"><div className="num">8</div><div className="lbl">Cycles tracked</div></div>
                  <div className="stat"><div className="num">63</div><div className="lbl">Days logged</div></div>
                </div>
              </div>
            </div>
            <div className="div">✦ ─── ✦ ─── ✦</div>
            <div className="box">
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
                    <div key={m} style={{ flex: 1, textAlign: 'center', fontSize: '.62rem', color: 'var(--muted)', fontFamily: "'Nunito', sans-serif" }}>
                      {m}
                    </div>
                  ))}
                </div>
                <div style={{ fontSize: '.72rem', color: 'var(--muted)', marginTop: '8px', fontFamily: "'Nunito', sans-serif" }}>Average: 27.6 days · Range: 26–29 days · Very regular! 🌸</div>
              </div>
            </div>
            <div className="box">
              <div className="boxhdr">🩺 Most Common Symptoms</div>
              <div className="body" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {[
                  ['Cramps', 68], ['Fatigue', 54], ['Bloating', 47], ['Headache', 38], ['Mood Swings', 32], ['Back Pain', 22]
                ].map(([name, pct]) => (
                  <div key={name} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ width: '95px', fontSize: '.75rem', color: 'var(--muted)', textAlign: 'right', flexShrink: 0, fontFamily: "'Nunito', sans-serif" }}>{name}</span>
                    <div style={{ flex: 1, height: '10px', background: 'var(--inp)', borderRadius: '999px', overflow: 'hidden' }}>
                      <div style={{ width: `${pct}%`, height: '100%', background: 'linear-gradient(90deg, var(--acc), var(--acc2))', borderRadius: '999px' }}></div>
                    </div>
                    <span style={{ fontSize: '.72rem', color: 'var(--acc)', minWidth: '28px', fontFamily: "'Nunito', sans-serif" }}>{pct}%</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="box">
              <div className="boxhdr">😊 Mood Patterns</div>
              <div className="body" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {[
                  ['🥰', 18], ['😌', 14], ['😊', 12], ['😴', 9], ['😤', 7], ['😰', 5]
                ].map(([m, c]) => (
                  <div key={m} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '5px 10px', border: '1px solid var(--acc)', borderRadius: '999px', background: 'var(--inp)', fontSize: '.82rem', fontFamily: "'Nunito', sans-serif" }}>
                    <span style={{ fontSize: '1.2rem' }}>{m}</span>
                    <span style={{ color: 'var(--acc)', fontWeight: 700 }}>{c}×</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="div">♡ ♡ ♡</div>
          </div>
        )}

        {/* ──────── MEDICATIONS ──────── */}
        {activeTab === 'meds' && (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
              <h1 className="glow" style={{ fontSize: '1.3rem', margin: 0 }}>💊 Medications &amp; Supplements</h1>
              <button className="btn sm" onClick={() => alert('Add medication form (demo mode)')}>+ Add Medication</button>
            </div>

            {/* Today widget */}
            <div className="box">
              <div className="boxhdr">✅ Today's Check-Off — June 12</div>
              <div className="body" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '9px', border: '1px solid var(--acc)', borderRadius: '4px', background: 'var(--inp)' }}>
                  <div>
                    <div style={{ fontFamily: "'Fredoka One', cursive", color: 'var(--acc)' }}>💊 Vitamin D3</div>
                    <div style={{ fontSize: '.72rem', color: 'var(--muted)' }}>1000 IU · Daily · ⏰ 8:00 AM</div>
                  </div>
                  {medsToday.vitD3 === 'Taken' ? (
                    <button className="btn sm" style={{ background: 'linear-gradient(180deg,#00cc44,#008833)', borderColor: '#00cc44' }} onClick={() => handleMedsAction('vitD3', 'Pending')}>✅ Taken</button>
                  ) : (
                    <button className="btn sm ghost" onClick={() => handleMedsAction('vitD3', 'Taken')}>Take</button>
                  )}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '9px', border: '1px solid rgba(255,105,180,.4)', borderRadius: '4px', background: 'var(--inp)' }}>
                  <div>
                    <div style={{ fontFamily: "'Fredoka One', cursive", color: 'var(--acc)' }}>💊 Magnesium Glycinate</div>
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

            {/* Full list */}
            <div className="box">
              <div className="boxhdr">💊 All Medications <span className="right">3 total</span></div>
              <div className="body" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ border: '2px solid var(--acc)', borderRadius: '4px', padding: '11px', background: 'var(--inp)', boxShadow: '0 0 6px var(--glow)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                    <div>
                      <div style={{ fontFamily: "'Fredoka One', cursive", color: 'var(--acc)', fontSize: '1rem' }}>💊 Vitamin D3</div>
                      <div style={{ fontSize: '.74rem', color: 'var(--muted)', marginTop: '3px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        <span>📦 1000 IU</span><span>🔄 Daily</span><span>⏰ 8:00 AM</span><span style={{ color: '#00cc44' }}>● Active</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '5px', flexShrink: 0 }}>
                      <button className="btn sm ghost" onClick={() => alert('Pause (demo)')}>⏸</button>
                      <button className="btn sm" onClick={() => alert('Edit (demo)')}>✏️</button>
                      <button className="btn sm danger" onClick={() => alert('Delete (demo)')}>🗑</button>
                    </div>
                  </div>
                </div>
                <div style={{ border: '2px solid var(--acc)', borderRadius: '4px', padding: '11px', background: 'var(--inp)', boxShadow: '0 0 6px var(--glow)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                    <div>
                      <div style={{ fontFamily: "'Fredoka One', cursive", color: 'var(--acc)', fontSize: '1rem' }}>💊 Magnesium Glycinate</div>
                      <div style={{ fontSize: '.74rem', color: 'var(--muted)', marginTop: '3px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                        <span>📦 200mg</span><span>🔄 Cycle Phase</span><span>🌸 Luteal</span><span>⏰ 9:00 PM</span><span style={{ color: '#00cc44' }}>● Active</span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: '5px', flexShrink: 0 }}>
                      <button className="btn sm ghost" onClick={() => alert('Pause (demo)')}>⏸</button>
                      <button className="btn sm" onClick={() => alert('Edit (demo)')}>✏️</button>
                      <button className="btn sm danger" onClick={() => alert('Delete (demo)')}>🗑</button>
                    </div>
                  </div>
                </div>
                <div style={{ border: '2px solid rgba(255,105,180,.3)', borderRadius: '4px', padding: '11px', background: 'var(--inp)', opacity: '.55' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                    <div>
                      <div style={{ fontFamily: "'Fredoka One', cursive", color: 'var(--muted)', fontSize: '1rem' }}>💊 Iron Supplement</div>
                      <div style={{ fontSize: '.74rem', color: 'var(--muted)', marginTop: '3px', display: 'flex', gap: '8px' }}>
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
        )}

        {/* ──────── PARTNER ──────── */}
        {activeTab === 'partner' && (
          <div>
            <h1 className="glow" style={{ fontSize: '1.3rem', marginBottom: '12px' }}>💑 Partner Mode</h1>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '14px' }}>
              <div>
                <div className="box">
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
                    <div style={{ fontSize: '.72rem', color: 'var(--muted)', marginTop: '8px', lineHeight: '1.5' }}>Partner must already have a Hanasaku Partner Account registered with this email.</div>
                  </div>
                </div>
                <div className="box">
                  <div className="boxhdr">📋 Sent Requests</div>
                  <div className="body" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px', border: '1px solid rgba(255,105,180,.3)', borderRadius: '4px', background: 'var(--inp)' }}>
                      <div>
                        <div style={{ fontFamily: "'Fredoka One', cursive", color: 'var(--acc)', fontSize: '.9rem' }}>Arjun Mehta</div>
                        <div style={{ fontSize: '.7rem', color: '#00cc44' }}>✅ Accepted · Full Insights · Last viewed: today</div>
                      </div>
                      <button className="btn sm danger" onClick={() => alert('Access revoked (demo)')}>Revoke</button>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px', border: '1px solid rgba(255,105,180,.3)', borderRadius: '4px', background: 'var(--inp)' }}>
                      <div>
                        <div style={{ fontFamily: "'Fredoka One', cursive", color: 'var(--acc)', fontSize: '.9rem' }}>Mom</div>
                        <div style={{ fontSize: '.7rem', color: '#ffaa00' }}>⏳ Pending</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <div className="partner-preview">
                  <div className="boxhdr" style={{ background: 'linear-gradient(90deg,#9966ff,#7B00D4)', borderBottom: '2px solid #9966ff' }}>💑 Partner Dashboard Preview</div>
                  <div className="body">
                    <div style={{ fontSize: '.75rem', color: 'var(--muted)', textAlign: 'center', marginBottom: '10px' }}>What Arjun sees when he logs in:</div>
                    <div style={{ border: '2px solid #9966ff', borderRadius: '4px', padding: '12px', background: 'rgba(153,102,255,.07)', marginBottom: '10px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{ width: '52px', height: '52px', borderRadius: '50%', border: '3px solid #9966ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.6rem', background: 'rgba(153,102,255,.12)', flexShrink: 0 }}>⭐</div>
                        <div>
                          <div style={{ fontFamily: "'Fredoka One', cursive", color: '#9966ff', fontSize: '1.05rem' }}>Ovulation Phase</div>
                          <div style={{ fontSize: '.72rem', color: 'var(--muted)' }}>Day 14 · 14 days until next period</div>
                          <div style={{ fontSize: '.7rem', color: 'var(--muted)', marginTop: '2px' }}>Next period: Jun 26</div>
                        </div>
                      </div>
                    </div>
                    <div style={{ border: '1px solid rgba(153,102,255,.35)', borderRadius: '4px', padding: '10px', background: 'rgba(153,102,255,.05)', fontSize: '.8rem', color: 'var(--txt)', lineHeight: '1.65', marginBottom: '10px' }}>
                      Colleagues / Partners notice: 💜 Ovulation phase — she's likely feeling vibrant and social. Enjoy it together ⭐
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '.78rem' }}>
                      <div style={{ border: '1px solid rgba(153,102,255,.3)', borderRadius: '4px', padding: '8px', background: 'var(--inp)', textAlign: 'center' }}>
                        <div style={{ color: 'var(--muted)', marginBottom: '4px' }}>Current Mood</div>
                        <div style={{ fontSize: '1.5rem' }}>🥰</div>
                      </div>
                      <div style={{ border: '1px solid rgba(153,102,255,.3)', borderRadius: '4px', padding: '8px', background: 'var(--inp)' }}>
                        <div style={{ color: 'var(--muted)', marginBottom: '4px', fontSize: '.7rem' }}>Recent Symptoms</div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3px' }}>
                          <span style={{ background: '#9966ff33', border: '1px solid #9966ff66', borderRadius: '999px', padding: '1px 6px', fontSize: '.65rem', color: '#c8a0ff' }}>Cramps</span>
                          <span style={{ background: '#9966ff33', border: '1px solid #9966ff66', borderRadius: '999px', padding: '1px 6px', fontSize: '.65rem', color: '#c8a0ff' }}>Headache</span>
                        </div>
                      </div>
                    </div>
                    <div style={{ fontSize: '.68rem', color: 'var(--muted)', textAlign: 'center', marginTop: '8px', opacity: '.7' }}>Partner cannot edit or log any data 🔒</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="div">♡ ♡ ♡</div>
          </div>
        )}

        {/* ──────── IMPORT ──────── */}
        {activeTab === 'import' && (
          <div>
            <h1 className="glow" style={{ fontSize: '1.3rem', marginBottom: '12px' }}>📥 Import Data</h1>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div className="box" style={{ borderColor: '#FF69B4' }}>
                <div className="boxhdr">🌸 Import from Clue (JSON)</div>
                <div className="body">
                  <div style={{ background: 'rgba(255,105,180,.06)', border: '1px solid rgba(255,105,180,.2)', borderRadius: '4px', padding: '10px', marginBottom: '10px', fontSize: '.78rem', color: 'var(--muted)', lineHeight: '1.7' }}>
                    <strong style={{ color: 'var(--acc)' }}>How to export from Clue:</strong><br />
                    Profile → Settings → Export data → Download as JSON → upload here
                  </div>
                  <input type="file" className="inp" accept=".json" style={{ marginBottom: '10px' }} />
                  <button className="btn sm" onClick={() => alert('File parsed! Preview: 12 cycles found. (demo mode)')}>👁 Preview Import</button>
                </div>
              </div>
              <div className="box">
                <div className="boxhdr">🌺 Import from Flo (CSV)</div>
                <div className="body">
                  <div style={{ background: 'rgba(255,105,180,.06)', border: '1px solid rgba(255,105,180,.2)', borderRadius: '4px', padding: '10px', marginBottom: '10px', fontSize: '.78rem', color: 'var(--muted)', lineHeight: '1.7' }}>
                    <strong style={{ color: 'var(--acc)' }}>How to export from Flo:</strong><br />
                    Profile → Settings → Export data → Download as CSV → upload here
                  </div>
                  <input type="file" className="inp" accept=".csv" style={{ marginBottom: '10px' }} />
                  <button className="btn sm" onClick={() => alert('CSV parsed! Preview: 9 cycles found. (demo mode)')}>👁 Preview Import</button>
                </div>
              </div>
              <div className="box">
                <div className="boxhdr">🍎 Import from Apple Health (XML)</div>
                <div className="body">
                  <div style={{ background: 'rgba(255,105,180,.06)', border: '1px solid rgba(255,105,180,.2)', borderRadius: '4px', padding: '10px', marginBottom: '10px', fontSize: '.78rem', color: 'var(--muted)', lineHeight: '1.7' }}>
                    <strong style={{ color: 'var(--acc)' }}>How to export from Apple Health:</strong><br />
                    iPhone → Health app → Profile picture → Export All Health Data → extract ZIP → upload export.xml
                  </div>
                  <input type="file" className="inp" accept=".xml" style={{ marginBottom: '10px' }} />
                  <button className="btn sm" onClick={() => alert('XML parsed! 18 menstrual flow records found. (demo mode)')}>👁 Preview Import</button>
                </div>
              </div>
              <div className="box">
                <div className="boxhdr">📊 Generic CSV Template</div>
                <div className="body">
                  <p style={{ color: 'var(--muted)', fontSize: '.82rem', lineHeight: '1.6', marginBottom: '10px' }}>
                    Download our template: <code style={{ color: 'var(--acc)', fontSize: '.75rem' }}>cycle_start_date, cycle_end_date, period_duration, flow_intensity, notes</code>
                  </p>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <button className="btn sm" onClick={() => alert('Template downloaded! (demo mode)')}>⬇️ Download Template</button>
                    <input type="file" className="inp" accept=".csv" style={{ maxWidth: '200px' }} />
                    <button className="btn sm" onClick={() => alert('CSV parsed! Preview: 6 cycles found. (demo mode)')}>👁 Preview</button>
                  </div>
                </div>
              </div>
            </div>
            <div style={{ background: 'rgba(255,105,180,.07)', border: '2px solid var(--acc)', borderRadius: '2px', padding: '14px', marginTop: '4px' }}>
              <div style={{ fontFamily: "'Fredoka One', cursive", color: 'var(--acc)', fontSize: '1rem', marginBottom: '6px' }}>✅ Last Import Result</div>
              <div style={{ fontSize: '.82rem', fontFamily: "'Nunito', sans-serif", display: 'flex', flexDirection: 'column', gap: '5px' }}>
                <div style={{ color: '#00cc44' }}>✅ 12 cycles imported successfully</div>
                <div style={{ color: '#ffaa00' }}>⚠️ 2 duplicates skipped (already existed)</div>
                <div style={{ color: '#ff4466' }}>❌ 1 error (invalid date format)</div>
              </div>
            </div>
            <div className="div" style={{ marginTop: '12px' }}>♡ ♡ ♡</div>
          </div>
        )}

        {/* ──────── EXPORT ──────── */}
        {activeTab === 'export' && (
          <div>
            <h1 className="glow" style={{ fontSize: '1.3rem', marginBottom: '12px' }}>📤 Export Data</h1>
            <div className="box">
              <div className="boxhdr">📅 Date Range</div>
              <div className="body" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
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
            <div className="box">
              <div className="boxhdr">☑️ Include in Export</div>
              <div className="body" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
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
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '12px', marginBottom: '12px' }}>
              <div className="box" style={{ marginBottom: 0 }}>
                <div className="boxhdr">📦 CSV ZIP Export</div>
                <div className="body">
                  <p style={{ color: 'var(--muted)', fontSize: '.78rem', lineHeight: '1.6', marginBottom: '12px' }}>ZIP archive with cycles.csv, daily_logs.csv, medications.csv + README.txt explaining each column. Perfect for spreadsheets or other apps.</p>
                  <div style={{ fontSize: '.72rem', color: 'var(--muted)', marginBottom: '10px' }}>Estimated size: ~24 KB</div>
                  <button className="btn" style={{ width: '100%' }} onClick={() => alert('ZIP download started! (demo mode) 📦')}>⬇️ Download ZIP</button>
                </div>
              </div>
              <div className="box" style={{ marginBottom: 0 }}>
                <div className="boxhdr">📄 PDF Doctor Report</div>
                <div className="body">
                  <p style={{ color: 'var(--muted)', fontSize: '.78rem', lineHeight: '1.6', marginBottom: '12px' }}>Clean clinical PDF with cover page, cycle summary table, symptom frequency, mood patterns, and medication history. Designed to share with healthcare providers.</p>
                  <div style={{ fontSize: '.72rem', color: 'var(--muted)', marginBottom: '10px' }}>Estimated size: ~180 KB</div>
                  <button className="btn" style={{ width: '100%' }} onClick={() => alert('PDF generation started! (demo mode) 📄')}>⬇️ Download PDF</button>
                </div>
              </div>
            </div>
            <div className="div">♡ ♡ ♡</div>
          </div>
        )}

        {/* ──────── LEARN ──────── */}
        {activeTab === 'learn' && (
          <div>
            <h1 className="glow" style={{ fontSize: '1.3rem', marginBottom: '5px' }}>📚 Learn with Hanasaku</h1>
            <p style={{ color: 'var(--muted)', fontSize: '.85rem', marginBottom: '14px' }}>Understanding your body 🌸 — No login required · Free forever</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              
              <div className="article" style={{ borderColor: '#FF69B4' }}>
                <div className="article-hdr" onClick={() => toggleArticle(0)}>
                  <span style={{ fontSize: '1.6rem', flexShrink: 0 }}>🌸</span>
                  <h2 style={{ fontFamily: "'Fredoka One', cursive", color: '#FF69B4', fontSize: '1.05rem', margin: 0 }}>What is a Menstrual Cycle?</h2>
                  <span style={{ marginLeft: 'auto', color: '#FF69B4', fontSize: '1.1rem', transition: 'transform .3s', transform: openArticles[0] ? 'rotate(90deg)' : 'rotate(0deg)' }} className="arrow">▸</span>
                </div>
                <div className={`article-body ${openArticles[0] ? 'open' : ''}`}>
                  The menstrual cycle is a natural monthly process in people with uteruses that prepares the body for potential pregnancy each month. The average cycle is 28 days, but anywhere from 21–35 days is completely normal. It starts on the first day of your period and ends the day before your next period begins. Your hormones — estrogen, progesterone, LH, and FSH — rise and fall in a predictable pattern to drive each phase.
                </div>
              </div>

              <div className="article" style={{ borderColor: '#BF5FFF' }}>
                <div className="article-hdr" onClick={() => toggleArticle(1)}>
                  <span style={{ fontSize: '1.6rem', flexShrink: 0 }}>🌕</span>
                  <h2 style={{ fontFamily: "'Fredoka One', cursive", color: '#BF5FFF', fontSize: '1.05rem', margin: 0 }}>The 4 Phases of Your Cycle</h2>
                  <span style={{ marginLeft: 'auto', color: '#BF5FFF', fontSize: '1.1rem', transition: 'transform .3s', transform: openArticles[1] ? 'rotate(90deg)' : 'rotate(0deg)' }} className="arrow">▸</span>
                </div>
                <div className={`article-body ${openArticles[1] ? 'open' : ''}`}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '8px', marginBottom: '10px' }}>
                    <div style={{ border: '1px solid rgba(255,68,102,.4)', borderRadius: '4px', padding: '9px', background: 'rgba(255,68,102,.06)' }}><div style={{ fontFamily: "'Fredoka One', cursive", color: '#ff4466', fontSize: '.88rem', marginBottom: '3px' }}>🌑 Menstrual — Days 1–5</div><div style={{ fontSize: '.74rem', color: 'var(--muted)' }}>Uterine lining sheds. Rest, warmth, iron-rich foods. Cramps are normal.</div></div>
                    <div style={{ border: '1px solid rgba(255,170,0,.4)', borderRadius: '4px', padding: '9px', background: 'rgba(255,170,0,.06)' }}><div style={{ fontFamily: "'Fredoka One', cursive", color: '#ffaa00', fontSize: '.88rem', marginBottom: '3px' }}>🌱 Follicular — Days 6–13</div><div style={{ fontSize: '.74rem', color: 'var(--muted)' }}>Estrogen rises, follicles grow. Energy increases, mood lifts. Great for new projects!</div></div>
                    <div style={{ border: '1px solid rgba(0,221,170,.4)', borderRadius: '4px', padding: '9px', background: 'rgba(0,221,170,.06)' }}><div style={{ fontFamily: "'Fredoka One', cursive", color: '#00ddaa', fontSize: '.88rem', marginBottom: '3px' }}>⭐ Ovulation — Day ~14</div><div style={{ fontSize: '.74rem', color: 'var(--muted)' }}>Egg released. Peak fertility, peak energy. You may feel your very best now!</div></div>
                    <div style={{ border: '1px solid rgba(153,102,255,.4)', borderRadius: '4px', padding: '9px', background: 'rgba(153,102,255,.06)' }}><div style={{ fontFamily: "'Fredoka One', cursive", color: '#9966ff', fontSize: '.88rem', marginBottom: '3px' }}>🌕 Luteal — Days 15–28</div><div style={{ fontSize: '.74rem', color: 'var(--muted)' }}>Progesterone rises. Wind down. PMS may appear. Rest and self-care.</div></div>
                  </div>
                </div>
              </div>

              <div className="article" style={{ borderColor: '#00ddaa' }}>
                <div className="article-hdr" onClick={() => toggleArticle(2)}>
                  <span style={{ fontSize: '1.6rem', flexShrink: 0 }}>✿</span>
                  <h2 style={{ fontFamily: "'Fredoka One', cursive", color: '#00ddaa', fontSize: '1.05rem', margin: 0 }}>Fertility &amp; Ovulation</h2>
                  <span style={{ marginLeft: 'auto', color: '#00ddaa', fontSize: '1.1rem', transition: 'transform .3s', transform: openArticles[2] ? 'rotate(90deg)' : 'rotate(0deg)' }} className="arrow">▸</span>
                </div>
                <div className={`article-body ${openArticles[2] ? 'open' : ''}`}>
                  Ovulation happens when an ovary releases a mature egg, usually around day 14 of a 28-day cycle. The egg survives 12–24 hours; sperm can survive up to 5 days. Your fertile window is roughly days 10–16. Signs of ovulation: a slight rise in basal body temperature (BBT) and egg-white cervical mucus. Tracking both gives you the most accurate picture.
                </div>
              </div>

              <div className="article" style={{ borderColor: '#9966ff' }}>
                <div className="article-hdr" onClick={() => toggleArticle(3)}>
                  <span style={{ fontSize: '1.6rem', flexShrink: 0 }}>💜</span>
                  <h2 style={{ fontFamily: "'Fredoka One', cursive", color: '#9966ff', fontSize: '1.05rem', margin: 0 }}>Understanding PMS</h2>
                  <span style={{ marginLeft: 'auto', color: '#9966ff', fontSize: '1.1rem', transition: 'transform .3s', transform: openArticles[3] ? 'rotate(90deg)' : 'rotate(0deg)' }} className="arrow">▸</span>
                </div>
                <div className={`article-body ${openArticles[3] ? 'open' : ''}`}>
                  Premenstrual Syndrome (PMS) affects up to 75% of people who menstruate. Symptoms typically appear 1–2 weeks before your period: mood swings, bloating, breast tenderness, headaches, and food cravings. Management: regular exercise, reducing caffeine and salt, getting enough sleep, and stress management. Severe PMS may be PMDD — talk to a doctor.
                </div>
              </div>

              <div className="article" style={{ borderColor: '#ffaa00' }}>
                <div className="article-hdr" onClick={() => toggleArticle(4)}>
                  <span style={{ fontSize: '1.6rem', flexShrink: 0 }}>🩺</span>
                  <h2 style={{ fontFamily: "'Fredoka One', cursive", color: '#ffaa00', fontSize: '1.05rem', margin: 0 }}>PCOS &amp; Endometriosis Awareness</h2>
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
                  <h2 style={{ fontFamily: "'Fredoka One', cursive", color: '#ff9944', fontSize: '1.05rem', margin: 0 }}>When to See a Doctor</h2>
                  <span style={{ marginLeft: 'auto', color: '#ff9944', fontSize: '1.1rem', transition: 'transform .3s', transform: openArticles[5] ? 'rotate(90deg)' : 'rotate(0deg)' }} className="arrow">▸</span>
                </div>
                <div className={`article-body ${openArticles[5] ? 'open' : ''}`}>
                  See a healthcare provider if: periods suddenly become very heavy or very light · cycles shorter than 21 or longer than 35 days · severe cramps interfering with daily life · bleeding between periods · no period for 3+ months (not pregnant) · symptoms suggesting PCOS or endometriosis · fertility concerns after 12 months of trying (6 months if over 35).
                </div>
              </div>

            </div>
            <div className="div" style={{ marginTop: '10px' }}>♡ ♡ ♡</div>
          </div>
        )}

        {/* ──────── WELLNESS ──────── */}
        {activeTab === 'wellness' && (
          <div>
            <h1 className="glow" style={{ fontSize: '1.3rem', marginBottom: '5px' }}>🌿 Feel Better</h1>
            <p style={{ color: 'var(--muted)', fontSize: '.85rem', marginBottom: '14px' }}>Cycle-synced self-care, science-backed tips — No login required</p>

            {/* Phase banner */}
            <div style={{ border: '2px solid #00ddaa', borderRadius: '2px', padding: '14px', background: 'rgba(0,221,170,.06)', boxShadow: '0 0 12px rgba(0,221,170,.25)', marginBottom: '12px', textAlign: 'center' }}>
              <div style={{ fontSize: '1.8rem', marginBottom: '6px' }}>⭐</div>
              <div style={{ fontFamily: "'Fredoka One', cursive", color: '#00ddaa', fontSize: '1.1rem', marginBottom: '4px' }}>Tips for your current phase: Ovulation</div>
              <p style={{ color: 'var(--txt)', fontSize: '.83rem', lineHeight: '1.6' }}>Peak performance! Great time for HIIT, intense workouts, group fitness. Antioxidant-rich fruits, zinc, and vitamin C support egg release. Enjoy your vibrant energy! ⭐</p>
            </div>

            <div style={{ display: 'grid', gap: '10px' }}>
              
              <div className="article" style={{ borderColor: '#ff4466' }}>
                <div className="article-hdr" style={{ background: 'rgba(255,68,102,.06)' }} onClick={() => toggleArticle(6)}>
                  <span style={{ fontSize: '1.5rem', flexShrink: 0 }}>🌡️</span>
                  <h2 style={{ fontFamily: "'Fredoka One', cursive", color: '#ff4466', fontSize: '1rem', margin: 0 }}>Period Pain Relief</h2>
                  <span style={{ marginLeft: 'auto', color: '#ff4466', fontSize: '1.1rem', transition: 'transform .3s', transform: openArticles[6] ? 'rotate(90deg)' : 'rotate(0deg)' }} className="arrow">▸</span>
                </div>
                <div className={`article-body ${openArticles[6] ? 'open' : ''}`}>
                  🔥 Apply a warm heat pad to your lower abdomen for 15–20 minutes<br />🧘 Try gentle yoga: child's pose and supine twist<br />💧 Stay well hydrated — dehydration worsens cramps<br />🍫 Dark chocolate (70%+) has magnesium that may ease cramps<br />🛁 A warm bath relaxes muscles<br />💊 Ibuprofen works best taken at the first sign of cramps, with food
                </div>
              </div>

              <div className="article" style={{ borderColor: '#00ddaa' }}>
                <div className="article-hdr" style={{ background: 'rgba(0,221,170,.05)' }} onClick={() => toggleArticle(7)}>
                  <span style={{ fontSize: '1.5rem', flexShrink: 0 }}>🏃</span>
                  <h2 style={{ fontFamily: "'Fredoka One', cursive", color: '#00ddaa', fontSize: '1rem', margin: 0 }}>Exercise by Phase</h2>
                  <span style={{ marginLeft: 'auto', color: '#00ddaa', fontSize: '1.1rem', transition: 'transform .3s', transform: openArticles[7] ? 'rotate(90deg)' : 'rotate(0deg)' }} className="arrow">▸</span>
                </div>
                <div className={`article-body ${openArticles[7] ? 'open' : ''}`}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: '8px' }}>
                    <div style={{ border: '1px solid rgba(255,68,102,.35)', borderRadius: '4px', padding: '8px', background: 'rgba(255,68,102,.05)' }}><div style={{ fontFamily: "'Fredoka One', cursive", color: '#ff4466', fontSize: '.82rem', marginBottom: '3px' }}>🌑 Menstrual</div><div style={{ fontSize: '.72rem', color: 'var(--muted)' }}>Yoga, walking, stretching. Honor your body.</div></div>
                    <div style={{ border: '1px solid rgba(255,170,0,.35)', borderRadius: '4px', padding: '8px', background: 'rgba(255,170,0,.05)' }}><div style={{ fontFamily: "'Fredoka One', cursive", color: '#ffaa00', fontSize: '.82rem', marginBottom: '3px' }}>🌱 Follicular</div><div style={{ fontSize: '.72rem', color: 'var(--muted)' }}>Cardio, strength training, new classes.</div></div>
                    <div style={{ border: '1px solid rgba(0,221,170,.35)', borderRadius: '4px', padding: '8px', background: 'rgba(0,221,170,.05)' }}><div style={{ fontFamily: "'Fredoka One', cursive", color: '#00ddaa', fontSize: '.82rem', marginBottom: '3px' }}>⭐ Ovulation</div><div style={{ fontSize: '.72rem', color: 'var(--muted)' }}>HIIT, intense workouts, group fitness.</div></div>
                    <div style={{ border: '1px solid rgba(153,102,255,.35)', borderRadius: '4px', padding: '8px', background: 'rgba(153,102,255,.05)' }}><div style={{ fontFamily: "'Fredoka One', cursive", color: '#9966ff', fontSize: '.82rem', marginBottom: '3px' }}>🌕 Luteal</div><div style={{ fontSize: '.72rem', color: 'var(--muted)' }}>Pilates, swimming, lighter weights.</div></div>
                  </div>
                </div>
              </div>

              <div className="article" style={{ borderColor: '#ffaa00' }}>
                <div className="article-hdr" style={{ background: 'rgba(255,170,0,.05)' }} onClick={() => toggleArticle(8)}>
                  <span style={{ fontSize: '1.5rem', flexShrink: 0 }}>🥗</span>
                  <h2 style={{ fontFamily: "'Fredoka One', cursive", color: '#ffaa00', fontSize: '1rem', margin: 0 }}>Nutrition by Phase</h2>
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
                  <h2 style={{ fontFamily: "'Fredoka One', cursive", color: '#9966ff', fontSize: '1rem', margin: 0 }}>Mood &amp; Mental Health</h2>
                  <span style={{ marginLeft: 'auto', color: '#9966ff', fontSize: '1.1rem', transition: 'transform .3s', transform: openArticles[9] ? 'rotate(90deg)' : 'rotate(0deg)' }} className="arrow">▸</span>
                </div>
                <div className={`article-body ${openArticles[9] ? 'open' : ''}`}>
                  📔 Journal your feelings — tracking mood helps identify patterns<br />🌿 5 minutes of mindfulness can reset your nervous system<br />🎵 Music that matches or lifts your mood — both work scientifically<br />☀️ Get outside for natural light, even 10 minutes<br />🐾 Time with pets significantly reduces cortisol<br />🏥 If low mood persists, talk to a provider about PMDD
                </div>
              </div>

              <div className="article" style={{ borderColor: '#BF5FFF' }}>
                <div className="article-hdr" style={{ background: 'rgba(191,95,255,.05)' }} onClick={() => toggleArticle(10)}>
                  <span style={{ fontSize: '1.5rem', flexShrink: 0 }}>🌙</span>
                  <h2 style={{ fontFamily: "'Fredoka One', cursive", color: '#BF5FFF', fontSize: '1rem', margin: 0 }}>Sleep Tips During PMS</h2>
                  <span style={{ marginLeft: 'auto', color: '#BF5FFF', fontSize: '1.1rem', transition: 'transform .3s', transform: openArticles[10] ? 'rotate(90deg)' : 'rotate(0deg)' }} className="arrow">▸</span>
                </div>
                <div className={`article-body ${openArticles[10] ? 'open' : ''}`}>
                  🕙 Keep a consistent sleep schedule — even on weekends<br />🌡️ A slightly cooler room (18–20°C) helps during hormonal temperature spikes<br />📵 No screens 45 minutes before bed<br />🛁 Warm bath 1 hour before bed raises then lowers body temperature, inducing sleep<br />🌿 Magnesium glycinate before bed can reduce muscle tension<br />☕ Limit caffeine after 2 PM in your luteal phase
                </div>
              </div>

            </div>
            <div className="div" style={{ marginTop: '10px' }}>♡ ♡ ♡</div>
          </div>
        )}

        {/* ──────── SETTINGS ──────── */}
        {activeTab === 'settings' && (
          <div>
            <h1 className="glow" style={{ fontSize: '1.3rem', marginBottom: '12px' }}>⚙️ Settings</h1>
            
            {/* Color Theme */}
            <div className="box">
              <div className="boxhdr">🎨 Color Theme</div>
              <div className="body" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <button className={theme === 'sakura' ? 'btn' : 'btn ghost'} onClick={() => setTheme('sakura')}>🌸 Sakura Pink</button>
                <button className={theme === 'grape' ? 'btn' : 'btn ghost'} onClick={() => setTheme('grape')}>💜 Cyber Grape</button>
                <button className={theme === 'matrix' ? 'btn' : 'btn ghost'} onClick={() => setTheme('matrix')}>💚 Matrix Green</button>
              </div>
            </div>

            {/* Language */}
            <div className="box">
              <div className="boxhdr">🌍 Language</div>
              <div className="body" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: '8px' }}>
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
            <div className="box">
              <div className="boxhdr">🌿 Tracking Preferences</div>
              <div className="body">
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}>
                  <div className={`tog ${fertilityTracking ? 'on' : ''}`} onClick={() => setFertilityTracking(!fertilityTracking)}>
                    <div className="tog-knob" style={{ left: fertilityTracking ? '22px' : '2px' }}></div>
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Fredoka One', cursive", color: 'var(--acc)', fontSize: '.95rem' }}>Fertility Tracking 🌿</div>
                    <div style={{ fontSize: '.75rem', color: 'var(--muted)', marginTop: '3px', lineHeight: '1.5' }}>Track your fertile window, ovulation day, and get fertility-related insights. You can turn this off at any time. Your data is never deleted.</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Notifications */}
            <div className="box">
              <div className="boxhdr">🔔 Notifications</div>
              <div className="body" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {[
                  { key: 'period', label: 'Period reminder (2 days before)' },
                  { key: 'fertile', label: 'Fertile window starting' },
                  { key: 'dailyLog', label: 'Daily log reminder' },
                  { key: 'meds', label: 'Medication reminders' }
                ].map(n => (
                  <div key={n.key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 0', borderBottom: n.key !== 'meds' ? '1px dotted rgba(255,105,180,.2)' : 'none' }}>
                    <span style={{ fontSize: '.83rem', fontFamily: "'Nunito', sans-serif" }}>{n.label}</span>
                    <div className={`tog ${notifications[n.key] ? 'on' : ''}`} onClick={() => setNotifications(prev => ({ ...prev, [n.key]: !prev[n.key] }))}>
                      <div className="tog-knob" style={{ left: notifications[n.key] ? '22px' : '2px' }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Data options */}
            <div className="box">
              <div className="boxhdr">🗂 Data</div>
              <div className="body" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                <button className="btn sm" onClick={() => setActiveTab('import')}>📥 Import Data</button>
                <button className="btn sm" onClick={() => setActiveTab('export')}>📤 Export CSV</button>
                <button className="btn sm" onClick={() => setActiveTab('export')}>📄 Doctor Report PDF</button>
              </div>
            </div>
            <div className="div">♡ ♡ ♡</div>
          </div>
        )}

      </div>
    </>
  );
}

export default App;
