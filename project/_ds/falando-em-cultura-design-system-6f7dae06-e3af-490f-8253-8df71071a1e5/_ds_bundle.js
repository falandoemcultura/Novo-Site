/* @ds-bundle: {"format":4,"namespace":"FalandoEmCulturaDesignSystem_6f7dae","components":[{"name":"Halftone","sourcePath":"components/brand/Halftone.jsx"},{"name":"Logo","sourcePath":"components/brand/Logo.jsx"},{"name":"SpeechBubble","sourcePath":"components/brand/SpeechBubble.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/brand/Halftone.jsx":"345b70c28da7","components/brand/Logo.jsx":"57bb8e11ca08","components/brand/SpeechBubble.jsx":"37db02ff8fe9","components/core/Button.jsx":"64042a38cba2","components/core/Card.jsx":"2f0e05c238b2","components/core/IconButton.jsx":"d7cbd570b794","components/core/Tag.jsx":"f08bcf32fc77","components/forms/Input.jsx":"19214f011c83","components/forms/Switch.jsx":"e564e4fe779b","components/navigation/Tabs.jsx":"5efa8fc13d17","ui_kits/instagram/Posts.jsx":"ba448b84e04c","ui_kits/instagram/Profile.jsx":"08044ca88c4d","ui_kits/website/Admin.jsx":"188c189bfdef","ui_kits/website/Agenda.jsx":"94207a41d7b8","ui_kits/website/Apoie.jsx":"c6796620efa0","ui_kits/website/Contato.jsx":"fdeb44511abb","ui_kits/website/Data.jsx":"ba680b1bf272","ui_kits/website/Home.jsx":"2c1b120391ef","ui_kits/website/Reviews.jsx":"04f536e13a54","ui_kits/website/Shell.jsx":"6a5b203f9d78"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.FalandoEmCulturaDesignSystem_6f7dae = window.FalandoEmCulturaDesignSystem_6f7dae || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/Halftone.jsx
try { (() => {
function Halftone({
  color = 'var(--fc-ink)',
  size = 12,
  dot = 28,
  fade = 'none',
  style,
  children
}) {
  const masks = {
    none: undefined,
    right: 'linear-gradient(90deg,transparent,#000)',
    left: 'linear-gradient(270deg,transparent,#000)',
    radial: 'radial-gradient(closest-side,#000 40%,transparent)',
    bottom: 'linear-gradient(180deg,transparent,#000)'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: `radial-gradient(${color} ${dot}%,transparent ${dot + 3}%) 0 0/${size}px ${size}px`,
      WebkitMaskImage: masks[fade],
      maskImage: masks[fade],
      pointerEvents: 'none'
    }
  }), children && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, children));
}
Object.assign(__ds_scope, { Halftone });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Halftone.jsx", error: String((e && e.message) || e) }); }

// components/brand/Logo.jsx
try { (() => {
function Logo({
  src = 'assets/logo-falando-em-cultura.jpg',
  width = 240,
  style
}) {
  return /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: "Falando em Cultura",
    width: width,
    style: {
      display: 'block',
      height: 'auto',
      ...style
    }
  });
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/brand/SpeechBubble.jsx
try { (() => {
const bg = {
  yellow: 'var(--fc-yellow)',
  magenta: 'var(--fc-magenta)',
  paper: 'var(--fc-paper)'
};
const PTS = {
  side: '60,0 100,26 4,96',
  bottom: '20,0 80,0 6,96'
};
const POS = {
  left: {
    left: '4%',
    top: '56%',
    width: 'min(20%,110px)',
    aspectRatio: '1 / 1'
  },
  right: {
    right: '4%',
    top: '56%',
    width: 'min(20%,110px)',
    aspectRatio: '1 / 1',
    transform: 'scaleX(-1)'
  },
  bottom: {
    left: '24%',
    top: '78%',
    width: 'min(16%,90px)',
    aspectRatio: '1 / 1'
  }
};
function TailSvg({
  tail,
  fill,
  stroke,
  z,
  dx = 0
}) {
  const p = POS[tail];
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 100 100",
    style: {
      position: 'absolute',
      overflow: 'visible',
      zIndex: z,
      pointerEvents: 'none',
      ...p,
      transform: `translate(${dx}px,${dx}px) ${p.transform || ''}`
    }
  }, /*#__PURE__*/React.createElement("polygon", {
    points: tail === 'bottom' ? PTS.bottom : PTS.side,
    fill: fill,
    stroke: stroke || 'none',
    strokeWidth: stroke ? 12 : 0,
    strokeLinejoin: "round",
    vectorEffect: "none"
  }));
}
function SpeechBubble({
  tone = 'yellow',
  tail = 'left',
  dots = true,
  children,
  style
}) {
  const c = bg[tone];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      display: 'inline-block',
      zIndex: 0,
      ...style
    }
  }, dots && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: '18% -6% -16% 14%',
      background: 'var(--halftone)',
      borderRadius: '50%',
      zIndex: -3,
      WebkitMaskImage: 'radial-gradient(closest-side,#000 55%,transparent)',
      maskImage: 'radial-gradient(closest-side,#000 55%,transparent)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      background: c,
      border: 'var(--stroke-heavy) solid var(--fc-ink)',
      borderRadius: '50%',
      padding: '9% 16%',
      boxShadow: '8px 8px 0 var(--fc-ink)',
      textAlign: 'center',
      color: 'var(--fc-ink)'
    }
  }, /*#__PURE__*/React.createElement(TailSvg, {
    tail: tail,
    fill: "var(--fc-ink)",
    stroke: "var(--fc-ink)",
    z: -2,
    dx: 8
  }), /*#__PURE__*/React.createElement(TailSvg, {
    tail: tail,
    fill: c,
    stroke: "var(--fc-ink)",
    z: -1
  }), /*#__PURE__*/React.createElement(TailSvg, {
    tail: tail,
    fill: c,
    z: 1
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      zIndex: 2
    }
  }, children)));
}
Object.assign(__ds_scope, { SpeechBubble });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/SpeechBubble.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const bg = {
  primary: 'var(--fc-magenta)',
  secondary: 'var(--fc-yellow)',
  ink: 'var(--fc-ink)',
  ghost: 'transparent'
};
const fg = {
  primary: 'var(--fc-ink)',
  secondary: 'var(--fc-ink)',
  ink: 'var(--fc-paper)',
  ghost: 'var(--fc-ink)'
};
const pad = {
  sm: '6px 14px',
  md: '10px 22px',
  lg: '14px 30px'
};
const fs = {
  sm: '16px',
  md: '20px',
  lg: '26px'
};
function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  icon,
  children,
  onClick,
  style,
  ...rest
}) {
  const [st, setSt] = React.useState('');
  const ghost = variant === 'ghost';
  const off = disabled ? 0 : st === 'down' ? 0 : st === 'hover' ? 8 : 6;
  const s = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    fontFamily: 'var(--font-comic)',
    letterSpacing: 'var(--ls-comic)',
    fontSize: fs[size],
    lineHeight: 1,
    padding: pad[size],
    background: bg[variant],
    color: fg[variant],
    border: ghost ? 'var(--stroke) solid transparent' : 'var(--stroke) solid var(--fc-ink)',
    borderRadius: 'var(--radius-pill)',
    boxShadow: ghost ? 'none' : `${off}px ${off}px 0 var(--fc-ink)`,
    transform: ghost ? 'none' : `translate(${(6 - off) / 2}px,${(6 - off) / 2}px)`,
    textDecoration: ghost && st === 'hover' ? 'underline' : 'none',
    textUnderlineOffset: 4,
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? .45 : 1,
    transition: 'box-shadow var(--dur-fast) var(--ease-out),transform var(--dur-fast) var(--ease-out)',
    ...style
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    disabled: disabled,
    onClick: onClick,
    style: s,
    onMouseEnter: () => setSt('hover'),
    onMouseLeave: () => setSt(''),
    onMouseDown: () => setSt('down'),
    onMouseUp: () => setSt('hover')
  }, rest), icon, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
