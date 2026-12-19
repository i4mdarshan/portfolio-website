/**
 * Custom dark-theme explanatory SVG diagrams for the AdGuard AI case study.
 * Designed for quick visual comprehension by technical recruiters.
 */

export function PureLLMvsAdGuardSvg() {
  return (
    <svg
      viewBox='0 0 920 330'
      className='w-full h-auto block'
      role='img'
      aria-label='Comparison between Standard AI and AdGuard AI'
    >
      <defs>
        <marker
          id='arrow-red'
          viewBox='0 0 10 10'
          refX='8'
          refY='5'
          markerWidth='6'
          markerHeight='6'
          orient='auto'
        >
          <path d='M 0 1 L 10 5 L 0 9 z' fill='#F87171' />
        </marker>
        <marker
          id='arrow-emerald'
          viewBox='0 0 10 10'
          refX='8'
          refY='5'
          markerWidth='6'
          markerHeight='6'
          orient='auto'
        >
          <path d='M 0 1 L 10 5 L 0 9 z' fill='#34D399' />
        </marker>
      </defs>

      {/* Top Row: Standard AI (Risky) */}
      <rect
        x='16'
        y='16'
        width='888'
        height='134'
        rx='16'
        fill='rgba(248, 113, 113, 0.05)'
        stroke='rgba(248, 113, 113, 0.25)'
        strokeWidth='1.2'
      />
      <text
        x='36'
        y='44'
        fill='#FCA5A5'
        fontSize='12'
        fontFamily='monospace'
        fontWeight='700'
        letterSpacing='1.5'
      >
        STANDARD AI CHATBOT (UNSAFE FOR REAL BUDGETS)
      </text>

      {/* Step 1 */}
      <rect
        x='36'
        y='60'
        width='185'
        height='70'
        rx='12'
        fill='rgba(255,255,255,0.04)'
        stroke='rgba(255,255,255,0.14)'
      />
      <text x='52' y='88' fill='#FFFFFF' fontSize='14' fontWeight='700'>
        Raw Campaign Data
      </text>
      <text x='52' y='110' fill='rgba(255,255,255,0.6)' fontSize='12'>
        Mixes settled &amp; unconfirmed
      </text>

      <line
        x1='226'
        y1='95'
        x2='264'
        y2='95'
        stroke='#F87171'
        strokeWidth='2'
        markerEnd='url(#arrow-red)'
      />

      {/* Step 2 */}
      <rect
        x='272'
        y='60'
        width='185'
        height='70'
        rx='12'
        fill='rgba(255,255,255,0.04)'
        stroke='rgba(255,255,255,0.14)'
      />
      <text x='288' y='88' fill='#FFFFFF' fontSize='14' fontWeight='700'>
        LLM Guesses Math
      </text>
      <text x='288' y='110' fill='rgba(255,255,255,0.6)' fontSize='12'>
        No cap or budget checks
      </text>

      <line
        x1='462'
        y1='95'
        x2='500'
        y2='95'
        stroke='#F87171'
        strokeWidth='2'
        markerEnd='url(#arrow-red)'
      />

      {/* Step 3 (Outcome) */}
      <rect
        x='508'
        y='60'
        width='376'
        height='70'
        rx='12'
        fill='rgba(248, 113, 113, 0.12)'
        stroke='rgba(248, 113, 113, 0.4)'
      />
      <text x='528' y='88' fill='#FCA5A5' fontSize='14' fontWeight='700'>
        ✕ Risky Output: Overspend &amp; Hallucinations
      </text>
      <text x='528' y='110' fill='rgba(255,255,255,0.72)' fontSize='12'>
        Spends past limits · Cites unverified ad winners
      </text>

      {/* Bottom Row: AdGuard AI (Safe) */}
      <rect
        x='16'
        y='174'
        width='888'
        height='140'
        rx='16'
        fill='rgba(52, 211, 153, 0.05)'
        stroke='rgba(52, 211, 153, 0.28)'
        strokeWidth='1.2'
      />
      <text
        x='36'
        y='202'
        fill='#6EE7B7'
        fontSize='12'
        fontFamily='monospace'
        fontWeight='700'
        letterSpacing='1.5'
      >
        ADGUARD AI (RULES + AI STRATEGY + SAFETY GATE)
      </text>

      {/* Step 1 */}
      <rect
        x='36'
        y='218'
        width='170'
        height='76'
        rx='12'
        fill='rgba(255,255,255,0.05)'
        stroke='rgba(52, 211, 153, 0.3)'
      />
      <text x='52' y='246' fill='#FFFFFF' fontSize='14' fontWeight='700'>
        1. Fact-Checker
      </text>
      <text x='52' y='267' fill='rgba(255,255,255,0.65)' fontSize='12'>
        SQL filters confirmed
      </text>
      <text x='52' y='283' fill='rgba(255,255,255,0.65)' fontSize='12'>
        data &amp; exact caps
      </text>

      <line
        x1='211'
        y1='256'
        x2='240'
        y2='256'
        stroke='#34D399'
        strokeWidth='2'
        markerEnd='url(#arrow-emerald)'
      />

      {/* Step 2 */}
      <rect
        x='248'
        y='218'
        width='170'
        height='76'
        rx='12'
        fill='rgba(255,255,255,0.05)'
        stroke='rgba(129, 140, 248, 0.35)'
      />
      <text x='264' y='246' fill='#FFFFFF' fontSize='14' fontWeight='700'>
        2. AI Planner
      </text>
      <text x='264' y='267' fill='rgba(255,255,255,0.65)' fontSize='12'>
        Local AI drafts plan
      </text>
      <text x='264' y='283' fill='rgba(255,255,255,0.65)' fontSize='12'>
        &amp; creative ideas
      </text>

      <line
        x1='423'
        y1='256'
        x2='452'
        y2='256'
        stroke='#34D399'
        strokeWidth='2'
        markerEnd='url(#arrow-emerald)'
      />

      {/* Step 3 */}
      <rect
        x='460'
        y='218'
        width='170'
        height='76'
        rx='12'
        fill='rgba(255,255,255,0.05)'
        stroke='rgba(251, 191, 36, 0.35)'
      />
      <text x='476' y='246' fill='#FFFFFF' fontSize='14' fontWeight='700'>
        3. Safety Gate
      </text>
      <text x='476' y='267' fill='rgba(255,255,255,0.65)' fontSize='12'>
        Verifies every dollar
      </text>
      <text x='476' y='283' fill='rgba(255,255,255,0.65)' fontSize='12'>
        &amp; data citation
      </text>

      <line
        x1='635'
        y1='256'
        x2='664'
        y2='256'
        stroke='#34D399'
        strokeWidth='2'
        markerEnd='url(#arrow-emerald)'
      />

      {/* Step 4 (Outcome) */}
      <rect
        x='672'
        y='218'
        width='212'
        height='76'
        rx='12'
        fill='rgba(52, 211, 153, 0.14)'
        stroke='rgba(52, 211, 153, 0.45)'
      />
      <text x='690' y='248' fill='#6EE7B7' fontSize='14' fontWeight='700'>
        ✓ 100% Safe Plan
      </text>
      <text x='690' y='270' fill='rgba(255,255,255,0.78)' fontSize='12'>
        Zero cap breaches
      </text>
      <text x='690' y='285' fill='rgba(255,255,255,0.78)' fontSize='12'>
        500 / 500 verified
      </text>
    </svg>
  );
}

