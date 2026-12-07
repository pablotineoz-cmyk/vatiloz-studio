export function WebGLFallback() {
  return (
    <div className="webgl-fallback" aria-hidden="true">
      <div className="webgl-fallback__frame">
        <div className="webgl-fallback__aura" />
        <svg viewBox="0 0 400 400" style={{ position: 'relative', width: '100%', height: '100%' }}>
          <defs>
            <linearGradient id="chromeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="30%" stopColor="#9db8e6" stopOpacity="0.7" />
              <stop offset="55%" stopColor="#141a26" stopOpacity="0.95" />
              <stop offset="80%" stopColor="#1e6bff" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#e8f1ff" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <path
            d="M200,52 C295,52 348,125 322,208 C296,291 218,348 138,318 C58,288 46,192 98,128 C150,64 258,86 286,162 C314,238 232,296 168,266 C104,236 122,140 200,140"
            fill="none"
            stroke="url(#chromeGrad)"
            strokeWidth="26"
            strokeLinecap="round"
          />
          <circle
            cx="200"
            cy="200"
            r="168"
            fill="none"
            stroke="rgba(30, 107, 255, 0.28)"
            strokeWidth="0.75"
            strokeDasharray="4 8"
          />
        </svg>
      </div>
    </div>
  );
}