const bg = {
  paper: 'var(--fc-paper)',
  yellow: 'var(--fc-yellow)',
  magenta: 'var(--fc-magenta)',
  ink: 'var(--fc-ink)'
};
function Card({
  tone = 'paper',
  shadow = 'pop',
  interactive = false,
  padding = 24,
  children,
  style,
  onClick
}) {
  const [h, setH] = React.useState(false);
  const sh = {
    none: 'none',
    sm: 'var(--shadow-pop-sm)',
    pop: 'var(--shadow-pop)',
    lg: 'var(--shadow-pop-lg)'
  }[shadow];
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClick,
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      background: bg[tone],
      color: tone === 'ink' ? 'var(--fc-paper)' : 'var(--fc-ink)',
      border: 'var(--stroke) solid var(--fc-ink)',
      borderRadius: 'var(--radius-md)',
      padding,
      boxShadow: interactive && h ? 'var(--shadow-pop-lg)' : sh,
      transform: interactive && h ? 'translate(-2px,-2px)' : 'none',
      cursor: interactive ? 'pointer' : undefined,
      transition: 'box-shadow var(--dur) var(--ease-out),transform var(--dur) var(--ease-out)',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const bg = {
  primary: 'var(--fc-magenta)',
  secondary: 'var(--fc-yellow)',
  ink: 'var(--fc-ink)',
  paper: 'var(--fc-paper)'
};
function IconButton({
  variant = 'paper',
  size = 44,
  label,
  children,
  onClick,
  disabled = false,
  style,
  ...rest
}) {
  const [st, setSt] = React.useState('');
  const off = disabled || st === 'down' ? 0 : st === 'hover' ? 5 : 3;
  return /*#__PURE__*/React.createElement("button", _extends({
    "aria-label": label,
    title: label,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setSt('hover'),
    onMouseLeave: () => setSt(''),
    onMouseDown: () => setSt('down'),
    onMouseUp: () => setSt('hover'),
    style: {
      width: size,
      height: size,
      display: 'inline-grid',
      placeItems: 'center',
      borderRadius: '50%',
      border: 'var(--stroke) solid var(--fc-ink)',
      background: bg[variant],
      color: variant === 'ink' ? 'var(--fc-paper)' : 'var(--fc-ink)',
      boxShadow: `${off}px ${off}px 0 var(--fc-ink)`,
      transform: `translate(${(3 - off) / 2}px,${(3 - off) / 2}px)`,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .45 : 1,
      padding: 0,
      transition: 'box-shadow var(--dur-fast) var(--ease-out),transform var(--dur-fast) var(--ease-out)',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
const bg = {
  magenta: 'var(--fc-magenta)',
  yellow: 'var(--fc-yellow)',
  red: 'var(--fc-red)',
  ink: 'var(--fc-ink)',
  paper: 'var(--fc-paper)'
};
function Tag({
  tone = 'yellow',
  tilt = 0,
  children,
  style
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      fontFamily: 'var(--font-comic)',
      fontSize: 16,
      letterSpacing: 'var(--ls-label)',
      lineHeight: 1,
      padding: '5px 10px 4px',
      background: bg[tone],
      color: tone === 'ink' || tone === 'red' ? 'var(--fc-paper)' : 'var(--fc-ink)',
      border: 'var(--stroke-thin) solid var(--fc-ink)',
      borderRadius: 'var(--radius-sm)',
      transform: tilt ? `rotate(${tilt}deg)` : undefined,
      textTransform: 'uppercase',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Input({
  label,
  hint,
  error,
  disabled = false,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'grid',
      gap: 6,
      minWidth: 0,
      fontFamily: 'var(--font-body)',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-comic)',
      fontSize: 18,
      letterSpacing: 'var(--ls-comic)',
      color: 'var(--fc-ink)'
    }
  }, label), /*#__PURE__*/React.createElement("input", _extends({
    disabled: disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false)
  }, rest, {
    style: {
      width: '100%',
      minWidth: 0,
      boxSizing: 'border-box',
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      padding: '11px 14px',
      border: `var(--stroke) solid ${error ? 'var(--fc-red)' : 'var(--fc-ink)'}`,
      borderRadius: 'var(--radius-sm)',
      background: disabled ? 'var(--fc-paper-2)' : 'var(--fc-paper)',
      color: 'var(--fc-ink)',
      outline: 'none',
      boxShadow: focus ? `4px 4px 0 ${error ? 'var(--fc-red)' : 'var(--fc-magenta)'}` : 'none',
      transition: 'box-shadow var(--dur-fast) var(--ease-out)',
      opacity: disabled ? .5 : 1
    }
  })), (error || hint) && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      fontWeight: error ? 700 : 400,
      color: error ? 'var(--fc-red)' : 'var(--fc-ink-3)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function Switch({
  checked,
  defaultChecked = false,
  onChange,
  label,
  disabled = false
}) {
  const [inner, setInner] = React.useState(defaultChecked);
  const on = checked ?? inner;
  const toggle = () => {
    if (disabled) return;
    setInner(!on);
    onChange && onChange(!on);
  };
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .45 : 1,
      fontFamily: 'var(--font-body)',
      fontSize: 16,
      color: 'var(--fc-ink)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    role: "switch",
    "aria-checked": on,
    tabIndex: 0,
    onClick: toggle,
    onKeyDown: e => (e.key === ' ' || e.key === 'Enter') && (e.preventDefault(), toggle()),
    style: {
      position: 'relative',
      width: 52,
      height: 30,
      borderRadius: 999,
      border: 'var(--stroke) solid var(--fc-ink)',
      background: on ? 'var(--fc-magenta)' : 'var(--fc-paper)',
      transition: 'background var(--dur) var(--ease-out)',
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 2,
      left: on ? 24 : 2,
      width: 20,
      height: 20,
      borderRadius: '50%',
      background: on ? 'var(--fc-yellow)' : 'var(--fc-ink)',
      border: 'var(--stroke-thin) solid var(--fc-ink)',
      boxSizing: 'border-box',
      transition: 'left var(--dur) var(--ease-pop)'
    }
  })), label);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function Tabs({
  items = [],
  value,
  defaultValue,
  onChange,
  style
}) {
  const [inner, setInner] = React.useState(defaultValue ?? (items[0] && items[0].value));
  const cur = value ?? inner;
  return /*#__PURE__*/React.createElement("div", {
    role: "tablist",
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap',
      ...style
    }
  }, items.map(it => {
    const on = it.value === cur;
    return /*#__PURE__*/React.createElement("button", {
      key: it.value,
      role: "tab",
      "aria-selected": on,
      onClick: () => {
        setInner(it.value);
        onChange && onChange(it.value);
      },
      style: {
        fontFamily: 'var(--font-comic)',
        fontSize: 18,
        letterSpacing: 'var(--ls-comic)',
        lineHeight: 1,
        padding: '8px 16px',
        borderRadius: 999,
        cursor: 'pointer',
        border: 'var(--stroke) solid var(--fc-ink)',
        background: on ? 'var(--fc-yellow)' : 'var(--fc-paper)',
        color: 'var(--fc-ink)',
        boxShadow: on ? 'var(--shadow-pop-sm)' : 'none',
        transform: on ? 'translate(-1px,-1px)' : 'none',
        transition: 'all var(--dur-fast) var(--ease-out)'
      }
    }, it.label);
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/instagram/Posts.jsx
try { (() => {
const {
  SpeechBubble,
  Halftone,
  Tag,
  Logo
} = window.FalandoEmCulturaDesignSystem_6f7dae;
const P = ({
  bg = '#fff',
  children
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    width: 1080,
    height: 1080,
    position: 'relative',
    overflow: 'hidden',
    background: bg,
    fontFamily: 'var(--font-body)',
    color: 'var(--fc-ink)'
  }
}, children);
const Handle = ({
  light
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    position: 'absolute',
    left: 64,
    bottom: 56,
    fontFamily: 'var(--font-comic)',
    fontSize: 34,
    letterSpacing: '.04em',
    color: light ? '#fff' : 'var(--fc-ink)'
  }
}, "@falandoemcultura");
function PostCover({
  tag = 'Música',
  title = 'Tropicália: a revolução colorida',
  slide = '1/5'
}) {
  return /*#__PURE__*/React.createElement(P, {
    bg: "var(--fc-magenta)"
  }, /*#__PURE__*/React.createElement(Halftone, {
    color: "var(--fc-ink)",
    size: 22,
    fade: "right",
    style: {
      position: 'absolute',
      inset: 0
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 64,
      top: 64,
      display: 'flex',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    tone: "yellow",
    style: {
      fontSize: 34,
      padding: '10px 18px 8px',
      border: '4px solid var(--fc-ink)'
    }
  }, tag)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 64,
      right: 64,
      top: 260
    }
  }, /*#__PURE__*/React.createElement(SpeechBubble, {
    style: {
      width: 900
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-brush)',
      fontSize: 104,
      lineHeight: .95,
      transform: 'rotate(-3deg)',
      padding: '20px 0'
    }
  }, title))), /*#__PURE__*/React.createElement(Handle, null), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: 64,
      bottom: 52,
      fontFamily: 'var(--font-comic)',
      fontSize: 38,
      background: 'var(--fc-ink)',
      color: 'var(--fc-yellow)',
      padding: '8px 22px',
      borderRadius: 999
    }
  }, "ARRASTA \u2192"));
}
function PostFact({
  n = '01',
  kicker = 'Você sabia?',
  body
}) {
  return /*#__PURE__*/React.createElement(P, {
    bg: "var(--fc-yellow)"
  }, /*#__PURE__*/React.createElement(Halftone, {
    size: 18,
    fade: "radial",
    style: {
      position: 'absolute',
      right: -120,
      top: -120,
      width: 620,
      height: 620
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 64,
      top: 64,
      fontFamily: 'var(--font-comic)',
      fontSize: 220,
      lineHeight: .8,
      WebkitTextStroke: '6px var(--fc-ink)',
      color: 'var(--fc-magenta)',
      textShadow: '12px 12px 0 var(--fc-ink)'
    }
  }, n), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 64,
      top: 330,
      fontFamily: 'var(--font-brush)',
      fontSize: 88,
      transform: 'rotate(-3deg)',
      transformOrigin: 'left'
    }
  }, kicker), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 64,
      right: 96,
      top: 480,
      background: '#fff',
      border: '5px solid var(--fc-ink)',
      borderRadius: 24,
      boxShadow: '14px 14px 0 var(--fc-ink)',
      padding: '44px 52px',
      fontSize: 46,
      lineHeight: 1.3,
      fontWeight: 500
    }
  }, body), /*#__PURE__*/React.createElement(Handle, null));
}
function PostQuote({
  quote,
  author
}) {
  return /*#__PURE__*/React.createElement(P, {
    bg: "var(--fc-ink)"
  }, /*#__PURE__*/React.createElement(Halftone, {
    color: "var(--fc-magenta)",
    size: 20,
    fade: "bottom",
    style: {
      position: 'absolute',
      inset: 0
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 64,
      top: 40,
      fontFamily: 'var(--font-comic)',
      fontSize: 320,
      lineHeight: 1,
      color: 'var(--fc-yellow)'
    }
  }, "\u201C"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 64,
      right: 64,
      top: 280,
      fontFamily: 'var(--font-comic)',
      fontSize: 92,
      lineHeight: 1.02,
      letterSpacing: '.03em',
      color: '#fff'
    }
  }, quote), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 64,
      bottom: 150
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    tone: "magenta",
    style: {
      fontSize: 36,
      padding: '10px 20px 8px',
      border: '4px solid var(--fc-ink)'
    }
  }, "\u2014 ", author)), /*#__PURE__*/React.createElement(Handle, {
    light: true
  }));
}
function PostAgenda({
  items
}) {
  return /*#__PURE__*/React.createElement(P, {
    bg: "#fff"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 64,
      top: 56,
      fontFamily: 'var(--font-brush)',
      fontSize: 110,
      transform: 'rotate(-3deg)',
      transformOrigin: 'left'
    }
  }, "Agenda da semana"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 64,
      right: 64,
      top: 250,
      display: 'grid',
      gap: 28
    }
  }, items.map((it, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 32,
      border: '5px solid var(--fc-ink)',
      borderRadius: 24,
      padding: '22px 32px',
      background: i % 2 ? 'var(--fc-yellow)' : 'var(--fc-magenta-tint)',
      boxShadow: '10px 10px 0 var(--fc-ink)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-comic)',
      fontSize: 64,
      lineHeight: .9,
      width: 150,
      textAlign: 'center'
    }
  }, it.d, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 30
    }
  }, it.m)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-comic)',
      fontSize: 50,
      letterSpacing: '.03em',
      lineHeight: 1
    }
  }, it.t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 30,
      marginTop: 8
    }
  }, it.w)), /*#__PURE__*/React.createElement(Tag, {
    tone: i % 2 ? 'magenta' : 'yellow',
    style: {
      fontSize: 26,
      border: '3px solid var(--fc-ink)'
    }
  }, it.c)))), /*#__PURE__*/React.createElement(Handle, null));
}
Object.assign(window, {
  PostCover,
  PostFact,
  PostQuote,
  PostAgenda
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/instagram/Posts.jsx", error: String((e && e.message) || e) }); }

// ui_kits/instagram/Profile.jsx
try { (() => {
const {
  Button,
  Tabs,
  IconButton
} = window.FalandoEmCulturaDesignSystem_6f7dae;
const Scaled = ({
  w,
  children
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    width: w,
    height: w,
    overflow: 'hidden',
    position: 'relative'
  }
}, /*#__PURE__*/React.createElement("div", {
  style: {
    transform: `scale(${w / 1080})`,
    transformOrigin: '0 0',
    position: 'absolute'
  }
}, children));
function Ico({
  n,
  s = 20
}) {
  const r = React.useRef();
  React.useEffect(() => {
    r.current.innerHTML = '<i data-lucide="' + n + '"></i>';
    window.lucide && lucide.createIcons({
      attrs: {
        'stroke-width': 2.5,
        width: s,
        height: s
      }
    });
  }, [n]);
  return /*#__PURE__*/React.createElement("span", {
    ref: r,
    style: {
      display: 'inline-flex'
    }
  });
}
function ProfileHeader() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 28,
      alignItems: 'center',
      padding: '28px 24px 18px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 120,
      height: 120,
      borderRadius: '50%',
      border: '4px solid var(--fc-ink)',
      overflow: 'hidden',
      background: '#fff',
      flex: 'none',
      boxShadow: 'var(--shadow-pop-sm)'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logo-falando-em-cultura.jpg",
    style: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      objectPosition: '14% 50%'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-comic)',
      fontSize: 28,
      letterSpacing: '.04em'
    }
  }, "falandoemcultura"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      lineHeight: 1.4
    }
  }, /*#__PURE__*/React.createElement("b", null, "Falando em Cultura"), /*#__PURE__*/React.createElement("br", null), "M\xFAsica, cinema, livros e arte \u2014 do cl\xE1ssico ao pop."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "sm"
  }, "Seguir"), /*#__PURE__*/React.createElement(Button, {
    size: "sm",
    variant: "secondary"
  }, "Mensagem"))));
}
function Viewer({
  posts,
  start,
  onClose
}) {
  const [i, setI] = React.useState(start);
  const W = Math.min(560, window.innerWidth - 120);
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'fixed',
      inset: 0,
      background: 'rgba(14,14,14,.82)',
      display: 'grid',
      placeItems: 'center',
      zIndex: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    label: "Anterior",
    disabled: i === 0,
    onClick: () => setI(i - 1)
  }, /*#__PURE__*/React.createElement(Ico, {
    n: "arrow-left"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      border: '4px solid var(--fc-ink)',
      borderRadius: 12,
      overflow: 'hidden',
      boxShadow: '10px 10px 0 var(--fc-magenta)'
    }
  }, /*#__PURE__*/React.createElement(Scaled, {
    w: W
  }, posts[i].el)), /*#__PURE__*/React.createElement(IconButton, {
    label: "Pr\xF3ximo",
    disabled: i === posts.length - 1,
    onClick: () => setI(i + 1)
  }, /*#__PURE__*/React.createElement(Ico, {
    n: "arrow-right"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 20,
      right: 20
    }
  }, /*#__PURE__*/React.createElement(IconButton, {
    label: "Fechar",
    variant: "secondary",
    onClick: onClose
  }, /*#__PURE__*/React.createElement(Ico, {
    n: "x"
  }))));
}
function Profile({
  posts
}) {
  const [open, setOpen] = React.useState(null);
  const [tab, setTab] = React.useState('tudo');
  const shown = posts.filter(p => tab === 'tudo' || p.cat === tab);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 640,
      margin: '0 auto',
      background: '#fff',
      minHeight: '100vh',
      borderLeft: '3px solid var(--fc-ink)',
      borderRight: '3px solid var(--fc-ink)'
    }
  }, /*#__PURE__*/React.createElement(ProfileHeader, null), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 24px 18px'
    }
  }, /*#__PURE__*/React.createElement(Tabs, {
    value: tab,
    onChange: setTab,
    items: [{
      value: 'tudo',
      label: 'Tudo'
    }, {
      value: 'musica',
      label: 'Música'
    }, {
      value: 'livros',
      label: 'Livros'
    }, {
      value: 'agenda',
      label: 'Agenda'
    }]
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 3,
      borderTop: '3px solid var(--fc-ink)',
      background: 'var(--fc-ink)'
    }
  }, shown.map(p => {
    const idx = posts.indexOf(p);
    return /*#__PURE__*/React.createElement("div", {
      key: idx,
      onClick: () => setOpen(idx),
      style: {
        cursor: 'pointer'
      }
    }, /*#__PURE__*/React.createElement(Scaled, {
      w: 211
    }, p.el));
  })), open !== null && /*#__PURE__*/React.createElement(Viewer, {
    posts: posts,
    start: open,
    onClose: () => setOpen(null)
  }));
}
Object.assign(window, {
  Profile,
  Scaled
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/instagram/Profile.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Admin.jsx
try { (() => {
function Admin({
  onPublish
}) {
  const [d, setD] = React.useState({
    title: '',
    autor: '',
    cia: '',
    teatro: '',
    genero: 'Drama',
    papel: 'Na plateia',
    nota: 4,
    resumo: '',
    corpo: ''
  });
  const set = k => e => setD({
    ...d,
    [k]: e.target ? e.target.value : e
  });
  const publish = () => {
    if (!d.title) return;
    onPublish({
      ...d,
      id: 'r' + Date.now(),
      data: '19 out 2026',
      corpo: d.corpo.split(/\n+/).filter(Boolean),
      ficha: [['Autor', d.autor || '—']]
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--fc-paper-2)',
      minHeight: '80vh',
      borderBottom: 'var(--stroke) solid var(--fc-ink)'
    }
  }, /*#__PURE__*/React.createElement(Wrap, {
    style: {
      paddingTop: 40,
      paddingBottom: 56
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 16,
      flexWrap: 'wrap',
      marginBottom: 28
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Kicker, null, "PAINEL DO ADMIN"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-comic)',
      fontSize: 44,
      letterSpacing: 'var(--ls-comic)'
    }
  }, "Nova review")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "ghost"
  }, "Salvar rascunho"), /*#__PURE__*/React.createElement(DS.Button, {
    onClick: publish,
    disabled: !d.title,
    icon: /*#__PURE__*/React.createElement(Ico, {
      n: "megaphone",
      s: 18
    })
  }, "Publicar"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,340px),1fr))',
      gap: 32,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(DS.Card, {
    padding: 28,
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1fr)',
      gap: 18,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement(DS.Input, {
    label: "T\xEDtulo da pe\xE7a",
    value: d.title,
    onChange: set('title'),
    placeholder: "Ex.: Auto da Compadecida"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)',
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(DS.Input, {
    label: "Autor",
    value: d.autor,
    onChange: set('autor')
  }), /*#__PURE__*/React.createElement(DS.Input, {
    label: "Companhia",
    value: d.cia,
    onChange: set('cia')
  })), /*#__PURE__*/React.createElement(DS.Input, {
    label: "Teatro",
    value: d.teatro,
    onChange: set('teatro')
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(FieldLabel, null, "G\xEAnero"), /*#__PURE__*/React.createElement(DS.Tabs, {
    value: d.genero,
    onChange: set('genero'),
    items: ['Drama', 'Comédia', 'Infantil', 'Musical'].map(v => ({
      value: v,
      label: v
    }))
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(FieldLabel, null, "Eu estava\u2026"), /*#__PURE__*/React.createElement(DS.Tabs, {
    value: d.papel,
    onChange: set('papel'),
    items: ['Na plateia', 'No elenco', 'Na equipe'].map(v => ({
      value: v,
      label: v
    }))
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(FieldLabel, null, "Aplausos"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, [1, 2, 3, 4, 5].map(n => /*#__PURE__*/React.createElement("button", {
    key: n,
    onClick: () => setD({
      ...d,
      nota: n
    }),
    "aria-label": n + ' aplausos',
    style: {
      width: 36,
      height: 36,
      borderRadius: '50%',
      border: 'var(--stroke) solid var(--fc-ink)',
      background: n <= d.nota ? 'var(--fc-magenta)' : '#fff',
      cursor: 'pointer'
    }
  })))), /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'grid',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(FieldLabel, null, "Resumo (aparece no card)"), /*#__PURE__*/React.createElement("textarea", {
    rows: 2,
    value: d.resumo,
    onChange: set('resumo'),
    style: {
      ...fieldBox,
      resize: 'vertical'
    }
  })), /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'grid',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(FieldLabel, null, "Texto da review"), /*#__PURE__*/React.createElement("textarea", {
    rows: 8,
    value: d.corpo,
    onChange: set('corpo'),
    placeholder: "Um par\xE1grafo por linha\u2026",
    style: {
      ...fieldBox,
      resize: 'vertical'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      border: 'var(--stroke) dashed var(--fc-ink)',
      borderRadius: 'var(--radius-sm)',
      padding: 20,
      textAlign: 'center',
      display: 'grid',
      gap: 6,
      justifyItems: 'center',
      fontSize: 14
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    n: "image-plus",
    s: 28
  }), "Arraste fotos de cena aqui")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 12,
      position: 'sticky',
      top: 100
    }
  }, /*#__PURE__*/React.createElement(Kicker, null, "PR\xC9-VISUALIZA\xC7\xC3O DO CARD"), /*#__PURE__*/React.createElement(ReviewCard, {
    go: () => {},
    r: {
      ...d,
      title: d.title || 'Título da peça',
      cia: d.cia || 'Companhia',
      teatro: d.teatro || 'Teatro',
      resumo: d.resumo || 'O resumo da review aparece aqui.',
      data: '19 out 2026'
    }
  })))));
}
Object.assign(window, {
  Admin
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Admin.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Agenda.jsx
try { (() => {
function Agenda() {
  const [t, setT] = React.useState('todos');
  const [eu, setEu] = React.useState(false);
  const list = EVENTOS.filter(e => (t === 'todos' || e.tipo === t) && (!eu || e.eu));
  const months = [...new Set(list.map(e => e.m))];
  return /*#__PURE__*/React.createElement(Wrap, {
    style: {
      paddingTop: 56
    }
  }, /*#__PURE__*/React.createElement(Kicker, null, "AGENDA"), /*#__PURE__*/React.createElement(H, {
    size: 72,
    style: {
      margin: '10px 0 16px'
    }
  }, "Programa\xE7\xE3o"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      lineHeight: 1.5,
      maxWidth: 620,
      marginBottom: 28
    }
  }, "Pe\xE7as, oficinas e encontros. Os marcados em magenta s\xE3o onde voc\xEA me encontra."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 20,
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 16
    }
  }, /*#__PURE__*/React.createElement(DS.Tabs, {
    value: t,
    onChange: setT,
    items: [{
      value: 'todos',
      label: 'Tudo'
    }, {
      value: 'Teatro',
      label: 'Teatro'
    }, {
      value: 'Oficina',
      label: 'Oficinas'
    }, {
      value: 'Encontro',
      label: 'Encontros'
    }]
  }), /*#__PURE__*/React.createElement(DS.Switch, {
    checked: eu,
    onChange: setEu,
    label: "S\xF3 onde eu estarei"
  })), months.map(m => /*#__PURE__*/React.createElement("section", {
    key: m,
    style: {
      marginTop: 36
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-comic)',
      fontSize: 22,
      letterSpacing: 'var(--ls-label)',
      background: 'var(--fc-ink)',
      color: 'var(--fc-yellow)',
      display: 'inline-block',
      padding: '6px 16px',
      borderRadius: 999
    }
  }, m === 'OUT' ? 'OUTUBRO' : 'NOVEMBRO'), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, list.filter(e => e.m === m).map((e, i) => /*#__PURE__*/React.createElement(EventRow, {
    key: i,
    e: e
  }))))), !list.length && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 48,
      textAlign: 'center',
      fontFamily: 'var(--font-comic)',
      fontSize: 28
    }
  }, "Nada nessa categoria por enquanto."));
}
Object.assign(window, {
  Agenda
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Agenda.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Apoie.jsx
try { (() => {
function SupportersStrip({
  go
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      border: 'var(--stroke) solid var(--fc-ink)',
      borderRadius: 'var(--radius-md)',
      padding: '28px 32px',
      display: 'flex',
      gap: 24,
      alignItems: 'center',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Kicker, null, "QUEM FAZ ISSO ACONTECER"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      flexWrap: 'wrap',
      flex: 1
    }
  }, APOIADORES.patrocinio.map(n => /*#__PURE__*/React.createElement(DS.Tag, {
    key: n,
    tone: "paper",
    style: {
      fontSize: 18
    }
  }, n))), /*#__PURE__*/React.createElement(DS.Button, {
    size: "sm",
    variant: "ghost",
    onClick: () => go('apoiadores')
  }, "Ver todos \u2192"));
}
function Patrocinio({
  go
}) {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Wrap, {
    style: {
      paddingTop: 56
    }
  }, /*#__PURE__*/React.createElement(Kicker, null, "PATROC\xCDNIO"), /*#__PURE__*/React.createElement(H, {
    size: 72,
    style: {
      margin: '10px 0 16px'
    }
  }, "Apoie a cr\xEDtica de teatro"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      lineHeight: 1.5,
      maxWidth: 640
    }
  }, "O Falando em Cultura \xE9 independente. O patroc\xEDnio paga ingressos, deslocamento e tempo de escrita \u2014 e coloca sua marca ao lado de quem ama teatro."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 32,
      border: 'var(--stroke) solid var(--fc-ink)',
      borderRadius: 'var(--radius-md)',
      overflow: 'hidden',
      boxShadow: 'var(--shadow-pop)'
    }
  }, /*#__PURE__*/React.createElement(Photo, {
    label: "palco",
    src: PALCO_IMG,
    w: 1600,
    ratio: "21 / 7",
    style: {
      borderBottom: 0
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(Credit, {
    src: PALCO_IMG
  }))), /*#__PURE__*/React.createElement(Wrap, {
    style: {
      paddingTop: 48,
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))',
      gap: 28,
      alignItems: 'stretch'
    }
  }, COTAS.map(c => /*#__PURE__*/React.createElement(DS.Card, {
    key: c.n,
    tone: c.tone,
    shadow: c.dest ? 'lg' : 'pop',
    padding: 32,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 18,
      position: 'relative'
    }
  }, c.dest && /*#__PURE__*/React.createElement(DS.Tag, {
    tone: "magenta",
    tilt: 4,
    style: {
      position: 'absolute',
      top: -14,
      right: 20
    }
  }, "Mais escolhida"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-comic)',
      fontSize: 34,
      letterSpacing: 'var(--ls-comic)'
    }
  }, c.n), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontWeight: 900,
      fontSize: 36
    }
  }, c.v), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 16
    }
  }, c.per)), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
      display: 'grid',
      gap: 10,
      flex: 1
    }
  }, c.itens.map(i => /*#__PURE__*/React.createElement("li", {
    key: i,
    style: {
      display: 'flex',
      gap: 10,
      fontSize: 16,
      lineHeight: 1.4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 'none',
      marginTop: 1
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    n: "check",
    s: 18
  })), i))), /*#__PURE__*/React.createElement(DS.Button, {
    variant: c.tone === 'magenta' ? 'ink' : 'primary',
    onClick: () => go('contato')
  }, "Quero patrocinar")))), /*#__PURE__*/React.createElement(Wrap, {
    style: {
      paddingTop: 64
    }
  }, /*#__PURE__*/React.createElement(DS.Card, {
    tone: "ink",
    padding: 36,
    style: {
      display: 'flex',
      gap: 24,
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 560
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-brush)',
      fontSize: 36,
      color: 'var(--fc-yellow)'
    }
  }, "Prefere apoiar de outro jeito?"), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 8,
      fontSize: 16,
      lineHeight: 1.5
    }
  }, "Permuta, espa\xE7o para eventos, divulga\xE7\xE3o cruzada \u2014 a gente topa conversar.")), /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary",
    onClick: () => go('contato')
  }, "Mandar mensagem"))));
}
function Apoiadores({
  go
}) {
  const Grid = ({
    items,
    big
  }) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: `repeat(auto-fill,minmax(${big ? 260 : 200}px,1fr))`,
      gap: 20
    }
  }, items.map(n => /*#__PURE__*/React.createElement(DS.Card, {
    key: n,
    padding: 0,
    shadow: big ? 'pop' : 'sm',
    style: {
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: big ? '16 / 9' : '3 / 2',
      display: 'grid',
      placeItems: 'center',
      background: 'var(--fc-paper-2)',
      borderBottom: 'var(--stroke-thin) solid var(--fc-ink)',
      fontFamily: 'ui-monospace,monospace',
      fontSize: 11,
      color: 'var(--fc-ink-3)'
    }
  }, "[ logo ]"), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '12px 16px',
      fontFamily: 'var(--font-comic)',
      fontSize: big ? 24 : 20,
      letterSpacing: 'var(--ls-comic)'
    }
  }, n))));
  return /*#__PURE__*/React.createElement(Wrap, {
    style: {
      paddingTop: 56,
      display: 'grid',
      gap: 56
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Kicker, null, "APOIADORES"), /*#__PURE__*/React.createElement(H, {
    size: 72,
    style: {
      margin: '10px 0 16px'
    }
  }, "Obrigado, de p\xE9!"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      lineHeight: 1.5,
      maxWidth: 620
    }
  }, "Marcas, teatros e companhias que acreditam em falar de cultura.")), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement(DS.Tag, {
    tone: "magenta",
    style: {
      fontSize: 20
    }
  }, "Patrocinadores")), /*#__PURE__*/React.createElement(Grid, {
    items: APOIADORES.patrocinio,
    big: true
  })), /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 20
    }
  }, /*#__PURE__*/React.createElement(DS.Tag, {
    tone: "yellow",
    style: {
      fontSize: 20
    }
  }, "Apoio cultural")), /*#__PURE__*/React.createElement(Grid, {
    items: APOIADORES.apoio
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      alignItems: 'center',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-comic)',
      fontSize: 28,
      letterSpacing: 'var(--ls-comic)'
    }
  }, "Quer seu nome aqui?"), /*#__PURE__*/React.createElement(DS.Button, {
    onClick: () => go('apoie')
  }, "Ver cotas de patroc\xEDnio")));
}
Object.assign(window, {
  SupportersStrip,
  Patrocinio,
  Apoiadores
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Apoie.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Contato.jsx
try { (() => {
const fieldBox = {
  fontFamily: 'var(--font-body)',
  fontSize: 16,
  padding: '11px 14px',
  border: 'var(--stroke) solid var(--fc-ink)',
  borderRadius: 'var(--radius-sm)',
  background: 'var(--fc-paper)',
  color: 'var(--fc-ink)',
  outline: 'none',
  width: '100%',
  minWidth: 0,
  boxSizing: 'border-box'
};
const FieldLabel = ({
  children
}) => /*#__PURE__*/React.createElement("span", {
  style: {
    fontFamily: 'var(--font-comic)',
    fontSize: 18,
    letterSpacing: 'var(--ls-comic)'
  }
}, children);
function Contato() {
  const [sent, setSent] = React.useState(false);
  const [motivo, setMotivo] = React.useState('Patrocínio');
  const [err, setErr] = React.useState('');
  const submit = e => {
    e.preventDefault();
    const em = e.target.email.value;
    if (!/.+@.+\..+/.test(em)) {
      setErr('Ops, confere esse e-mail?');
      return;
    }
    setErr('');
    setSent(true);
  };
  return /*#__PURE__*/React.createElement(Wrap, {
    style: {
      paddingTop: 56,
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))',
      gap: 56,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement(Kicker, null, "CONTATO"), /*#__PURE__*/React.createElement(H, {
    size: 72
  }, "Bora conversar?"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      lineHeight: 1.5,
      maxWidth: 460
    }
  }, "Convite para estreia, proposta de patroc\xEDnio, sugest\xE3o de pe\xE7a ou s\xF3 um oi. Respondo em at\xE9 3 dias \xFAteis."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 12,
      marginTop: 8,
      fontSize: 16
    }
  }, [['mail', 'contato@falandoemcultura.com.br'], ['instagram', '@falandoemcultura']].map(([i, t]) => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(DS.IconButton, {
    label: i,
    variant: "secondary",
    size: 44
  }, /*#__PURE__*/React.createElement(Ico, {
    n: i
  })), t)))), /*#__PURE__*/React.createElement(DS.Card, {
    padding: 32,
    shadow: "lg"
  }, sent ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 18,
      justifyItems: 'center',
      textAlign: 'center',
      padding: '24px 0'
    }
  }, /*#__PURE__*/React.createElement(DS.SpeechBubble, {
    style: {
      width: 300
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-brush)',
      fontSize: 44
    }
  }, "Recebido!")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 16,
      lineHeight: 1.5,
      maxWidth: 340,
      marginTop: 12
    }
  }, "Valeu pela mensagem sobre ", /*#__PURE__*/React.createElement("b", null, motivo.toLowerCase()), ". J\xE1 j\xE1 eu te respondo."), /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary",
    onClick: () => setSent(false)
  }, "Mandar outra")) : /*#__PURE__*/React.createElement("form", {
    onSubmit: submit,
    style: {
      display: 'grid',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(FieldLabel, null, "Sobre o qu\xEA?"), /*#__PURE__*/React.createElement(DS.Tabs, {
    value: motivo,
    onChange: setMotivo,
    items: ['Patrocínio', 'Convite', 'Sugestão', 'Outro'].map(v => ({
      value: v,
      label: v
    }))
  })), /*#__PURE__*/React.createElement(DS.Input, {
    name: "nome",
    label: "Seu nome",
    placeholder: "Como voc\xEA se chama?",
    required: true
  }), /*#__PURE__*/React.createElement(DS.Input, {
    name: "email",
    label: "E-mail",
    placeholder: "voce@email.com",
    error: err || undefined
  }), motivo === 'Patrocínio' && /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'grid',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(FieldLabel, null, "Empresa"), /*#__PURE__*/React.createElement("input", {
    name: "empresa",
    placeholder: "Nome da marca",
    style: fieldBox
  })), /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'grid',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement(FieldLabel, null, "Mensagem"), /*#__PURE__*/React.createElement("textarea", {
    name: "msg",
    rows: 5,
    placeholder: "Conta tudo\u2026",
    style: {
      ...fieldBox,
      resize: 'vertical'
    }
  })), /*#__PURE__*/React.createElement(DS.Button, {
    size: "lg",
    type: "submit",
    icon: /*#__PURE__*/React.createElement(Ico, {
      n: "send",
      s: 20
    })
  }, "Enviar mensagem"))));
}
Object.assign(window, {
  Contato,
  fieldBox,
  FieldLabel
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Contato.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Data.jsx
try { (() => {
const REVIEWS = [{
  id: 'auto',
  img: "1 Tartuffe.jpg",
  title: 'Auto da Compadecida',
  autor: 'Ariano Suassuna',
  cia: 'Cia. Mamulengo Vivo',
  teatro: 'Teatro Municipal',
  genero: 'Comédia',
  nota: 5,
  data: '12 out 2026',
  papel: 'Na plateia',
  resumo: 'João Grilo e Chicó voltam ao palco com um elenco que entende o tempo da piada — e o do silêncio.',
  corpo: ['Tem montagem que a gente assiste e tem montagem que a gente vive. Esta é das segundas. Desde a primeira cena, o elenco puxa a plateia pra dentro do sertão de Taperoá sem pedir licença.', 'O cenário é simples — tecido, madeira, duas escadas — e é justamente por isso que a luz brilha. Cada troca de cena vira uma pequena mágica de feira.', 'Se tem um porém, é o segundo ato, que corre demais no julgamento. Mas quando a Compadecida entra, a sala inteira prende a respiração. Vale cada minuto.'],
  ficha: [['Direção', 'Marta Ribeiro'], ['Elenco', 'Davi Lopes, Iara Nunes, Tião Ramos'], ['Duração', '110 min'], ['Classificação', 'Livre']]
}, {
  id: 'vestido',
  img: "A puerta cerrada de Jean-Paul Sartre Trikiñuela Teatro Universidad de Deusto.jpg",
  title: 'Vestido de Noiva',
  autor: 'Nelson Rodrigues',
  cia: 'Grupo Três Planos',
  teatro: 'Teatro de Arena',
  genero: 'Drama',
  nota: 4,
  data: '28 set 2026',
  papel: 'No elenco',
  resumo: 'Memória, alucinação e realidade em três planos — e eu estive em um deles. Bastidores e impressões.',
  corpo: ['Estar dentro de um Nelson é um exercício de coragem. Conto aqui como foi ensaiar o plano da alucinação.'],
  ficha: [['Direção', 'Caio Mendes'], ['Duração', '95 min'], ['Classificação', '14 anos']]
}, {
  id: 'pagador',
  img: "Kadr ze spektaklu „Człowiek współczesny, czyli Ja”.JPG",
  title: 'O Pagador de Promessas',
  autor: 'Dias Gomes',
  cia: 'Cia. Ladeira',
  teatro: 'Centro Cultural da Praça',
  genero: 'Drama',
  nota: 4,
  data: '15 set 2026',
  papel: 'Na plateia',
  resumo: 'Zé do Burro e sua cruz ganham uma escadaria de verdade no palco. Uma montagem que pesa — no bom sentido.',
  corpo: ['Uma montagem que pesa — no bom sentido.'],
  ficha: [['Direção', 'Lúcia Prado'], ['Duração', '120 min']]
}, {
  id: 'blacktie',
  img: "Ainecur by LaFamilia at Escenarios del Mundo (19th Ed) - Purple stage.jpg",
  title: 'Eles Não Usam Black-Tie',
  autor: 'Gianfrancesco Guarnieri',
  cia: 'Coletivo Operário',
  teatro: 'Teatro Oficina Popular',
  genero: 'Drama',
  nota: 3,
  data: '02 set 2026',
  papel: 'Na plateia',
  resumo: 'Greve, família e escolha. Atualíssimo, mas a direção podia confiar mais no texto.',
  corpo: ['Atualíssimo.'],
  ficha: [['Direção', 'Rafa Telles']]
}, {
  id: 'improviso',
  img: "View of a performance on stage from the wings.jpg",
  title: 'Noite de Improviso',
  autor: 'Criação coletiva',
  cia: 'Trupe Sem Roteiro',
  teatro: 'Bar do Teatro',
  genero: 'Comédia',
  nota: 5,
  data: '20 ago 2026',
  papel: 'No elenco',
  resumo: 'Subi no palco sem saber o que ia acontecer. A plateia também não sabia. Deu certo.',
  corpo: ['Deu certo.'],
  ficha: [['Duração', '70 min']]
}, {
  id: 'infantil',
  img: "Adalbert Klingler Kasperlitheater.jpg",
  title: 'O Menino Maluquinho',
  autor: 'Ziraldo (adapt.)',
  cia: 'Cia. Panela de Pressão',
  teatro: 'Teatro Municipal',
  genero: 'Infantil',
  nota: 4,
  data: '10 ago 2026',
  papel: 'Na plateia',
  resumo: 'A panela na cabeça continua funcionando. Levei sobrinhos de 6 e 9 anos — os dois aprovaram.',
  corpo: ['Aprovado pelos sobrinhos.'],
  ficha: [['Classificação', 'Livre']]
}];
const commons = (f, w = 1200) => 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(f.replace(/ /g, '_')) + '?width=' + w;
const commonsPage = f => 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(f.replace(/ /g, '_'));
const HERO_IMG = 'Vista do palco para o interior do Teatro Santa Isabel na praça da Republica no Recife.jpg';
const PALCO_IMG = 'Palco Teatro Regio Parma.jpg';
const EVENTOS = [{
  d: '24',
  m: 'OUT',
  dia: 'sáb',
  hora: '20h',
  t: 'Auto da Compadecida — última sessão',
  l: 'Teatro Municipal',
  tipo: 'Teatro',
  preco: 'R$ 40',
  eu: false
}, {
  d: '26',
  m: 'OUT',
  dia: 'seg',
  hora: '19h',
  t: 'Bate-papo: como se escreve uma review',
  l: 'Biblioteca Central',
  tipo: 'Encontro',
  preco: 'Grátis',
  eu: true
}, {
  d: '31',
  m: 'OUT',
  dia: 'sex',
  hora: '21h',
  t: 'Noite de Improviso #8',
  l: 'Bar do Teatro',
  tipo: 'Teatro',
  preco: 'R$ 25',
  eu: true
}, {
  d: '07',
  m: 'NOV',
  dia: 'sáb',
  hora: '16h',
  t: 'Oficina de leitura dramática',
  l: 'Centro Cultural da Praça',
  tipo: 'Oficina',
  preco: 'R$ 60',
  eu: true
}, {
  d: '14',
  m: 'NOV',
  dia: 'sáb',
  hora: '20h',
  t: 'Vestido de Noiva — temporada de retorno',
  l: 'Teatro de Arena',
  tipo: 'Teatro',
  preco: 'R$ 50',
  eu: true
}, {
  d: '22',
  m: 'NOV',
  dia: 'dom',
  hora: '11h',
  t: 'Sarau na praça',
  l: 'Praça Central',
  tipo: 'Encontro',
  preco: 'Grátis',
  eu: false
}];
const COTAS = [{
  n: 'Plateia',
  v: 'R$ 300',
  per: '/mês',
  tone: 'paper',
  itens: ['Logo na página de apoiadores', '1 menção mensal nos stories', 'Newsletter de agradecimento']
}, {
  n: 'Camarote',
  v: 'R$ 900',
  per: '/mês',
  tone: 'yellow',
  dest: true,
  itens: ['Tudo da Plateia', 'Logo no rodapé do site', '1 post dedicado por mês', 'Ingressos para estreias']
}, {
  n: 'Protagonista',
  v: 'Sob consulta',
  per: '',
  tone: 'magenta',
  itens: ['Tudo do Camarote', 'Naming de série de reviews', 'Presença em eventos ao vivo', 'Conteúdo co-criado']
}];
const APOIADORES = {
  patrocinio: ['Livraria Página Viva', 'Café Coxia', 'Gráfica Ponto Final'],
  apoio: ['Teatro Municipal', 'Centro Cultural da Praça', 'Cia. Mamulengo Vivo', 'Rádio Comunitária 98,1', 'Escola de Artes Cênicas', 'Bar do Teatro']
};
Object.assign(window, {
  commons,
  commonsPage,
  HERO_IMG,
  PALCO_IMG,
  REVIEWS,
  EVENTOS,
  COTAS,
  APOIADORES
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Data.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Home.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function ReviewCard({
  r,
  go
}) {
  return /*#__PURE__*/React.createElement(DS.Card, {
    interactive: true,
    padding: 0,
    onClick: () => go('review', r.id),
    style: {
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement(Photo, {
    label: 'foto — ' + r.title,
    src: r.img,
    w: 700,
    tone: r.papel === 'No elenco' ? 'yellow' : 'magenta'
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '18px 20px 22px',
      display: 'grid',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(DS.Tag, {
    tone: "ink"
  }, r.genero), r.papel === 'No elenco' && /*#__PURE__*/React.createElement(DS.Tag, {
    tone: "magenta",
    tilt: -2
  }, "No elenco")), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-comic)',
      fontSize: 30,
      letterSpacing: 'var(--ls-comic)',
      lineHeight: 1
    }
  }, r.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: 'var(--fc-ink-2)'
    }
  }, r.cia, " \xB7 ", r.teatro), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 15,
      lineHeight: 1.5
    }
  }, r.resumo), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginTop: 4
    }
  }, /*#__PURE__*/React.createElement(Aplausos, {
    n: r.nota
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: 'var(--fc-ink-3)'
    }
  }, r.data))));
}
function EventRow({
  e,
  compact
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 20,
      padding: '16px 0',
      borderBottom: 'var(--stroke-thin) solid var(--fc-ink)',
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 72,
      textAlign: 'center',
      fontFamily: 'var(--font-comic)',
      lineHeight: .9,
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 44
    }
  }, e.d), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 18,
      letterSpacing: 'var(--ls-label)'
    }
  }, e.m)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '1 1 240px',
      display: 'grid',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-comic)',
      fontSize: 26,
      letterSpacing: 'var(--ls-comic)',
      lineHeight: 1.05
    }
  }, e.t), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 14,
      color: 'var(--fc-ink-2)',
      display: 'flex',
      gap: 14,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      gap: 5,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    n: "clock",
    s: 14
  }), e.dia, ", ", e.hora), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      gap: 5,
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    n: "map-pin",
    s: 14
  }), e.l))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      alignItems: 'center',
      flexWrap: 'wrap'
    }
  }, e.eu && /*#__PURE__*/React.createElement(DS.Tag, {
    tone: "magenta"
  }, "Eu estarei l\xE1"), /*#__PURE__*/React.createElement(DS.Tag, {
    tone: e.preco === 'Grátis' ? 'yellow' : 'paper'
  }, e.preco), !compact && /*#__PURE__*/React.createElement(DS.Button, {
    size: "sm",
    variant: "secondary"
  }, "Quero ir")));
}
const INK_FADE = 'linear-gradient(90deg,rgba(14,14,14,.94) 0%,rgba(14,14,14,.82) 42%,rgba(14,14,14,.25) 75%,rgba(14,14,14,0) 100%)';
function HeroSlide({
  kicker,
  title,
  text,
  actions,
  img,
  bust,
  active
}) {
  return /*#__PURE__*/React.createElement("div", {
    "aria-hidden": !active,
    style: {
      position: 'relative',
      gridArea: '1 / 1',
      minHeight: 'clamp(500px,66vh,640px)',
      display: 'flex',
      opacity: active ? 1 : 0,
      visibility: active ? 'visible' : 'hidden',
      transition: 'opacity 600ms var(--ease-out),visibility 600ms',
      transition: 'opacity 600ms var(--ease-out)',
      pointerEvents: active ? 'auto' : 'none',
      background: 'var(--fc-ink)'
    }
  }, img && /*#__PURE__*/React.createElement("img", {
    src: commons(img, 1800),
    alt: "",
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      transform: active ? 'scale(1.04)' : 'scale(1)',
      transition: 'transform 7s linear'
    }
  }), img && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: INK_FADE
    }
  }), bust && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(DS.Halftone, {
    color: "var(--fc-magenta)",
    size: 16,
    fade: "right",
    style: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      right: 0,
      width: '50%',
      opacity: .7
    }
  }), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/bust-falando-em-cultura.png",
    alt: "",
    style: {
      position: 'absolute',
      right: 'max(2vw,16px)',
      bottom: 0,
      height: '88%',
      maxWidth: '42%',
      opacity: .95,
      objectFit: 'contain',
      objectPosition: 'bottom right',
      transform: active ? 'translateY(0) rotate(-2deg)' : 'translateY(20px)',
      transition: 'transform 600ms var(--ease-pop)'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      padding: 'clamp(56px,8vh,88px) 0 clamp(120px,15vh,144px)'
    }
  }, /*#__PURE__*/React.createElement(Wrap, {
    style: {
      width: '100%'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 20,
      justifyItems: 'start',
      maxWidth: bust ? 'min(560px,100%)' : 600,
      color: 'var(--fc-paper)',
      transform: active ? 'none' : 'translateY(12px)',
      transition: 'transform 600ms var(--ease-out)'
    }
  }, /*#__PURE__*/React.createElement(DS.Tag, {
    tone: "yellow"
  }, kicker), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-brush)',
      fontSize: 'clamp(38px,4.6vw,66px)',
      lineHeight: .95,
      transform: 'rotate(-2deg)',
      transformOrigin: 'left',
      color: 'var(--fc-paper)',
      textWrap: 'balance'
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 'clamp(16px,1.6vw,19px)',
      lineHeight: 1.5,
      maxWidth: 500
    }
  }, text), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 14,
      flexWrap: 'wrap'
    }
  }, actions)))));
}
function HeroCarousel({
  go,
  reviews
}) {
  const r = reviews[0];
  const e = EVENTOS[0];
  const slides = [{
    bust: true,
    kicker: 'Teatro · reviews · agenda',
    title: 'Teatro contado por quem estava lá.',
    text: 'Às vezes na plateia, às vezes no palco. Aqui a gente conta o que viu, o que sentiu e o que vem por aí.',
    actions: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(DS.Button, {
      size: "lg",
      onClick: () => go('reviews')
    }, "Ler as reviews"), /*#__PURE__*/React.createElement(DS.Button, {
      size: "lg",
      variant: "secondary",
      onClick: () => go('agenda')
    }, "Ver agenda"))
  }, {
    img: r.img,
    kicker: 'Review da semana',
    title: r.title,
    text: r.resumo,
    actions: /*#__PURE__*/React.createElement(DS.Button, {
      size: "lg",
      onClick: () => go('review', r.id)
    }, "Ler review")
  }, {
    img: HERO_IMG,
    kicker: e.d + ' ' + e.m + ' · ' + e.hora,
    title: e.t,
    text: e.l + ' · ' + e.preco + '. Bora junto?',
    actions: /*#__PURE__*/React.createElement(DS.Button, {
      size: "lg",
      variant: "secondary",
      onClick: () => go('agenda')
    }, "Ver programa\xE7\xE3o")
  }, {
    img: PALCO_IMG,
    kicker: 'Patrocínio',
    title: 'Sua marca na primeira fila.',
    text: 'Apoie a crítica independente de teatro e apareça para um público que ama cultura.',
    actions: /*#__PURE__*/React.createElement(DS.Button, {
      size: "lg",
      onClick: () => go('apoie')
    }, "Ver cotas")
  }];
  const [i, setI] = React.useState(0);
  const [paused, setPaused] = React.useState(false);
  React.useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((i + 1) % slides.length), 6000);
    return () => clearTimeout(t);
  }, [i, paused]);
  return /*#__PURE__*/React.createElement("section", {
    "aria-roledescription": "carrossel",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    style: {
      position: 'relative',
      display: 'grid',
      overflow: 'hidden',
      background: 'var(--fc-ink)',
      borderBottom: 'var(--stroke) solid var(--fc-ink)'
    }
  }, slides.map((s, k) => /*#__PURE__*/React.createElement(HeroSlide, _extends({
    key: k
  }, s, {
    active: k === i
  }))), /*#__PURE__*/React.createElement(Wrap, {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      bottom: 'clamp(32px,4vh,44px)',
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      zIndex: 2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10
    }
  }, slides.map((_, k) => /*#__PURE__*/React.createElement("button", {
    key: k,
    "aria-label": 'Slide ' + (k + 1),
    onClick: () => setI(k),
    style: {
      height: 14,
      width: k === i ? 44 : 14,
      borderRadius: 999,
      border: 'var(--stroke-thin) solid var(--fc-paper)',
      background: k === i ? 'var(--fc-yellow)' : 'transparent',
      cursor: 'pointer',
      padding: 0,
      transition: 'width var(--dur) var(--ease-pop)'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 'auto',
      display: 'flex',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(DS.IconButton, {
    label: "Anterior",
    onClick: () => setI((i - 1 + slides.length) % slides.length)
  }, /*#__PURE__*/React.createElement(Ico, {
    n: "arrow-left"
  })), /*#__PURE__*/React.createElement(DS.IconButton, {
    label: "Pr\xF3ximo",
    variant: "secondary",
    onClick: () => setI((i + 1) % slides.length)
  }, /*#__PURE__*/React.createElement(Ico, {
    n: "arrow-right"
  })))));
}
function EventCard({
  e,
  go
}) {
  return /*#__PURE__*/React.createElement("article", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--fc-paper)',
      border: 'var(--stroke) solid var(--fc-ink)',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-pop)',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'stretch',
      borderBottom: 'var(--stroke) solid var(--fc-ink)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--fc-yellow)',
      borderRight: 'var(--stroke) solid var(--fc-ink)',
      padding: '14px 18px',
      textAlign: 'center',
      fontFamily: 'var(--font-comic)',
      lineHeight: .9,
      minWidth: 92
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 52
    }
  }, e.d), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 20,
      letterSpacing: 'var(--ls-label)'
    }
  }, e.m)), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      padding: '14px 18px',
      display: 'grid',
      alignContent: 'center',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-comic)',
      fontSize: 20,
      letterSpacing: 'var(--ls-label)',
      textTransform: 'uppercase'
    }
  }, e.dia, " \xB7 ", e.hora), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(DS.Tag, {
    tone: "ink"
  }, e.tipo), e.eu && /*#__PURE__*/React.createElement(DS.Tag, {
    tone: "magenta"
  }, "Eu estarei l\xE1")))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '20px 20px 0',
      display: 'grid',
      gap: 10,
      flex: 1,
      alignContent: 'start'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-comic)',
      fontSize: 26,
      letterSpacing: 'var(--ls-comic)',
      lineHeight: 1.05,
      textWrap: 'balance'
    }
  }, e.t), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6,
      alignItems: 'center',
      fontSize: 15,
      color: 'var(--fc-ink-2)'
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    n: "map-pin",
    s: 16
  }), e.l)), /*#__PURE__*/React.createElement("div", {
    style: {
      margin: '18px 20px 0',
      padding: '14px 0 18px',
      borderTop: 'var(--stroke-thin) solid var(--fc-line-soft)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-body)',
      fontWeight: 800,
      fontSize: 18
    }
  }, e.preco), /*#__PURE__*/React.createElement(DS.Button, {
    size: "sm",
    variant: "secondary",
    onClick: () => go('agenda')
  }, "Quero ir")));
}
function Home({
  go,
  reviews
}) {
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(HeroCarousel, {
    go: go,
    reviews: reviews
  }), /*#__PURE__*/React.createElement(Wrap, {
    style: {
      paddingTop: 72
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'end',
      gap: 16,
      flexWrap: 'wrap',
      marginBottom: 32
    }
  }, /*#__PURE__*/React.createElement(H, null, "\xDAltimas reviews"), /*#__PURE__*/React.createElement(DS.Button, {
    variant: "ghost",
    onClick: () => go('reviews')
  }, "Todas as reviews \u2192")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))',
      gap: 28
    }
  }, reviews.slice(0, 3).map(r => /*#__PURE__*/React.createElement(ReviewCard, {
    key: r.id,
    r: r,
    go: go
  })))), /*#__PURE__*/React.createElement(Wrap, {
    style: {
      paddingTop: 88
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'end',
      gap: 16,
      flexWrap: 'wrap',
      marginBottom: 32
    }
  }, /*#__PURE__*/React.createElement(H, null, "Pr\xF3ximos eventos"), /*#__PURE__*/React.createElement(DS.Button, {
    variant: "ghost",
    onClick: () => go('agenda')
  }, "Agenda completa \u2192")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,300px),1fr))',
      gap: 28
    }
  }, EVENTOS.slice(0, 3).map((e, i) => /*#__PURE__*/React.createElement(EventCard, {
    key: i,
    e: e,
    go: go
  })))), /*#__PURE__*/React.createElement(Wrap, {
    style: {
      paddingTop: 88
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: 'var(--fc-ink)',
      color: 'var(--fc-paper)',
      border: 'var(--stroke) solid var(--fc-ink)',
      borderRadius: 'var(--radius-md)',
      boxShadow: 'var(--shadow-pop-hot)',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,320px),1fr))',
      alignItems: 'center',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 'clamp(28px,5vw,56px)',
      display: 'grid',
      gap: 18,
      justifyItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(DS.Tag, {
    tone: "yellow"
  }, "Patroc\xEDnio"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-brush)',
      fontSize: 'clamp(36px,4.4vw,56px)',
      lineHeight: .95,
      transform: 'rotate(-2deg)',
      transformOrigin: 'left',
      color: 'var(--fc-yellow)'
    }
  }, "Sua marca na primeira fila."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 17,
      lineHeight: 1.55,
      maxWidth: 460,
      color: 'var(--fc-paper)'
    }
  }, "Apoie a cr\xEDtica independente de teatro e apare\xE7a para um p\xFAblico que ama cultura."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(DS.Button, {
    variant: "secondary",
    onClick: () => go('apoie')
  }, "Ver cotas"), /*#__PURE__*/React.createElement(DS.Button, {
    variant: "ghost",
    onClick: () => go('contato'),
    style: {
      color: 'var(--fc-paper)'
    }
  }, "Falar com a gente \u2192"))), /*#__PURE__*/React.createElement("div", {
    style: {
      alignSelf: 'stretch',
      minHeight: 260,
      position: 'relative',
      borderLeft: 'var(--stroke) solid var(--fc-ink)'
    }
  }, /*#__PURE__*/React.createElement(Photo, {
    label: "palco",
    src: PALCO_IMG,
    w: 1000,
    ratio: "auto",
    style: {
      position: 'absolute',
      inset: 0,
      borderBottom: 0
    }
  })))), /*#__PURE__*/React.createElement(Wrap, {
    style: {
      paddingTop: 88
    }
  }, /*#__PURE__*/React.createElement(SupportersStrip, {
    go: go
  })));
}
Object.assign(window, {
  EventCard,
  HeroCarousel,
  ReviewCard,
  EventRow,
  Home
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Home.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Reviews.jsx
try { (() => {
const LIKES = {
  auto: 3,
  vestido: 2,
  pagador: 3,
  blacktie: 2,
  improviso: 5,
  infantil: 2
};
function ReviewTile({
  r,
  go
}) {
  const [liked, setLiked] = React.useState(false);
  const [h, setH] = React.useState(false);
  const n = (LIKES[r.id] || 0) + (liked ? 1 : 0);
  return /*#__PURE__*/React.createElement("article", {
    onClick: () => go('review', r.id),
    onMouseEnter: () => setH(true),
    onMouseLeave: () => setH(false),
    style: {
      cursor: 'pointer',
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--fc-paper)',
      border: 'var(--stroke) solid var(--fc-ink)',
      borderRadius: 'var(--radius-md)',
      overflow: 'hidden',
      boxShadow: h ? 'var(--shadow-pop-lg)' : 'var(--shadow-pop)',
      transform: h ? 'translate(-2px,-2px)' : 'none',
      transition: 'box-shadow var(--dur) var(--ease-out),transform var(--dur) var(--ease-out)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement(Photo, {
    label: 'foto — ' + r.title,
    src: r.img,
    w: 700,
    ratio: "16 / 9",
    tone: r.papel === 'No elenco' ? 'yellow' : 'magenta'
  }), r.papel === 'No elenco' && /*#__PURE__*/React.createElement(DS.Tag, {
    tone: "magenta",
    tilt: -3,
    style: {
      position: 'absolute',
      top: 12,
      left: 12
    }
  }, "No elenco")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '24px 22px 0',
      display: 'grid',
      gap: 12,
      textAlign: 'center',
      flex: 1,
      alignContent: 'start'
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: 'var(--font-comic)',
      fontSize: 28,
      letterSpacing: 'var(--ls-comic)',
      lineHeight: 1.05,
      color: h ? 'var(--fc-magenta-deep)' : 'var(--fc-ink)',
      transition: 'color var(--dur-fast)',
      textWrap: 'balance'
    }
  }, r.title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 15,
      lineHeight: 1.5,
      color: 'var(--fc-ink-2)',
      display: '-webkit-box',
      WebkitLineClamp: 2,
      WebkitBoxOrient: 'vertical',
      overflow: 'hidden'
    }
  }, r.resumo)), /*#__PURE__*/React.createElement("div", {
    style: {
      margin: '20px 22px 0',
      padding: '12px 0 16px',
      borderTop: 'var(--stroke-thin) solid var(--fc-line-soft)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: e => {
      e.stopPropagation();
      setLiked(!liked);
    },
    "aria-label": "Curtir",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      background: 'none',
      border: 0,
      padding: 0,
      cursor: 'pointer',
      fontFamily: 'var(--font-body)',
      fontWeight: 700,
      fontSize: 14,
      color: 'var(--fc-ink)'
    }
  }, n, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      color: liked ? 'var(--fc-magenta)' : 'var(--fc-red)'
    }
  }, /*#__PURE__*/React.createElement(Ico, {
    n: "heart",
    s: 18
  }))), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12,
      color: 'var(--fc-ink-3)'
    }
  }, r.data)));
}
function ReviewsList({
  go,
  reviews
}) {
  const [g, setG] = React.useState('todas');
  const [p, setP] = React.useState('todos');
  const list = reviews.filter(r => (g === 'todas' || r.genero === g) && (p === 'todos' || p === 'elenco' === (r.papel === 'No elenco')));
  return /*#__PURE__*/React.createElement(Wrap, {
    style: {
      paddingTop: 56
    }
  }, /*#__PURE__*/React.createElement(Kicker, null, "REVIEWS"), /*#__PURE__*/React.createElement(H, {
    size: 72,
    style: {
      margin: '10px 0 16px'
    }
  }, "O que eu vi (e vivi) no palco"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 18,
      lineHeight: 1.5,
      maxWidth: 620,
      marginBottom: 28
    }
  }, "Cada pe\xE7a ganha de 1 a 5 aplausos. Quando estive no elenco, eu aviso \u2014 e conto os bastidores."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 16,
      flexWrap: 'wrap',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 32,
      paddingBottom: 20,
      borderBottom: 'var(--stroke-thin) solid var(--fc-ink)'
    }
  }, /*#__PURE__*/React.createElement(DS.Tabs, {
    value: g,
    onChange: setG,
    items: [{
      value: 'todas',
      label: 'Todas'
    }, {
      value: 'Drama',
      label: 'Drama'
    }, {
      value: 'Comédia',
      label: 'Comédia'
    }, {
      value: 'Infantil',
      label: 'Infantil'
    }]
  }), /*#__PURE__*/React.createElement(DS.Tabs, {
    value: p,
    onChange: setP,
    items: [{
      value: 'todos',
      label: 'Todas'
    }, {
      value: 'plateia',
      label: 'Na plateia'
    }, {
      value: 'elenco',
      label: 'No elenco'
    }]
  })), list.length ? /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fill,minmax(min(100%,300px),1fr))',
      gap: 32
    }
  }, list.map(r => /*#__PURE__*/React.createElement(ReviewTile, {
    key: r.id,
    r: r,
    go: go
  }))) : /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 48,
      textAlign: 'center',
      fontFamily: 'var(--font-comic)',
      fontSize: 28
    }
  }, "Nenhuma review por aqui ainda."));
}
function ReviewDetail({
  go,
  reviews,
  id
}) {
  const r = reviews.find(x => x.id === id) || reviews[0];
  const idx = reviews.indexOf(r);
  const next = reviews[(idx + 1) % reviews.length];
  return /*#__PURE__*/React.createElement("article", null, /*#__PURE__*/React.createElement("section", {
    style: {
      background: r.papel === 'No elenco' ? 'var(--fc-yellow)' : 'var(--fc-magenta)',
      borderBottom: 'var(--stroke) solid var(--fc-ink)'
    }
  }, /*#__PURE__*/React.createElement(Wrap, {
    style: {
      padding: '40px clamp(16px,4vw,40px) 56px',
      display: 'grid',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("a", {
    onClick: () => go('reviews'),
    style: {
      cursor: 'pointer',
      fontFamily: 'var(--font-comic)',
      fontSize: 18,
      letterSpacing: 'var(--ls-comic)',
      textDecoration: 'none'
    }
  }, "\u2190 TODAS AS REVIEWS"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(DS.Tag, {
    tone: "ink"
  }, r.genero), /*#__PURE__*/React.createElement(DS.Tag, {
    tone: "paper",
    tilt: -2
  }, r.papel)), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: 'var(--font-brush)',
      fontSize: 'clamp(48px,8vw,104px)',
      lineHeight: .92,
      transform: 'rotate(-2deg)',
      transformOrigin: 'left',
      maxWidth: 900
    }
  }, r.title), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 24,
      alignItems: 'center',
      flexWrap: 'wrap',
      fontSize: 16
    }
  }, /*#__PURE__*/React.createElement("span", null, "de ", /*#__PURE__*/React.createElement("b", null, r.autor)), /*#__PURE__*/React.createElement("span", null, r.cia), /*#__PURE__*/React.createElement("span", null, r.teatro), /*#__PURE__*/React.createElement("span", null, r.data)))), /*#__PURE__*/React.createElement(Wrap, {
    style: {
      paddingTop: 48,
      display: 'flex',
      flexWrap: 'wrap',
      gap: 48,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: '2 1 520px',
      minWidth: 0,
      display: 'grid',
      gap: 28
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      border: 'var(--stroke) solid var(--fc-ink)',
      borderRadius: 'var(--radius-md)',
      overflow: 'hidden',
      boxShadow: 'var(--shadow-pop)'
    }
  }, /*#__PURE__*/React.createElement(Photo, {
    label: 'foto de cena — ' + r.title,
    src: r.img,
    w: 1400,
    tone: r.papel === 'No elenco' ? 'yellow' : 'magenta',
    ratio: "16 / 9",
    style: {
      borderBottom: 0
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: -16
    }
  }, /*#__PURE__*/React.createElement(Credit, {
    src: r.img
  })), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: 'var(--font-body)',
      fontWeight: 800,
      fontSize: 24,
      lineHeight: 1.3
    }
  }, r.resumo), r.corpo.map((t, i) => /*#__PURE__*/React.createElement("p", {
    key: i,
    style: {
      fontSize: 18,
      lineHeight: 1.65
    }
  }, t))), /*#__PURE__*/React.createElement("aside", {
    style: {
      flex: '1 1 280px',
      display: 'grid',
      gap: 24,
      position: 'sticky',
      top: 100
    }
  }, /*#__PURE__*/React.createElement(DS.Card, {
    tone: "yellow",
    padding: 24,
    style: {
      display: 'grid',
      gap: 12,
      justifyItems: 'start'
    }
  }, /*#__PURE__*/React.createElement(Kicker, {
    color: "var(--fc-ink)"
  }, "VEREDITO"), /*#__PURE__*/React.createElement(Aplausos, {
    n: r.nota,
    size: 28
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-comic)',
      fontSize: 28,
      letterSpacing: 'var(--ls-comic)'
    }
  }, ['', 'Passa', 'Dá pra ver', 'Vale o ingresso', 'Imperdível', 'Aplauso de pé'][r.nota])), /*#__PURE__*/React.createElement(DS.Card, {
    padding: 24
  }, /*#__PURE__*/React.createElement(Kicker, null, "FICHA T\xC9CNICA"), /*#__PURE__*/React.createElement("dl", {
    style: {
      margin: '12px 0 0',
      display: 'grid',
      gap: 10
    }
  }, r.ficha.map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    key: k
  }, /*#__PURE__*/React.createElement("dt", {
    style: {
      fontSize: 12,
      fontWeight: 700,
      textTransform: 'uppercase',
      letterSpacing: '.06em',
      color: 'var(--fc-ink-3)'
    }
  }, k), /*#__PURE__*/React.createElement("dd", {
    style: {
      margin: 0,
      fontSize: 16
    }
  }, v))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10
    }
  }, ['share-2', 'heart', 'link'].map(i => /*#__PURE__*/React.createElement(DS.IconButton, {
    key: i,
    label: i
  }, /*#__PURE__*/React.createElement(Ico, {
    n: i
  })))))), /*#__PURE__*/React.createElement(Wrap, {
    style: {
      paddingTop: 64
    }
  }, /*#__PURE__*/React.createElement(DS.Card, {
    interactive: true,
    tone: "ink",
    padding: 28,
    onClick: () => go('review', next.id),
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 16,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Kicker, {
    color: "var(--fc-yellow)"
  }, "PR\xD3XIMA REVIEW"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-comic)',
      fontSize: 34,
      letterSpacing: 'var(--ls-comic)',
      marginTop: 6
    }
  }, next.title)), /*#__PURE__*/React.createElement(Ico, {
    n: "arrow-right",
    s: 32
  }))));
}
Object.assign(window, {
  ReviewTile,
  ReviewsList,
  ReviewDetail
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Reviews.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Shell.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const DS = window.FalandoEmCulturaDesignSystem_6f7dae;
function Ico({
  n,
  s = 20
}) {
  const r = React.useRef();
  React.useEffect(() => {
    r.current.innerHTML = '<i data-lucide="' + n + '"></i>';
    window.lucide && lucide.createIcons({
      attrs: {
        'stroke-width': 2.5,
        width: s,
        height: s
      }
    });
  }, [n, s]);
  return /*#__PURE__*/React.createElement("span", {
    ref: r,
    style: {
      display: 'inline-flex'
    }
  });
}
const Wrap = ({
  children,
  style
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    maxWidth: 1200,
    margin: '0 auto',
    padding: '0 clamp(16px,4vw,40px)',
    ...style
  }
}, children);
const Kicker = ({
  children,
  color
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    fontFamily: 'var(--font-comic)',
    fontSize: 18,
    letterSpacing: 'var(--ls-label)',
    color: color || 'var(--fc-magenta-deep)'
  }
}, children);
const H = ({
  children,
  size = 56,
  tilt = -2,
  style
}) => /*#__PURE__*/React.createElement("h2", {
  style: {
    fontFamily: 'var(--font-brush)',
    fontSize: `clamp(36px,6vw,${size}px)`,
    lineHeight: .95,
    transform: `rotate(${tilt}deg)`,
    transformOrigin: 'left',
    ...style
  }
}, children);
function Photo({
  label = 'foto da peça',
  tone = 'magenta',
  ratio = '4 / 3',
  src,
  w = 900,
  style
}) {
  const bg = tone === 'magenta' ? 'var(--fc-magenta-tint)' : tone === 'yellow' ? 'var(--fc-yellow-tint)' : 'var(--fc-paper-2)';
  const [ok, setOk] = React.useState(true);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: ratio,
      background: bg,
      position: 'relative',
      overflow: 'hidden',
      borderBottom: 'var(--stroke) solid var(--fc-ink)',
      ...style
    }
  }, src && ok ? /*#__PURE__*/React.createElement("img", {
    src: commons(src, w),
    alt: label,
    loading: "lazy",
    onError: () => setOk(false),
    style: {
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block'
    }
  }) : /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 12,
      bottom: 10,
      fontFamily: 'ui-monospace,monospace',
      fontSize: 11,
      color: 'var(--fc-ink-2)'
    }
  }, "[ ", label, " ]"), /*#__PURE__*/React.createElement(DS.Halftone, {
    size: 10,
    fade: "radial",
    color: tone === 'magenta' ? 'var(--fc-magenta)' : 'var(--fc-yellow)',
    style: {
      position: 'absolute',
      right: '-20%',
      bottom: '-30%',
      width: '60%',
      height: '70%',
      opacity: src && ok ? .85 : 1
    }
  }));
}
const Credit = ({
  src
}) => src ? /*#__PURE__*/React.createElement("a", {
  href: commonsPage(src),
  target: "_blank",
  rel: "noopener",
  style: {
    fontSize: 12,
    color: 'var(--fc-ink-3)'
  }
}, "Foto: Wikimedia Commons") : null;
function Aplausos({
  n,
  size = 18
}) {
  return /*#__PURE__*/React.createElement("div", {
    title: n + ' de 5',
    style: {
      display: 'flex',
      gap: 3
    }
  }, [1, 2, 3, 4, 5].map(i => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      width: size,
      height: size,
      borderRadius: '50%',
      border: '2px solid var(--fc-ink)',
      background: i <= n ? 'var(--fc-magenta)' : 'transparent'
    }
  })));
}
const NAV = [['home', 'Início'], ['reviews', 'Reviews'], ['agenda', 'Agenda'], ['apoie', 'Patrocínio'], ['apoiadores', 'Apoiadores'], ['contato', 'Contato']];
function Header({
  page,
  go
}) {
  const [open, setOpen] = React.useState(false);
  const [w, setW] = React.useState(window.innerWidth);
  React.useEffect(() => {
    const f = () => setW(window.innerWidth);
    window.addEventListener('resize', f);
    return () => window.removeEventListener('resize', f);
  }, []);
  const compact = w < 1080;
  const nav = (k, l) => {
    const on = page === k || k === 'reviews' && page === 'review';
    return /*#__PURE__*/React.createElement("a", {
      key: k,
      onClick: () => {
        setOpen(false);
        go(k);
      },
      style: {
        cursor: 'pointer',
        fontFamily: 'var(--font-comic)',
        fontSize: compact ? 26 : 19,
        letterSpacing: 'var(--ls-comic)',
        padding: compact ? '10px 16px' : '6px 11px',
        borderRadius: 999,
        textDecoration: 'none',
        whiteSpace: 'nowrap',
        background: on ? 'var(--fc-yellow)' : 'transparent',
        border: on ? 'var(--stroke-thin) solid var(--fc-ink)' : 'var(--stroke-thin) solid transparent'
      }
    }, l);
  };
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 20,
      background: 'var(--fc-paper)',
      borderBottom: 'var(--stroke) solid var(--fc-ink)'
    }
  }, /*#__PURE__*/React.createElement(Wrap, {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 16,
      height: 76
    }
  }, /*#__PURE__*/React.createElement("a", {
    onClick: () => go('home'),
    style: {
      cursor: 'pointer',
      display: 'flex',
      textDecoration: 'none',
      flex: 'none'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/bust-falando-em-cultura.png",
    alt: "Falando em Cultura",
    style: {
      height: 60,
      width: 'auto',
      display: 'block'
    }
  })), !compact && /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 2,
      marginLeft: 'auto'
    }
  }, NAV.map(([k, l]) => nav(k, l))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: compact ? 'auto' : 0,
      display: 'flex',
      gap: 10,
      alignItems: 'center',
      flex: 'none'
    }
  }, compact && /*#__PURE__*/React.createElement(DS.IconButton, {
    label: open ? 'Fechar menu' : 'Abrir menu',
    variant: open ? 'secondary' : 'paper',
    onClick: () => setOpen(!open)
  }, /*#__PURE__*/React.createElement(Ico, {
    n: open ? 'x' : 'menu'
  })))), compact && open && /*#__PURE__*/React.createElement("nav", {
    style: {
      borderTop: 'var(--stroke) solid var(--fc-ink)',
      background: 'var(--fc-paper)'
    }
  }, /*#__PURE__*/React.createElement(Wrap, {
    style: {
      display: 'grid',
      gap: 4,
      padding: '16px clamp(16px,4vw,40px) 20px',
      justifyItems: 'start'
    }
  }, NAV.map(([k, l]) => nav(k, l)))));
}
function Footer({
  go
}) {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--fc-ink)',
      color: 'var(--fc-paper)',
      marginTop: 96,
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 8,
      background: 'var(--fc-magenta)',
      borderBottom: 'var(--stroke) solid var(--fc-ink)'
    }
  }), /*#__PURE__*/React.createElement(Wrap, {
    style: {
      position: 'relative',
      padding: '56px clamp(16px,4vw,40px) 32px',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))',
      gap: 32
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-brush)',
      fontSize: 40,
      color: 'var(--fc-yellow)',
      transform: 'rotate(-3deg)',
      transformOrigin: 'left'
    }
  }, "Falando em Cultura"), /*#__PURE__*/React.createElement("p", {
    style: {
      marginTop: 12,
      fontSize: 15,
      lineHeight: 1.5,
      maxWidth: 280,
      color: 'var(--fc-paper)'
    }
  }, "Teatro de perto, contado por quem esteve l\xE1 \u2014 na plateia ou no palco.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 8,
      alignContent: 'start'
    }
  }, /*#__PURE__*/React.createElement(Kicker, {
    color: "var(--fc-yellow)"
  }, "NAVEGUE"), NAV.map(([k, l]) => /*#__PURE__*/React.createElement("a", {
    key: k,
    onClick: () => go(k),
    style: {
      cursor: 'pointer',
      color: '#fff',
      textDecoration: 'none',
      fontSize: 15
    }
  }, l))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 10,
      alignContent: 'start'
    }
  }, /*#__PURE__*/React.createElement(Kicker, {
    color: "var(--fc-yellow)"
  }, "SIGA"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10
    }
  }, ['instagram', 'youtube', 'mail'].map(i => /*#__PURE__*/React.createElement(DS.IconButton, {
    key: i,
    label: i,
    variant: "secondary"
  }, /*#__PURE__*/React.createElement(Ico, {
    n: i
  })))), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15
    }
  }, "@falandoemcultura"))), /*#__PURE__*/React.createElement(Wrap, {
    style: {
      position: 'relative',
      padding: '20px clamp(16px,4vw,40px) 28px',
      fontSize: 13,
      color: 'var(--fc-line-soft)',
      borderTop: '1px solid var(--fc-ink-2)'
    }
  }, "\xA9 2026 Falando em Cultura"));
}
function Site() {
  const [route, setRoute] = React.useState(() => {
    try {
      return JSON.parse(localStorage.getItem('fec-site-route')) || {
        page: 'home'
      };
    } catch (e) {
      return {
        page: 'home'
      };
    }
  });
  const [reviews, setReviews] = React.useState(REVIEWS);
  const go = (page, id) => {
    const r = {
      page,
      id
    };
    setRoute(r);
    localStorage.setItem('fec-site-route', JSON.stringify(r));
    window.scrollTo(0, 0);
  };
  const P = {
    go,
    reviews
  };
  const map = {
    home: /*#__PURE__*/React.createElement(Home, P),
    reviews: /*#__PURE__*/React.createElement(ReviewsList, P),
    review: /*#__PURE__*/React.createElement(ReviewDetail, _extends({}, P, {
      id: route.id
    })),
    agenda: /*#__PURE__*/React.createElement(Agenda, P),
    apoie: /*#__PURE__*/React.createElement(Patrocinio, P),
    apoiadores: /*#__PURE__*/React.createElement(Apoiadores, P),
    contato: /*#__PURE__*/React.createElement(Contato, P),
    admin: /*#__PURE__*/React.createElement(Admin, _extends({}, P, {
      onPublish: r => {
        setReviews([r, ...reviews]);
        go('review', r.id);
      }
    }))
  };
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Header, {
    page: route.page,
    go: go
  }), /*#__PURE__*/React.createElement("main", {
    "data-screen-label": route.page
  }, map[route.page] || map.home), /*#__PURE__*/React.createElement(Footer, {
    go: go
  }));
}
Object.assign(window, {
  Ico,
  Wrap,
  Kicker,
  H,
  Photo,
  Credit,
  Aplausos,
  Site
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Shell.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Halftone = __ds_scope.Halftone;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.SpeechBubble = __ds_scope.SpeechBubble;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