export function CutoffTimelineSvg() {
  return (
    <svg
      viewBox='0 0 920 200'
      className='w-full h-auto block'
      role='img'
      aria-label='Temporal cutoff filtering timeline'
    >
      <rect
        x='16'
        y='12'
        width='888'
        height='176'
        rx='16'
        fill='rgba(255,255,255,0.03)'
        stroke='rgba(255,255,255,0.12)'
      />
      <text
        x='36'
        y='42'
        fill='rgba(255,255,255,0.88)'
        fontSize='14'
        fontWeight='700'
      >
        How Time-Cutoff Protection Works (No Future Data Leakage)
      </text>
      <text x='36' y='62' fill='rgba(255,255,255,0.55)' fontSize='12'>
        Only data settled on or before the decision date can be used to spend
        client money.
      </text>

      {/* Left Zone: Confirmed */}
      <rect
        x='36'
        y='84'
        width='414'
        height='82'
        rx='12'
        fill='rgba(52, 211, 153, 0.08)'
        stroke='rgba(52, 211, 153, 0.35)'
      />
      <text x='56' y='112' fill='#6EE7B7' fontSize='13' fontWeight='700'>
        ✓ SETTLED DATA (reported_on ≤ cutoff)
      </text>
      <text x='56' y='134' fill='rgba(255,255,255,0.75)' fontSize='12'>
        Confirmed clicks, conversions &amp; uninstall rates
      </text>
      <text x='56' y='152' fill='#6EE7B7' fontSize='11' fontFamily='monospace'>
        ALLOWED FOR BUDGET ALLOCATION
      </text>

      {/* Center Cutoff Line */}
      <line
        x1='468'
        y1='76'
        x2='468'
        y2='174'
        stroke='#FBBF24'
        strokeWidth='2.5'
        strokeDasharray='5 4'
      />
      <rect x='424' y='66' width='88' height='22' rx='6' fill='#FBBF24' />
      <text
        x='468'
        y='81'
        textAnchor='middle'
        fill='#000000'
        fontSize='10'
        fontFamily='monospace'
        fontWeight='800'
      >
        CUTOFF DATE
      </text>

      {/* Right Zone: Pending / Future */}
      <rect
        x='486'
        y='84'
        width='398'
        height='82'
        rx='12'
        fill='rgba(251, 191, 36, 0.08)'
        stroke='rgba(251, 191, 36, 0.35)'
      />
      <text x='506' y='112' fill='#FCD34D' fontSize='13' fontWeight='700'>
        ⏳ UNSETTLED / FUTURE DATA
      </text>
      <text x='506' y='134' fill='rgba(255,255,255,0.75)' fontSize='12'>
        Tagged as "pending" — hidden from spending math
      </text>
      <text x='506' y='152' fill='#FCD34D' fontSize='11' fontFamily='monospace'>
        BLOCKED · HELD SAFELY IN RESERVE
      </text>
    </svg>
  );
}

