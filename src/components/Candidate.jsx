function Candidate({ candidate, totalVotes, isLeader, onVote, onUndo }) {
  const percentage =
    totalVotes > 0 ? Math.round((candidate.votes / totalVotes) * 100) : 0;

  return (
    <div
      style={{
        background: isLeader
          ? 'linear-gradient(180deg, rgba(251, 191, 36, 0.16) 0%, rgba(15, 23, 42, 0.9) 100%)'
          : 'rgba(15, 23, 42, 0.75)',
        border: isLeader ? '2px solid #fbbf24' : '1px solid rgba(255, 255, 255, 0.1)',
        boxShadow: isLeader ? '0 0 25px rgba(251, 191, 36, 0.25)' : '0 10px 25px rgba(0, 0, 0, 0.3)',
        borderRadius: '18px',
        padding: '20px 16px',
        width: '210px',
        textAlign: 'center',
        transition: 'all 0.25s ease',
      }}
    >
      <div style={{ height: '24px', marginBottom: '6px' }}>
        {isLeader && (
          <span
            style={{
              backgroundColor: 'rgba(251, 191, 36, 0.2)',
              color: '#fbbf24',
              padding: '3px 10px',
              borderRadius: '999px',
              fontSize: '12px',
              fontWeight: 'bold',
            }}
          >
            👑 מובילה!
          </span>
        )}
      </div>

      <img
        src={candidate.image}
        alt={candidate.name}
        style={{
          width: '92px',
          height: '92px',
          borderRadius: '50%',
          objectFit: 'cover',
          border: `3px solid ${candidate.color}`,
          marginBottom: '12px',
        }}
      />

      <h3 style={{ fontSize: '20px', marginBottom: '6px' }}>{candidate.name}</h3>
      <p style={{ color: '#94a3b8', fontSize: '14px', marginBottom: '12px' }}>
        <strong style={{ color: '#fff', fontSize: '16px' }}>{candidate.votes}</strong> קולות ({percentage}%)
      </p>

      <div
        style={{
          width: '100%',
          height: '8px',
          backgroundColor: '#1e293b',
          borderRadius: '999px',
          overflow: 'hidden',
          marginBottom: '16px',
        }}
      >
        <div
          style={{
            width: `${percentage}%`,
            height: '100%',
            backgroundColor: candidate.color,
            transition: 'width 0.3s ease',
          }}
        />
      </div>

      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
        <button
          onClick={() => onVote(candidate.id)}
          style={{
            backgroundColor: candidate.color,
            color: '#ffffff',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '999px',
            fontWeight: 'bold',
            fontSize: '13px',
          }}
        >
          הצבע
        </button>

        <button
          onClick={() => onUndo(candidate.id)}
          disabled={candidate.votes === 0}
          style={{
            backgroundColor: 'rgba(255, 255, 255, 0.08)',
            color: '#cbd5e1',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            padding: '8px 12px',
            borderRadius: '999px',
            fontSize: '13px',
          }}
        >
          בטל קול
        </button>
      </div>
    </div>
  );
}

export default Candidate;