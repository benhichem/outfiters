/* global React, Icon */
// OUTFITERS — Auth (landing + login/signup)

function AuthPage({ onSignIn, compact }) {
  const [mode, setMode] = React.useState('signup'); // 'signin' | 'signup'
  const [email, setEmail] = React.useState('emilia@studio.co');
  const [password, setPassword] = React.useState('••••••••••');
  const [name, setName] = React.useState('Emilia');
  const [agree, setAgree] = React.useState(true);

  const valid = email.includes('@') && password.length >= 4 && (mode === 'signin' || name.length > 0);

  return (
    <div className="of-app" style={{ display: 'flex', height: '100%' }}>
      {/* Left — editorial brand panel */}
      <div style={{
        flex: '1 1 50%',
        background: 'var(--paper)',
        borderRight: '1px solid var(--hairline)',
        padding: compact ? '32px' : '56px 64px',
        display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div className="of-row of-gap-3">
          <div style={{ width: 10, height: 10, borderRadius: 2, background: 'var(--accent)' }} />
          <div className="of-serif" style={{ fontSize: 20 }}>outfiters</div>
        </div>

        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: 20 }}>
            Est. MMXXVI &nbsp;·&nbsp; The personal wardrobe
          </div>
          <h1 className="of-serif" style={{
            fontSize: compact ? 48 : 72,
            lineHeight: 0.98,
            margin: 0,
            letterSpacing: '-0.02em',
          }}>
            Dress from<br/>
            <em style={{ fontStyle: 'italic', color: 'var(--accent)' }}>what you own.</em>
          </h1>
          <p style={{
            marginTop: 24,
            fontSize: 15,
            lineHeight: 1.55,
            color: 'var(--ink-soft)',
            maxWidth: 380,
          }}>
            A quiet little wardrobe, archived and kept. Upload up to twenty pieces, compose three outfits, and remember what you were going to wear tomorrow.
          </p>
        </div>

        {/* Editorial stat strip */}
        <div className="of-row" style={{ gap: 40, borderTop: '1px solid var(--hairline)', paddingTop: 20 }}>
          <Stat k="20" v="items" />
          <Stat k="3" v="outfits" />
          <Stat k="5" v="categories" />
        </div>

        {/* Decorative swatches — brand palette */}
        <div style={{ position: 'absolute', right: -40, top: '38%', display: 'flex', flexDirection: 'column', gap: 8, opacity: 0.85 }}>
          {['#B96A4A', '#CDB89A', '#7B7A5A', '#3E4A3B', '#E4DCCC'].map((c, i) => (
            <div key={i} style={{
              width: 120, height: 90,
              background: c,
              borderRadius: 6,
              transform: `translateX(${i * -4}px) rotate(${(i - 2) * 1.2}deg)`,
              boxShadow: '0 1px 2px rgba(26,25,23,.05)',
              border: '1px solid rgba(0,0,0,0.04)',
            }} />
          ))}
        </div>
      </div>

      {/* Right — auth form */}
      <div style={{
        flex: '1 1 50%',
        padding: compact ? '32px' : '56px',
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        background: 'var(--bg)',
      }}>
        <div style={{ maxWidth: 380, width: '100%', margin: '0 auto' }}>
          {/* Tab toggle */}
          <div style={{
            display: 'inline-flex',
            padding: 3,
            background: 'var(--paper)',
            border: '1px solid var(--hairline)',
            borderRadius: 999,
            marginBottom: 32,
          }}>
            {['signup', 'signin'].map(m => (
              <button
                key={m}
                onClick={() => setMode(m)}
                style={{
                  padding: '7px 18px',
                  borderRadius: 999,
                  border: 'none',
                  background: mode === m ? 'var(--ink)' : 'transparent',
                  color: mode === m ? 'var(--paper)' : 'var(--muted)',
                  fontSize: 12,
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'all 0.18s',
                }}
              >
                {m === 'signup' ? 'Create account' : 'Sign in'}
              </button>
            ))}
          </div>

          <h2 className="of-serif" style={{ fontSize: 32, margin: '0 0 6px', letterSpacing: '-0.015em' }}>
            {mode === 'signup' ? 'Begin your archive.' : 'Welcome back.'}
          </h2>
          <p style={{ fontSize: 13, color: 'var(--muted)', margin: '0 0 28px' }}>
            {mode === 'signup'
              ? 'A few details to start curating.'
              : 'Pick up where you left off.'}
          </p>

          <div className="of-col of-gap-4">
            {mode === 'signup' && (
              <div>
                <label className="of-label">Your name</label>
                <input className="of-input" value={name} onChange={e => setName(e.target.value)} placeholder="Emilia" />
              </div>
            )}
            <div>
              <label className="of-label">Email</label>
              <input className="of-input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@domain.com" />
            </div>
            <div>
              <label className="of-label">Password</label>
              <input className="of-input" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" />
            </div>

            {mode === 'signup' && (
              <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, cursor: 'pointer', marginTop: 4 }}>
                <div
                  onClick={() => setAgree(!agree)}
                  style={{
                    width: 16, height: 16, borderRadius: 4,
                    border: '1px solid ' + (agree ? 'var(--ink)' : 'var(--hairline-strong)'),
                    background: agree ? 'var(--ink)' : 'transparent',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'var(--paper)', flexShrink: 0, marginTop: 1,
                    transition: 'all 0.12s',
                  }}
                >
                  {agree && <Icon.Check size={10} />}
                </div>
                <span style={{ fontSize: 12, color: 'var(--muted)', lineHeight: 1.5 }}>
                  I agree to the <u>terms</u> & <u>privacy policy</u>. Keep my wardrobe private by default.
                </span>
              </label>
            )}

            <button
              className="of-btn of-btn--primary of-btn--lg"
              disabled={!valid}
              onClick={onSignIn}
              style={{ marginTop: 8, width: '100%' }}
            >
              {mode === 'signup' ? 'Create account' : 'Sign in'}
              <Icon.Arrow size={13} />
            </button>

            <div className="of-row" style={{ gap: 12, margin: '4px 0' }}>
              <div className="of-divider" style={{ flex: 1 }} />
              <div style={{ fontSize: 10, color: 'var(--muted)', letterSpacing: '0.12em', textTransform: 'uppercase' }}>or</div>
              <div className="of-divider" style={{ flex: 1 }} />
            </div>

            <button className="of-btn of-btn--ghost of-btn--lg" onClick={onSignIn}>
              Continue with Apple
            </button>
          </div>

          <p style={{ fontSize: 11, color: 'var(--muted-2)', textAlign: 'center', marginTop: 40, letterSpacing: '0.04em' }}>
            {mode === 'signup'
              ? 'Already have an archive? '
              : "Don't have an account yet? "}
            <span onClick={() => setMode(mode === 'signup' ? 'signin' : 'signup')} style={{ color: 'var(--ink)', cursor: 'pointer', textDecoration: 'underline' }}>
              {mode === 'signup' ? 'Sign in' : 'Create one'}
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

function Stat({ k, v }) {
  return (
    <div>
      <div className="of-serif" style={{ fontSize: 28, lineHeight: 1, letterSpacing: '-0.02em' }}>{k}</div>
      <div style={{ fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--muted)', marginTop: 4 }}>{v}</div>
    </div>
  );
}

window.AuthPage = AuthPage;