export function AuditorLoopSvg() {
  return (
    <svg
      viewBox='0 0 920 260'
      className='w-full h-auto block'
      role='img'
      aria-label='Auditor self-correction feedback loop'
    >
      <defs>
        <marker
          id='arrow-white'
          viewBox='0 0 10 10'
          refX='8'
          refY='5'
          markerWidth='6'
          markerHeight='6'
          orient='auto'
        >
          <path d='M 0 1 L 10 5 L 0 9 z' fill='rgba(255,255,255,0.7)' />
        </marker>
        <marker
          id='arrow-amber'
          viewBox='0 0 10 10'
          refX='8'
          refY='5'
          markerWidth='6'
          markerHeight='6'
          orient='auto'
        >
          <path d='M 0 1 L 10 5 L 0 9 z' fill='#FBBF24' />
        </marker>
        <marker
          id='arrow-green-loop'
          viewBox='0 0 10 10'
          refX='8'
          refY='5'
          markerWidth='6'
          markerHeight='6'
          orient='auto'
        >
          <path d='M 0 1 L 10 5 L 0 9 z' fill='#34D399' />
        </marker>
      </defs>

      <rect
        x='16'
        y='12'
        width='888'
        height='236'
        rx='16'
        fill='rgba(255,255,255,0.03)'
        stroke='rgba(255,255,255,0.12)'
      />
      <text
        x='36'
        y='42'
        fill='rgba(255,255,255,0.9)'
        fontSize='14'
        fontWeight='700'
      >
        Zero-Trust Auditor Loop: Catching Mistakes Before Spend Happens
      </text>

      {/* Box 1: Strategist Draft */}
      <rect
        x='40'
        y='68'
        width='210'
        height='92'
        rx='12'
        fill='rgba(129, 140, 248, 0.1)'
        stroke='rgba(129, 140, 248, 0.4)'
      />
      <text x='58' y='96' fill='#A5B4FC' fontSize='11' fontFamily='monospace'>
        STEP 2 · AI PLANNER
      </text>
      <text x='58' y='118' fill='#FFFFFF' fontSize='15' fontWeight='700'>
        Draft Media Plan
      </text>
      <text x='58' y='140' fill='rgba(255,255,255,0.65)' fontSize='12'>
        Allocates $ + cites sources
      </text>

      <line
        x1='255'
        y1='114'
        x2='318'
        y2='114'
        stroke='rgba(255,255,255,0.7)'
        strokeWidth='2'
        markerEnd='url(#arrow-white)'
      />

      {/* Box 2: Auditor Gate */}
      <rect
        x='326'
        y='60'
        width='265'
        height='108'
        rx='12'
        fill='rgba(251, 191, 36, 0.08)'
        stroke='rgba(251, 191, 36, 0.45)'
      />
      <text x='346' y='88' fill='#FCD34D' fontSize='11' fontFamily='monospace'>
        STEP 3 · COMPLIANCE GATE
      </text>
      <text x='346' y='110' fill='#FFFFFF' fontSize='15' fontWeight='700'>
        Auditor Verifies 4 Rules
      </text>
      <text x='346' y='132' fill='rgba(255,255,255,0.7)' fontSize='11.5'>
        • Invested + Held == Total Budget
      </text>
      <text x='346' y='150' fill='rgba(255,255,255,0.7)' fontSize='11.5'>
        • Caps, Uninstall ≤ 6%, Valid IDs
      </text>

      <line
        x1='596'
        y1='114'
        x2='660'
        y2='114'
        stroke='#34D399'
        strokeWidth='2.2'
        markerEnd='url(#arrow-green-loop)'
      />
      <text
        x='628'
        y='104'
        textAnchor='middle'
        fill='#6EE7B7'
        fontSize='11'
        fontFamily='monospace'
        fontWeight='700'
      >
        PASS
      </text>

      {/* Box 3: Approved Plan */}
      <rect
        x='668'
        y='68'
        width='212'
        height='92'
        rx='12'
        fill='rgba(52, 211, 153, 0.12)'
        stroke='rgba(52, 211, 153, 0.45)'
      />
      <text x='688' y='96' fill='#6EE7B7' fontSize='11' fontFamily='monospace'>
        APPROVED OUTPUT
      </text>
      <text x='688' y='118' fill='#FFFFFF' fontSize='15' fontWeight='700'>
        Live Client Plan
      </text>
      <text x='688' y='140' fill='rgba(255,255,255,0.72)' fontSize='12'>
        Audited &amp; ready for UI
      </text>

      {/* Feedback Loop Path (FAIL) */}
      <path
        d='M 458 172 L 458 212 L 145 212 L 145 166'
        fill='none'
        stroke='#FBBF24'
        strokeWidth='2'
        strokeDasharray='5 4'
        markerEnd='url(#arrow-amber)'
      />
      <rect
        x='205'
        y='196'
        width='200'
        height='28'
        rx='8'
        fill='#18140A'
        stroke='rgba(251, 191, 36, 0.45)'
      />
      <text
        x='305'
        y='214'
        textAnchor='middle'
        fill='#FCD34D'
        fontSize='11'
        fontFamily='monospace'
        fontWeight='700'
      >
        FAIL: Exact Error Sent Back
      </text>
    </svg>
  );
}

