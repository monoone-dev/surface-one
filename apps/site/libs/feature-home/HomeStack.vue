<!-- The layered illustration of the home page: tokens, skins, components. -->
<template>
  <svg class="stack" viewBox="0 0 600 450" fill="none" aria-hidden="true">
    <defs>
      <pattern
        id="stack-paper"
        width="16"
        height="16"
        patternUnits="userSpaceOnUse"
      >
        <circle
          cx="8"
          cy="8"
          r="1"
          fill="var(--text-secondary)"
          opacity=".25"
        />
      </pattern>
      <pattern
        id="stack-mesh"
        width="20"
        height="20"
        patternUnits="userSpaceOnUse"
      >
        <path d="M0 20V0H20" stroke="var(--blue-400)" stroke-width="1.2" />
      </pattern>
      <pattern
        id="stack-hatch"
        width="5"
        height="5"
        patternUnits="userSpaceOnUse"
      >
        <path d="M0 0V5" stroke="var(--blue-400)" stroke-width="1.6" />
      </pattern>
      <g id="stack-plane" stroke-linejoin="round" stroke-width="1.3">
        <path
          d="M109 96v11q0 5 10 10l161 80q20 10 40 0l161-80q10-5 10-10V96"
          fill="var(--blue-200)"
        />
        <path
          d="M300 202q10 0 20-5l161-80q10-5 10-10V96L300 185"
          fill="var(--blue-300)"
        />
        <rect
          width="200"
          height="200"
          rx="22"
          transform="matrix(1 .5 -1 .5 300 -4)"
          fill="var(--blue-50)"
        />
      </g>
      <path id="stack-cross" d="M-5 0H5M0-5V5" />
    </defs>
    <rect x="12" y="12" width="576" height="426" fill="url(#stack-paper)" />
    <g stroke="var(--blue-400)" stroke-opacity=".65" stroke-width="1">
      <path
        d="m52 112 488 244M52 356l488-244M72 318 526 91M72 91l454 227M108 86v254M492 86v254M300 14v422"
        stroke-dasharray="4 5"
      />
      <use href="#stack-cross" x="56" y="56" />
      <use href="#stack-cross" x="536" y="56" />
      <use href="#stack-cross" x="56" y="392" />
      <use href="#stack-cross" x="536" y="392" />
    </g>
    <g transform="translate(0 214)" stroke="var(--blue-500)">
      <use href="#stack-plane" />
      <rect
        x="0"
        y="0"
        width="200"
        height="200"
        rx="22"
        transform="matrix(1 .5 -1 .5 300 -4)"
        fill="url(#stack-mesh)"
      />
    </g>
    <g transform="translate(0 121)" stroke="var(--blue-500)">
      <use href="#stack-plane" />
      <g transform="matrix(1 .5 -1 .5 300 -4)">
        <rect
          x="12"
          y="12"
          width="176"
          height="176"
          rx="14"
          stroke-dasharray="4 4"
        />
        <rect
          x="25"
          y="25"
          width="150"
          height="150"
          rx="8"
          fill="url(#stack-hatch)"
          stroke="none"
        />
        <path d="M12 140h176M60 12v176" stroke-dasharray="3 4" />
        <g fill="var(--blue-50)" stroke-width="1.4">
          <circle cx="60" cy="188" r="4" />
          <circle cx="188" cy="140" r="4" />
          <circle cx="12" cy="140" r="4" />
        </g>
      </g>
    </g>
    <g transform="translate(0 28)">
      <path
        d="M109 96v12q0 6 10 11l161 80q20 10 40 0l161-80q10-5 10-11V96"
        fill="var(--blue-800)"
      />
      <path
        d="M300 204q10 0 20-5l161-80q10-5 10-11V96L300 184"
        fill="var(--blue-900)"
      />
      <g
        transform="matrix(1 .5 -1 .5 300 -4)"
        stroke="var(--blue-50)"
        stroke-width="2.2"
      >
        <rect
          width="200"
          height="200"
          rx="22"
          fill="var(--blue-700)"
          stroke="var(--blue-500)"
          stroke-width="1.3"
        />
        <rect
          x="23"
          y="23"
          width="154"
          height="154"
          rx="10"
          fill="var(--blue-500)"
          fill-opacity=".26"
        />
        <path d="M23 52h154M68 52v125" />
        <g fill="var(--blue-50)" stroke="none">
          <circle cx="37" cy="38" r="3" />
          <circle cx="47" cy="38" r="3" />
          <circle cx="57" cy="38" r="3" />
          <rect x="34" y="65" width="23" height="5" rx="2.5" />
          <rect x="34" y="79" width="20" height="5" rx="2.5" opacity=".65" />
          <rect x="34" y="93" width="15" height="5" rx="2.5" opacity=".65" />
          <rect x="82" y="65" width="48" height="7" rx="3.5" />
          <rect x="82" y="152" width="35" height="11" rx="5.5" />
          <rect x="124" y="152" width="29" height="11" rx="5.5" opacity=".35" />
        </g>
        <rect
          x="82"
          y="85"
          width="81"
          height="53"
          rx="5"
          stroke="var(--blue-200)"
          fill="var(--blue-800)"
          fill-opacity=".45"
        />
        <path
          d="m91 124 17-17 12 7 14-15 9 6 11-11"
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="3"
        />
        <rect x="139" y="63" width="24" height="11" rx="5.5" />
        <circle cx="157" cy="68.5" r="2" fill="var(--blue-50)" />
      </g>
    </g>
    <g stroke="var(--blue-500)" stroke-width="1.2">
      <path d="m427 126 60-47h76M154 248l-54 29H28m361 54 68 43h97" />
      <g fill="var(--blue-50)" stroke-width="2">
        <circle cx="427" cy="126" r="4" />
        <circle cx="154" cy="248" r="4" />
        <circle cx="389" cy="331" r="4" />
      </g>
    </g>
    <g fill="var(--accent-text)" font-family="var(--font-mono)" font-size="13">
      <text x="487" y="70">Components</text>
      <text x="28" y="268">Skins</text>
      <text x="503" y="365">Tokens</text>
    </g>
  </svg>
</template>

<style scoped lang="scss">
.stack {
  display: block;
  width: 100%;
  height: auto;
}
</style>
