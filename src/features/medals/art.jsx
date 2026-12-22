// Personajes de las medallas. Cada uno se dibuja en un lienzo de 200 × 200.
//   patch  forma del parche (path)
//   out    piezas que se salen del parche, para que el borde blanco de calcomanía las rodee
//   draw   el personaje. Recibe c(color), que lo pasa a gris cuando la medalla aún no se gana, y Eye.

// Borde ondulado: n ondas alrededor de un círculo.
function wavy(n, r, a, turn = 0) {
  const steps = 96;
  return `M${Array.from({ length: steps }, (_, i) => {
    const t = (i / steps) * Math.PI * 2 - Math.PI / 2;
    const k = r + a * Math.cos(n * t + turn);
    return `${(100 + k * Math.cos(t)).toFixed(1)} ${(100 + k * Math.sin(t)).toFixed(1)}`;
  }).join('L')}Z`;
}
// Sol de picos
function burst(n, r, a) {
  return `M${Array.from({ length: n * 2 }, (_, i) => {
    const t = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2;
    const k = i % 2 ? r - a : r;
    return `${(100 + k * Math.cos(t)).toFixed(1)} ${(100 + k * Math.sin(t)).toFixed(1)}`;
  }).join('L')}Z`;
}
const line = (color, width) => ({ fill: 'none', stroke: color, strokeWidth: width, strokeLinecap: 'round', strokeLinejoin: 'round' });

const SHELL_CAP = 'M60 60C62 30 84 15 107 17C131 19 146 38 143 62L130 53L117 65L104 54L91 66L77 54Z';
const OCTO = ['M66 122C60 146 44 150 30 142', 'M84 130C82 156 68 172 50 172', 'M116 130C118 156 132 172 150 172', 'M134 122C140 146 156 150 170 142'];