export function ZeroGuessworkHoldSvg() {
  return (
    <svg
      viewBox='0 0 920 205'
      className='w-full h-auto block'
      role='img'
      aria-label='Ramp $200 zero-guesswork hold decision flow'
    >
      <defs>
        <marker
          id='arrow-hold'
          viewBox='0 0 10 10'
          refX='8'
          refY='5'
          markerWidth='6'
          markerHeight='6'
          orient='auto'
        >
          <path d='M 0 1 L 10 5 L 0 9 z' fill='#FBBF24' />
        </marker>
      </defs>

      <rect
        x='16'
        y='12'
        width='888'
        height='181'
        rx='16'
        fill='rgba(251, 191, 36, 0.04)'
        stroke='rgba(251, 191, 36, 0.25)'
      />
      <text
        x='36'
        y='42'
        fill='#FCD34D'
        fontSize='12'
        fontFamily='monospace'
        fontWeight='700'
        letterSpacing='1.2'
      >
        CASE STUDY: RAMP ($200 BUDGET) — WHEN REFUSING TO SPEND IS THE SMARTEST MOVE
      </text>

      {/* Node 1 */}
      <rect
        x='36'
        y='64'
        width='220'
        height='104'
        rx='12'
        fill='rgba(255,255,255,0.04)'
        stroke='rgba(255,255,255,0.14)'
      />
      <text x='56' y='94' fill='#FFFFFF' fontSize='15' fontWeight='700'>
        Ramp Campaign
      </text>
      <text x='56' y='118' fill='rgba(255,255,255,0.68)' fontSize='12.5'>
        Requested Budget: $200
      </text>
      <text x='56' y='140' fill='rgba(255,255,255,0.55)' fontSize='12'>
        Checked at cutoff date
      </text>

      <line
        x1='262'
        y1='116'
        x2='306'
        y2='116'
        stroke='#FBBF24'
        strokeWidth='2'
        markerEnd='url(#arrow-hold)'
      />

      {/* Node 2 */}
      <rect
        x='314'
        y='64'
        width='250'
        height='104'
        rx='12'
        fill='rgba(255,255,255,0.04)'
        stroke='rgba(251, 191, 36, 0.35)'
      />
      <text x='334' y='94' fill='#FCD34D' fontSize='14' fontWeight='700'>
        0 Eligible Placements
      </text>
      <text x='334' y='118' fill='rgba(255,255,255,0.68)' fontSize='12'>
        All candidate ads either failed
      </text>
      <text x='334' y='136' fill='rgba(255,255,255,0.68)' fontSize='12'>
        guardrails or lacked settled data
      </text>

      <line
        x1='570'
        y1='116'
        x2='614'
        y2='116'
        stroke='#FBBF24'
        strokeWidth='2'
        markerEnd='url(#arrow-hold)'
      />

      {/* Node 3 */}
      <rect
        x='622'
        y='64'
        width='262'
        height='104'
        rx='12'
        fill='rgba(251, 191, 36, 0.14)'
        stroke='rgba(251, 191, 36, 0.5)'
      />
      <text x='642' y='96' fill='#FCD34D' fontSize='15' fontWeight='800'>
        100% Held in Reserve
      </text>
      <text x='642' y='122' fill='#FFFFFF' fontSize='13' fontWeight='600'>
        $0 Invested · $200 Protected
      </text>
      <text x='642' y='144' fill='rgba(255,255,255,0.75)' fontSize='12'>
        Zero guesswork, zero wasted spend
      </text>
    </svg>
  );
}

