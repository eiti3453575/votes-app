function Scoreboard({ candidates, onReset }) {
  const totalVotes = candidates.reduce((sum, c) => sum + c.votes, 0);
  const maxVotes = Math.max(...candidates.map((c) => c.votes));

  const leaders =
    maxVotes > 0
      ? candidates
          .filter((c) => c.votes === maxVotes)
          .map((c) => c.name)
          .join(', ')
      : 'טרם החלה ההצבעה';

  // חישוב המקטעים עבור קשת החצי-עיגול (אורך קשת ברדיוס 80 הוא ~251.3)
  const arcLength = Math.PI * 80;
  let accumulatedLength = 0;

  return (
    <div
      style={{
        background: 'rgba(15, 23, 42, 0.75)',
        backdropFilter: 'blur(12px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        borderRadius: '20px',
        padding: '24px',
        marginBottom: '30px',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-around',
        gap: '24px',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)',
      }}
    >
      {/* קשת חצי-עיגול כמו בתמונה */}
      <div style={{ position: 'relative', width: '240px', height: '135px', textAlign: 'center' }}>
        <svg viewBox="0 0 200 115" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
          {/* קשת רקע אפורה */}
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="#1e293b"
            strokeWidth="22"
          />

          {/* פלחים צבעוניים לפי קולות כל מועמדת */}
          {totalVotes > 0 &&
            candidates.map((c) => {
              if (c.votes === 0) return null;
              const segLen = (c.votes / totalVotes) * arcLength;
              const offset = -accumulatedLength;
              accumulatedLength += segLen;

              return (
                <path
                  key={c.id}
                  d="M 20 100 A 80 80 0 0 1 180 100"
                  fill="none"
                  stroke={c.color}
                  strokeWidth="22"
                  strokeDasharray={`${segLen} ${arcLength}`}
                  strokeDashoffset={offset}
                  style={{ transition: 'all 0.4s ease' }}
                />
              );
            })}

          {/* קו מקווקו זהוב באמצע (50% - רוב מוחלט) */}
          <line
            x1="100"
            y1="8"
            x2="100"
            y2="34"
            stroke="#fbbf24"
            strokeWidth="2"
            strokeDasharray="3 3"
          />
          <text x="100" y="3" textAnchor="middle" fill="#fbbf24" fontSize="10" fontWeight="bold">
            50%
          </text>
        </svg>

        {/* המספר הגדול במרכז הקשת */}
        <div style={{ position: 'absolute', bottom: '8px', left: 0, right: 0 }}>
          <div style={{ fontSize: '36px', fontWeight: '900', lineHeight: 1 }}>{totalVotes}</div>
          <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '4px' }}>סה״כ קולות</div>
        </div>
      </div>

      {/* צד המידע והמובילה */}
      <div style={{ textAlign: 'right', minWidth: '220px' }}>
        <div style={{ fontSize: '14px', color: '#94a3b8', marginBottom: '4px' }}>מובילה כרגע:</div>
        <div
          style={{
            fontSize: '26px',
            fontWeight: 'bold',
            color: maxVotes > 0 ? '#fbbf24' : '#cbd5e1',
            marginBottom: '16px',
          }}
        >
          {maxVotes > 0 ? `👑 ${leaders}` : leaders}
        </div>

        {/* מקרא צבעים קטן */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '16px' }}>
          {candidates.map((c) => (
            <span key={c.id} style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '13px', color: '#cbd5e1' }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: c.color }} />
              {c.name}
            </span>
          ))}
        </div>

        <button
          onClick={onReset}
          disabled={totalVotes === 0}
          style={{
            backgroundColor: 'rgba(244, 63, 94, 0.15)',
            color: '#fda4af',
            border: '1px solid rgba(244, 63, 94, 0.4)',
            padding: '8px 18px',
            borderRadius: '999px',
            fontWeight: 'bold',
            fontSize: '13px',
          }}
        >
          איפוס הצבעות
        </button>
      </div>
    </div>
  );
}

export default Scoreboard;