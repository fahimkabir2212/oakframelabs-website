const line =
  "M0 118 L55 108 L109 112 L164 92 L218 96 L273 78 L327 82 L382 62 L436 66 L491 48 L545 40 L600 24";

export function AnalyticsPicture() {
  return (
    <div
      className="dash"
      role="img"
      aria-label="Analytics dashboard with key figures and a rising chart of active users"
    >
      <div className="dash-side">
        <span>Overview</span>
        <span>Customers</span>
        <span>Revenue</span>
        <span>Reports</span>
        <span>Settings</span>
      </div>
      <div className="dash-main">
        <strong>Overview</strong>
        <div className="figures">
          <div>
            Active users<b>18,240</b>
          </div>
          <div>
            Sign-ups<b>1,306</b>
          </div>
          <div>
            <span className="wide-only">Monthly revenue</span>
            <span className="narrow-only">Revenue</span>
            <b>$64.2k</b>
          </div>
        </div>
        <div className="chart">
          Active users this year
          <svg viewBox="0 0 600 150" preserveAspectRatio="none">
            <path
              d="M0 10H600M0 56H600M0 102H600M0 149H600"
              stroke="#2b2f37"
              vectorEffect="non-scaling-stroke"
            />
            <path d={`${line} L600 149 L0 149Z`} fill="#3d6bff" fillOpacity="0.16" />
            <path
              d={line}
              fill="none"
              stroke="#3d6bff"
              strokeWidth="2.5"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          <div className="months">
            <span>Jan</span>
            <span>Mar</span>
            <span>May</span>
            <span>Jul</span>
            <span>Sep</span>
            <span>Nov</span>
          </div>
        </div>
      </div>
    </div>
  );
}