export function WebAppWireframesSvg() {
  return (
    <svg
      viewBox='0 0 920 270'
      className='w-full h-auto block'
      role='img'
      aria-label='4-page interactive web application map'
    >
      <rect
        x='16'
        y='12'
        width='888'
        height='246'
        rx='16'
        fill='rgba(255,255,255,0.03)'
        stroke='rgba(255,255,255,0.12)'
      />
      <text
        x='36'
        y='42'
        fill='rgba(255,255,255,0.9)'
        fontSize='14'
        fontWeight='700'
      >
        4-Screen Interactive Dashboard (Auditable in Under 20 Seconds)
      </text>

      {/* Screen 1: Overview */}
      <g transform='translate(36, 62)'>
        <rect
          width='198'
          height='174'
          rx='12'
          fill='rgba(255,255,255,0.04)'
          stroke='rgba(255,255,255,0.16)'
        />
        <text x='14' y='24' fill='#6EE7B7' fontSize='10' fontFamily='monospace'>
          01 · / OVERVIEW
        </text>
        {/* Mini wireframe: Donut + Bars */}
        <circle
          cx='52'
          cy='72'
          r='24'
          fill='none'
          stroke='rgba(52,211,153,0.7)'
          strokeWidth='8'
          strokeDasharray='120 30'
        />
        <rect x='96' y='52' width='84' height='10' rx='3' fill='rgba(255,255,255,0.18)' />
        <rect x='96' y='68' width='66' height='10' rx='3' fill='rgba(52,211,153,0.45)' />
        <rect x='96' y='84' width='50' height='10' rx='3' fill='rgba(251,191,36,0.45)' />
        <text x='14' y='132' fill='#FFFFFF' fontSize='13' fontWeight='700'>
          Portfolio Pulse
        </text>
        <text x='14' y='152' fill='rgba(255,255,255,0.6)' fontSize='11'>
          KPIs, budget split &amp; top
        </text>
        <text x='14' y='165' fill='rgba(255,255,255,0.6)' fontSize='11'>
          brand allocations
        </text>
      </g>

      {/* Screen 2: Campaigns */}
      <g transform='translate(254, 62)'>
        <rect
          width='198'
          height='174'
          rx='12'
          fill='rgba(255,255,255,0.04)'
          stroke='rgba(255,255,255,0.16)'
        />
        <text x='14' y='24' fill='#93C5FD' fontSize='10' fontFamily='monospace'>
          02 · /CAMPAIGNS
        </text>
        {/* Mini wireframe: Scatter plot */}
        <line x1='22' y1='102' x2='176' y2='102' stroke='rgba(255,255,255,0.2)' />
        <line x1='22' y1='44' x2='22' y2='102' stroke='rgba(255,255,255,0.2)' />
        <circle cx='50' cy='80' r='5' fill='#34D399' />
        <circle cx='82' cy='58' r='6' fill='#34D399' />
        <circle cx='112' cy='88' r='5' fill='#FBBF24' />
        <circle cx='146' cy='52' r='7' fill='#60A5FA' />
        <circle cx='162' cy='72' r='4' fill='#34D399' />
        <text x='14' y='132' fill='#FFFFFF' fontSize='13' fontWeight='700'>
          Campaign Explorer
        </text>
        <text x='14' y='152' fill='rgba(255,255,255,0.6)' fontSize='11'>
          Clickable scatter plot,
        </text>
        <text x='14' y='165' fill='rgba(255,255,255,0.6)' fontSize='11'>
          brand clusters &amp; table
        </text>
      </g>

      {/* Screen 3: Case Detail */}
      <g transform='translate(472, 62)'>
        <rect
          width='198'
          height='174'
          rx='12'
          fill='rgba(255,255,255,0.04)'
          stroke='rgba(255,255,255,0.16)'
        />
        <text x='14' y='24' fill='#C4B5FD' fontSize='10' fontFamily='monospace'>
          03 · /CASE DETAIL
        </text>
        {/* Mini wireframe: What-If Sliders */}
        <line x1='20' y1='60' x2='178' y2='60' stroke='rgba(255,255,255,0.2)' strokeWidth='4' strokeLinecap='round' />
        <circle cx='115' cy='60' r='7' fill='#A78BFA' />
        <line x1='20' y1='88' x2='178' y2='88' stroke='rgba(255,255,255,0.2)' strokeWidth='4' strokeLinecap='round' />
        <circle cx='78' cy='88' r='7' fill='#34D399' />
        <text x='14' y='132' fill='#FFFFFF' fontSize='13' fontWeight='700'>
          What-If Simulator
        </text>
        <text x='14' y='152' fill='rgba(255,255,255,0.6)' fontSize='11'>
          Drag budget &amp; safety
        </text>
        <text x='14' y='165' fill='rgba(255,255,255,0.6)' fontSize='11'>
          sliders in real time
        </text>
      </g>

      {/* Screen 4: Live Sandbox */}
      <g transform='translate(690, 62)'>
        <rect
          width='194'
          height='174'
          rx='12'
          fill='rgba(255,255,255,0.04)'
          stroke='rgba(255,255,255,0.16)'
        />
        <text x='14' y='24' fill='#FCD34D' fontSize='10' fontFamily='monospace'>
          04 · /SANDBOX
        </text>
        {/* Mini wireframe: Upload dropzone */}
        <rect
          x='20'
          y='44'
          width='154'
          height='60'
          rx='8'
          fill='rgba(251,191,36,0.06)'
          stroke='rgba(251,191,36,0.4)'
          strokeDasharray='4 3'
        />
        <text x='97' y='72' textAnchor='middle' fill='#FCD34D' fontSize='11' fontFamily='monospace'>
          CSV / JSON
        </text>
        <text x='97' y='88' textAnchor='middle' fill='rgba(255,255,255,0.55)' fontSize='10'>
          Upload &amp; Test Live
        </text>
        <text x='14' y='132' fill='#FFFFFF' fontSize='13' fontWeight='700'>
          Live Sandbox
        </text>
        <text x='14' y='152' fill='rgba(255,255,255,0.6)' fontSize='11'>
          Test unseen batches with
        </text>
        <text x='14' y='165' fill='rgba(255,255,255,0.6)' fontSize='11'>
          offline rule fallback
        </text>
      </g>
    </svg>
  );
}