export const ART = {
  // Pollito que acaba de salir del huevo
  start: {
    patch: wavy(4, 82, 7, Math.PI),
    out: <><path d={SHELL_CAP} transform="rotate(-9 100 60)" /><ellipse cx="80" cy="185" rx="15" ry="8" /><ellipse cx="120" cy="185" rx="15" ry="8" /></>,
    draw: (c, Eye) => <>
      <path d="M80 170V182M120 170V182" {...line(c('#e8730c'), 7)} />
      <path d="M66 187C66 178 94 178 94 187ZM106 187C106 178 134 178 134 187Z" fill={c('#ff8f1f')} stroke={c('#ff8f1f')} strokeWidth="5" strokeLinejoin="round" />
      <g className="md-flap"><ellipse cx="45" cy="108" rx="13" ry="22" transform="rotate(38 45 108)" fill={c('#f0ad00')} /></g>
      <g className="md-flap is-right"><ellipse cx="155" cy="108" rx="13" ry="22" transform="rotate(-38 155 108)" fill={c('#f0ad00')} /></g>
      <ellipse cx="100" cy="104" rx="54" ry="54" fill={c('#ffd52e')} />
      <path d="M58 82C64 66 76 57 90 54" {...line('#fff', 6)} opacity=".45" />
      <Eye x={80} y={95} rx={15} ry={21} /><Eye x={120} y={95} rx={15} ry={21} />
      <ellipse cx="59" cy="116" rx="9" ry="6" fill={c('#ff9d6b')} /><ellipse cx="141" cy="116" rx="9" ry="6" fill={c('#ff9d6b')} />
      <path d="M86 113C92 107 108 107 114 113C110 124 104 129 100 129C96 129 90 124 86 113Z" fill={c('#ff8f1f')} /><path d="M86 113C94 117 106 117 114 113" {...line(c('#c95c00'), 3.5)} />
      <path d="M43 136L57 124L71 138L86 125L100 138L114 125L129 138L143 124L157 136C155 162 131 178 100 178C69 178 45 162 43 136Z" fill={c('#fffaf0')} />
      <path d="M49 152C62 168 80 173 100 173C120 173 138 168 151 152C144 169 124 178 100 178C76 178 56 169 49 152Z" fill={c('#e8dcc4')} />
      <circle cx="72" cy="153" r="5" fill={c('#8fd14f')} /><circle cx="128" cy="156" r="6.500" fill={c('#8fd14f')} /><circle cx="101" cy="160" r="4" fill={c('#8fd14f')} />
      <g className="md-hat"><g transform="rotate(-9 100 60)"><path d={SHELL_CAP} fill={c('#fffaf0')} /><path d="M122 22C140 32 145 46 143 62L130 53C132 40 130 30 122 22Z" fill={c('#e8dcc4')} /><circle cx="90" cy="34" r="5" fill={c('#8fd14f')} /><circle cx="112" cy="42" r="3.500" fill={c('#8fd14f')} /></g></g>
    </>
  },
  // Gata detective: la lupa le agranda un ojo
  curious: {
    patch: wavy(10, 84, 4.5),
    out: <><path d="M38 84L40 26L82 56ZM162 84L160 26L118 56Z" /><path d="M156 142L178 170" {...line('#fff', 20)} /></>,
    draw: (c, Eye) => <>
      <path d="M40 92L42 30L86 60ZM160 92L158 30L114 60Z" fill={c('#ff8a3d')} stroke={c('#ff8a3d')} strokeWidth="8" strokeLinejoin="round" />
      <path d="M50 70L51 45L70 59ZM150 70L149 45L130 59Z" fill={c('#ffc2b0')} stroke={c('#ffc2b0')} strokeWidth="5" strokeLinejoin="round" />
      <ellipse cx="100" cy="110" rx="66" ry="56" fill={c('#ff8a3d')} />
      <path d="M100 58V80M82 61L85 76M118 61L115 76M38 116L54 114M40 130L55 125" {...line(c('#d95d14'), 7)} />
      <path d="M100 118C78 118 62 130 66 146C71 160 86 165 100 165C114 165 129 160 134 146C138 130 122 118 100 118Z" fill={c('#fff3e6')} />
      <Eye x={71} y={103} rx={15} ry={20} />
      <ellipse cx="52" cy="131" rx="9" ry="6" fill={c('#ff5f6b')} opacity=".75" />
      <path d="M100 135V143M84 143C86 152 98 152 100 143C102 152 114 152 116 143" {...line(c('#7a3210'), 4)} />
      <path d="M91 125H109C109 133 103 137 100 137C97 137 91 133 91 125Z" fill={c('#ff5f8f')} />
      <g className="md-lens">
        <path d="M153 135L176 168" {...line(c('#7b3ff2'), 15)} /><path d="M153 135L160 145" {...line(c('#ffc800'), 15)} />
        <circle cx="131" cy="104" r="37" fill={c('#dff5ff')} stroke={c('#ffc800')} strokeWidth="9" />
        <Eye x={131} y={104} rx={24} ry={29} />
        <path d="M106 91C110 82 116 77 124 75" {...line('#fff', 5)} />
      </g>
      <ellipse cx="166" cy="153" rx="14" ry="11" transform="rotate(-30 166 153)" fill={c('#ff8a3d')} /><path d="M160 148L163 156M168 145L171 152" {...line(c('#d95d14'), 3.5)} />
    </>
  },
  // Dino que no para ni con meteoritos
  steady: {
    patch: 'M106 8C112 32 142 44 158 76C180 122 158 186 100 188C42 186 20 126 38 84C44 70 54 62 56 42C70 46 78 54 82 64C94 48 104 30 106 8Z',
    out: <path d="M146 60L186 44L178 62L192 74L150 76Z" />,
    draw: (c, Eye) => <>
      <g className="md-wind"><path d="M148 62L186 46L176 61L190 74L148 74Z" fill={c('#d81e3a')} stroke={c('#d81e3a')} strokeWidth="5" strokeLinejoin="round" /></g>
      <path d="M62 60L70 36L86 50L100 28L114 50L130 36L138 60Z" fill={c('#ffe14d')} stroke={c('#ffe14d')} strokeWidth="7" strokeLinejoin="round" />
      <path d="M52 94C50 58 72 44 100 44C128 44 150 58 148 94C160 104 164 124 156 140C146 160 124 166 100 166C76 166 54 160 44 140C36 124 40 104 52 94Z" fill={c('#1fbf9c')} />
      <path d="M100 112C70 112 48 120 46 136C54 158 76 166 100 166C124 166 146 158 154 136C152 120 130 112 100 112Z" fill={c('#8ff0cf')} />
      <path d="M50 78C66 68 134 68 150 78L150 62C134 52 66 52 50 62Z" fill={c('#ff3b52')} /><path d="M58 63C72 57 88 55 100 55" {...line('#fff', 4)} opacity=".5" />
      <Eye x={79} y={95} rx={16} ry={21} /><Eye x={121} y={95} rx={16} ry={21} />
      <path d="M90 121V122M110 121V122" {...line(c('#0d7a63'), 6)} />
      <path d="M62 134C78 146 122 146 138 134C136 152 120 159 100 159C80 159 64 152 62 134Z" fill={c('#7a1230')} />
      <path d="M68 138L76 150L84 141.500L93 153L102 142.500L111 153L120 141L127 149L133 137C116 145 84 145 68 138Z" fill="#fff" />
      <ellipse cx="54" cy="122" rx="8" ry="6" fill={c('#ff8fa0')} /><ellipse cx="146" cy="122" rx="8" ry="6" fill={c('#ff8fa0')} />
      <g className="md-flap"><path d="M42 160C38 150 48 142 56 148C64 154 60 166 52 168C46 169 43 165 42 160Z" fill={c('#16a386')} /></g>
      <g className="md-flap is-right"><path d="M158 160C162 150 152 142 144 148C136 154 140 166 148 168C154 169 157 165 158 160Z" fill={c('#16a386')} /></g>
    </>
  },
  // Pulpo con una idea encendida
  sharp: {
    patch: wavy(6, 81, 7),
    out: <><circle cx="100" cy="22" r="23" /><circle cx="27" cy="140" r="11" /><circle cx="173" cy="140" r="11" /></>,
    draw: (c, Eye) => <>
      <g className="md-bulb">
        <path d="M100 2A20 20 0 0 0 88 38V46H112V38A20 20 0 0 0 100 2Z" fill={c('#ffe14d')} /><path d="M88 12C91 9 95 7 99 7" {...line('#fff', 4)} />
        <path d="M94 38V28L100 33L106 28V38" {...line(c('#e08a00'), 3.5)} /><path d="M90 46H110M92 52H108" {...line(c('#8c94b8'), 5)} />
      </g>
      {OCTO.map((d) => <path key={d} d={d} {...line(c('#e84a93'), 21)} />)}
      <path d="M98 120C96 150 100 166 100 176" {...line(c('#d63a83'), 22)} />
      <path d="M42 108C38 72 64 54 100 54C136 54 162 72 158 108C156 134 132 146 100 146C68 146 44 134 42 108Z" fill={c('#ff6fb0')} />
      <path d="M56 86C62 74 72 67 86 64" {...line('#fff', 7)} opacity=".5" />
      <Eye x={78} y={101} rx={17} ry={23} /><Eye x={122} y={101} rx={17} ry={23} />
      <ellipse cx="54" cy="122" rx="9" ry="6" fill={c('#ff3d7f')} opacity=".7" /><ellipse cx="146" cy="122" rx="9" ry="6" fill={c('#ff3d7f')} opacity=".7" />
      <path d="M89 126C93 136 107 136 111 126Z" fill={c('#8c1450')} stroke={c('#8c1450')} strokeWidth="4" strokeLinejoin="round" />
      {[[35, 142], [50, 143], [55, 170], [68, 163], [145, 170], [132, 163], [165, 142], [150, 143], [100, 160], [100, 172]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="3.600" fill={c('#ffc4de')} />)}
    </>
  },
  // Elefanta con birrete: memoria de sobra
  master: {
    patch: 'M100 16C120 28 146 32 168 30C174 100 160 160 100 188C40 160 26 100 32 30C54 32 80 28 100 16Z',
    out: <><ellipse cx="38" cy="98" rx="30" ry="37" /><ellipse cx="162" cy="98" rx="30" ry="37" /><path d="M100 14L158 38L100 62L42 38Z" /></>,
    draw: (c, Eye) => <>
      <g className="md-ear"><ellipse cx="42" cy="99" rx="31" ry="38" fill={c('#9fb9de')} /><ellipse cx="43" cy="101" rx="20" ry="26" fill={c('#ffb3c7')} /></g>
      <g className="md-ear is-right"><ellipse cx="158" cy="99" rx="31" ry="38" fill={c('#9fb9de')} /><ellipse cx="157" cy="101" rx="20" ry="26" fill={c('#ffb3c7')} /></g>
      <path d="M50 98C50 64 72 48 100 48C128 48 150 64 150 98C150 128 130 146 100 146C70 146 50 128 50 98Z" fill={c('#c3d6f0')} />
      <path d="M78 140C82 152 94 152 98 144" {...line(c('#5f7dab'), 4)} />
      <path d="M102 118C102 148 98 168 118 170C132 171 138 162 136 150" {...line(c('#a9c1e4'), 25)} />
      <path d="M94 132C98 134 106 134 110 131M94 146C98 148 105 148 109 145" {...line(c('#7f9cc9'), 3.5)} />
      <Eye x={77} y={100} rx={15} ry={21} /><Eye x={123} y={100} rx={15} ry={21} />
      <ellipse cx="59" cy="122" rx="9" ry="6" fill={c('#ff8fae')} /><ellipse cx="142" cy="122" rx="8" ry="6" fill={c('#ff8fae')} />
      <g className="md-pen"><g transform="rotate(24 138 142)"><path d="M132 112H144V152H132Z" fill={c('#ffc800')} /><path d="M132 112L138 98L144 112Z" fill={c('#ffe9c2')} /><path d="M136 103L138 98L140 103Z" fill={c('#2b2233')} /><path d="M132 150H144V158H132Z" fill={c('#ff5f8f')} /></g></g>
      <g className="md-hat"><path d="M66 46V66C80 74 120 74 134 66V46Z" fill={c('#1b2559')} /><path d="M100 14L160 38L100 62L40 38Z" fill={c('#2f3d85')} stroke={c('#2f3d85')} strokeWidth="5" strokeLinejoin="round" /><path d="M54 36L100 18" {...line('#fff', 3)} opacity=".35" /><circle cx="100" cy="38" r="4.500" fill={c('#ffc800')} />
        <g className="md-tassel"><path d="M100 38C124 40 146 44 150 52V68" {...line(c('#ffc800'), 4)} /><path d="M144 66H156L158 82H142Z" fill={c('#ffc800')} /></g></g>
    </>
  },
  // Tortuga con mochila cohete
  turbo: {
    patch: 'M100 14C146 10 184 44 184 92C184 142 150 184 100 186C54 186 18 150 16 102C16 52 54 16 100 14Z',
    out: <><ellipse cx="30" cy="164" rx="20" ry="20" /><ellipse cx="170" cy="164" rx="20" ry="20" /></>,
    draw: (c, Eye) => <>
      <path d="M34 60H12M36 82H2M34 104H10M166 60H188M164 82H198M166 104H190" {...line('#fff', 6)} opacity=".5" />
      <g className="md-bulb"><path d="M42 140L14 178C30 184 46 178 60 158Z" fill={c('#ffb01f')} /><path d="M44 144L28 170C38 172 48 166 56 156Z" fill={c('#fff0a0')} /></g>
      <g className="md-bulb"><path d="M158 140L186 178C170 184 154 178 140 158Z" fill={c('#ffb01f')} /><path d="M156 144L172 170C162 172 152 166 144 156Z" fill={c('#fff0a0')} /></g>
      <path d="M36 118C36 76 62 56 100 56C138 56 164 76 164 118C164 154 138 172 100 172C62 172 36 154 36 118Z" fill={c('#8a5a2b')} />
      <path d="M46 116C46 84 68 68 100 68C132 68 154 84 154 116C154 146 132 160 100 160C68 160 46 146 46 116Z" fill={c('#b97c3c')} />
      <path d="M52 96L70 104M148 96L130 104M60 146L74 136M140 146L126 136" {...line(c('#8a5a2b'), 5)} />
      <path d="M54 92C54 56 72 38 100 38C128 38 146 56 146 92C146 122 128 140 100 140C72 140 54 122 54 92Z" fill={c('#7ed957')} />
      <path d="M64 118C76 134 124 134 136 118C130 132 116 140 100 140C84 140 70 132 64 118Z" fill={c('#5cb838')} />
      <Eye x={80} y={92} rx={16} ry={21} /><Eye x={120} y={92} rx={16} ry={21} />
      <ellipse cx="63" cy="114" rx="8" ry="6" fill={c('#ff8f7a')} /><ellipse cx="137" cy="114" rx="8" ry="6" fill={c('#ff8f7a')} />
      <path d="M84 116C90 128 110 128 116 116Z" fill={c('#7d1029')} stroke={c('#7d1029')} strokeWidth="4" strokeLinejoin="round" />
      <g className="md-hat"><path d="M52 62C76 50 124 50 148 62" {...line(c('#4a2f1a'), 10)} /><circle cx="80" cy="52" r="17" fill={c('#bfeaff')} stroke={c('#ffc800')} strokeWidth="7" /><circle cx="120" cy="52" r="17" fill={c('#bfeaff')} stroke={c('#ffc800')} strokeWidth="7" /><path d="M72 50L80 43M112 50L120 43" {...line('#fff', 5)} /></g>
      <g className="md-wind"><path d="M68 142C88 154 112 154 132 142L138 156C112 168 88 168 62 156Z" fill={c('#1cb0f6')} stroke={c('#1cb0f6')} strokeWidth="4" strokeLinejoin="round" /></g>
    </>
  },
  // Hámster astronauta
  cosmic: {
    patch: 'M100 12C152 12 186 40 186 92V160Q186 186 160 186H40Q14 186 14 160V92C14 40 48 12 100 12Z',
    out: <><circle cx="100" cy="98" r="76" /><path d="M150 40L172 12" /><circle cx="174" cy="10" r="10" /></>,
    draw: (c, Eye) => <>
      <path d="M34 50L37 57L44 60L37 63L34 70L31 63L24 60L31 57ZM168 146L170 152L176 154L170 156L168 162L166 156L160 154L166 152Z" fill={c('#ffe14d')} /><circle cx="28" cy="150" r="4" fill="#fff" /><circle cx="44" cy="30" r="3" fill="#fff" /><circle cx="176" cy="66" r="3" fill="#fff" />
      <path d="M52 186C52 152 148 152 148 186Z" fill={c('#dfe7f5')} /><path d="M88 168H112V182H88Z" fill={c('#ff4b4b')} stroke={c('#ff4b4b')} strokeWidth="4" strokeLinejoin="round" />
      <g className="md-tassel"><path d="M146 46L170 14" {...line(c('#b8c4dc'), 6)} /><circle cx="173" cy="11" r="9" fill={c('#ff4b4b')} /></g>
      <circle cx="100" cy="98" r="72" fill={c('#f2f6fd')} /><path d="M38 134C56 178 144 178 162 134C150 158 126 170 100 170C74 170 50 158 38 134Z" fill={c('#c9d4e8')} />
      <ellipse cx="100" cy="97" rx="58" ry="55" fill={c('#2b2f6b')} />
      <circle cx="64" cy="66" r="14" fill={c('#d9822b')} /><circle cx="136" cy="66" r="14" fill={c('#d9822b')} /><circle cx="65" cy="67" r="7" fill={c('#ffb3a0')} /><circle cx="135" cy="67" r="7" fill={c('#ffb3a0')} />
      <path d="M50 106C48 72 72 56 100 56C128 56 152 72 150 106C152 134 128 150 100 150C72 150 48 134 50 106Z" fill={c('#f5a742')} />
      <path d="M100 74C96 90 82 104 58 110C56 132 76 150 100 150C124 150 144 132 142 110C118 104 104 90 100 74Z" fill={c('#fff3df')} />
      <Eye x={79} y={98} rx={14} ry={19} /><Eye x={121} y={98} rx={14} ry={19} />
      <ellipse cx="63" cy="122" rx="11" ry="8" fill={c('#ff9f8a')} /><ellipse cx="137" cy="122" rx="11" ry="8" fill={c('#ff9f8a')} />
      <path d="M94 112H106C106 118 103 120 100 120C97 120 94 118 94 112Z" fill={c('#ff5f7a')} stroke={c('#ff5f7a')} strokeWidth="3" strokeLinejoin="round" />
      <path d="M94 128H106V138C104 141 96 141 94 138Z" fill="#fff" stroke={c('#6b3a1a')} strokeWidth="3" /><path d="M84 124C88 131 97 131 100 125C103 131 112 131 116 124" {...line(c('#6b3a1a'), 4)} />
      <path d="M54 78C60 66 70 58 82 54M49 94C49 91 50 89 51 87" {...line('#fff', 7)} opacity=".8" />
    </>
  },
  // León con corona
  legend: {
    patch: burst(14, 92, 13),
    out: <path d="M62 50L54 6L82 26L100 0L118 26L146 6L138 50Z" />,
    draw: (c, Eye) => <>
      <path d={wavy(11, 65, 6)} transform="translate(0 9)" fill={c('#8f3510')} /><path d={wavy(11, 57, 5, 1)} transform="translate(0 9)" fill={c('#c2541b')} />
      <circle cx="58" cy="78" r="15" fill={c('#ffb63d')} /><circle cx="142" cy="78" r="15" fill={c('#ffb63d')} /><circle cx="58" cy="79" r="7.500" fill={c('#e87b3a')} /><circle cx="142" cy="79" r="7.500" fill={c('#e87b3a')} />
      <ellipse cx="100" cy="114" rx="50" ry="47" fill={c('#ffc850')} />
      <path d="M100 118C80 118 68 128 72 142C76 154 90 158 100 158C110 158 124 154 128 142C132 128 120 118 100 118Z" fill={c('#fff3d6')} />
      <Eye x={80} y={102} rx={14} ry={19} /><Eye x={120} y={102} rx={14} ry={19} />
      <ellipse cx="61" cy="122" rx="8" ry="5.500" fill={c('#ff8a5c')} /><ellipse cx="139" cy="122" rx="8" ry="5.500" fill={c('#ff8a5c')} />
      <path d="M100 132V139M80 138C84 152 116 152 120 138Z" fill={c('#8c1a24')} stroke={c('#6b2410')} strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" /><path d="M90 147C94 142 106 142 110 147C105 151 95 151 90 147Z" fill={c('#ff6b81')} />
      <path d="M88 120H112C112 130 104 135 100 135C96 135 88 130 88 120Z" fill={c('#5b2413')} />
      <path d="M78 133H78.100M72 126H72.100M122 133H122.100M128 126H128.100" {...line(c('#d99a4a'), 4)} />
      <g className="md-hat"><path d="M66 54L58 14L82 32L100 6L118 32L142 14L134 54C112 62 88 62 66 54Z" fill={c('#ffd22e')} stroke={c('#ffd22e')} strokeWidth="6" strokeLinejoin="round" />
        <path d="M66 54C88 62 112 62 134 54L136 44C112 52 88 52 64 44Z" fill={c('#f0a800')} /><circle cx="58" cy="13" r="6" fill={c('#1cb0f6')} /><circle cx="142" cy="13" r="6" fill={c('#1cb0f6')} /><circle cx="100" cy="6" r="7" fill={c('#7be05a')} />
        <path d="M72 26L78 38" {...line('#fff', 4)} opacity=".7" /></g>
    </>
  },
  // Narval con cuerno de cristal
  diamond: {
    patch: 'M54 24H146L186 78L100 188L14 78Z',
    out: <><path d="M88 74L100 -4L112 74Z" /><path d="M152 118C176 116 184 96 180 80C194 80 200 92 196 104C206 104 208 118 198 124C184 134 166 138 154 134Z" /></>,
    draw: (c, Eye) => <>
      <path d="M54 24L74 78L100 186M146 24L126 78L100 186M16 78H184M54 24L100 60L146 24" {...line('#fff', 4)} opacity=".35" />
      <g className="md-tail"><path d="M150 122C172 118 180 100 177 84C190 84 196 94 192 106C202 106 204 116 195 121C182 130 166 134 152 134Z" fill={c('#3547c9')} stroke={c('#3547c9')} strokeWidth="5" strokeLinejoin="round" /></g>
      <g className="md-horn"><path d="M89 74L100 0L111 74Z" fill={c('#ffd9f3')} stroke={c('#ffd9f3')} strokeWidth="4" strokeLinejoin="round" /><path d="M96 24L105 30M94 40L107 49M91 57L110 68" {...line(c('#f06fc4'), 5)} /></g>
      <path d="M38 114C38 82 64 64 100 64C136 64 162 82 162 114C162 144 134 160 100 160C66 160 38 144 38 114Z" fill={c('#5b6cf0')} />
      <path d="M44 128C60 118 80 124 100 124C120 124 140 118 156 128C148 150 126 160 100 160C74 160 52 150 44 128Z" fill={c('#e6ebff')} />
      <path d="M54 92C60 82 70 75 82 72" {...line('#fff', 7)} opacity=".45" />
      <circle cx="116" cy="76" r="3.500" fill={c('#3547c9')} /><circle cx="128" cy="80" r="4.500" fill={c('#3547c9')} /><circle cx="139" cy="88" r="3" fill={c('#3547c9')} />
      <Eye x={72} y={108} rx={15} ry={20} /><Eye x={128} y={108} rx={15} ry={20} />
      <ellipse cx="55" cy="130" rx="9" ry="6" fill={c('#ff8fc7')} /><ellipse cx="145" cy="130" rx="9" ry="6" fill={c('#ff8fc7')} />
      <path d="M88 124C92 136 108 136 112 124" {...line(c('#25308f'), 5)} />
      <g className="md-flap"><path d="M52 146C38 148 30 160 34 170C48 170 62 162 66 152Z" fill={c('#3547c9')} /></g>
      <g className="md-flap is-right"><path d="M148 146C162 148 170 160 166 170C152 170 138 162 134 152Z" fill={c('#3547c9')} /></g>
    </>
  }
};
