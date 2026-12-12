(() => {
  var __defProp = Object.defineProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/Global.js
  var PI_OVER_180 = Math.PI / 180;
  function detectBrowser() {
    return typeof window !== "undefined" && // browser case
    ({}.toString.call(window) === "[object Window]" || // electron case
    {}.toString.call(window) === "[object global]");
  }
  var glob = typeof global !== "undefined" ? global : typeof window !== "undefined" ? window : typeof WorkerGlobalScope !== "undefined" ? self : {};
  var Konva2 = {
    _global: glob,
    version: "10.9.0",
    isBrowser: detectBrowser(),
    isUnminified: /param/.test(function(param) {
    }.toString()),
    dblClickWindow: 400,
    getAngle(angle) {
      return Konva2.angleDeg ? angle * PI_OVER_180 : angle;
    },
    enableTrace: false,
    pointerEventsEnabled: true,
    /**
     * Should Konva automatically update canvas on any changes. Default is true.
     * @property autoDrawEnabled
     * @default true
     * @name autoDrawEnabled
     * @memberof Konva
     * @example
     * Konva.autoDrawEnabled = true;
     */
    autoDrawEnabled: true,
    /**
     * Should we enable hit detection while dragging? For performance reasons, by default it is false.
     * But on some rare cases you want to see hit graph and check intersections. Just set it to true.
     * @property hitOnDragEnabled
     * @default false
     * @name hitOnDragEnabled
     * @memberof Konva
     * @example
     * Konva.hitOnDragEnabled = true;
     */
    hitOnDragEnabled: false,
    /**
     * Should we capture touch events and bind them to the touchstart target? That is how it works on DOM elements.
     * The case: we touchstart on div1, then touchmove out of that element into another element div2.
     * DOM will continue trigger touchmove events on div1 (not div2). Because events are "captured" into initial target.
     * By default Konva do not do that and will trigger touchmove on another element, while pointer is moving.
     * @property capturePointerEventsEnabled
     * @default false
     * @name capturePointerEventsEnabled
     * @memberof Konva
     * @example
     * Konva.capturePointerEventsEnabled = true;
     */
    capturePointerEventsEnabled: false,
    _renderBackend: "web",
    // web, node-canvas, skia-canvas
    /**
     * Use legacy text rendering. with "middle" baseline by default.
     * @property legacyTextRendering
     * @default false
     * @name legacyTextRendering
     * @memberof Konva
     * @example
     * Konva.legacyTextRendering = true;
     */
    legacyTextRendering: false,
    /**
     * Global pixel ratio configuration. KonvaJS automatically detect pixel ratio of current device.
     * But you may override such property, if you want to use your value. Set this value before any components initializations.
     * @property pixelRatio
     * @default window.devicePixelRatio || 1
     * @name pixelRatio
     * @memberof Konva
     * @example
     * // before any Konva code:
     * Konva.pixelRatio = 1;
     */
    pixelRatio: typeof window !== "undefined" && window.devicePixelRatio || 1,
    /**
     * Drag distance property. If you start to drag a node you may want to wait until pointer is moved to some distance from start point
     * on either axis, only then start dragging. Default is 3px.
     * @property dragDistance
     * @default 3
     * @memberof Konva
     * @example
     * Konva.dragDistance = 10;
     */
    dragDistance: 3,
    /**
     * Use degree values for angle properties. You may set this property to false if you want to use radian values.
     * @property angleDeg
     * @default true
     * @memberof Konva
     * @example
     * node.rotation(45); // 45 degrees
     * Konva.angleDeg = false;
     * node.rotation(Math.PI / 2); // PI/2 radian
     */
    angleDeg: true,
    /**
     * Show warnings about wrong API usage (`Konva.Util.warn`). Errors are always printed
     * @property showWarnings
     * @default true
     * @memberof Konva
     * @example
     * Konva.showWarnings = false;
     */
    showWarnings: true,
    /**
     * Configure what mouse buttons can be used for drag and drop.
     * Default value is [0, 1] - left and middle mouse buttons.
     * @property dragButtons
     * @default [0, 1]
     * @memberof Konva
     * @example
     * // enable left and right mouse buttons
     * Konva.dragButtons = [0, 2];
     */
    dragButtons: [0, 1],
    /**
     * returns whether or not drag and drop is currently active
     * @method
     * @memberof Konva
     */
    isDragging() {
      return Konva2["DD"].isDragging;
    },
    /**
     * returns whether or not a Transformer is currently transforming a node
     * @method
     * @memberof Konva
     */
    isTransforming() {
      var _a2, _b;
      return (_b = (_a2 = Konva2["Transformer"]) === null || _a2 === void 0 ? void 0 : _a2.isTransforming()) !== null && _b !== void 0 ? _b : false;
    },
    /**
     * returns whether or not a drag and drop operation is ready, but may
     *  not necessarily have started
     * @method
     * @memberof Konva
     */
    isDragReady() {
      return !!Konva2["DD"].node;
    },
    /**
     * Should Konva release canvas elements on destroy. Default is true.
     * Useful to avoid memory leak issues in Safari on macOS/iOS.
     * @property releaseCanvasOnDestroy
     * @default true
     * @name releaseCanvasOnDestroy
     * @memberof Konva
     * @example
     * Konva.releaseCanvasOnDestroy = true;
     */
    releaseCanvasOnDestroy: true,
    document: glob.document,
    // insert Konva into global namespace (window)
    // it is required for npm packages
    _injectGlobal(Konva5) {
      if (typeof glob.Konva !== "undefined") {
        console.error("Several Konva instances detected. It is not recommended to use multiple Konva instances in the same environment.");
      }
      glob.Konva = Konva5;
    }
  };
  var _boundedShapes = /* @__PURE__ */ new Set();
  var _registerNode = (NodeClass, boundsCoverPaint = false) => {
    Konva2[NodeClass.prototype.getClassName()] = NodeClass;
    if (boundsCoverPaint)
      _boundedShapes.add(NodeClass);
  };
  Konva2._injectGlobal(Konva2);

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/Util.js
  var NODE_ERROR = `Konva.js unsupported environment.

Looks like you are trying to use Konva.js in Node.js environment (or in a Web Worker), because "document" object is undefined.

To use Konva.js in Node.js environment, you need to use the "canvas-backend" or "skia-backend" module.

bash: npm install canvas
js: import "konva/canvas-backend";

or

bash: npm install skia-canvas
js: import "konva/skia-backend";
`;
  var ensureBrowser = () => {
    if (typeof document === "undefined") {
      throw new Error(NODE_ERROR);
    }
  };
  var Transform = class _Transform {
    constructor(m) {
      this.dirty = false;
      this.m = m ? m.slice() : [1, 0, 0, 1, 0, 0];
    }
    reset() {
      this.m[0] = 1;
      this.m[1] = 0;
      this.m[2] = 0;
      this.m[3] = 1;
      this.m[4] = 0;
      this.m[5] = 0;
    }
    /**
     * Copy Konva.Transform object
     * @method
     * @name Konva.Transform#copy
     * @returns {Konva.Transform}
     * @example
     * const tr = shape.getTransform().copy()
     */
    copy() {
      return new _Transform(this.m);
    }
    copyInto(tr) {
      tr.m[0] = this.m[0];
      tr.m[1] = this.m[1];
      tr.m[2] = this.m[2];
      tr.m[3] = this.m[3];
      tr.m[4] = this.m[4];
      tr.m[5] = this.m[5];
    }
    /**
     * Transform point
     * @method
     * @name Konva.Transform#point
     * @param {Object} point 2D point(x, y)
     * @returns {Object} 2D point(x, y)
     */
    point(point) {
      const m = this.m;
      return {
        x: m[0] * point.x + m[2] * point.y + m[4],
        y: m[1] * point.x + m[3] * point.y + m[5]
      };
    }
    // Axis-aligned bounds of a rectangle after this transform.
    _getTransformedRect(rect) {
      const [a, b, c2, d2, e, f] = this.m;
      const x1 = rect.x, y1 = rect.y, x2 = rect.x + rect.width, y2 = rect.y + rect.height;
      const xs = [
        a * x1 + c2 * y1 + e,
        a * x2 + c2 * y1 + e,
        a * x2 + c2 * y2 + e,
        a * x1 + c2 * y2 + e
      ];
      const ys = [
        b * x1 + d2 * y1 + f,
        b * x2 + d2 * y1 + f,
        b * x2 + d2 * y2 + f,
        b * x1 + d2 * y2 + f
      ];
      const minX = Math.min(xs[0], xs[1], xs[2], xs[3]);
      const minY = Math.min(ys[0], ys[1], ys[2], ys[3]);
      return {
        x: minX,
        y: minY,
        width: Math.max(xs[0], xs[1], xs[2], xs[3]) - minX,
        height: Math.max(ys[0], ys[1], ys[2], ys[3]) - minY
      };
    }
    /**
     * Apply translation
     * @method
     * @name Konva.Transform#translate
     * @param {Number} x
     * @param {Number} y
     * @returns {Konva.Transform}
     */
    translate(x, y) {
      this.m[4] += this.m[0] * x + this.m[2] * y;
      this.m[5] += this.m[1] * x + this.m[3] * y;
      return this;
    }
    /**
     * Apply scale
     * @method
     * @name Konva.Transform#scale
     * @param {Number} sx
     * @param {Number} sy
     * @returns {Konva.Transform}
     */
    scale(sx, sy) {
      this.m[0] *= sx;
      this.m[1] *= sx;
      this.m[2] *= sy;
      this.m[3] *= sy;
      return this;
    }
    /**
     * Apply rotation
     * @method
     * @name Konva.Transform#rotate
     * @param {Number} rad  Angle in radians
     * @returns {Konva.Transform}
     */
    rotate(rad) {
      const c2 = Math.cos(rad);
      const s = Math.sin(rad);
      const m11 = this.m[0] * c2 + this.m[2] * s;
      const m12 = this.m[1] * c2 + this.m[3] * s;
      const m21 = this.m[0] * -s + this.m[2] * c2;
      const m22 = this.m[1] * -s + this.m[3] * c2;
      this.m[0] = m11;
      this.m[1] = m12;
      this.m[2] = m21;
      this.m[3] = m22;
      return this;
    }
    /**
     * Returns the translation
     * @method
     * @name Konva.Transform#getTranslation
     * @returns {Object} 2D point(x, y)
     */
    getTranslation() {
      return {
        x: this.m[4],
        y: this.m[5]
      };
    }
    /**
     * Apply skew
     * @method
     * @name Konva.Transform#skew
     * @param {Number} sx
     * @param {Number} sy
     * @returns {Konva.Transform}
     */
    skew(sx, sy) {
      const m11 = this.m[0] + this.m[2] * sy;
      const m12 = this.m[1] + this.m[3] * sy;
      const m21 = this.m[2] + this.m[0] * sx;
      const m22 = this.m[3] + this.m[1] * sx;
      this.m[0] = m11;
      this.m[1] = m12;
      this.m[2] = m21;
      this.m[3] = m22;
      return this;
    }
    /**
     * Transform multiplication
     * @method
     * @name Konva.Transform#multiply
     * @param {Konva.Transform} matrix
     * @returns {Konva.Transform}
     */
    multiply(matrix) {
      const m11 = this.m[0] * matrix.m[0] + this.m[2] * matrix.m[1];
      const m12 = this.m[1] * matrix.m[0] + this.m[3] * matrix.m[1];
      const m21 = this.m[0] * matrix.m[2] + this.m[2] * matrix.m[3];
      const m22 = this.m[1] * matrix.m[2] + this.m[3] * matrix.m[3];
      const dx = this.m[0] * matrix.m[4] + this.m[2] * matrix.m[5] + this.m[4];
      const dy = this.m[1] * matrix.m[4] + this.m[3] * matrix.m[5] + this.m[5];
      this.m[0] = m11;
      this.m[1] = m12;
      this.m[2] = m21;
      this.m[3] = m22;
      this.m[4] = dx;
      this.m[5] = dy;
      return this;
    }
    /**
     * Invert the matrix
     * @method
     * @name Konva.Transform#invert
     * @returns {Konva.Transform}
     */
    // a transform with a zero scale on an axis has no inverse
    isInvertible() {
      return this.m[0] * this.m[3] - this.m[1] * this.m[2] !== 0;
    }
    invert() {
      const d2 = 1 / (this.m[0] * this.m[3] - this.m[1] * this.m[2]);
      const m0 = this.m[3] * d2;
      const m1 = -this.m[1] * d2;
      const m2 = -this.m[2] * d2;
      const m3 = this.m[0] * d2;
      const m4 = d2 * (this.m[2] * this.m[5] - this.m[3] * this.m[4]);
      const m5 = d2 * (this.m[1] * this.m[4] - this.m[0] * this.m[5]);
      this.m[0] = m0;
      this.m[1] = m1;
      this.m[2] = m2;
      this.m[3] = m3;
      this.m[4] = m4;
      this.m[5] = m5;
      return this;
    }
    /**
     * return matrix
     * @method
     * @name Konva.Transform#getMatrix
     */
    getMatrix() {
      return this.m;
    }
    /**
     * convert transformation matrix back into node's attributes
     * @method
     * @name Konva.Transform#decompose
     * @returns {Konva.Transform}
     */
    decompose() {
      const a = this.m[0];
      const b = this.m[1];
      const c2 = this.m[2];
      const d2 = this.m[3];
      const e = this.m[4];
      const f = this.m[5];
      const delta = a * d2 - b * c2;
      const result = {
        x: e,
        y: f,
        rotation: 0,
        scaleX: 0,
        scaleY: 0,
        skewX: 0,
        skewY: 0
      };
      if (a != 0 || b != 0) {
        const r = Math.sqrt(a * a + b * b);
        result.rotation = b > 0 ? Math.acos(a / r) : -Math.acos(a / r);
        result.scaleX = r;
        result.scaleY = delta / r;
        result.skewX = delta && (a * c2 + b * d2) / delta;
        result.skewY = 0;
      } else if (c2 != 0 || d2 != 0) {
        const s = Math.sqrt(c2 * c2 + d2 * d2);
        result.rotation = Math.PI / 2 - (d2 > 0 ? Math.acos(-c2 / s) : -Math.acos(c2 / s));
        result.scaleX = delta / s;
        result.scaleY = s;
        result.skewX = 0;
        result.skewY = delta && (a * c2 + b * d2) / delta;
      } else {
      }
      result.rotation = Util._getRotation(result.rotation);
      return result;
    }
  };
  var OBJECT_ARRAY = "[object Array]";
  var OBJECT_NUMBER = "[object Number]";
  var OBJECT_STRING = "[object String]";
  var OBJECT_BOOLEAN = "[object Boolean]";
  var PI_OVER_DEG180 = Math.PI / 180;
  var DEG180_OVER_PI = 180 / Math.PI;
  var HASH = "#";
  var EMPTY_STRING = "";
  var ZERO = "0";
  var KONVA_WARNING = "Konva warning: ";
  var KONVA_ERROR = "Konva error: ";
  var COLORS = {
    aliceblue: [240, 248, 255],
    antiquewhite: [250, 235, 215],
    aqua: [0, 255, 255],
    aquamarine: [127, 255, 212],
    azure: [240, 255, 255],
    beige: [245, 245, 220],
    bisque: [255, 228, 196],
    black: [0, 0, 0],
    blanchedalmond: [255, 235, 205],
    blue: [0, 0, 255],
    blueviolet: [138, 43, 226],
    brown: [165, 42, 42],
    burlywood: [222, 184, 135],
    cadetblue: [95, 158, 160],
    chartreuse: [127, 255, 0],
    chocolate: [210, 105, 30],
    coral: [255, 127, 80],
    cornflowerblue: [100, 149, 237],
    cornsilk: [255, 248, 220],
    crimson: [220, 20, 60],
    cyan: [0, 255, 255],
    darkblue: [0, 0, 139],
    darkcyan: [0, 139, 139],
    darkgoldenrod: [184, 134, 11],
    darkgray: [169, 169, 169],
    darkgreen: [0, 100, 0],
    darkgrey: [169, 169, 169],
    darkkhaki: [189, 183, 107],
    darkmagenta: [139, 0, 139],
    darkolivegreen: [85, 107, 47],
    darkorange: [255, 140, 0],
    darkorchid: [153, 50, 204],
    darkred: [139, 0, 0],
    darksalmon: [233, 150, 122],
    darkseagreen: [143, 188, 143],
    darkslateblue: [72, 61, 139],
    darkslategray: [47, 79, 79],
    darkslategrey: [47, 79, 79],
    darkturquoise: [0, 206, 209],
    darkviolet: [148, 0, 211],
    deeppink: [255, 20, 147],
    deepskyblue: [0, 191, 255],
    dimgray: [105, 105, 105],
    dimgrey: [105, 105, 105],
    dodgerblue: [30, 144, 255],
    firebrick: [178, 34, 34],
    floralwhite: [255, 250, 240],
    forestgreen: [34, 139, 34],
    fuchsia: [255, 0, 255],
    gainsboro: [220, 220, 220],
    ghostwhite: [248, 248, 255],
    gold: [255, 215, 0],
    goldenrod: [218, 165, 32],
    gray: [128, 128, 128],
    green: [0, 128, 0],
    greenyellow: [173, 255, 47],
    grey: [128, 128, 128],
    honeydew: [240, 255, 240],
    hotpink: [255, 105, 180],
    indianred: [205, 92, 92],
    indigo: [75, 0, 130],
    ivory: [255, 255, 240],
    khaki: [240, 230, 140],
    lavender: [230, 230, 250],
    lavenderblush: [255, 240, 245],
    lawngreen: [124, 252, 0],
    lemonchiffon: [255, 250, 205],
    lightblue: [173, 216, 230],
    lightcoral: [240, 128, 128],
    lightcyan: [224, 255, 255],
    lightgoldenrodyellow: [250, 250, 210],
    lightgray: [211, 211, 211],
    lightgreen: [144, 238, 144],
    lightgrey: [211, 211, 211],
    lightpink: [255, 182, 193],
    lightsalmon: [255, 160, 122],
    lightseagreen: [32, 178, 170],
    lightskyblue: [135, 206, 250],
    lightslategray: [119, 136, 153],
    lightslategrey: [119, 136, 153],
    lightsteelblue: [176, 196, 222],
    lightyellow: [255, 255, 224],
    lime: [0, 255, 0],
    limegreen: [50, 205, 50],
    linen: [250, 240, 230],
    magenta: [255, 0, 255],
    maroon: [128, 0, 0],
    mediumaquamarine: [102, 205, 170],
    mediumblue: [0, 0, 205],
    mediumorchid: [186, 85, 211],
    mediumpurple: [147, 112, 219],
    mediumseagreen: [60, 179, 113],
    mediumslateblue: [123, 104, 238],
    mediumspringgreen: [0, 250, 154],
    mediumturquoise: [72, 209, 204],
    mediumvioletred: [199, 21, 133],
    midnightblue: [25, 25, 112],
    mintcream: [245, 255, 250],
    mistyrose: [255, 228, 225],
    moccasin: [255, 228, 181],
    navajowhite: [255, 222, 173],
    navy: [0, 0, 128],
    oldlace: [253, 245, 230],
    olive: [128, 128, 0],
    olivedrab: [107, 142, 35],
    orange: [255, 165, 0],
    orangered: [255, 69, 0],
    orchid: [218, 112, 214],
    palegoldenrod: [238, 232, 170],
    palegreen: [152, 251, 152],
    paleturquoise: [175, 238, 238],
    palevioletred: [219, 112, 147],
    papayawhip: [255, 239, 213],
    peachpuff: [255, 218, 185],
    peru: [205, 133, 63],
    pink: [255, 192, 203],
    plum: [221, 160, 221],
    powderblue: [176, 224, 230],
    purple: [128, 0, 128],
    rebeccapurple: [102, 51, 153],
    red: [255, 0, 0],
    rosybrown: [188, 143, 143],
    royalblue: [65, 105, 225],
    saddlebrown: [139, 69, 19],
    salmon: [250, 128, 114],
    sandybrown: [244, 164, 96],
    seagreen: [46, 139, 87],
    seashell: [255, 245, 238],
    sienna: [160, 82, 45],
    silver: [192, 192, 192],
    skyblue: [135, 206, 235],
    slateblue: [106, 90, 205],
    slategray: [112, 128, 144],
    slategrey: [112, 128, 144],
    snow: [255, 250, 250],
    springgreen: [0, 255, 127],
    steelblue: [70, 130, 180],
    tan: [210, 180, 140],
    teal: [0, 128, 128],
    thistle: [216, 191, 216],
    transparent: [0, 0, 0, 0],
    tomato: [255, 99, 71],
    turquoise: [64, 224, 208],
    violet: [238, 130, 238],
    wheat: [245, 222, 179],
    white: [255, 255, 255],
    whitesmoke: [245, 245, 245],
    yellow: [255, 255, 0],
    yellowgreen: [154, 205, 50]
  };
  var _isCanvasFarblingActive = null;
  var defaultWindow = typeof window !== "undefined" ? window : {};
  var animQueues = /* @__PURE__ */ new WeakMap();
  var requestFrame = (win, f) => {
    if (typeof win.requestAnimationFrame === "function") {
      win.requestAnimationFrame(f);
    } else if (typeof requestAnimationFrame !== "undefined") {
      requestAnimationFrame(f);
    } else {
      setTimeout(f, 16);
    }
  };
  var capitalizeCache = /* @__PURE__ */ new Map();
  var TypedArray = Object.getPrototypeOf(Int8Array);
  var splitColorComponents = (str) => {
    const components = str.trim();
    return components.indexOf(",") === -1 ? components.split(/\s*\/\s*|\s+/) : components.split(/\s*,\s*/);
  };
  var NUMBER_SOURCE = "[+-]?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[+-]?\\d+)?";
  var COLOR_COMPONENT_REGEX = new RegExp(`^(${NUMBER_SOURCE})(%?)$`, "i");
  var parseColorComponent = (value, max) => {
    const match = COLOR_COMPONENT_REGEX.exec(value);
    if (!match) {
      return NaN;
    }
    const n = match[2] ? Number(match[1]) / 100 * max : Number(match[1]);
    return Math.min(Math.max(n, 0), max);
  };
  var HEX_COLOR_REGEX = /^#[0-9a-f]+$/i;
  var HUE_REGEX = new RegExp(`^(${NUMBER_SOURCE})(deg|grad|rad|turn)?$`, "i");
  var HUE_UNITS = {
    deg: 1,
    grad: 0.9,
    rad: DEG180_OVER_PI,
    turn: 360
  };
  function clampRadius(radius, max) {
    return Math.min(Math.max(radius || 0, 0), max);
  }
  var Util = {
    /*
     * cherry-picked utilities from underscore.js
     */
    _isElement(obj) {
      return !!(obj && obj.nodeType == 1);
    },
    _isFunction(obj) {
      return !!(obj && obj.constructor && obj.call && obj.apply);
    },
    _isPlainObject(obj) {
      return !!obj && obj.constructor === Object;
    },
    _isArray(obj) {
      return Object.prototype.toString.call(obj) === OBJECT_ARRAY;
    },
    _isNumber(obj) {
      return Object.prototype.toString.call(obj) === OBJECT_NUMBER && !isNaN(obj) && isFinite(obj);
    },
    _isString(obj) {
      return Object.prototype.toString.call(obj) === OBJECT_STRING;
    },
    _isBoolean(obj) {
      return Object.prototype.toString.call(obj) === OBJECT_BOOLEAN;
    },
    // arrays are objects too
    isObject(val) {
      return val instanceof Object;
    },
    isValidSelector(selector) {
      if (typeof selector !== "string") {
        return false;
      }
      const firstChar = selector[0];
      return firstChar === "#" || firstChar === "." || firstChar === firstChar.toUpperCase();
    },
    _sign(number) {
      if (number === 0) {
        return 1;
      }
      if (number > 0) {
        return 1;
      } else {
        return -1;
      }
    },
    requestAnimFrame(callback2, win) {
      const target = win && !win.closed && win || defaultWindow;
      let queue = animQueues.get(target);
      if (!queue) {
        queue = [];
        animQueues.set(target, queue);
        requestFrame(target, function() {
          animQueues.delete(target);
          queue.forEach(function(cb) {
            cb();
          });
        });
      }
      queue.push(callback2);
    },
    createCanvasElement() {
      ensureBrowser();
      const canvas = document.createElement("canvas");
      try {
        canvas.style = canvas.style || {};
      } catch (e) {
      }
      return canvas;
    },
    createImageElement() {
      ensureBrowser();
      return document.createElement("img");
    },
    /*
     * arg can be an image object or image data
     */
    _urlToImage(url, callback2, onError) {
      const imageObj = Util.createImageElement();
      imageObj.onload = function() {
        callback2(imageObj);
      };
      imageObj.onerror = (event) => {
        onError === null || onError === void 0 ? void 0 : onError(event instanceof Error ? event : new Error("Unable to load image."));
      };
      imageObj.src = url;
    },
    _rgbToHex(r, g2, b) {
      return ((1 << 24) + (r << 16) + (g2 << 8) + b).toString(16).slice(1);
    },
    _hexToRgb(hex) {
      hex = hex.replace(HASH, EMPTY_STRING);
      const bigint = parseInt(hex, 16);
      return {
        r: bigint >> 16 & 255,
        g: bigint >> 8 & 255,
        b: bigint & 255
      };
    },
    /**
     * return random hex color
     * @method
     * @memberof Konva.Util
     * @example
     * shape.fill(Konva.Util.getRandomColor());
     */
    getRandomColor() {
      let randColor = (Math.random() * 16777215 << 0).toString(16);
      while (randColor.length < 6) {
        randColor = ZERO + randColor;
      }
      return HASH + randColor;
    },
    /**
     * Check if canvas farbling is active (e.g., Brave browser fingerprinting protection)
     * @method
     * @memberof Konva.Util
     * @returns {Boolean}
     */
    isCanvasFarblingActive() {
      if (_isCanvasFarblingActive !== null) {
        return _isCanvasFarblingActive;
      }
      if (typeof document === "undefined") {
        _isCanvasFarblingActive = false;
        return false;
      }
      const c2 = this.createCanvasElement();
      c2.width = 10;
      c2.height = 10;
      const ctx = c2.getContext("2d", {
        willReadFrequently: true
      });
      ctx.clearRect(0, 0, 10, 10);
      ctx.fillStyle = "#282828";
      ctx.fillRect(0, 0, 10, 10);
      const d2 = ctx.getImageData(0, 0, 10, 10).data;
      let isFarbling = false;
      for (let i2 = 0; i2 < 100; i2++) {
        if (d2[i2 * 4] !== 40 || d2[i2 * 4 + 1] !== 40 || d2[i2 * 4 + 2] !== 40 || d2[i2 * 4 + 3] !== 255) {
          isFarbling = true;
          break;
        }
      }
      _isCanvasFarblingActive = isFarbling;
      this.releaseCanvas(c2);
      return _isCanvasFarblingActive;
    },
    /**
     * Get a random color for hit detection (snapped to the hit color grid)
     * @method
     * @memberof Konva.Util
     * @returns {String} hex color string
     */
    getHitColor() {
      const channel = () => Math.random() * 256 | 0;
      return this.getHitColorKey(channel(), channel(), channel());
    },
    /**
     * Get hit color key from RGB values (snapped to the hit color grid)
     * @method
     * @memberof Konva.Util
     * @param {Number} r - red component (0-255)
     * @param {Number} g - green component (0-255)
     * @param {Number} b - blue component (0-255)
     * @returns {String} hex color key string
     */
    getHitColorKey(r, g2, b) {
      const step = this.isCanvasFarblingActive() ? 5 : 3;
      const snap = (value) => Math.round(value / step) * step;
      return HASH + this._rgbToHex(snap(r), snap(g2), snap(b));
    },
    /**
     * Snap a hex color to the hit color grid
     * @method
     * @memberof Konva.Util
     * @param {String} hex - hex color string (e.g., "#ff00ff")
     * @returns {String} snapped hex color string
     */
    getSnappedHexColor(hex) {
      const { r, g: g2, b } = this._hexToRgb(hex);
      return this.getHitColorKey(r, g2, b);
    },
    /**
     * get RGB components of a color
     * @method
     * @memberof Konva.Util
     * @param {String} color
     * @example
     * // each of the following examples return {r:0, g:0, b:255}
     * var rgb = Konva.Util.getRGB('blue');
     * var rgb = Konva.Util.getRGB('#0000ff');
     * var rgb = Konva.Util.getRGB('rgb(0,0,255)');
     */
    getRGB(color) {
      var _a2;
      const { r = 0, g: g2 = 0, b = 0 } = (_a2 = Util.colorToRGBA(color)) !== null && _a2 !== void 0 ? _a2 : {};
      return { r, g: g2, b };
    },
    // convert any color string to RGBA object
    // from https://github.com/component/color-parser
    colorToRGBA(str) {
      str = (str || "").trim() || "black";
      const color = Util._namedColorToRBA(str) || Util._hex3ColorToRGBA(str) || Util._hex4ColorToRGBA(str) || Util._hex6ColorToRGBA(str) || Util._hex8ColorToRGBA(str) || Util._rgbColorToRGBA(str) || Util._hslColorToRGBA(str);
      if (color && [color.r, color.g, color.b, color.a].every(Util._isNumber)) {
        return color;
      }
    },
    // Parse named css color. Like "green"
    _namedColorToRBA(str) {
      const c2 = COLORS[str.toLowerCase()];
      if (!c2) {
        return null;
      }
      return {
        r: c2[0],
        g: c2[1],
        b: c2[2],
        a: c2.length > 3 ? c2[3] : 1
      };
    },
    // Parse rgb(n, n, n), rgba(n, n, n, n) and rgb(n n n / n)
    _rgbColorToRGBA(str) {
      const match = /^rgba?\(([^)]*)\)$/i.exec(str);
      if (!match) {
        return;
      }
      const parts = splitColorComponents(match[1]);
      if (parts.length < 3 || parts.length > 4) {
        return;
      }
      return {
        r: parseColorComponent(parts[0], 255),
        g: parseColorComponent(parts[1], 255),
        b: parseColorComponent(parts[2], 255),
        a: parts.length > 3 ? parseColorComponent(parts[3], 1) : 1
      };
    },
    // Parse #nnnnnnnn
    _hex8ColorToRGBA(str) {
      if (str.length === 9 && HEX_COLOR_REGEX.test(str)) {
        return {
          r: parseInt(str.slice(1, 3), 16),
          g: parseInt(str.slice(3, 5), 16),
          b: parseInt(str.slice(5, 7), 16),
          a: parseInt(str.slice(7, 9), 16) / 255
        };
      }
    },
    // Parse #nnnnnn
    _hex6ColorToRGBA(str) {
      if (str.length === 7 && HEX_COLOR_REGEX.test(str)) {
        return {
          r: parseInt(str.slice(1, 3), 16),
          g: parseInt(str.slice(3, 5), 16),
          b: parseInt(str.slice(5, 7), 16),
          a: 1
        };
      }
    },
    // Parse #nnnn
    _hex4ColorToRGBA(str) {
      if (str.length === 5 && HEX_COLOR_REGEX.test(str)) {
        return {
          r: parseInt(str[1] + str[1], 16),
          g: parseInt(str[2] + str[2], 16),
          b: parseInt(str[3] + str[3], 16),
          a: parseInt(str[4] + str[4], 16) / 255
        };
      }
    },
    // Parse #nnn
    _hex3ColorToRGBA(str) {
      if (str.length === 4 && HEX_COLOR_REGEX.test(str)) {
        return {
          r: parseInt(str[1] + str[1], 16),
          g: parseInt(str[2] + str[2], 16),
          b: parseInt(str[3] + str[3], 16),
          a: 1
        };
      }
    },
    // Code adapted from https://github.com/Qix-/color-convert/blob/master/conversions.js#L244
    // Parse hsl(h, s%, l%), hsla(h, s%, l%, n) and hsl(h s% l% / n)
    _hslColorToRGBA(str) {
      const match = /^hsla?\(([^)]*)\)$/i.exec(str);
      if (!match) {
        return;
      }
      const parts = splitColorComponents(match[1]);
      if (parts.length < 3 || parts.length > 4) {
        return;
      }
      const hue = HUE_REGEX.exec(parts[0]);
      if (!hue) {
        return;
      }
      const unit2 = hue[2];
      const degrees = Number(hue[1]) * (unit2 ? HUE_UNITS[unit2.toLowerCase()] : 1);
      if (!isFinite(degrees)) {
        return;
      }
      const h = (degrees % 360 + 360) % 360 / 360;
      const s = parseColorComponent(parts[1], 100) / 100;
      const l = parseColorComponent(parts[2], 100) / 100;
      const a = parts.length > 3 ? parseColorComponent(parts[3], 1) : 1;
      const t2 = l < 0.5 ? l * (1 + s) : l + s - l * s;
      const t1 = 2 * l - t2;
      const rgb = [0, 0, 0];
      for (let i2 = 0; i2 < 3; i2++) {
        let t3 = h + 1 / 3 * -(i2 - 1);
        if (t3 < 0) {
          t3++;
        }
        if (t3 > 1) {
          t3--;
        }
        let val;
        if (6 * t3 < 1) {
          val = t1 + (t2 - t1) * 6 * t3;
        } else if (2 * t3 < 1) {
          val = t2;
        } else if (3 * t3 < 2) {
          val = t1 + (t2 - t1) * (2 / 3 - t3) * 6;
        } else {
          val = t1;
        }
        rgb[i2] = val * 255;
      }
      return {
        r: Math.round(rgb[0]),
        g: Math.round(rgb[1]),
        b: Math.round(rgb[2]),
        a
      };
    },
    // the bounds of a flat [x0, y0, x1, y1, ...] array. A NaN coordinate is
    // skipped so one bad point cannot turn the whole box into NaN; no usable
    // point at all is an empty rect
    _getPointsRect(points) {
      let minX = Infinity;
      let minY = Infinity;
      let maxX = -Infinity;
      let maxY = -Infinity;
      for (let i2 = 0; i2 < points.length; i2 += 2) {
        const x = points[i2];
        const y = points[i2 + 1];
        if (!isNaN(x)) {
          minX = Math.min(minX, x);
          maxX = Math.max(maxX, x);
        }
        if (!isNaN(y)) {
          minY = Math.min(minY, y);
          maxY = Math.max(maxY, y);
        }
      }
      if (!isFinite(minX + minY)) {
        return { x: 0, y: 0, width: 0, height: 0 };
      }
      return {
        x: minX,
        y: minY,
        width: maxX - minX,
        height: maxY - minY
      };
    },
    /**
     * check intersection of two client rectangles
     * @method
     * @memberof Konva.Util
     * @param {Object} r1 - { x, y, width, height } client rectangle
     * @param {Object} r2 - { x, y, width, height } client rectangle
     * @example
     * const overlapping = Konva.Util.haveIntersection(shape1.getClientRect(), shape2.getClientRect());
     */
    haveIntersection(r1, r2) {
      return !(r2.x > r1.x + r1.width || r2.x + r2.width < r1.x || r2.y > r1.y + r1.height || r2.y + r2.height < r1.y);
    },
    // a deep copy of plain objects and arrays; class instances and elements
    // are shared, typed arrays are copied
    cloneObject(obj) {
      const copy = {};
      for (const key in obj) {
        copy[key] = Util._cloneValue(obj[key]);
      }
      return copy;
    },
    _cloneValue(val) {
      if (Util._isArray(val)) {
        return val.some((item) => typeof item === "object") ? val.map(Util._cloneValue) : val.slice();
      }
      if (Util._isPlainObject(val)) {
        return Util.cloneObject(val);
      }
      return val instanceof TypedArray ? val.slice() : val;
    },
    cloneArray(arr) {
      return arr.slice(0);
    },
    degToRad(deg) {
      return deg * PI_OVER_DEG180;
    },
    radToDeg(rad) {
      return rad * DEG180_OVER_PI;
    },
    _getRotation(radians) {
      return Konva2.angleDeg ? Util.radToDeg(radians) : radians;
    },
    // Memoized — called per-attr per setAttrs; input vocabulary is bounded.
    _capitalize(str) {
      const cached = capitalizeCache.get(str);
      if (cached !== void 0)
        return cached;
      const out = str.charAt(0).toUpperCase() + str.slice(1);
      capitalizeCache.set(str, out);
      return out;
    },
    throw(str) {
      throw new Error(KONVA_ERROR + str);
    },
    error(str) {
      console.error(KONVA_ERROR + str);
    },
    warn(str) {
      if (!Konva2.showWarnings) {
        return;
      }
      console.warn(KONVA_WARNING + str);
    },
    _batchEvents(batch, run) {
      if (!batch)
        return run();
      let called = false;
      let active = true;
      try {
        batch(() => {
          if (called || !active) {
            Util.warn("eventBatchFunc must call its argument exactly once, synchronously.");
            return;
          }
          called = true;
          run();
        });
      } finally {
        active = false;
        if (!called) {
          Util.warn("eventBatchFunc must call its argument synchronously.");
        }
      }
    },
    each(obj, func) {
      for (const key in obj) {
        func(key, obj[key]);
      }
    },
    _inRange(val, left, right) {
      return left <= val && val < right;
    },
    _getProjectionToSegment(x1, y1, x2, y2, x3, y3) {
      let x, y, dist;
      const pd2 = (x1 - x2) * (x1 - x2) + (y1 - y2) * (y1 - y2);
      if (pd2 == 0) {
        x = x1;
        y = y1;
        dist = (x3 - x2) * (x3 - x2) + (y3 - y2) * (y3 - y2);
      } else {
        const u = ((x3 - x1) * (x2 - x1) + (y3 - y1) * (y2 - y1)) / pd2;
        if (u < 0) {
          x = x1;
          y = y1;
          dist = (x1 - x3) * (x1 - x3) + (y1 - y3) * (y1 - y3);
        } else if (u > 1) {
          x = x2;
          y = y2;
          dist = (x2 - x3) * (x2 - x3) + (y2 - y3) * (y2 - y3);
        } else {
          x = x1 + u * (x2 - x1);
          y = y1 + u * (y2 - y1);
          dist = (x - x3) * (x - x3) + (y - y3) * (y - y3);
        }
      }
      return [x, y, dist];
    },
    // line as array of points.
    // line might be closed
    _getProjectionToLine(pt, line, isClosed) {
      const pc = Util.cloneObject(pt);
      let dist = Number.MAX_VALUE;
      line.forEach(function(p1, i2) {
        if (!isClosed && i2 === line.length - 1) {
          return;
        }
        const p2 = line[(i2 + 1) % line.length];
        const proj = Util._getProjectionToSegment(p1.x, p1.y, p2.x, p2.y, pt.x, pt.y);
        const px = proj[0], py = proj[1], pdist = proj[2];
        if (pdist < dist) {
          pc.x = px;
          pc.y = py;
          dist = pdist;
        }
      });
      return pc;
    },
    _prepareArrayForTween(startArray, endArray, isClosed) {
      const start = [], end = [];
      if (startArray.length > endArray.length) {
        const temp = endArray;
        endArray = startArray;
        startArray = temp;
      }
      for (let n = 0; n < startArray.length; n += 2) {
        start.push({
          x: startArray[n],
          y: startArray[n + 1]
        });
      }
      for (let n = 0; n < endArray.length; n += 2) {
        end.push({
          x: endArray[n],
          y: endArray[n + 1]
        });
      }
      const newStart = [];
      end.forEach(function(point) {
        const pr = Util._getProjectionToLine(point, start, isClosed);
        newStart.push(pr.x);
        newStart.push(pr.y);
      });
      return newStart;
    },
    // copies plain objects and arrays without DOM elements and circular
    // references, so the input (the live attrs of a node) is never modified.
    // Other objects (Date, class instances) are kept as they are
    _prepareToStringify(obj, ancestors = /* @__PURE__ */ new Set()) {
      const copy = Util._isArray(obj) ? [] : {};
      ancestors.add(obj);
      for (const key of Object.keys(obj)) {
        const val = obj[key];
        if (Util._isElement(val) || ancestors.has(val)) {
          continue;
        }
        copy[key] = Util._isPlainObject(val) || Util._isArray(val) ? Util._prepareToStringify(val, ancestors) : val;
      }
      ancestors.delete(obj);
      return copy;
    },
    // very simplified version of Object.assign
    _assign(target, source) {
      for (const key in source) {
        target[key] = source[key];
      }
      return target;
    },
    _getEventType(type2) {
      if (type2.indexOf("pointer") >= 0)
        return "pointer";
      if (type2.indexOf("touch") >= 0)
        return "touch";
      return "mouse";
    },
    _getFirstPointerId(evt) {
      var _a2;
      if (!evt.touches) {
        return (_a2 = evt.pointerId) !== null && _a2 !== void 0 ? _a2 : 999;
      } else {
        return evt.changedTouches[0].identifier;
      }
    },
    releaseCanvas(...canvases) {
      if (!Konva2.releaseCanvasOnDestroy)
        return;
      canvases.forEach((c2) => {
        c2.width = 0;
        c2.height = 0;
      });
    },
    // [topLeft, topRight, bottomRight, bottomLeft] radii that fit the box
    _cornerRadii(cornerRadius, width3, height3) {
      const max = Math.min(width3, height3) / 2;
      if (typeof cornerRadius === "number") {
        const radius = clampRadius(cornerRadius, max);
        return [radius, radius, radius, radius];
      }
      return [
        clampRadius(cornerRadius[0], max),
        clampRadius(cornerRadius[1], max),
        clampRadius(cornerRadius[2], max),
        clampRadius(cornerRadius[3], max)
      ];
    },
    drawRoundedRectPath(context, width3, height3, cornerRadius) {
      let xOrigin = width3 < 0 ? width3 : 0;
      let yOrigin = height3 < 0 ? height3 : 0;
      width3 = Math.abs(width3);
      height3 = Math.abs(height3);
      const [topLeft, topRight, bottomRight, bottomLeft] = Util._cornerRadii(cornerRadius, width3, height3);
      context.moveTo(xOrigin + topLeft, yOrigin);
      context.lineTo(xOrigin + width3 - topRight, yOrigin);
      context.arc(xOrigin + width3 - topRight, yOrigin + topRight, topRight, Math.PI * 3 / 2, 0, false);
      context.lineTo(xOrigin + width3, yOrigin + height3 - bottomRight);
      context.arc(xOrigin + width3 - bottomRight, yOrigin + height3 - bottomRight, bottomRight, 0, Math.PI / 2, false);
      context.lineTo(xOrigin + bottomLeft, yOrigin + height3);
      context.arc(xOrigin + bottomLeft, yOrigin + height3 - bottomLeft, bottomLeft, Math.PI / 2, Math.PI, false);
      context.lineTo(xOrigin, yOrigin + topLeft);
      context.arc(xOrigin + topLeft, yOrigin + topLeft, topLeft, Math.PI, Math.PI * 3 / 2, false);
    },
    drawRoundedPolygonPath(context, points, sides, radius, cornerRadius) {
      radius = Math.abs(radius);
      for (let i2 = 0; i2 < sides; i2++) {
        const prev = points[(i2 - 1 + sides) % sides];
        const curr = points[i2];
        const next = points[(i2 + 1) % sides];
        const vec1 = { x: curr.x - prev.x, y: curr.y - prev.y };
        const vec2 = { x: next.x - curr.x, y: next.y - curr.y };
        const len1 = Math.hypot(vec1.x, vec1.y);
        const len2 = Math.hypot(vec2.x, vec2.y);
        let currCornerRadius;
        if (typeof cornerRadius === "number") {
          currCornerRadius = cornerRadius;
        } else {
          currCornerRadius = i2 < cornerRadius.length ? cornerRadius[i2] : 0;
        }
        const maxCornerRadius = radius * Math.cos(Math.PI / sides);
        currCornerRadius = maxCornerRadius * Math.min(1, currCornerRadius / radius * 2);
        const normalVec1 = { x: vec1.x / len1, y: vec1.y / len1 };
        const normalVec2 = { x: vec2.x / len2, y: vec2.y / len2 };
        const p1 = {
          x: curr.x - normalVec1.x * currCornerRadius,
          y: curr.y - normalVec1.y * currCornerRadius
        };
        const p2 = {
          x: curr.x + normalVec2.x * currCornerRadius,
          y: curr.y + normalVec2.y * currCornerRadius
        };
        if (i2 === 0) {
          context.moveTo(p1.x, p1.y);
        } else {
          context.lineTo(p1.x, p1.y);
        }
        context.arcTo(curr.x, curr.y, p2.x, p2.y, currCornerRadius);
      }
    }
  };

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/Context.js
  function simplifyArray(arr) {
    const retArr = [], len = arr.length, util = Util;
    for (let n = 0; n < len; n++) {
      let val = arr[n];
      if (util._isNumber(val)) {
        val = Math.round(val * 1e3) / 1e3;
      } else if (!util._isString(val)) {
        val = val + "";
      }
      retArr.push(val);
    }
    return retArr;
  }
  var COMMA = ",";
  var OPEN_PAREN = "(";
  var CLOSE_PAREN = ")";
  var SEMICOLON = ";";
  var DOUBLE_PAREN = "()";
  var EQUALS = "=";
  var CONTEXT_METHODS = [
    "arc",
    "arcTo",
    "beginPath",
    "bezierCurveTo",
    "clearRect",
    "clip",
    "closePath",
    "createLinearGradient",
    "createPattern",
    "createRadialGradient",
    "drawImage",
    "ellipse",
    "fill",
    "fillText",
    "getImageData",
    "createImageData",
    "lineTo",
    "moveTo",
    "putImageData",
    "quadraticCurveTo",
    "rect",
    "roundRect",
    "restore",
    "rotate",
    "save",
    "scale",
    "setLineDash",
    "setTransform",
    "stroke",
    "strokeText",
    "transform",
    "translate"
  ];
  var CONTEXT_PROPERTIES = [
    "fillStyle",
    "strokeStyle",
    "shadowColor",
    "shadowBlur",
    "shadowOffsetX",
    "shadowOffsetY",
    "letterSpacing",
    "lineCap",
    "lineDashOffset",
    "lineJoin",
    "lineWidth",
    "miterLimit",
    "direction",
    "font",
    "textAlign",
    "textBaseline",
    "globalAlpha",
    "globalCompositeOperation",
    "imageSmoothingEnabled",
    "imageSmoothingQuality",
    "filter"
  ];
  var traceArrMax = 100;
  var _cssFiltersSupported = null;
  function isCSSFiltersSupported() {
    if (_cssFiltersSupported !== null) {
      return _cssFiltersSupported;
    }
    try {
      const canvas = Util.createCanvasElement();
      const ctx = canvas.getContext("2d");
      _cssFiltersSupported = !!ctx && "filter" in ctx;
      Util.releaseCanvas(canvas);
    } catch (e) {
      _cssFiltersSupported = false;
    }
    return _cssFiltersSupported;
  }
  var Context = class {
    constructor(canvas) {
      this.canvas = canvas;
      if (Konva2.enableTrace) {
        this.traceArr = [];
        this._enableTrace();
      }
    }
    /**
     * fill shape
     * @method
     * @name Konva.Context#fillShape
     * @param {Konva.Shape} shape
     */
    fillShape(shape) {
      if (shape.fillEnabled()) {
        this._fill(shape);
      }
    }
    _fill(shape) {
    }
    /**
     * stroke shape
     * @method
     * @name Konva.Context#strokeShape
     * @param {Konva.Shape} shape
     */
    strokeShape(shape) {
      if (shape.hasStroke()) {
        this._stroke(shape);
      }
    }
    _stroke(shape) {
    }
    /**
     * fill then stroke
     * @method
     * @name Konva.Context#fillStrokeShape
     * @param {Konva.Shape} shape
     */
    fillStrokeShape(shape) {
      if (shape.attrs.fillAfterStrokeEnabled) {
        this.strokeShape(shape);
        this.fillShape(shape);
      } else {
        this.fillShape(shape);
        this.strokeShape(shape);
      }
    }
    getTrace(relaxed, rounded) {
      let traceArr = this.traceArr, len = traceArr.length, str = "", n, trace2, method, args;
      for (n = 0; n < len; n++) {
        trace2 = traceArr[n];
        method = trace2.method;
        if (method) {
          args = trace2.args;
          str += method;
          if (relaxed) {
            str += DOUBLE_PAREN;
          } else {
            if (rounded) {
              args = args.map((a) => typeof a === "number" ? Math.floor(a) : a);
            }
            str += OPEN_PAREN + args.join(COMMA) + CLOSE_PAREN;
          }
        } else {
          str += trace2.property;
          if (!relaxed) {
            str += EQUALS + trace2.val;
          }
        }
        str += SEMICOLON;
      }
      return str;
    }
    clearTrace() {
      this.traceArr = [];
    }
    _trace(str) {
      let traceArr = this.traceArr, len;
      traceArr.push(str);
      len = traceArr.length;
      if (len >= traceArrMax) {
        traceArr.shift();
      }
    }
    /**
     * reset canvas context transform
     * @method
     * @name Konva.Context#reset
     */
    reset() {
      const pixelRatio = this.getCanvas().getPixelRatio();
      this.setTransform(1 * pixelRatio, 0, 0, 1 * pixelRatio, 0, 0);
    }
    /**
     * get canvas wrapper
     * @method
     * @name Konva.Context#getCanvas
     * @returns {Konva.Canvas}
     */
    getCanvas() {
      return this.canvas;
    }
    /**
     * clear canvas
     * @method
     * @name Konva.Context#clear
     * @param {Object} [bounds]
     * @param {Number} [bounds.x]
     * @param {Number} [bounds.y]
     * @param {Number} [bounds.width]
     * @param {Number} [bounds.height]
     */
    clear(bounds) {
      const canvas = this.getCanvas();
      if (bounds) {
        this.clearRect(bounds.x || 0, bounds.y || 0, bounds.width || 0, bounds.height || 0);
      } else {
        this.clearRect(0, 0, canvas.getWidth() / canvas.pixelRatio, canvas.getHeight() / canvas.pixelRatio);
      }
    }
    // Copy a buffer already rasterized in destination pixels. The caller owns
    // save/restore, opacity, compositing and the destination clip.
    _drawDeviceBuffer(canvas) {
      const { x, y, width: width3, height: height3 } = canvas._isolationRect;
      this.setTransform(1, 0, 0, 1, 0, 0);
      this.imageSmoothingEnabled = false;
      this.drawImage(canvas._canvas, 0, 0, width3, height3, x, y, width3, height3);
    }
    _applyLineCap(shape) {
      const lineCap = shape.attrs.lineCap;
      if (lineCap) {
        this.setAttr("lineCap", lineCap);
      }
    }
    _getOpacity(shape) {
      if (!this._opacityRoot) {
        return shape.getAbsoluteOpacity();
      }
      let opacity = shape.opacity();
      let parent = shape.parent;
      while (parent && parent !== this._opacityRoot) {
        opacity *= parent.opacity();
        parent = parent.parent;
      }
      return opacity;
    }
    _applyOpacity(shape) {
      const absOpacity = this._getOpacity(shape);
      if (absOpacity !== 1) {
        this.setAttr("globalAlpha", absOpacity);
      }
    }
    _applyLineJoin(shape) {
      const lineJoin = shape.attrs.lineJoin;
      if (lineJoin) {
        this.setAttr("lineJoin", lineJoin);
      }
    }
    _applyMiterLimit(shape) {
      const miterLimit = shape.attrs.miterLimit;
      if (miterLimit != null) {
        this.setAttr("miterLimit", miterLimit);
      }
    }
    setAttr(attr, val) {
      this._context[attr] = val;
    }
    /**
     * arc function.
     * @method
     * @name Konva.Context#arc
     */
    arc(x, y, radius, startAngle, endAngle, counterClockwise) {
      this._context.arc(x, y, radius, startAngle, endAngle, counterClockwise);
    }
    /**
     * arcTo function.
     * @method
     * @name Konva.Context#arcTo
     *
     */
    arcTo(x1, y1, x2, y2, radius) {
      this._context.arcTo(x1, y1, x2, y2, radius);
    }
    /**
     * beginPath function.
     * @method
     * @name Konva.Context#beginPath
     */
    beginPath() {
      this._context.beginPath();
    }
    /**
     * bezierCurveTo function.
     * @method
     * @name Konva.Context#bezierCurveTo
     */
    bezierCurveTo(cp1x, cp1y, cp2x, cp2y, x, y) {
      this._context.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, x, y);
    }
    /**
     * clearRect function.
     * @method
     * @name Konva.Context#clearRect
     */
    clearRect(x, y, width3, height3) {
      this._context.clearRect(x, y, width3, height3);
    }
    clip(...args) {
      this._context.clip.apply(this._context, args);
    }
    /**
     * closePath function.
     * @method
     * @name Konva.Context#closePath
     */
    closePath() {
      this._context.closePath();
    }
    /**
     * createImageData function.
     * @method
     * @name Konva.Context#createImageData
     */
    createImageData(width3, height3) {
      const a = arguments;
      if (a.length === 2) {
        return this._context.createImageData(width3, height3);
      } else if (a.length === 1) {
        return this._context.createImageData(width3);
      }
    }
    /**
     * createLinearGradient function.
     * @method
     * @name Konva.Context#createLinearGradient
     */
    createLinearGradient(x0, y0, x1, y1) {
      return this._context.createLinearGradient(x0, y0, x1, y1);
    }
    /**
     * createPattern function.
     * @method
     * @name Konva.Context#createPattern
     */
    createPattern(image, repetition) {
      return this._context.createPattern(image, repetition);
    }
    /**
     * createRadialGradient function.
     * @method
     * @name Konva.Context#createRadialGradient
     */
    createRadialGradient(x0, y0, r0, x1, y1, r1) {
      return this._context.createRadialGradient(x0, y0, r0, x1, y1, r1);
    }
    /**
     * drawImage function.
     * @method
     * @name Konva.Context#drawImage
     */
    drawImage(image, sx, sy, sWidth, sHeight, dx, dy, dWidth, dHeight) {
      const a = arguments, _context = this._context;
      if (a.length === 3) {
        _context.drawImage(image, sx, sy);
      } else if (a.length === 5) {
        _context.drawImage(image, sx, sy, sWidth, sHeight);
      } else if (a.length === 9) {
        _context.drawImage(image, sx, sy, sWidth, sHeight, dx, dy, dWidth, dHeight);
      }
    }
    /**
     * ellipse function.
     * @method
     * @name Konva.Context#ellipse
     */
    ellipse(x, y, radiusX, radiusY, rotation, startAngle, endAngle, counterclockwise) {
      this._context.ellipse(x, y, radiusX, radiusY, rotation, startAngle, endAngle, counterclockwise);
    }
    /**
     * isPointInPath function.
     * @method
     * @name Konva.Context#isPointInPath
     */
    isPointInPath(x, y, path, fillRule) {
      if (path) {
        return this._context.isPointInPath(path, x, y, fillRule);
      }
      return this._context.isPointInPath(x, y, fillRule);
    }
    fill(...args) {
      this._context.fill.apply(this._context, args);
    }
    /**
     * fillRect function.
     * @method
     * @name Konva.Context#fillRect
     */
    fillRect(x, y, width3, height3) {
      this._context.fillRect(x, y, width3, height3);
    }
    /**
     * strokeRect function.
     * @method
     * @name Konva.Context#strokeRect
     */
    strokeRect(x, y, width3, height3) {
      this._context.strokeRect(x, y, width3, height3);
    }
    /**
     * fillText function.
     * @method
     * @name Konva.Context#fillText
     */
    fillText(text, x, y, maxWidth) {
      if (maxWidth) {
        this._context.fillText(text, x, y, maxWidth);
      } else {
        this._context.fillText(text, x, y);
      }
    }
    /**
     * measureText function.
     * @method
     * @name Konva.Context#measureText
     */
    measureText(text) {
      return this._context.measureText(text);
    }
    /**
     * getImageData function.
     * @method
     * @name Konva.Context#getImageData
     */
    getImageData(sx, sy, sw, sh) {
      return this._context.getImageData(sx, sy, sw, sh);
    }
    /**
     * lineTo function.
     * @method
     * @name Konva.Context#lineTo
     */
    lineTo(x, y) {
      this._context.lineTo(x, y);
    }
    /**
     * moveTo function.
     * @method
     * @name Konva.Context#moveTo
     */
    moveTo(x, y) {
      this._context.moveTo(x, y);
    }
    /**
     * rect function.
     * @method
     * @name Konva.Context#rect
     */
    rect(x, y, width3, height3) {
      this._context.rect(x, y, width3, height3);
    }
    /**
     * roundRect function.
     * @method
     * @name Konva.Context#roundRect
     */
    roundRect(x, y, width3, height3, radii) {
      this._context.roundRect(x, y, width3, height3, radii);
    }
    /**
     * putImageData function.
     * @method
     * @name Konva.Context#putImageData
     */
    putImageData(imageData, dx, dy) {
      this._context.putImageData(imageData, dx, dy);
    }
    /**
     * quadraticCurveTo function.
     * @method
     * @name Konva.Context#quadraticCurveTo
     */
    quadraticCurveTo(cpx, cpy, x, y) {
      this._context.quadraticCurveTo(cpx, cpy, x, y);
    }
    /**
     * restore function.
     * @method
     * @name Konva.Context#restore
     */
    restore() {
      this._context.restore();
    }
    /**
     * rotate function.
     * @method
     * @name Konva.Context#rotate
     */
    rotate(angle) {
      this._context.rotate(angle);
    }
    /**
     * save function.
     * @method
     * @name Konva.Context#save
     */
    save() {
      this._context.save();
    }
    /**
     * scale function.
     * @method
     * @name Konva.Context#scale
     */
    scale(x, y) {
      this._context.scale(x, y);
    }
    /**
     * setLineDash function.
     * @method
     * @name Konva.Context#setLineDash
     */
    setLineDash(segments) {
      this._context.setLineDash(segments);
    }
    /**
     * getLineDash function.
     * @method
     * @name Konva.Context#getLineDash
     */
    getLineDash() {
      return this._context.getLineDash();
    }
    /**
     * setTransform function.
     * @method
     * @name Konva.Context#setTransform
     */
    setTransform(a, b, c2, d2, e, f) {
      this._context.setTransform(a, b, c2, d2, e, f);
    }
    /**
     * stroke function.
     * @method
     * @name Konva.Context#stroke
     */
    stroke(path2d) {
      if (path2d) {
        this._context.stroke(path2d);
      } else {
        this._context.stroke();
      }
    }
    /**
     * strokeText function.
     * @method
     * @name Konva.Context#strokeText
     */
    strokeText(text, x, y, maxWidth) {
      this._context.strokeText(text, x, y, maxWidth);
    }
    /**
     * transform function.
     * @method
     * @name Konva.Context#transform
     */
    transform(a, b, c2, d2, e, f) {
      this._context.transform(a, b, c2, d2, e, f);
    }
    /**
     * translate function.
     * @method
     * @name Konva.Context#translate
     */
    translate(x, y) {
      this._context.translate(x, y);
    }
    _enableTrace() {
      let that = this, len = CONTEXT_METHODS.length, origSetter = this.setAttr, n, args;
      const func = function(methodName) {
        let origMethod = that[methodName], ret;
        that[methodName] = function() {
          args = simplifyArray(Array.prototype.slice.call(arguments, 0));
          ret = origMethod.apply(that, arguments);
          that._trace({
            method: methodName,
            args
          });
          return ret;
        };
      };
      for (n = 0; n < len; n++) {
        func(CONTEXT_METHODS[n]);
      }
      that.setAttr = function() {
        origSetter.apply(that, arguments);
        const prop = arguments[0];
        let val = arguments[1];
        if (prop === "shadowOffsetX" || prop === "shadowOffsetY" || prop === "shadowBlur") {
          val = val / this.canvas.getPixelRatio();
        }
        that._trace({
          property: prop,
          val
        });
      };
    }
    _applyGlobalCompositeOperation(node) {
      const op = node.attrs.globalCompositeOperation;
      const def = !op || op === "source-over";
      if (!def) {
        this.setAttr("globalCompositeOperation", op);
      }
    }
  };
  CONTEXT_PROPERTIES.forEach(function(prop) {
    Object.defineProperty(Context.prototype, prop, {
      get() {
        return this._context[prop];
      },
      set(val) {
        this._context[prop] = val;
      }
    });
  });
  var SceneContext = class extends Context {
    constructor(canvas, { willReadFrequently = false } = {}) {
      super(canvas);
      this._context = canvas._canvas.getContext("2d", {
        willReadFrequently
      });
    }
    _getFillPattern(shape) {
      const context = this._context;
      if ("patternQuality" in context) {
        context.patternQuality = context.imageSmoothingEnabled ? "good" : "nearest";
      }
      return shape._getFillPattern();
    }
    _getFillStyle(shape) {
      const color = shape.fill();
      const priority = shape.fillPriority();
      if (color && priority === "color")
        return color;
      const pattern = shape.fillPatternImage();
      if (pattern && priority === "pattern")
        return this._getFillPattern(shape);
      const linear = shape.fillLinearGradientColorStops();
      if (linear && priority === "linear-gradient")
        return shape._getLinearGradient();
      const radial = shape.fillRadialGradientColorStops();
      if (radial && priority === "radial-gradient")
        return shape._getRadialGradient();
      if (color)
        return color;
      if (pattern)
        return this._getFillPattern(shape);
      if (linear)
        return shape._getLinearGradient();
      if (radial)
        return shape._getRadialGradient();
    }
    _fill(shape) {
      const style = this._getFillStyle(shape);
      if (style !== void 0) {
        this.setAttr("fillStyle", style);
        shape._fillFunc(this);
      }
    }
    _strokeLinearGradient(shape) {
      let start = shape.getStrokeLinearGradientStartPoint(), end = shape.getStrokeLinearGradientEndPoint();
      if (!shape.getStrokeScaleEnabled()) {
        const { a, b, c: c2, d: d2, e, f } = this._context.getTransform();
        const transform = new Transform([a, b, c2, d2, e, f]);
        const ratio = this.canvas.getPixelRatio();
        const dx = end.x - start.x;
        const dy = end.y - start.y;
        const nx = d2 * dx - b * dy;
        const ny = a * dy - c2 * dx;
        const lengthSquared = nx * nx + ny * ny;
        const scale2 = lengthSquared ? (dx * dx + dy * dy) * (a * d2 - b * c2) / lengthSquared : 0;
        start = transform.point(start);
        end = { x: start.x + nx * scale2, y: start.y + ny * scale2 };
        start = { x: start.x / ratio, y: start.y / ratio };
        end = { x: end.x / ratio, y: end.y / ratio };
      }
      const colorStops = shape.getStrokeLinearGradientColorStops(), grd = this.createLinearGradient(start.x, start.y, end.x, end.y);
      if (colorStops) {
        for (let n = 0; n < colorStops.length; n += 2) {
          grd.addColorStop(colorStops[n], colorStops[n + 1]);
        }
        this.setAttr("strokeStyle", grd);
      }
    }
    _applyStrokeStyle(shape) {
      if (shape.strokeLinearGradientColorStops()) {
        this._strokeLinearGradient(shape);
      } else {
        this.setAttr("strokeStyle", shape.stroke());
      }
    }
    _stroke(shape) {
      const dash = shape.dash(), strokeScaleEnabled = shape.getStrokeScaleEnabled();
      if (!strokeScaleEnabled) {
        this.save();
      }
      this._applyLineCap(shape);
      if (dash && shape.dashEnabled()) {
        this.setLineDash(dash);
        this.setAttr("lineDashOffset", shape.dashOffset());
      }
      this.setAttr("lineWidth", shape.strokeWidth());
      const shadowColor = this.shadowColor;
      const shadowForStrokeEnabled = shape.getShadowForStrokeEnabled();
      if (!shadowForStrokeEnabled) {
        this.setAttr("shadowColor", "rgba(0,0,0,0)");
      }
      this._applyStrokeStyle(shape);
      if (!strokeScaleEnabled) {
        const pixelRatio = this.getCanvas().getPixelRatio();
        this.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      }
      try {
        shape._strokeFunc(this);
      } finally {
        if (!shadowForStrokeEnabled) {
          this.setAttr("shadowColor", shadowColor);
        }
        if (!strokeScaleEnabled) {
          this.restore();
        }
      }
    }
    _applyShadow(shape) {
      var _a2;
      const color = (_a2 = shape.getShadowRGBA()) !== null && _a2 !== void 0 ? _a2 : "black", blur = shape.getShadowBlur(), offset = shape.getShadowOffset(), scale2 = shape.getAbsoluteScale(), ratio = this.canvas.getPixelRatio(), scaleX = scale2.x * ratio, scaleY = scale2.y * ratio;
      this.setAttr("shadowColor", color);
      this.setAttr("shadowBlur", blur * Math.min(Math.abs(scaleX), Math.abs(scaleY)));
      this.setAttr("shadowOffsetX", offset.x * scaleX);
      this.setAttr("shadowOffsetY", offset.y * scaleY);
    }
  };
  var HitContext = class extends Context {
    constructor(canvas) {
      super(canvas);
      this._context = canvas._canvas.getContext("2d", {
        willReadFrequently: true
      });
    }
    _fill(shape) {
      this.save();
      this.setAttr("fillStyle", shape.colorKey);
      shape._fillFuncHit(this);
      this.restore();
    }
    strokeShape(shape) {
      if (shape.hasHitStroke()) {
        this._stroke(shape);
      }
    }
    _stroke(shape) {
      const strokeScaleEnabled = shape.getStrokeScaleEnabled();
      if (!strokeScaleEnabled) {
        this.save();
        const pixelRatio = this.getCanvas().getPixelRatio();
        this.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      }
      this._applyLineCap(shape);
      const hitStrokeWidth = shape.hitStrokeWidth();
      const strokeWidth = hitStrokeWidth === "auto" ? shape.strokeWidth() : hitStrokeWidth;
      this.setAttr("lineWidth", strokeWidth);
      this.setAttr("strokeStyle", shape.colorKey);
      shape._strokeFuncHit(this);
      if (!strokeScaleEnabled) {
        this.restore();
      }
    }
  };

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/Canvas.js
  var Canvas = class {
    constructor(config2) {
      this.pixelRatio = 1;
      this.width = 0;
      this.height = 0;
      this._logicalWidth = 0;
      this._logicalHeight = 0;
      this.isCache = false;
      const conf2 = config2 || {};
      const pixelRatio = conf2.pixelRatio || Konva2.pixelRatio || Konva2._global.devicePixelRatio || 1;
      this.pixelRatio = pixelRatio;
      this._canvas = Util.createCanvasElement();
      this._canvas.style.padding = "0";
      this._canvas.style.margin = "0";
      this._canvas.style.border = "0";
      this._canvas.style.background = "transparent";
      this._canvas.style.position = "absolute";
      this._canvas.style.top = "0";
      this._canvas.style.left = "0";
    }
    /**
     * get canvas context
     * @method
     * @name Konva.Canvas#getContext
     * @returns {CanvasContext} context
     */
    getContext() {
      return this.context;
    }
    /**
     * get pixel ratio
     * @method
     * @name Konva.Canvas#getPixelRatio
     * @returns {Number} pixel ratio
     * @example
     * var pixelRatio = layer.getCanvas().getPixelRatio();
     */
    getPixelRatio() {
      return this.pixelRatio;
    }
    /**
     * set pixel ratio
     * KonvaJS automatically handles pixel ratio adustments in order to render crisp drawings
     *  on all devices. Most desktops, low end tablets, and low end phones, have device pixel ratios
     *  of 1.  Some high end tablets and phones, like iPhones and iPads have a device pixel ratio
     *  of 2.  Some Macbook Pros, and iMacs also have a device pixel ratio of 2.  Some high end Android devices have pixel
     *  ratios of 2 or 3.  Some browsers like Firefox allow you to configure the pixel ratio of the viewport.  Unless otherwise
     *  specificed, the pixel ratio will be defaulted to the actual device pixel ratio.  You can override the device pixel
     *  ratio for special situations, or, if you don't want the pixel ratio to be taken into account, you can set it to 1.
     * @method
     * @name Konva.Canvas#setPixelRatio
     * @param {Number} pixelRatio
     * @example
     * layer.getCanvas().setPixelRatio(3);
     */
    setPixelRatio(pixelRatio) {
      this.pixelRatio = pixelRatio;
      this.setSize(this._logicalWidth, this._logicalHeight);
    }
    setWidth(width3) {
      this.setSize(width3, this._logicalHeight);
    }
    setHeight(height3) {
      this.setSize(this._logicalWidth, height3);
    }
    getWidth() {
      return this.width;
    }
    getHeight() {
      return this.height;
    }
    // the bitmap holds whole pixels: a fractional pixel ratio truncates, and
    // a size that does not match the bitmap would resample every draw of it
    _bitmapSize(size) {
      return Math.floor((size || 0) * this.pixelRatio);
    }
    setSize(width3, height3) {
      if (!isFinite(width3 !== null && width3 !== void 0 ? width3 : 0) || !isFinite(height3 !== null && height3 !== void 0 ? height3 : 0)) {
        Util.error(`Canvas size must be finite numbers, got ${width3}x${height3}. The canvas is left empty.`);
        width3 = height3 = 0;
      }
      width3 = width3 || 0;
      height3 = height3 || 0;
      const pixelRatio = this.pixelRatio;
      const context = this.getContext()._context;
      const imageSmoothingEnabled = context.imageSmoothingEnabled;
      this._logicalWidth = width3;
      this._logicalHeight = height3;
      this.width = this._canvas.width = this._bitmapSize(width3);
      this.height = this._canvas.height = this._bitmapSize(height3);
      this._canvas.style.width = width3 + "px";
      this._canvas.style.height = height3 + "px";
      context.scale(pixelRatio, pixelRatio);
      context.imageSmoothingEnabled = imageSmoothingEnabled;
    }
    // setSize() re-allocates and clears the canvas even for the same size,
    // so lazily sized canvases use this to stay untouched when nothing changed
    setSizeIfChanged(width3, height3) {
      if (this.width !== this._bitmapSize(width3) || this.height !== this._bitmapSize(height3)) {
        this.setSize(width3, height3);
      }
    }
    /**
     * to data url
     * @method
     * @name Konva.Canvas#toDataURL
     * @param {String} mimeType
     * @param {Number} quality between 0 and 1 for jpg mime types
     * @returns {String} data url string
     */
    toDataURL(mimeType, quality) {
      try {
        return this._canvas.toDataURL(mimeType, quality);
      } catch (e) {
        try {
          return this._canvas.toDataURL();
        } catch (err) {
          Util.error("Unable to get data URL. " + err.message + " For more info read https://konvajs.org/docs/posts/Tainted_Canvas.html.");
          throw err;
        }
      }
    }
  };
  var SceneCanvas = class _SceneCanvas extends Canvas {
    // A cleared surface over `rect` (in the current drawing space), or over the
    // whole canvas, in this canvas's device pixels. Siblings reuse it; nested
    // groups borrow from the surface itself, so they cannot clear a parent's
    // unfinished image.
    _prepareIsolationCanvas(rect) {
      const { a, b, c: c2, d: d2, e, f } = this.getContext()._context.getTransform();
      const view2 = this._isolationRect || this;
      let x = 0, y = 0, width3 = view2.width, height3 = view2.height;
      if (rect) {
        const box = new Transform([a, b, c2, d2, e, f])._getTransformedRect(rect);
        x = Math.max(0, Math.floor(box.x) - 1);
        y = Math.max(0, Math.floor(box.y) - 1);
        width3 = Math.min(width3, Math.ceil(box.x + box.width) + 1) - x;
        height3 = Math.min(height3, Math.ceil(box.y + box.height) + 1) - y;
      }
      if (!(width3 > 0 && height3 > 0)) {
        x = y = 0;
        width3 = height3 = 1;
      }
      const surface = this._isolationCanvas || (this._isolationCanvas = new _SceneCanvas({
        width: 0,
        height: 0,
        pixelRatio: this.pixelRatio
      }));
      if (surface.width < width3 || surface.height < height3) {
        const ratio = this.pixelRatio;
        const grow = (need, have, max) => Math.min(max, Math.ceil((have < need ? Math.max(need, have * 1.5) : have) / ratio));
        surface.setSize(grow(width3, surface.width, this._logicalWidth), grow(height3, surface.height, this._logicalHeight));
      }
      surface._isolationRect = { x, y, width: width3, height: height3 };
      const peak = surface._isolationPeak;
      peak.width = Math.max(peak.width, width3);
      peak.height = Math.max(peak.height, height3);
      const context = surface.getContext();
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, width3, height3);
      context.setTransform(a, b, c2, d2, e - x, f - y);
      const parent = this.getContext();
      context.imageSmoothingEnabled = parent.imageSmoothingEnabled;
      context.imageSmoothingQuality = parent.imageSmoothingQuality;
      context.direction = parent.direction;
      return surface;
    }
    // After a frame, free surfaces that ten frames in a row did not use or used
    // a small part of. Content that changes size keeps its surface.
    _trimIsolationCanvas() {
      const surface = this._isolationCanvas;
      if (!surface)
        return;
      const peak = surface._isolationPeak;
      const low = surface.width * surface.height > 4 * peak.width * peak.height;
      surface._isolationLowFrames = low ? surface._isolationLowFrames + 1 : 0;
      if (surface._isolationLowFrames >= 10) {
        this._releaseIsolationCanvas();
      } else {
        peak.width = peak.height = 0;
        surface._trimIsolationCanvas();
      }
    }
    _releaseIsolationCanvas() {
      const surface = this._isolationCanvas;
      if (surface) {
        surface._releaseIsolationCanvas();
        Util.releaseCanvas(surface._canvas);
        this._isolationCanvas = void 0;
      }
    }
    setSize(width3, height3) {
      this._releaseIsolationCanvas();
      super.setSize(width3, height3);
    }
    constructor(config2 = { width: 0, height: 0, willReadFrequently: false }) {
      super(config2);
      this._isolationPeak = { width: 0, height: 0 };
      this._isolationLowFrames = 0;
      this.context = new SceneContext(this, {
        willReadFrequently: config2.willReadFrequently
      });
      this.setSize(config2.width, config2.height);
    }
  };
  var HitCanvas = class extends Canvas {
    constructor(config2 = { width: 0, height: 0 }) {
      super(config2);
      this.hitCanvas = true;
      this.context = new HitContext(this);
      this.context.imageSmoothingEnabled = false;
      this.setSize(config2.width, config2.height);
    }
  };

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/DragAndDrop.js
  var DD = {
    get isDragging() {
      let flag = false;
      DD._dragElements.forEach((elem) => {
        if (elem.dragStatus === "dragging") {
          flag = true;
        }
      });
      return flag;
    },
    get node() {
      let node;
      for (const elem of DD._dragElements.values()) {
        if (elem.dragStatus === "dragging")
          return elem.node;
        node = elem.node;
      }
      return node;
    },
    _dragElements: /* @__PURE__ */ new Map(),
    // Konva is imported into one window, but a stage may be rendered in another
    // one: an iframe, or a window opened with `window.open`. Such a window sends
    // its pointer events to itself, so `Konva.Stage` asks for every window it is
    // rendered in. The handlers get the window they listen to, as only that
    // window has pointer positions the stages of that window can use
    _listenToWindow(win) {
      const endDragBefore = (evt) => DD._endDragBefore(evt, win);
      const drag = (evt) => DD._batchEvents(() => DD._drag(evt, win), win);
      const endDragAfter = (evt) => DD._batchEvents(() => DD._endDragAfter(evt));
      win.addEventListener("mouseup", endDragBefore, true);
      win.addEventListener("touchend", endDragBefore, true);
      win.addEventListener("touchcancel", endDragBefore, true);
      win.addEventListener("mousemove", drag);
      win.addEventListener("touchmove", drag);
      win.addEventListener("mouseup", endDragAfter, false);
      win.addEventListener("touchend", endDragAfter, false);
      win.addEventListener("touchcancel", endDragAfter, false);
    },
    _batchEvents(callback2, win) {
      if (!DD._dragElements.size)
        return;
      const batches = /* @__PURE__ */ new Set();
      for (const { node } of DD._dragElements.values()) {
        const stage2 = node.getStage();
        if (!stage2 || win && stage2._getOwnerWindow() !== win)
          continue;
        const batch = stage2.eventBatchFunc();
        if (batch)
          batches.add(batch);
      }
      let run = callback2;
      for (const batch of batches) {
        const next = run;
        run = () => Util._batchEvents(batch, next);
      }
      run();
    },
    // methods
    _drag(evt, win) {
      const nodesToFireEvents = [];
      const positioned = /* @__PURE__ */ new Set();
      DD._dragElements.forEach((elem, key) => {
        const { node } = elem;
        const stage2 = node.getStage();
        if (win && stage2._getOwnerWindow() !== win) {
          return;
        }
        if (!positioned.has(stage2)) {
          stage2.setPointersPositions(evt);
          positioned.add(stage2);
        }
        if (elem.pointerEventType && elem.pointerEventType !== stage2._pointerEventType) {
          return;
        }
        if (elem.pointerId === void 0) {
          elem.pointerId = Util._getFirstPointerId(evt);
          elem.pointerEventType = stage2._pointerEventType;
          if (elem.dragStatus === "dragging") {
            stage2._cancelClick(elem.pointerId, elem.pointerEventType);
          }
        }
        const pos = stage2._changedPointerPositions.find((pos2) => pos2.id === elem.pointerId);
        if (!pos) {
          return;
        }
        if (elem.dragStatus !== "dragging") {
          const dragDistance = node.dragDistance();
          const distance = Math.max(Math.abs(pos.x - elem.startPointerPos.x), Math.abs(pos.y - elem.startPointerPos.y));
          if (distance < dragDistance) {
            return;
          }
          node.startDrag({ evt });
          if (!node.isDragging()) {
            return;
          }
        }
        node._setDragPosition(evt, elem);
        nodesToFireEvents.push(node);
      });
      nodesToFireEvents.forEach((node) => {
        if (!node.getStage()) {
          return;
        }
        node.fire("dragmove", {
          type: "dragmove",
          target: node,
          evt
        }, true);
      });
    },
    // dragBefore and dragAfter allows us to set correct order of events
    // setup all in dragbefore, and stop dragging only after pointerup triggered.
    _endDragBefore(evt, win, only) {
      const drawNodes = [];
      const positioned = /* @__PURE__ */ new Set();
      DD._dragElements.forEach((elem, key) => {
        const { node } = elem;
        if (only && elem !== only && elem.pointerId !== only.pointerId) {
          return;
        }
        const stage2 = node.getStage();
        if (evt && !positioned.has(stage2) && (!win || stage2._getOwnerWindow() === win)) {
          stage2.setPointersPositions(evt);
          positioned.add(stage2);
        }
        if (!only) {
          if (evt && elem.pointerEventType && elem.pointerEventType !== Util._getEventType(evt.type)) {
            return;
          }
          const released = elem.pointerId === void 0 || stage2._changedPointerPositions.some((pos) => pos.id === elem.pointerId);
          if (!released) {
            return;
          }
        }
        if (elem.dragStatus === "ready") {
          DD._dragElements.delete(key);
        } else {
          stage2._cancelClick(elem.pointerId, elem.pointerEventType);
          elem.dragStatus = "stopped";
          const drawNode = node.getLayer() || stage2;
          if (drawNode && drawNodes.indexOf(drawNode) === -1) {
            drawNodes.push(drawNode);
          }
        }
      });
      drawNodes.forEach((drawNode) => {
        drawNode.draw();
      });
    },
    _endDragAfter(evt, only) {
      DD._dragElements.forEach((elem, key) => {
        if (elem.dragStatus !== "stopped" || only && elem !== only && elem.pointerId !== only.pointerId) {
          return;
        }
        elem.node.fire("dragend", {
          type: "dragend",
          target: elem.node,
          evt
        }, true);
        if (elem.dragStatus !== "dragging") {
          DD._dragElements.delete(key);
        }
      });
    }
  };

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/PointerEvents.js
  var Captures = /* @__PURE__ */ new Map();
  var SUPPORT_POINTER_EVENTS = Konva2._global["PointerEvent"] !== void 0;
  function getCapturedShape(pointerId, stage2) {
    const capture = Captures.get(pointerId);
    return capture && (!stage2 || capture.stage === stage2) ? capture.shape : void 0;
  }
  function fireCapture(shape, type2, pointerId) {
    shape._fire(type2, { evt: new PointerEvent(type2, { pointerId }), pointerId });
  }
  function hasPointerCapture(pointerId, shape) {
    var _a2;
    return ((_a2 = Captures.get(pointerId)) === null || _a2 === void 0 ? void 0 : _a2.shape) === shape;
  }
  function setPointerCapture(pointerId, shape) {
    var _a2;
    releaseCapture(pointerId);
    const stage2 = shape.getStage();
    if (!stage2)
      return;
    Captures.set(pointerId, { shape, stage: stage2 });
    if (SUPPORT_POINTER_EVENTS) {
      try {
        (_a2 = stage2.content) === null || _a2 === void 0 ? void 0 : _a2.setPointerCapture(pointerId);
      } catch (e) {
      }
      fireCapture(shape, "gotpointercapture", pointerId);
    }
  }
  function releaseCapturesOf(node) {
    Captures.forEach(({ shape, stage: stage2 }, pointerId) => {
      if (shape === node || stage2 === node) {
        releaseCapture(pointerId);
      }
    });
  }
  function releaseCapture(pointerId, target) {
    var _a2;
    const capture = Captures.get(pointerId);
    if (!capture || target && capture.shape !== target)
      return;
    const { shape, stage: stage2 } = capture;
    Captures.delete(pointerId);
    if (SUPPORT_POINTER_EVENTS) {
      try {
        (_a2 = stage2.content) === null || _a2 === void 0 ? void 0 : _a2.releasePointerCapture(pointerId);
      } catch (e) {
      }
      fireCapture(shape, "lostpointercapture", pointerId);
    }
  }

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/Validators.js
  function _formatValue(val) {
    if (Util._isString(val)) {
      return '"' + val + '"';
    }
    if (Object.prototype.toString.call(val) === "[object Number]") {
      return val;
    }
    if (Util._isBoolean(val)) {
      return val;
    }
    return Object.prototype.toString.call(val);
  }
  function RGBComponent(val) {
    if (val > 255) {
      return 255;
    } else if (val < 0) {
      return 0;
    }
    return Math.round(val);
  }
  function getNumberValidator() {
    if (Konva2.isUnminified) {
      return function(val, attr) {
        if (!Util._isNumber(val)) {
          Util.warn(_formatValue(val) + ' is a not valid value for "' + attr + '" attribute. The value should be a number.');
        }
        return val;
      };
    }
  }
  function getNumberOrArrayOfNumbersValidator(noOfElements) {
    if (Konva2.isUnminified) {
      return function(val, attr) {
        let isNumber = Util._isNumber(val);
        let isValidArray = Util._isArray(val) && val.length == noOfElements;
        if (!isNumber && !isValidArray) {
          Util.warn(_formatValue(val) + ' is a not valid value for "' + attr + '" attribute. The value should be a number or Array<number>(' + noOfElements + ")");
        }
        return val;
      };
    }
  }
  function getNumberOrAutoValidator() {
    if (Konva2.isUnminified) {
      return function(val, attr) {
        const isNumber = Util._isNumber(val);
        const isAuto = val === "auto";
        if (!(isNumber || isAuto)) {
          Util.warn(_formatValue(val) + ' is a not valid value for "' + attr + '" attribute. The value should be a number or "auto".');
        }
        return val;
      };
    }
  }
  function getStringValidator() {
    if (Konva2.isUnminified) {
      return function(val, attr) {
        if (!Util._isString(val)) {
          Util.warn(_formatValue(val) + ' is a not valid value for "' + attr + '" attribute. The value should be a string.');
        }
        return val;
      };
    }
  }
  function getStringOrGradientValidator() {
    if (Konva2.isUnminified) {
      return function(val, attr) {
        const isString = Util._isString(val);
        const isGradient = Object.prototype.toString.call(val) === "[object CanvasGradient]" || val && val["addColorStop"];
        if (!(isString || isGradient)) {
          Util.warn(_formatValue(val) + ' is a not valid value for "' + attr + '" attribute. The value should be a string or a native gradient.');
        }
        return val;
      };
    }
  }
  function getNumberArrayValidator() {
    if (Konva2.isUnminified) {
      return function(val, attr) {
        if (val instanceof TypedArray) {
          return val;
        }
        if (!Util._isArray(val)) {
          Util.warn(_formatValue(val) + ' is a not valid value for "' + attr + '" attribute. The value should be a array of numbers.');
        } else {
          val.forEach(function(item) {
            if (!Util._isNumber(item)) {
              Util.warn('"' + attr + '" attribute has non numeric element ' + item + ". Make sure that all elements are numbers.");
            }
          });
        }
        return val;
      };
    }
  }
  function getBooleanValidator() {
    if (Konva2.isUnminified) {
      return function(val, attr) {
        const isBool = val === true || val === false;
        if (!isBool) {
          Util.warn(_formatValue(val) + ' is a not valid value for "' + attr + '" attribute. The value should be a boolean.');
        }
        return val;
      };
    }
  }
  function getComponentValidator(components) {
    if (Konva2.isUnminified) {
      return function(val, attr) {
        if (val === void 0 || val === null) {
          return val;
        }
        if (!Util.isObject(val)) {
          Util.warn(_formatValue(val) + ' is a not valid value for "' + attr + '" attribute. The value should be an object with properties ' + components);
        }
        return val;
      };
    }
  }

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/Factory.js
  var GET = "get";
  var SET = "set";
  var Factory = {
    addGetterSetter(constructor, attr, def, validator, after) {
      Factory.addGetter(constructor, attr, def);
      Factory.addSetter(constructor, attr, validator, after);
      Factory.addOverloadedGetterSetter(constructor, attr);
    },
    addGetter(constructor, attr, def) {
      const method = GET + Util._capitalize(attr);
      const isArr = Array.isArray(def);
      const getter = function() {
        const val = this.attrs[attr];
        return val === void 0 ? isArr ? def.slice() : def : val;
      };
      getter._def = def;
      constructor.prototype[method] = constructor.prototype[method] || getter;
    },
    addSetter(constructor, attr, validator, after) {
      const method = SET + Util._capitalize(attr);
      if (!constructor.prototype[method]) {
        Factory.overWriteSetter(constructor, attr, validator, after);
      }
    },
    overWriteSetter(constructor, attr, validator, after) {
      const method = SET + Util._capitalize(attr);
      constructor.prototype[method] = function(val) {
        if (validator && val !== void 0 && val !== null) {
          val = validator.call(this, val, attr);
        }
        this._setAttr(attr, val);
        if (after) {
          after.call(this);
        }
        return this;
      };
    },
    addComponentsGetterSetter(constructor, attr, components, validator, after) {
      const len = components.length, capitalize = Util._capitalize, getter = GET + capitalize(attr), setter = SET + capitalize(attr), keys = components.map((c2) => attr + capitalize(c2)), getters = keys.map((key) => GET + capitalize(key));
      constructor.prototype[getter] = function() {
        const ret = {};
        for (let n = 0; n < len; n++) {
          const get = this[getters[n]];
          ret[components[n]] = get ? get.call(this) : this.attrs[keys[n]];
        }
        return ret;
      };
      const basicValidator = getComponentValidator(components);
      constructor.prototype[setter] = function(val) {
        const oldVal = this[getter]();
        if (validator) {
          val = validator.call(this, val, attr);
        }
        if (basicValidator) {
          basicValidator.call(this, val, attr);
        }
        for (const key in val) {
          if (!val.hasOwnProperty(key)) {
            continue;
          }
          this._setAttr(attr + capitalize(key), val[key]);
        }
        if (!val) {
          components.forEach((component) => {
            this._setAttr(attr + capitalize(component), void 0);
          });
        }
        this._fireChangeEvent(attr, oldVal, val);
        if (after) {
          after.call(this);
        }
        return this;
      };
      Factory.addOverloadedGetterSetter(constructor, attr);
    },
    addOverloadedGetterSetter(constructor, attr) {
      const capitalizedAttr = Util._capitalize(attr), setter = SET + capitalizedAttr, getter = GET + capitalizedAttr;
      const accessor = function() {
        if (arguments.length) {
          this[setter](arguments[0]);
          return this;
        }
        return this[getter]();
      };
      constructor.prototype[attr] = accessor;
    },
    backCompat(constructor, methods) {
      Util.each(methods, function(oldMethodName, newMethodName) {
        const method = constructor.prototype[newMethodName];
        const oldGetter = GET + Util._capitalize(oldMethodName);
        const oldSetter = SET + Util._capitalize(oldMethodName);
        function deprecated() {
          Util.error('"' + oldMethodName + '" method is deprecated and will be removed soon. Use ""' + newMethodName + '" instead.');
          return method.apply(this, arguments);
        }
        constructor.prototype[oldMethodName] = deprecated;
        constructor.prototype[oldGetter] = deprecated;
        constructor.prototype[oldSetter] = deprecated;
      });
    },
    afterSetFilter() {
      this._filterUpToDate = false;
    }
  };

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/Node.js
  function parseCSSFilters(cssFilter) {
    const steps = [];
    const filterRegex = /(\w+)\(([^)]*)\)/g;
    let match;
    while ((match = filterRegex.exec(cssFilter)) !== null) {
      const [, name, argument] = match;
      if (![
        "blur",
        "brightness",
        "contrast",
        "grayscale",
        "sepia",
        "invert"
      ].includes(name)) {
        Util.warn(`CSS filter "${name}" is not supported in fallback mode. Consider using function filters for better compatibility.`);
        continue;
      }
      const value = argument.trim() === "" ? name === "blur" ? 0 : 1 : parseFloat(argument) / (argument.includes("%") ? 100 : 1);
      steps.push({ name, value });
    }
    return function(imageData, pixelRatio = 1) {
      var _a2;
      for (const { name, value } of steps) {
        if (["grayscale", "sepia", "invert"].includes(name)) {
          const amount = Math.min(1, Math.max(0, value));
          const data = imageData.data;
          for (let i2 = 0; i2 < data.length; i2 += 4) {
            const r = data[i2], g2 = data[i2 + 1], b = data[i2 + 2];
            let red, green, blue;
            if (name === "grayscale") {
              red = green = blue = 0.2126 * r + 0.7152 * g2 + 0.0722 * b;
            } else if (name === "sepia") {
              red = 0.393 * r + 0.769 * g2 + 0.189 * b;
              green = 0.349 * r + 0.686 * g2 + 0.168 * b;
              blue = 0.272 * r + 0.534 * g2 + 0.131 * b;
            } else {
              red = 255 - r;
              green = 255 - g2;
              blue = 255 - b;
            }
            data[i2] = r + (red - r) * amount;
            data[i2 + 1] = g2 + (green - g2) * amount;
            data[i2 + 2] = b + (blue - b) * amount;
          }
          continue;
        }
        const filter = (_a2 = Konva2.Filters) === null || _a2 === void 0 ? void 0 : _a2[Util._capitalize(name)];
        if (!filter)
          continue;
        const context = Object.create(this);
        context.attrs = { ...this.attrs };
        if (name === "blur")
          context.attrs.blurRadius = value * 0.5;
        if (name === "brightness")
          context.attrs.brightness = value;
        if (name === "contrast")
          context.attrs.contrast = 100 * (Math.sqrt(value) - 1);
        filter.call(context, imageData, pixelRatio);
      }
    };
  }
  var ABSOLUTE_OPACITY = "absoluteOpacity";
  var ABSOLUTE_TRANSFORM = "absoluteTransform";
  var CHANGE = "Change";
  var CHILDREN = "children";
  var KONVA = "konva";
  var LISTENING = "listening";
  var MOUSEENTER = "mouseenter";
  var MOUSELEAVE = "mouseleave";
  var POINTERENTER = "pointerenter";
  var POINTERLEAVE = "pointerleave";
  var TOUCHENTER = "touchenter";
  var TOUCHLEAVE = "touchleave";
  var NON_BUBBLING_EVENTS = [
    MOUSEENTER,
    MOUSELEAVE,
    POINTERENTER,
    POINTERLEAVE,
    TOUCHENTER,
    TOUCHLEAVE
  ];
  var SET2 = "set";
  var SHAPE = "Shape";
  var SPACE = " ";
  var STAGE = "stage";
  var TRANSFORM = "transform";
  var UPPER_STAGE = "Stage";
  var VISIBLE = "visible";
  var TRANSFORM_CHANGE_STR = [
    "xChange.konva",
    "yChange.konva",
    "scaleXChange.konva",
    "scaleYChange.konva",
    "skewXChange.konva",
    "skewYChange.konva",
    "rotationChange.konva",
    "offsetXChange.konva",
    "offsetYChange.konva",
    "transformsEnabledChange.konva"
  ].join(SPACE);
  var idCounter = 1;
  var Node = class _Node {
    constructor(config2) {
      this._id = idCounter++;
      this.eventListeners = {};
      this.attrs = {};
      this.index = 0;
      this.parent = null;
      this._cache = {};
      this._canvasCache = null;
      this._batchingTransformChange = false;
      this._needClearTransformCache = false;
      this._filterUpToDate = false;
      this._isUnderCache = false;
      this._dragEventId = null;
      this._shouldFireChangeEvents = false;
      this.setAttrs(config2);
      this._shouldFireChangeEvents = true;
    }
    hasChildren() {
      return false;
    }
    _clearCache(attr) {
      if ((attr === TRANSFORM || attr === ABSOLUTE_TRANSFORM) && this._cache[attr]) {
        this._cache[attr].dirty = true;
      } else if (attr) {
        this._cache[attr] = void 0;
      } else {
        this._cache = {};
        if (this._attrsVersion !== void 0)
          this._attrsVersion++;
      }
    }
    // drop the cached canvases and give their memory back
    _releaseCanvasCache() {
      const cache = this._canvasCache;
      if (cache) {
        Util.releaseCanvas(cache.scene._canvas, cache.filter._canvas, ...cache.hit ? [cache.hit._canvas] : []);
        this._canvasCache = null;
      }
    }
    _getCache(attr, privateGetter) {
      let cache = this._cache[attr];
      const isTransform = attr === TRANSFORM || attr === ABSOLUTE_TRANSFORM;
      const invalid = cache === void 0 || isTransform && cache.dirty === true;
      if (invalid) {
        cache = privateGetter.call(this);
        this._cache[attr] = cache;
      }
      return cache;
    }
    _getCanvasCache() {
      return this._canvasCache;
    }
    /*
     * when the logic for a cached result depends on ancestor propagation, use this
     * method to clear self and children cache
     */
    _clearSelfAndDescendantCache(attr) {
      this._clearCache(attr);
      if (attr === void 0 || attr === ABSOLUTE_TRANSFORM) {
        this.fire("absoluteTransformChange");
      }
    }
    static _runAfterUpdateBatch(cb) {
      if (_Node._updateBatchDepth > 0) {
        _Node._pendingUpdates.add(cb);
      } else {
        cb();
      }
    }
    static _flushUpdateBatch() {
      if (_Node._updateBatchDepth > 0)
        return;
      const callbacks = _Node._pendingUpdates;
      if (!callbacks.size)
        return;
      _Node._pendingUpdates = /* @__PURE__ */ new Set();
      callbacks.forEach((callback2) => callback2());
    }
    static _updateBatch(fn) {
      _Node._updateBatchDepth++;
      try {
        return fn();
      } finally {
        _Node._updateBatchDepth--;
        _Node._flushUpdateBatch();
      }
    }
    static _beginUpdateBatch() {
      _Node._updateBatchDepth++;
      let finished = false;
      return () => {
        if (finished)
          return;
        finished = true;
        _Node._updateBatchDepth--;
        _Node._flushUpdateBatch();
      };
    }
    /**
     * clear cached canvas
     * @method
     * @name Konva.Node#clearCache
     * @returns {Konva.Node}
     * @example
     * node.clearCache();
     */
    clearCache() {
      this._releaseCanvasCache();
      this._clearSelfAndDescendantCache();
      this._requestDraw();
      return this;
    }
    /**
     *  cache node to improve drawing performance, apply filters, or create more accurate
     *  hit regions. For all basic shapes size of cache canvas will be automatically detected.
     *  If you need to cache your custom `Konva.Shape` instance you have to pass shape's bounding box
     *  properties. Look at [https://konvajs.org/docs/performance/Shape_Caching.html](https://konvajs.org/docs/performance/Shape_Caching.html) for more information.
     * @method
     * @name Konva.Node#cache
     * @param {Object} [config]
     * @param {Number} [config.x]
     * @param {Number} [config.y]
     * @param {Number} [config.width]
     * @param {Number} [config.height]
     * @param {Number} [config.offset]  increase canvas size by `offset` pixel in all directions.
     * @param {Boolean} [config.drawBorder] when set to true, a red border will be drawn around the cached
     *  region for debugging purposes
     * @param {Number} [config.pixelRatio] pixel ratio of the cache canvas, the canvas pixels per CSS pixel of the node. Default is `Konva.pixelRatio`, the device pixel ratio. A higher value keeps the cache sharp when the node is scaled up.
     * @param {Boolean} [config.imageSmoothingEnabled] control imageSmoothingEnabled property of created canvas for cache
     * @param {Number} [config.hitCanvasPixelRatio] change quality (or pixel ratio) of cached hit canvas.
     * @returns {Konva.Node}
     * @example
     * // cache a shape with the x,y position of the bounding box at the center and
     * // the width and height of the bounding box equal to the width and height of
     * // the shape obtained from shape.width() and shape.height()
     * image.cache();
     *
     * // cache a node and define the bounding box position and size
     * node.cache({
     *   x: -30,
     *   y: -30,
     *   width: 100,
     *   height: 200
     * });
     *
     * // cache a node and draw a red border around the bounding box
     * // for debugging purposes
     * node.cache({
     *   x: -30,
     *   y: -30,
     *   width: 100,
     *   height: 200,
     *   offset : 10,
     *   drawBorder: true
     * });
     */
    cache(config2) {
      const conf2 = config2 || {};
      let rect = {};
      if (conf2.x === void 0 || conf2.y === void 0 || conf2.width === void 0 || conf2.height === void 0) {
        const wasUnderCache = this._isUnderCache;
        this._isUnderCache = true;
        rect = this.getClientRect({
          skipTransform: true,
          relativeTo: this.getParent() || void 0
        });
        this._isUnderCache = wasUnderCache;
      }
      let x = conf2.x === void 0 ? Math.floor(rect.x) : conf2.x, y = conf2.y === void 0 ? Math.floor(rect.y) : conf2.y, width3 = Math.ceil(conf2.width || rect.x + rect.width - x), height3 = Math.ceil(conf2.height || rect.y + rect.height - y), pixelRatio = conf2.pixelRatio, offset = conf2.offset || 0, drawBorder = conf2.drawBorder || false, hitCanvasPixelRatio = conf2.hitCanvasPixelRatio || 1;
      if (width3 <= 0 || height3 <= 0 || !isFinite(x + y + width3 + height3)) {
        Util.error(`Can not cache the node. Its size is 0 or its bounds are not finite numbers (${x}, ${y}, ${width3}x${height3}). Caching is skipped.`);
        return this;
      }
      width3 += offset * 2;
      height3 += offset * 2;
      x -= offset;
      y -= offset;
      const cachedSceneCanvas = new SceneCanvas({
        pixelRatio,
        width: width3,
        height: height3
      }), cachedFilterCanvas = new SceneCanvas({
        pixelRatio,
        width: 0,
        height: 0,
        willReadFrequently: true
      }), sceneContext = cachedSceneCanvas.getContext();
      cachedSceneCanvas.isCache = true;
      this._releaseCanvasCache();
      this._filterUpToDate = false;
      if (conf2.imageSmoothingEnabled === false) {
        cachedSceneCanvas.getContext()._context.imageSmoothingEnabled = false;
        cachedFilterCanvas.getContext()._context.imageSmoothingEnabled = false;
      }
      sceneContext.save();
      sceneContext.translate(-x, -y);
      this._isUnderCache = true;
      this._clearSelfAndDescendantCache(ABSOLUTE_OPACITY);
      try {
        this.drawScene(cachedSceneCanvas, this);
      } catch (e) {
        Util.releaseCanvas(cachedSceneCanvas._canvas);
        throw e;
      } finally {
        this._isUnderCache = false;
        this._clearSelfAndDescendantCache(ABSOLUTE_OPACITY);
        sceneContext.restore();
        cachedSceneCanvas._releaseIsolationCanvas();
      }
      if (drawBorder) {
        sceneContext.save();
        sceneContext.beginPath();
        sceneContext.rect(0, 0, width3, height3);
        sceneContext.closePath();
        sceneContext.setAttr("strokeStyle", "red");
        sceneContext.setAttr("lineWidth", 5);
        sceneContext.stroke();
        sceneContext.restore();
      }
      this._canvasCache = {
        scene: cachedSceneCanvas,
        filter: cachedFilterCanvas,
        // the hit canvas is built on demand (see _getCachedHitCanvas)
        hit: null,
        hitConfig: {
          pixelRatio: hitCanvasPixelRatio,
          width: width3,
          height: height3
        },
        x,
        y
      };
      this._clearSelfAndDescendantCache();
      this._requestDraw();
      return this;
    }
    // build the hit canvas of a cached node lazily - only when the hit graph
    // is actually needed, so a non-listening node never allocates it
    // https://github.com/konvajs/konva/issues/2009
    _getCachedHitCanvas(top2) {
      if (top2 === this) {
        return null;
      }
      const cache = this._getCanvasCache();
      if (!cache) {
        return null;
      }
      if (cache.hit) {
        return cache.hit;
      }
      const hitCanvas = new HitCanvas(cache.hitConfig);
      hitCanvas.isCache = true;
      const hitContext = hitCanvas.getContext();
      hitContext.save();
      hitContext.translate(-cache.x, -cache.y);
      this.drawHit(hitCanvas, this);
      hitContext.restore();
      cache.hit = hitCanvas;
      return hitCanvas;
    }
    /**
     * determine if node is currently cached
     * @method
     * @name Konva.Node#isCached
     * @returns {Boolean}
     */
    isCached() {
      return !!this._canvasCache;
    }
    /**
     * Return client rectangle {x, y, width, height} of node. This rectangle also include all styling (strokes, shadows, etc).
     * The purpose of the method is similar to getBoundingClientRect API of the DOM.
     * Non-scaling stroke padding is converted from its drawing canvas to the requested coordinates.
     * Cached strokes use the cache's coordinates; their pixels scale with the cached bitmap.
     * @method
     * @name Konva.Node#getClientRect
     * @param {Object} config
     * @param {Boolean} [config.skipTransform] should we apply transform to node for calculating rect?
     * @param {Boolean} [config.skipShadow] should we apply shadow to the node for calculating bound box?
     * @param {Boolean} [config.skipStroke] should we apply stroke to the node for calculating bound box?
     * @param {Object} [config.relativeTo] calculate client rect relative to one of the parents
     * @returns {Object} rect with {x, y, width, height} properties
     * @example
     * var rect = new Konva.Rect({
     *      width : 100,
     *      height : 100,
     *      x : 50,
     *      y : 50,
     *      strokeWidth : 4,
     *      stroke : 'black',
     *      offsetX : 50,
     *      scaleY : 2
     * });
     *
     * // get client rect without think off transformations (position, rotation, scale, offset, etc)
     * rect.getClientRect({ skipTransform: true});
     * // returns {
     * //     x : -2,   // two pixels for stroke / 2
     * //     y : -2,
     * //     width : 104, // increased by 4 for stroke
     * //     height : 104
     * //}
     *
     * // get client rect with transformation applied
     * rect.getClientRect();
     * // returns Object {x: -2, y: 46, width: 104, height: 208}
     */
    getClientRect(config2) {
      throw new Error('abstract "getClientRect" method call');
    }
    _getCachedSceneRect(config2) {
      const cache = config2._forDrawing && !this._isUnderCache && this._getCanvasCache();
      if (!cache)
        return;
      const rect = {
        x: cache.x,
        y: cache.y,
        width: cache.scene.width / cache.scene.pixelRatio,
        height: cache.scene.height / cache.scene.pixelRatio
      };
      return config2.skipTransform ? rect : this._transformedRect(rect, config2.relativeTo);
    }
    _transformedRect(rect, top2) {
      return this.getAbsoluteTransform(top2)._getTransformedRect(rect);
    }
    _drawCachedSceneCanvas(context) {
      context.save();
      context._applyOpacity(this);
      context._applyGlobalCompositeOperation(this);
      const canvasCache = this._getCanvasCache();
      context.translate(canvasCache.x, canvasCache.y);
      const cacheCanvas = this._getCachedSceneCanvas();
      const ratio = cacheCanvas.pixelRatio;
      context.drawImage(cacheCanvas._canvas, 0, 0, cacheCanvas.width / ratio, cacheCanvas.height / ratio);
      context.restore();
    }
    _drawCachedHitCanvas(context, hitCanvas) {
      const canvasCache = this._getCanvasCache();
      context.save();
      context.translate(canvasCache.x, canvasCache.y);
      context.drawImage(hitCanvas._canvas, 0, 0, hitCanvas.width / hitCanvas.pixelRatio, hitCanvas.height / hitCanvas.pixelRatio);
      context.restore();
    }
    _getCachedSceneCanvas() {
      let filters = this.filters(), cachedCanvas = this._getCanvasCache(), sceneCanvas = cachedCanvas.scene, filterCanvas = cachedCanvas.filter, filterContext = filterCanvas.getContext(), len, imageData, n, filter;
      if (!filters || filters.length === 0) {
        return sceneCanvas;
      }
      if (this._filterUpToDate) {
        return filterCanvas;
      }
      let useNativeOnly = true;
      for (let i2 = 0; i2 < filters.length; i2++) {
        if (typeof filters[i2] !== "string" || !isCSSFiltersSupported()) {
          useNativeOnly = false;
          break;
        }
      }
      const ratio = sceneCanvas.pixelRatio;
      filterCanvas.setSizeIfChanged(sceneCanvas._logicalWidth, sceneCanvas._logicalHeight);
      if (useNativeOnly) {
        const finalFilter = filters.join(" ").replace(/url\((?:[^()"']|"[^"]*"|'[^']*')*\)|"[^"]*"|'[^']*'|([-+]?(?:\d*\.)?\d+(?:e[-+]?\d+)?)(px|em|rem|ex|ch|cap|ic|lh|rlh|vw|vh|vmin|vmax|cm|mm|q|in|pt|pc)\b/gi, (token, value, unit2) => value === void 0 ? token : `${Number(value) * ratio}${unit2}`);
        filterContext.clear();
        filterContext.save();
        filterContext.setAttr("filter", finalFilter);
        filterContext.drawImage(sceneCanvas._canvas, 0, 0, sceneCanvas.getWidth() / ratio, sceneCanvas.getHeight() / ratio);
        filterContext.restore();
        this._filterUpToDate = true;
        return filterCanvas;
      }
      try {
        len = filters.length;
        filterContext.clear();
        filterContext.drawImage(sceneCanvas._canvas, 0, 0, sceneCanvas.getWidth() / ratio, sceneCanvas.getHeight() / ratio);
        imageData = filterContext.getImageData(0, 0, filterCanvas.getWidth(), filterCanvas.getHeight());
        for (n = 0; n < len; n++) {
          filter = filters[n];
          if (typeof filter === "string") {
            filter = parseCSSFilters(filter);
          }
          filter.call(this, imageData, ratio);
        }
        filterContext.putImageData(imageData, 0, 0);
      } catch (e) {
        Util.error("Unable to apply filter. " + e.message + " This post my help you https://konvajs.org/docs/posts/Tainted_Canvas.html.");
      }
      this._filterUpToDate = true;
      return filterCanvas;
    }
    /**
     * bind events to the node. KonvaJS supports mouseover, mousemove,
     *  mouseout, mouseenter, mouseleave, mousedown, mouseup, wheel, contextmenu, click, dblclick, touchstart, touchmove,
     *  touchend, tap, dbltap, dragstart, dragmove, dragend and destroy events.
     *  Pass in a string of events delimited by a space to bind multiple events at once
     *  such as 'mousedown mouseup mousemove'. Include a namespace to bind an
     *  event by name such as 'click.foobar'.
     * @method
     * @name Konva.Node#on
     * @param {String} evtStr e.g. 'click', 'mousedown touchstart', 'mousedown.foo touchstart.foo'
     * @param {Function} handler The handler function. The first argument of that function is event object. Event object has `target` as main target of the event, `currentTarget` as current node listener and `evt` as native browser event.
     * @returns {Konva.Node}
     * @example
     * // add click listener
     * node.on('click', function() {
     *   console.log('you clicked me!');
     * });
     *
     * // get the target node
     * node.on('click', function(evt) {
     *   console.log(evt.target);
     * });
     *
     * // stop event propagation
     * node.on('click', function(evt) {
     *   evt.cancelBubble = true;
     * });
     *
     * // bind multiple listeners
     * node.on('click touchstart', function() {
     *   console.log('you clicked/touched me!');
     * });
     *
     * // namespace listener
     * node.on('click.foo', function() {
     *   console.log('you clicked/touched me!');
     * });
     *
     * // get the event type
     * node.on('click tap', function(evt) {
     *   var eventType = evt.type;
     * });
     *
     * // get native event object
     * node.on('click tap', function(evt) {
     *   var nativeEvent = evt.evt;
     * });
     *
     * // for change events, get the old and new val
     * node.on('xChange', function(evt) {
     *   var oldVal = evt.oldVal;
     *   var newVal = evt.newVal;
     * });
     *
     * // get event targets
     * // with event delegations
     * layer.on('click', 'Group', function(evt) {
     *   var shape = evt.target;
     *   var group = evt.currentTarget;
     * });
     */
    on(...args) {
      this._prepareListeners();
      const evtStr = args[0];
      const selectorOrHandler = args[1];
      const handler = args[2];
      if (args.length === 3) {
        return this._delegate.apply(this, args);
      }
      const events = evtStr.split(SPACE);
      for (let n = 0; n < events.length; n++) {
        const event = events[n];
        const parts = event.split(".");
        const baseEvent = parts[0];
        const name = parts[1] || "";
        if (!this.eventListeners[baseEvent]) {
          this.eventListeners[baseEvent] = [];
        }
        this.eventListeners[baseEvent].push({ name, handler: selectorOrHandler });
      }
      return this;
    }
    /**
     * remove event bindings from the node. Pass in a string of
     *  event types delimmited by a space to remove multiple event
     *  bindings at once such as 'mousedown mouseup mousemove'.
     *  include a namespace to remove an event binding by name
     *  such as 'click.foobar'. If you only give a name like '.foobar',
     *  all events in that namespace will be removed.
     * @method
     * @name Konva.Node#off
     * @param {String} evtStr e.g. 'click', 'mousedown touchstart', '.foobar'
     * @returns {Konva.Node}
     * @example
     * // remove listener
     * node.off('click');
     *
     * // remove multiple listeners
     * node.off('click touchstart');
     *
     * // remove listener by name
     * node.off('click.foo');
     */
    // listeners added to a prototype go into its own map, not the parent's,
    // and the lists flattened from the prototype chain so far are stale
    _prepareListeners() {
      if (this === this.constructor.prototype) {
        if (!this.hasOwnProperty("eventListeners")) {
          this.eventListeners = {};
        }
        _Node.protoListenerMap = /* @__PURE__ */ new WeakMap();
      }
    }
    off(evtStr, callback2) {
      this._prepareListeners();
      let events = (evtStr || "").split(SPACE), len = events.length, n, t, event, parts, baseEvent, name;
      if (!evtStr) {
        for (t in this.eventListeners) {
          this._off(t);
        }
      }
      for (n = 0; n < len; n++) {
        event = events[n];
        parts = event.split(".");
        baseEvent = parts[0];
        name = parts[1];
        if (baseEvent) {
          if (this.eventListeners[baseEvent]) {
            this._off(baseEvent, name, callback2);
          }
        } else {
          for (t in this.eventListeners) {
            this._off(t, name, callback2);
          }
        }
      }
      return this;
    }
    // some event aliases for third party integration like HammerJS
    dispatchEvent(evt) {
      const e = {
        target: this,
        type: evt.type,
        evt
      };
      this.fire(evt.type, e);
      return this;
    }
    addEventListener(type2, handler) {
      this.on(type2, function(evt) {
        handler.call(this, evt.evt);
      });
      return this;
    }
    removeEventListener(type2) {
      this.off(type2);
      return this;
    }
    // like node.on
    _delegate(event, selector, handler) {
      const stopNode = this;
      this.on(event, function(evt) {
        const targets = evt.target.findAncestors(selector, true, stopNode);
        for (let i2 = 0; i2 < targets.length; i2++) {
          evt = Util.cloneObject(evt);
          evt.currentTarget = targets[i2];
          handler.call(targets[i2], evt);
        }
      });
      return this;
    }
    /**
     * remove a node from parent, but don't destroy. You can reuse the node later.
     * @method
     * @name Konva.Node#remove
     * @returns {Konva.Node}
     * @example
     * node.remove();
     */
    remove() {
      if (this.isDragging()) {
        this.stopDrag();
      }
      DD._dragElements.delete(this._id);
      DD._dragElements.forEach((elem, key) => {
        if (this.isAncestorOf(elem.node)) {
          DD._dragElements.delete(key);
        }
      });
      this._remove();
      return this;
    }
    _clearCaches() {
      this._clearSelfAndDescendantCache(ABSOLUTE_TRANSFORM);
      this._clearSelfAndDescendantCache(ABSOLUTE_OPACITY);
      this._clearSelfAndDescendantCache(STAGE);
      this._clearSelfAndDescendantCache(VISIBLE);
      this._clearSelfAndDescendantCache(LISTENING);
    }
    _remove() {
      const parent = this.getParent();
      if (parent && parent.children) {
        parent.children.splice(this.index, 1);
        parent._setChildrenIndices();
        this.parent = null;
      }
      this._clearCaches();
    }
    /**
     * remove and destroy a node. Kill it and delete forever! You should not reuse node after destroy().
     * If the node is a container (Group, Stage or Layer) it will destroy all children too.
     * The node fires a `destroy` event first, so anything holding a reference to it can let go.
     * When an ancestor is being destroyed the node is already detached from its parent at that point.
     * @method
     * @name Konva.Node#destroy
     * @example
     * node.on('destroy', () => console.log('gone'));
     * node.destroy();
     */
    destroy() {
      this._fire("destroy", { target: this });
      releaseCapturesOf(this);
      this.remove();
      this.clearCache();
      return this;
    }
    /**
     * get attr
     * @method
     * @name Konva.Node#getAttr
     * @param {String} attr
     * @returns {Integer|String|Object|Array}
     * @example
     * var x = node.getAttr('x');
     */
    getAttr(attr) {
      const method = "get" + Util._capitalize(attr);
      if (Util._isFunction(this[method])) {
        return this[method]();
      }
      return this.attrs[attr];
    }
    /**
     * get ancestors
     * @method
     * @name Konva.Node#getAncestors
     * @returns {Array}
     * @example
     * shape.getAncestors().forEach(function(node) {
     *   console.log(node.id());
     * })
     */
    getAncestors() {
      let parent = this.getParent(), ancestors = [];
      while (parent) {
        ancestors.push(parent);
        parent = parent.getParent();
      }
      return ancestors;
    }
    /**
     * get attrs object literal
     * @method
     * @name Konva.Node#getAttrs
     * @returns {Object}
     */
    getAttrs() {
      return this.attrs || {};
    }
    /**
     * set multiple attrs at once using an object literal
     * @method
     * @name Konva.Node#setAttrs
     * @param {Object} config object containing key value pairs
     * @returns {Konva.Node}
     * @example
     * node.setAttrs({
     *   x: 5,
     *   fill: 'red'
     * });
     */
    setAttrs(config2) {
      this._batchTransformChanges(() => {
        let key, method;
        if (!config2) {
          return this;
        }
        for (key in config2) {
          if (key === CHILDREN) {
            continue;
          }
          method = SET2 + Util._capitalize(key);
          if (Util._isFunction(this[method])) {
            this[method](config2[key]);
          } else {
            this._setAttr(key, config2[key]);
          }
        }
      });
      return this;
    }
    /**
     * determine if node is listening for events by taking into account ancestors.
     *
     * Parent    | Self      | isListening
     * listening | listening |
     * ----------+-----------+------------
     * T         | T         | T
     * T         | F         | F
     * F         | T         | F
     * F         | F         | F
     *
     * @method
     * @name Konva.Node#isListening
     * @returns {Boolean}
     */
    isListening() {
      return this._getCache(LISTENING, this._isListening);
    }
    _isListening(relativeTo) {
      const listening = this.listening();
      if (!listening) {
        return false;
      }
      const parent = this.getParent();
      if (parent && parent !== relativeTo && this !== relativeTo) {
        return parent._isListening(relativeTo);
      } else {
        return true;
      }
    }
    /**
     * determine if node is visible by taking into account ancestors.
     *
     * Parent    | Self      | isVisible
     * visible   | visible   |
     * ----------+-----------+------------
     * T         | T         | T
     * T         | F         | F
     * F         | T         | F
     * F         | F         | F
     * @method
     * @name Konva.Node#isVisible
     * @returns {Boolean}
     */
    isVisible() {
      return this._getCache(VISIBLE, this._isVisible);
    }
    _isVisible(relativeTo) {
      const visible = this.visible();
      if (!visible) {
        return false;
      }
      const parent = this.getParent();
      if (parent && parent !== relativeTo && this !== relativeTo) {
        return parent._isVisible(relativeTo);
      } else {
        return true;
      }
    }
    shouldDrawHit(top2) {
      if (top2) {
        return this._isVisible(top2) && this._isListening(top2);
      }
      return this.isListening() && this.isVisible();
    }
    /**
     * show node. set visible = true
     * @method
     * @name Konva.Node#show
     * @returns {Konva.Node}
     */
    show() {
      this.visible(true);
      return this;
    }
    /**
     * hide node.  Hidden nodes are no longer detectable
     * @method
     * @name Konva.Node#hide
     * @returns {Konva.Node}
     */
    hide() {
      this.visible(false);
      return this;
    }
    getZIndex() {
      return this.index || 0;
    }
    /**
     * get absolute z-index which takes into account sibling
     *  and ancestor indices
     * @method
     * @name Konva.Node#getAbsoluteZIndex
     * @returns {Integer}
     */
    getAbsoluteZIndex() {
      let depth = this.getDepth(), that = this, index = 0, nodes, len, n, child;
      function addChildren(children) {
        nodes = [];
        len = children.length;
        for (n = 0; n < len; n++) {
          child = children[n];
          index++;
          if (child.nodeType !== SHAPE) {
            nodes = nodes.concat(child.children);
          }
          if (child._id === that._id) {
            n = len;
          }
        }
        if (nodes.length > 0 && nodes[0].getDepth() <= depth) {
          addChildren(nodes);
        }
      }
      const stage2 = this.getStage();
      if (that.nodeType !== UPPER_STAGE && stage2) {
        addChildren(stage2.children);
      }
      return index;
    }
    /**
     * get node depth in node tree.  Returns an integer.
     *  e.g. Stage depth will always be 0.  Layers will always be 1.  Groups and Shapes will always
     *  be >= 2
     * @method
     * @name Konva.Node#getDepth
     * @returns {Integer}
     * @example
     * var depth = shape.getDepth(); // 2 for a shape right inside of a layer
     */
    getDepth() {
      let depth = 0, parent = this.parent;
      while (parent) {
        depth++;
        parent = parent.parent;
      }
      return depth;
    }
    // sometimes we do several attributes changes
    // like node.position(pos)
    // for performance reasons, lets batch transform reset
    // so it work faster
    _batchTransformChanges(func) {
      if (this._batchingTransformChange) {
        func();
        return;
      }
      _Node._updateBatch(() => {
        this._batchingTransformChange = true;
        try {
          func();
        } finally {
          this._batchingTransformChange = false;
          if (this._needClearTransformCache) {
            this._needClearTransformCache = false;
            this._clearCache(TRANSFORM);
            this._clearSelfAndDescendantCache(ABSOLUTE_TRANSFORM);
          }
        }
      });
    }
    setPosition(pos) {
      this._batchTransformChanges(() => {
        this.x(pos.x);
        this.y(pos.y);
      });
      return this;
    }
    getPosition() {
      return {
        x: this.x(),
        y: this.y()
      };
    }
    /**
     * get position of first pointer (like mouse or first touch) relative to local coordinates of current node
     * @method
     * @name Konva.Node#getRelativePointerPosition
     * @returns {Konva.Node}
     * @example
     *
     * // let's think we have a rectangle at position x = 10, y = 10
     * // now we clicked at x = 15, y = 15 of the stage
     * // if you want to know position of the click, related to the rectangle you can use
     * rect.getRelativePointerPosition();
     */
    getRelativePointerPosition() {
      const stage2 = this.getStage();
      if (!stage2) {
        return null;
      }
      const pos = stage2.getPointerPosition();
      if (!pos) {
        return null;
      }
      const transform = this.getAbsoluteTransform().copy();
      transform.invert();
      return transform.point(pos);
    }
    /**
     * get absolute position of a node. That function can be used to calculate absolute position, but relative to any ancestor
     * @method
     * @name Konva.Node#getAbsolutePosition
     * @param {Object} [top] optional ancestor node
     * @returns {Konva.Node}
     * @example
     *
     * // returns absolute position relative to top-left corner of canvas
     * node.getAbsolutePosition();
     *
     * // calculate absolute position of node, inside stage
     * // so stage transforms are ignored
     * node.getAbsolutePosition(stage)
     */
    getAbsolutePosition(top2) {
      const absoluteMatrix = this.getAbsoluteTransform(top2).getMatrix(), absoluteTransform = new Transform(), offset = this.offset();
      absoluteTransform.m = absoluteMatrix.slice();
      absoluteTransform.translate(offset.x, offset.y);
      return absoluteTransform.getTranslation();
    }
    setAbsolutePosition(pos) {
      const { x, y, ...origTrans } = this._clearTransform();
      this.attrs.x = x;
      this.attrs.y = y;
      this._clearCache(TRANSFORM);
      const it = this._getAbsoluteTransform().copy();
      const invertible = it.isInvertible();
      it.invert();
      it.translate(pos.x, pos.y);
      const { x: dx, y: dy } = it.getTranslation();
      this._setTransform(origTrans);
      if (invertible) {
        this.setPosition({ x: this.attrs.x + dx, y: this.attrs.y + dy });
      } else {
        Util.warn("Cannot set the absolute position: the absolute transform is not invertible (an ancestor has a zero scale).");
      }
      this._clearCache(TRANSFORM);
      this._clearSelfAndDescendantCache(ABSOLUTE_TRANSFORM);
      return this;
    }
    _setTransform(trans) {
      let key;
      for (key in trans) {
        this.attrs[key] = trans[key];
      }
    }
    _clearTransform() {
      const trans = {
        x: this.x(),
        y: this.y(),
        rotation: this.rotation(),
        scaleX: this.scaleX(),
        scaleY: this.scaleY(),
        offsetX: this.offsetX(),
        offsetY: this.offsetY(),
        skewX: this.skewX(),
        skewY: this.skewY()
      };
      this.attrs.x = 0;
      this.attrs.y = 0;
      this.attrs.rotation = 0;
      this.attrs.scaleX = 1;
      this.attrs.scaleY = 1;
      this.attrs.offsetX = 0;
      this.attrs.offsetY = 0;
      this.attrs.skewX = 0;
      this.attrs.skewY = 0;
      return trans;
    }
    /**
     * move node by an amount relative to its current position
     * @method
     * @name Konva.Node#move
     * @param {Object} change
     * @param {Number} change.x
     * @param {Number} change.y
     * @returns {Konva.Node}
     * @example
     * // move node in x direction by 1px and y direction by 2px
     * node.move({
     *   x: 1,
     *   y: 2
     * });
     */
    move(change) {
      let changeX = change.x, changeY = change.y, x = this.x(), y = this.y();
      if (changeX !== void 0) {
        x += changeX;
      }
      if (changeY !== void 0) {
        y += changeY;
      }
      this.setPosition({ x, y });
      return this;
    }
    /**
     * rotate node by an amount in degrees relative to its current rotation
     * @method
     * @name Konva.Node#rotate
     * @param {Number} theta
     * @returns {Konva.Node}
     */
    rotate(theta) {
      this.rotation(this.rotation() + theta);
      return this;
    }
    /**
     * move node to the top of its siblings
     * @method
     * @name Konva.Node#moveToTop
     * @returns {Boolean}
     */
    moveToTop() {
      if (!this.parent) {
        Util.warn("Node has no parent. moveToTop function is ignored.");
        return false;
      }
      const index = this.index, len = this.parent.children.length;
      if (index < len - 1) {
        this.parent.children.splice(index, 1);
        this.parent.children.push(this);
        this.parent._setChildrenIndices();
        return true;
      }
      return false;
    }
    /**
     * move node up
     * @method
     * @name Konva.Node#moveUp
     * @returns {Boolean} flag is moved or not
     */
    moveUp() {
      if (!this.parent) {
        Util.warn("Node has no parent. moveUp function is ignored.");
        return false;
      }
      const index = this.index, len = this.parent.children.length;
      if (index < len - 1) {
        this.parent.children.splice(index, 1);
        this.parent.children.splice(index + 1, 0, this);
        this.parent._setChildrenIndices();
        return true;
      }
      return false;
    }
    /**
     * move node down
     * @method
     * @name Konva.Node#moveDown
     * @returns {Boolean}
     */
    moveDown() {
      if (!this.parent) {
        Util.warn("Node has no parent. moveDown function is ignored.");
        return false;
      }
      const index = this.index;
      if (index > 0) {
        this.parent.children.splice(index, 1);
        this.parent.children.splice(index - 1, 0, this);
        this.parent._setChildrenIndices();
        return true;
      }
      return false;
    }
    /**
     * move node to the bottom of its siblings
     * @method
     * @name Konva.Node#moveToBottom
     * @returns {Boolean}
     */
    moveToBottom() {
      if (!this.parent) {
        Util.warn("Node has no parent. moveToBottom function is ignored.");
        return false;
      }
      const index = this.index;
      if (index > 0) {
        this.parent.children.splice(index, 1);
        this.parent.children.unshift(this);
        this.parent._setChildrenIndices();
        return true;
      }
      return false;
    }
    setZIndex(zIndex) {
      if (!this.parent) {
        Util.warn("Node has no parent. zIndex parameter is ignored.");
        return this;
      }
      if (zIndex < 0 || zIndex >= this.parent.children.length) {
        Util.warn("Unexpected value " + zIndex + " for zIndex property. zIndex is just index of a node in children of its parent. Expected value is from 0 to " + (this.parent.children.length - 1) + ".");
      }
      const index = this.index;
      this.parent.children.splice(index, 1);
      this.parent.children.splice(zIndex, 0, this);
      this.parent._setChildrenIndices();
      return this;
    }
    /**
     * get absolute opacity
     * @method
     * @name Konva.Node#getAbsoluteOpacity
     * @returns {Number}
     */
    getAbsoluteOpacity() {
      return this._getCache(ABSOLUTE_OPACITY, this._getAbsoluteOpacity);
    }
    _getAbsoluteOpacity() {
      let absOpacity = this.opacity();
      const parent = this.getParent();
      if (parent && !parent._isUnderCache) {
        absOpacity *= parent.getAbsoluteOpacity();
      }
      return absOpacity;
    }
    /**
     * move node to another container
     * @method
     * @name Konva.Node#moveTo
     * @param {Container} newContainer
     * @returns {Konva.Node}
     * @example
     * // move node from current layer into layer2
     * node.moveTo(layer2);
     */
    moveTo(newContainer) {
      if (this.getParent() !== newContainer) {
        this._remove();
        newContainer.add(this);
      }
      return this;
    }
    /**
     * convert Node into an object for serialization.  Returns an object.
     * @method
     * @name Konva.Node#toObject
     * @returns {Object}
     */
    toObject() {
      var _a2;
      const attrs = this.getAttrs();
      let key, val, nonPlainObject;
      const obj = {
        attrs: {},
        className: this.getClassName()
      };
      for (key in attrs) {
        val = attrs[key];
        if (val instanceof TypedArray) {
          val = Array.from(val);
        }
        nonPlainObject = Util.isObject(val) && !Util._isPlainObject(val) && !Util._isArray(val);
        if (nonPlainObject) {
          continue;
        }
        if (((_a2 = this["get" + Util._capitalize(key)]) === null || _a2 === void 0 ? void 0 : _a2._def) !== val || key === "brightness" || key === "threshold") {
          obj.attrs[key] = key === "filters" && Util._isArray(val) ? val.filter((filter) => typeof filter === "string") : Util.isObject(val) ? Util._prepareToStringify(val) : val;
        }
      }
      return obj;
    }
    /**
     * convert Node into a JSON string.  Returns a JSON string.
     * @method
     * @name Konva.Node#toJSON
     * @returns {String}
     */
    toJSON() {
      return JSON.stringify(this.toObject());
    }
    /**
     * get parent container
     * @method
     * @name Konva.Node#getParent
     * @returns {Konva.Node}
     */
    getParent() {
      return this.parent;
    }
    /**
     * get all ancestors (parent then parent of the parent, etc) of the node
     * @method
     * @name Konva.Node#findAncestors
     * @param {String} selector selector for search
     * @param {Boolean} [includeSelf] show we think that node is ancestro itself?
     * @param {Konva.Node} [stopNode] optional node where we need to stop searching (one of ancestors)
     * @returns {Array} [ancestors]
     * @example
     * // get one of the parent group
     * var parentGroups = node.findAncestors('Group');
     */
    findAncestors(selector, includeSelf, stopNode) {
      const res = [];
      if (includeSelf && this._isMatch(selector)) {
        res.push(this);
      }
      let ancestor = this.parent;
      while (ancestor) {
        if (ancestor === stopNode) {
          return res;
        }
        if (ancestor._isMatch(selector)) {
          res.push(ancestor);
        }
        ancestor = ancestor.parent;
      }
      return res;
    }
    isAncestorOf(node) {
      return false;
    }
    /**
     * get ancestor (parent or parent of the parent, etc) of the node that match passed selector
     * @method
     * @name Konva.Node#findAncestor
     * @param {String} selector selector for search
     * @param {Boolean} [includeSelf] show we think that node is ancestro itself?
     * @param {Konva.Node} [stopNode] optional node where we need to stop searching (one of ancestors)
     * @returns {Konva.Node} ancestor
     * @example
     * // get one of the parent group
     * var group = node.findAncestors('.mygroup');
     */
    findAncestor(selector, includeSelf, stopNode) {
      return this.findAncestors(selector, includeSelf, stopNode)[0];
    }
    // is current node match passed selector?
    _isMatch(selector) {
      if (!selector) {
        return false;
      }
      if (typeof selector === "function") {
        return selector(this);
      }
      let selectorArr = selector.replace(/ /g, "").split(","), len = selectorArr.length, n, sel;
      for (n = 0; n < len; n++) {
        sel = selectorArr[n];
        if (!Util.isValidSelector(sel)) {
          Util.warn('Selector "' + sel + '" is invalid. Allowed selectors examples are "#foo", ".bar" or "Group".');
          Util.warn('If you have a custom shape with such className, please change it to start with upper letter like "Triangle".');
          Util.warn("Konva is awesome, right?");
        }
        if (sel.charAt(0) === "#") {
          if (this.id() === sel.slice(1)) {
            return true;
          }
        } else if (sel.charAt(0) === ".") {
          if (this.hasName(sel.slice(1))) {
            return true;
          }
        } else if (this.className === sel || this.nodeType === sel) {
          return true;
        }
      }
      return false;
    }
    /**
     * get layer ancestor
     * @method
     * @name Konva.Node#getLayer
     * @returns {Konva.Layer}
     */
    getLayer() {
      const parent = this.getParent();
      return parent ? parent.getLayer() : null;
    }
    /**
     * get stage ancestor
     * @method
     * @name Konva.Node#getStage
     * @returns {Konva.Stage}
     */
    getStage() {
      return this._getCache(STAGE, this._getStage);
    }
    _getStage() {
      const parent = this.getParent();
      if (parent) {
        return parent.getStage();
      } else {
        return null;
      }
    }
    /**
     * fire event
     * @method
     * @name Konva.Node#fire
     * @param {String} eventType event type.  can be a regular event, like click, mouseover, or mouseout, or it can be a custom event, like myCustomEvent
     * @param {Event} [evt] event object
     * @param {Boolean} [bubble] setting the value to false, or leaving it undefined, will result in the event
     *  not bubbling.  Setting the value to true will result in the event bubbling.
     * @returns {Konva.Node}
     * @example
     * // manually fire click event
     * node.fire('click');
     *
     * // fire custom event
     * node.fire('foo');
     *
     * // fire custom event with custom event object
     * node.fire('foo', {
     *   bar: 10
     * });
     *
     * // fire click event that bubbles
     * node.fire('click', null, true);
     */
    fire(eventType, evt, bubble) {
      evt = evt || {};
      evt.target = evt.target || this;
      if (bubble) {
        this._fireAndBubble(eventType, evt);
      } else {
        this._fire(eventType, evt);
      }
      return this;
    }
    /**
     * get absolute transform of the node which takes into
     *  account its ancestor transforms
     * @method
     * @name Konva.Node#getAbsoluteTransform
     * @returns {Konva.Transform}
     */
    getAbsoluteTransform(top2) {
      if (top2 || this._hasCachedAncestor()) {
        return this._getAbsoluteTransform(top2);
      }
      return this._getCache(ABSOLUTE_TRANSFORM, this._getCachedAbsoluteTransform);
    }
    _hasCachedAncestor() {
      let parent = this.parent;
      while (parent) {
        if (parent.isCached()) {
          return true;
        }
        parent = parent.parent;
      }
      return false;
    }
    // relative to `top`: the transforms of `top` and of its ancestors are
    // left out. Goes through the parent, so an ancestor that redefines its
    // absolute transform (Konva.Transformer) is honoured
    _getAbsoluteTransform(top2) {
      const at = new Transform();
      if (this === top2) {
        return at;
      }
      if (this.parent && this.parent !== top2) {
        this.parent.getAbsoluteTransform(top2).copyInto(at);
      }
      return this._multiplyOwnTransform(at);
    }
    // the cached transform of the parent, then the own one
    _getCachedAbsoluteTransform() {
      const at = this._cache[ABSOLUTE_TRANSFORM] || new Transform();
      if (this.parent) {
        this.parent.getAbsoluteTransform().copyInto(at);
      } else {
        at.reset();
      }
      this._multiplyOwnTransform(at);
      at.dirty = false;
      return at;
    }
    _multiplyOwnTransform(at) {
      const transformsEnabled = this.transformsEnabled();
      if (transformsEnabled === "all") {
        at.multiply(this.getTransform());
      } else if (transformsEnabled === "position") {
        const x = this.attrs.x || 0;
        const y = this.attrs.y || 0;
        const offsetX = this.attrs.offsetX || 0;
        const offsetY = this.attrs.offsetY || 0;
        at.translate(x - offsetX, y - offsetY);
      }
      return at;
    }
    /**
     * get absolute scale of the node which takes into
     *  account its ancestor scales
     * @method
     * @name Konva.Node#getAbsoluteScale
     * @returns {Object}
     * @example
     * // get absolute scale x
     * var scaleX = node.getAbsoluteScale().x;
     */
    getAbsoluteScale(top2) {
      let parent = this;
      while (parent) {
        if (parent._isUnderCache) {
          top2 = parent;
        }
        parent = parent.getParent();
      }
      const transform = this.getAbsoluteTransform(top2);
      const attrs = transform.decompose();
      return {
        x: attrs.scaleX,
        y: attrs.scaleY
      };
    }
    /**
     * get absolute rotation of the node which takes into
     *  account its ancestor rotations
     * @method
     * @name Konva.Node#getAbsoluteRotation
     * @returns {Number}
     * @example
     * // get absolute rotation
     * var rotation = node.getAbsoluteRotation();
     */
    getAbsoluteRotation() {
      return this.getAbsoluteTransform().decompose().rotation;
    }
    /**
     * get transform of the node
     * @method
     * @name Konva.Node#getTransform
     * @returns {Konva.Transform}
     */
    getTransform() {
      return this._getCache(TRANSFORM, this._getTransform);
    }
    _getTransform() {
      var _a2, _b;
      const m = this._cache[TRANSFORM] || new Transform();
      m.reset();
      const x = this.x(), y = this.y(), rotation = Konva2.getAngle(this.rotation()), scaleX = (_a2 = this.attrs.scaleX) !== null && _a2 !== void 0 ? _a2 : 1, scaleY = (_b = this.attrs.scaleY) !== null && _b !== void 0 ? _b : 1, skewX = this.attrs.skewX || 0, skewY = this.attrs.skewY || 0, offsetX = this.attrs.offsetX || 0, offsetY = this.attrs.offsetY || 0;
      if (x !== 0 || y !== 0) {
        m.translate(x, y);
      }
      if (rotation !== 0) {
        m.rotate(rotation);
      }
      if (skewX !== 0 || skewY !== 0) {
        m.skew(skewX, skewY);
      }
      if (scaleX !== 1 || scaleY !== 1) {
        m.scale(scaleX, scaleY);
      }
      if (offsetX !== 0 || offsetY !== 0) {
        m.translate(-1 * offsetX, -1 * offsetY);
      }
      m.dirty = false;
      return m;
    }
    /**
     * clone node.  Returns a new Node instance with identical attributes.  You can also override
     *  the node properties with an object literal, enabling you to use an existing node as a template
     *  for another node
     * @method
     * @name Konva.Node#clone
     * @param {Object} obj override attrs
     * @returns {Konva.Node}
     * @example
     * // simple clone
     * var clone = node.clone();
     *
     * // clone a node and override the x position
     * var clone = rect.clone({
     *   x: 5
     * });
     */
    clone(obj) {
      let attrs = Util.cloneObject(this.attrs), key, allListeners, len, n, listener;
      for (key in obj) {
        attrs[key] = obj[key];
      }
      const node = new this.constructor(attrs);
      for (key in this.eventListeners) {
        allListeners = this.eventListeners[key];
        len = allListeners.length;
        for (n = 0; n < len; n++) {
          listener = allListeners[n];
          if (listener.name.indexOf(KONVA) < 0) {
            if (!node.eventListeners[key]) {
              node.eventListeners[key] = [];
            }
            node.eventListeners[key].push(listener);
          }
        }
      }
      return node;
    }
    _toKonvaCanvas(config2) {
      config2 = config2 || {};
      const needsBox = config2.x === void 0 || config2.y === void 0 || !config2.width || !config2.height;
      const box = needsBox ? this.getClientRect() : { x: 0, y: 0, width: 0, height: 0 };
      if (!isFinite(box.x + box.y + box.width + box.height)) {
        Util.error(`Cannot find the bounds of the node to export, its client rect is ${box.x}, ${box.y}, ${box.width}x${box.height}. Check its position, size and points.`);
      }
      const stage2 = this.getStage(), x = config2.x !== void 0 ? config2.x : Math.floor(box.x), y = config2.y !== void 0 ? config2.y : Math.floor(box.y), pixelRatio = config2.pixelRatio || 1, canvas = new SceneCanvas({
        width: config2.width || Math.max(0, Math.ceil(box.x + box.width - x)) || (stage2 ? stage2.width() : 0),
        height: config2.height || Math.max(0, Math.ceil(box.y + box.height - y)) || (stage2 ? stage2.height() : 0),
        pixelRatio
      }), context = canvas.getContext();
      if (config2.imageSmoothingEnabled === false) {
        context._context.imageSmoothingEnabled = false;
      }
      context.save();
      if (x || y) {
        context.translate(-1 * x, -1 * y);
      }
      this.drawScene(canvas);
      context.restore();
      canvas._releaseIsolationCanvas();
      return canvas;
    }
    /**
     * converts node into an canvas element.
     * @method
     * @name Konva.Node#toCanvas
     * @param {Object} config
     * @param {Function} config.callback function executed when the composite has completed
     * @param {Number} [config.x] x position of canvas section
     * @param {Number} [config.y] y position of canvas section
     * @param {Number} [config.width] width of canvas section
     * @param {Number} [config.height] height of canvas section
     * @param {Number} [config.pixelRatio] pixelRatio of output canvas. Default is 1.
     * Higher pixel ratios increase export resolution. Cached nodes keep their cache resolution.
     * Rebuild caches at the export pixel ratio to preserve detail.
     * The pixel ratio multiplies the dimensions of the exported image.
     * If you export to 500x500 size with pixelRatio = 2, then produced image will have size 1000x1000.
     * @param {Boolean} [config.imageSmoothingEnabled] set this to false if you want to disable imageSmoothing
     * @example
     * var canvas = node.toCanvas();
     */
    toCanvas(config2) {
      return this._toKonvaCanvas(config2)._canvas;
    }
    /**
     * Creates a composite data URL (base64 string). If MIME type is not
     * specified, then "image/png" will result. For "image/jpeg", specify a quality
     * level as quality (range 0.0 - 1.0)
     * @method
     * @name Konva.Node#toDataURL
     * @param {Object} config
     * @param {String} [config.mimeType] can be "image/png" or "image/jpeg".
     *  "image/png" is the default
     * @param {Number} [config.x] x position of canvas section
     * @param {Number} [config.y] y position of canvas section
     * @param {Number} [config.width] width of canvas section
     * @param {Number} [config.height] height of canvas section
     * @param {Number} [config.quality] jpeg quality.  If using an "image/jpeg" mimeType,
     *  you can specify the quality from 0 to 1, where 0 is very poor quality and 1
     *  is very high quality
     * @param {Number} [config.pixelRatio] pixelRatio of output image url. Default is 1.
     * Higher pixel ratios increase export resolution. Cached nodes keep their cache resolution.
     * Rebuild caches at the export pixel ratio to preserve detail.
     * The pixel ratio multiplies the dimensions of the exported image.
     * If you export to 500x500 size with pixelRatio = 2, then produced image will have size 1000x1000.
     * @param {Boolean} [config.imageSmoothingEnabled] set this to false if you want to disable imageSmoothing
     * @returns {String}
     */
    toDataURL(config2) {
      var _a2;
      config2 = config2 || {};
      const mimeType = config2.mimeType || null, quality = (_a2 = config2.quality) !== null && _a2 !== void 0 ? _a2 : null;
      const url = this._toKonvaCanvas(config2).toDataURL(mimeType, quality);
      if (config2.callback) {
        config2.callback(url);
      }
      return url;
    }
    /**
     * converts node into an image.  Since the toImage
     *  method is asynchronous, the resulting image can only be retrieved from the config callback
     *  or the returned Promise.  toImage is most commonly used
     *  to cache complex drawings as an image so that they don't have to constantly be redrawn
     * @method
     * @name Konva.Node#toImage
     * @param {Object} config
     * @param {Function} [config.callback] function executed when the composite has completed
     * @param {String} [config.mimeType] can be "image/png" or "image/jpeg".
     *  "image/png" is the default
     * @param {Number} [config.x] x position of canvas section
     * @param {Number} [config.y] y position of canvas section
     * @param {Number} [config.width] width of canvas section
     * @param {Number} [config.height] height of canvas section
     * @param {Number} [config.quality] jpeg quality.  If using an "image/jpeg" mimeType,
     *  you can specify the quality from 0 to 1, where 0 is very poor quality and 1
     *  is very high quality
     * @param {Number} [config.pixelRatio] pixelRatio of output image. Default is 1.
     * Higher pixel ratios increase export resolution. Cached nodes keep their cache resolution.
     * Rebuild caches at the export pixel ratio to preserve detail.
     * The pixel ratio multiplies the dimensions of the exported image.
     * If you export to 500x500 size with pixelRatio = 2, then produced image will have size 1000x1000.
     * @param {Boolean} [config.imageSmoothingEnabled] set this to false if you want to disable imageSmoothing
     * @return {Promise<Image>}
     * @example
     * var image = node.toImage({
     *   callback(img) {
     *     // do stuff with img
     *   }
     * });
     */
    toImage(config2) {
      return new Promise((resolve, reject) => {
        try {
          const { callback: callback2, ...rest } = config2 || {};
          Util._urlToImage(this.toDataURL(rest), function(img) {
            resolve(img);
            callback2 === null || callback2 === void 0 ? void 0 : callback2(img);
          }, reject);
        } catch (err) {
          reject(err);
        }
      });
    }
    /**
     * Converts node into a blob.  Since the toBlob method is asynchronous,
     *  the resulting blob can only be retrieved from the config callback
     *  or the returned Promise.
     * @method
     * @name Konva.Node#toBlob
     * @param {Object} config
     * @param {Function} [config.callback] function executed when the composite has completed
     * @param {Number} [config.x] x position of canvas section
     * @param {Number} [config.y] y position of canvas section
     * @param {Number} [config.width] width of canvas section
     * @param {Number} [config.height] height of canvas section
     * @param {Number} [config.pixelRatio] pixelRatio of output canvas. Default is 1.
     * Higher pixel ratios increase export resolution. Cached nodes keep their cache resolution.
     * Rebuild caches at the export pixel ratio to preserve detail.
     * The pixel ratio multiplies the dimensions of the exported image.
     * If you export to 500x500 size with pixelRatio = 2, then produced image will have size 1000x1000.
     * @param {Boolean} [config.imageSmoothingEnabled] set this to false if you want to disable imageSmoothing
     * @example
     * var blob = await node.toBlob({});
     * @returns {Promise<Blob>} rejects if the canvas can not be encoded
     */
    toBlob(config2) {
      return new Promise((resolve, reject) => {
        try {
          this.toCanvas(config2).toBlob((blob) => {
            var _a2;
            if (!blob) {
              reject(new Error("Konva: toBlob() failed, the canvas was not encoded"));
              return;
            }
            resolve(blob);
            (_a2 = config2 === null || config2 === void 0 ? void 0 : config2.callback) === null || _a2 === void 0 ? void 0 : _a2.call(config2, blob);
          }, config2 === null || config2 === void 0 ? void 0 : config2.mimeType, config2 === null || config2 === void 0 ? void 0 : config2.quality);
        } catch (err) {
          reject(err);
        }
      });
    }
    setSize(size) {
      this.width(size.width);
      this.height(size.height);
      return this;
    }
    getSize() {
      return {
        width: this.width(),
        height: this.height()
      };
    }
    /**
     * get class name, which may return Stage, Layer, Group, or shape class names like Rect, Circle, Text, etc.
     * @method
     * @name Konva.Node#getClassName
     * @returns {String}
     */
    getClassName() {
      return this.className || this.nodeType;
    }
    /**
     * get the node type, which may return Stage, Layer, Group, or Shape
     * @method
     * @name Konva.Node#getType
     * @returns {String}
     */
    getType() {
      return this.nodeType;
    }
    getDragDistance() {
      if (this.attrs.dragDistance !== void 0) {
        return this.attrs.dragDistance;
      } else if (this.parent) {
        return this.parent.getDragDistance();
      } else {
        return Konva2.dragDistance;
      }
    }
    _off(type2, name, callback2) {
      let evtListeners = this.eventListeners[type2], i2, evtName, handler;
      for (i2 = 0; i2 < evtListeners.length; i2++) {
        evtName = evtListeners[i2].name;
        handler = evtListeners[i2].handler;
        if ((evtName !== "konva" || name === "konva") && (!name || evtName === name) && (!callback2 || callback2 === handler)) {
          evtListeners.splice(i2, 1);
          if (evtListeners.length === 0) {
            delete this.eventListeners[type2];
            break;
          }
          i2--;
        }
      }
    }
    _fireChangeEvent(attr, oldVal, newVal) {
      this._fire(attr + CHANGE, {
        oldVal,
        newVal
      });
    }
    /**
     * add name to node
     * @method
     * @name Konva.Node#addName
     * @param {String} name
     * @returns {Konva.Node}
     * @example
     * node.name('red');
     * node.addName('selected');
     * node.name(); // return 'red selected'
     */
    addName(name) {
      if (!this.hasName(name)) {
        const oldName = this.name();
        const newName = oldName ? oldName + " " + name : name;
        this.name(newName);
      }
      return this;
    }
    /**
     * check is node has name
     * @method
     * @name Konva.Node#hasName
     * @param {String} name
     * @returns {Boolean}
     * @example
     * node.name('red');
     * node.hasName('red');   // return true
     * node.hasName('selected'); // return false
     * node.hasName(''); // return false
     */
    hasName(name) {
      if (!name) {
        return false;
      }
      const fullName = this.name();
      if (!fullName) {
        return false;
      }
      const names = (fullName || "").split(/\s/g);
      return names.indexOf(name) !== -1;
    }
    /**
     * remove name from node
     * @method
     * @name Konva.Node#removeName
     * @param {String} name
     * @returns {Konva.Node}
     * @example
     * node.name('red selected');
     * node.removeName('selected');
     * node.hasName('selected'); // return false
     * node.name(); // return 'red'
     */
    removeName(name) {
      const names = (this.name() || "").split(/\s/g);
      const index = names.indexOf(name);
      if (index !== -1) {
        names.splice(index, 1);
        this.name(names.join(" "));
      }
      return this;
    }
    /**
     * set attr
     * @method
     * @name Konva.Node#setAttr
     * @param {String} attr
     * @param {*} val
     * @returns {Konva.Node}
     * @example
     * node.setAttr('x', 5);
     */
    setAttr(attr, val) {
      const func = this[SET2 + Util._capitalize(attr)];
      if (Util._isFunction(func)) {
        func.call(this, val);
      } else {
        this._setAttr(attr, val);
      }
      return this;
    }
    _addSubtreeObserver(observer) {
      var _a2;
      ((_a2 = this._subtreeObservers) !== null && _a2 !== void 0 ? _a2 : this._subtreeObservers = /* @__PURE__ */ new Set()).add(observer);
      _Node._subtreeObserverCount++;
    }
    _removeSubtreeObserver(observer) {
      var _a2;
      if ((_a2 = this._subtreeObservers) === null || _a2 === void 0 ? void 0 : _a2.delete(observer)) {
        _Node._subtreeObserverCount--;
      }
    }
    // Tells the observers of this node and of its ancestors that something below
    // them changed. A node's own changes reach its observers through its change
    // events, so a draw request starts at the parent. A container calls this
    // itself when its child list changes.
    _notifySubtreeChange() {
      if (!_Node._subtreeObserverCount)
        return;
      for (let node = this; node; node = node.parent) {
        const observers = node._subtreeObservers;
        if (observers)
          for (const o of observers)
            o._onSubtreeChange(node);
      }
    }
    _requestDraw() {
      var _a2;
      (_a2 = this.parent) === null || _a2 === void 0 ? void 0 : _a2._notifySubtreeChange();
      if (Konva2.autoDrawEnabled) {
        const drawNode = this.getLayer() || this.getStage();
        drawNode === null || drawNode === void 0 ? void 0 : drawNode.batchDraw();
      }
    }
    _setAttr(key, val) {
      const oldVal = this.attrs[key];
      if (oldVal === val && !Util.isObject(val)) {
        return;
      }
      if (val === void 0 || val === null) {
        delete this.attrs[key];
      } else {
        this.attrs[key] = val;
      }
      if (this._attrsVersion !== void 0)
        this._attrsVersion++;
      if (this._shouldFireChangeEvents) {
        this._fireChangeEvent(key, oldVal, val);
      }
      this._requestDraw();
    }
    _fireAndBubble(eventType, evt, compareShape) {
      if (evt && this.nodeType === SHAPE) {
        evt.target = this;
      }
      const nonBubbling = NON_BUBBLING_EVENTS.indexOf(eventType) !== -1;
      const shouldStop = nonBubbling && (compareShape && (this === compareShape || this.isAncestorOf && this.isAncestorOf(compareShape)) || this.nodeType === "Stage" && !compareShape);
      if (!shouldStop) {
        this._fire(eventType, evt);
        const stopBubble = nonBubbling && compareShape && compareShape.isAncestorOf && compareShape.isAncestorOf(this) && !compareShape.isAncestorOf(this.parent);
        if ((evt && !evt.cancelBubble || !evt) && this.parent && this.parent.isListening() && !stopBubble) {
          if (compareShape && compareShape.parent) {
            this._fireAndBubble.call(this.parent, eventType, evt, compareShape);
          } else {
            this._fireAndBubble.call(this.parent, eventType, evt);
          }
        }
      }
    }
    _getProtoListeners(eventType) {
      var _a2, _b;
      const proto = Object.getPrototypeOf(this);
      let allListeners = _Node.protoListenerMap.get(proto);
      if (!allListeners) {
        allListeners = {};
        _Node.protoListenerMap.set(proto, allListeners);
      }
      let events = allListeners[eventType];
      if (events === void 0) {
        events = [];
        const seen = /* @__PURE__ */ new Set();
        let obj = Object.getPrototypeOf(this);
        while (obj) {
          const hierarchyEvents = (_b = (_a2 = obj.eventListeners) === null || _a2 === void 0 ? void 0 : _a2[eventType]) !== null && _b !== void 0 ? _b : [];
          for (let i2 = 0; i2 < hierarchyEvents.length; i2++) {
            const entry = hierarchyEvents[i2];
            if (!seen.has(entry)) {
              seen.add(entry);
              events.push(entry);
            }
          }
          obj = Object.getPrototypeOf(obj);
        }
        allListeners[eventType] = events;
      }
      return events;
    }
    _fire(eventType, evt) {
      evt = evt || {};
      evt.currentTarget = this;
      evt.type = eventType;
      const topListeners = this._getProtoListeners(eventType);
      if (topListeners) {
        for (let i2 = 0; i2 < topListeners.length; i2++) {
          topListeners[i2].handler.call(this, evt);
        }
      }
      const selfListeners = this.eventListeners[eventType];
      if (selfListeners) {
        const list = selfListeners.slice();
        const origLen = list.length;
        for (let i2 = 0; i2 < list.length; i2++) {
          list[i2].handler.call(this, evt);
        }
        const liveListeners = this.eventListeners[eventType];
        if (liveListeners) {
          for (let i2 = origLen; i2 < liveListeners.length; i2++) {
            liveListeners[i2].handler.call(this, evt);
          }
        }
      }
    }
    /**
     * draw both scene and hit graphs.  If the node being drawn is the stage, all of the layers will be cleared and redrawn
     * @method
     * @name Konva.Node#draw
     * @returns {Konva.Node}
     */
    draw() {
      this.drawScene();
      this.drawHit();
      return this;
    }
    // drag & drop
    _createDragElement(evt) {
      var _a2;
      const pointerId = evt ? evt.pointerId : void 0;
      const stage2 = this.getStage();
      const ap = this.getAbsolutePosition();
      if (!stage2) {
        return;
      }
      const pos = stage2._getPointerById(pointerId) || stage2._changedPointerPositions[0] || ap;
      const type2 = ((_a2 = evt === null || evt === void 0 ? void 0 : evt.evt) === null || _a2 === void 0 ? void 0 : _a2.type) ? Util._getEventType(evt.evt.type) : stage2._pointerEventType;
      const bound = type2 !== "pointer";
      DD._dragElements.set(this._id, {
        node: this,
        startPointerPos: pos,
        offset: {
          x: pos.x - ap.x,
          y: pos.y - ap.y
        },
        dragStatus: "ready",
        pointerId: bound ? pointerId !== null && pointerId !== void 0 ? pointerId : "id" in pos ? pos.id : void 0 : void 0,
        pointerEventType: bound ? type2 : void 0,
        startEvent: evt
      });
    }
    /**
     * initiate drag and drop.
     * @method
     * @name Konva.Node#startDrag
     */
    startDrag(evt, bubbleEvent = true) {
      var _a2;
      if (!DD._dragElements.has(this._id)) {
        this._createDragElement(evt);
      }
      const elem = DD._dragElements.get(this._id);
      if (!elem) {
        return;
      }
      elem.dragStatus = "dragging";
      (_a2 = this.getStage()) === null || _a2 === void 0 ? void 0 : _a2._cancelClick(elem.pointerId, elem.pointerEventType);
      this.fire("dragstart", {
        type: "dragstart",
        target: this,
        // Use the stored start event if available (from mousedown/touchstart),
        // otherwise fall back to the provided event (when startDrag is called programmatically)
        evt: elem.startEvent && elem.startEvent.evt || evt && evt.evt
      }, bubbleEvent);
    }
    _setDragPosition(evt, elem) {
      const pos = this.getStage()._getPointerById(elem.pointerId);
      if (!pos) {
        return;
      }
      let newNodePos = {
        x: pos.x - elem.offset.x,
        y: pos.y - elem.offset.y
      };
      const dbf = this.dragBoundFunc();
      if (dbf !== void 0) {
        const bounded = dbf.call(this, newNodePos, evt);
        if (!bounded) {
          Util.warn("dragBoundFunc did not return any value. That is unexpected behavior. You must return new absolute position from dragBoundFunc.");
        } else if (!Util._isNumber(bounded.x) || !Util._isNumber(bounded.y)) {
          Util.warn(`dragBoundFunc returned a position with a non-finite x or y (${bounded.x}, ${bounded.y}). The node was not moved.`);
          return;
        } else {
          newNodePos = bounded;
        }
      }
      const lastPos = elem.lastPos;
      if (!lastPos || lastPos.x !== newNodePos.x || lastPos.y !== newNodePos.y) {
        this.setAbsolutePosition(newNodePos);
        this._requestDraw();
      }
      elem.lastPos = newNodePos;
    }
    /**
     * stop drag and drop
     * @method
     * @name Konva.Node#stopDrag
     */
    stopDrag(evt) {
      const elem = DD._dragElements.get(this._id);
      if (!elem) {
        return;
      }
      elem.dragStatus = "stopped";
      DD._endDragBefore(evt, void 0, elem);
      DD._endDragAfter(evt, elem);
    }
    setDraggable(draggable) {
      this._setAttr("draggable", draggable);
      this._dragChange();
    }
    /**
     * determine if node is currently in drag and drop mode
     * @method
     * @name Konva.Node#isDragging
     */
    isDragging() {
      const elem = DD._dragElements.get(this._id);
      return elem ? elem.dragStatus === "dragging" : false;
    }
    _listenDrag() {
      this._dragCleanup();
      this.on("mousedown.konva touchstart.konva", function(evt) {
        const shouldCheckButton = evt.evt["button"] !== void 0;
        const canDrag = !shouldCheckButton || Konva2.dragButtons.indexOf(evt.evt["button"]) >= 0;
        if (!canDrag) {
          return;
        }
        if (DD._dragElements.has(this._id)) {
          return;
        }
        let hasDraggingChild = false;
        DD._dragElements.forEach((elem) => {
          if (this.isAncestorOf(elem.node)) {
            hasDraggingChild = true;
          }
        });
        if (!hasDraggingChild) {
          this._createDragElement(evt);
        }
      });
    }
    _dragChange() {
      if (this.attrs.draggable) {
        this._listenDrag();
      } else {
        this._dragCleanup();
        const stage2 = this.getStage();
        if (!stage2) {
          return;
        }
        const dragElement = DD._dragElements.get(this._id);
        const isDragging = dragElement && dragElement.dragStatus === "dragging";
        const isReady = dragElement && dragElement.dragStatus === "ready";
        if (isDragging) {
          this.stopDrag();
        } else if (isReady) {
          DD._dragElements.delete(this._id);
        }
      }
    }
    _dragCleanup() {
      this.off("mousedown.konva");
      this.off("touchstart.konva");
    }
    /**
     * determine if node (at least partially) is currently in user-visible area
     * @method
     * @param {(Number | Object)} margin optional margin in pixels
     * @param {Number} margin.x
     * @param {Number} margin.y
     * @returns {Boolean}
     * @name Konva.Node#isClientRectOnScreen
     * @example
     * // get index
     * // default calculations
     * var isOnScreen = node.isClientRectOnScreen()
     * // increase object size (or screen size) for cases when objects close to the screen still need to be marked as "visible"
     * var isOnScreen = node.isClientRectOnScreen({ x: stage.width(), y: stage.height() })
     */
    isClientRectOnScreen(margin = { x: 0, y: 0 }) {
      const stage2 = this.getStage();
      if (!stage2) {
        return false;
      }
      const screenRect = {
        x: -margin.x,
        y: -margin.y,
        width: stage2.width() + 2 * margin.x,
        height: stage2.height() + 2 * margin.y
      };
      return Util.haveIntersection(screenRect, this.getClientRect());
    }
    /**
     * create node with JSON string or an Object. Deserialization restores attributes only,
     *  not functions, images or event handlers (that would make the serialized object huge):
     *  `sceneFunc`/`hitFunc` of custom shapes, images and `fillPatternImage`, `clipFunc`,
     *  `dragBoundFunc`, filter functions, the `nodes`, `boundBoxFunc` and `anchorStyleFunc`
     *  of a Transformer, typed arrays and the `cache()` state. If your app uses them (it probably
     *  does), select the nodes after loading the stage and set these properties again with
     *  `on()`, `sceneFunc()`, `image()` and so on
     * @method
     * @memberof Konva.Node
     * @param {String|Object} data string or object
     * @param {Element} [container] optional container dom element used only if you're
     *  creating a stage node
     */
    static create(data, container) {
      if (Util._isString(data)) {
        data = JSON.parse(data);
      }
      return this._createNode(data, container);
    }
    static _createNode(obj, container) {
      let className = _Node.prototype.getClassName.call(obj), children = obj.children, no, len, n;
      if (container) {
        obj.attrs.container = container;
      }
      if (!Konva2[className]) {
        const fallback = children ? "Group" : "Shape";
        Util.warn('Can not find a node with class name "' + className + `". Fallback to "${fallback}".`);
        className = fallback;
      }
      const Class = Konva2[className];
      no = new Class(obj.attrs);
      if (children) {
        len = children.length;
        for (n = 0; n < len; n++) {
          no.add(_Node._createNode(children[n]));
        }
      }
      return no;
    }
  };
  Node._subtreeObserverCount = 0;
  Node._updateBatchDepth = 0;
  Node._pendingUpdates = /* @__PURE__ */ new Set();
  Node.protoListenerMap = /* @__PURE__ */ new WeakMap();
  Node.prototype.nodeType = "Node";
  Node.prototype._attrsAffectingSize = [];
  Node.prototype.on(TRANSFORM_CHANGE_STR, function() {
    if (this._batchingTransformChange) {
      this._needClearTransformCache = true;
      return;
    }
    this._clearCache(TRANSFORM);
    this._clearSelfAndDescendantCache(ABSOLUTE_TRANSFORM);
  });
  Node.prototype.on("visibleChange.konva", function() {
    this._clearSelfAndDescendantCache(VISIBLE);
  });
  Node.prototype.on("listeningChange.konva", function() {
    this._clearSelfAndDescendantCache(LISTENING);
    for (let parent = this.getParent(); parent; parent = parent.getParent()) {
      const cache = parent._getCanvasCache();
      if (cache === null || cache === void 0 ? void 0 : cache.hit) {
        Util.releaseCanvas(cache.hit._canvas);
        cache.hit = null;
      }
    }
  });
  Node.prototype.on("opacityChange.konva", function() {
    this._clearSelfAndDescendantCache(ABSOLUTE_OPACITY);
  });
  var addGetterSetter = Factory.addGetterSetter;
  addGetterSetter(Node, "zIndex");
  addGetterSetter(Node, "absolutePosition");
  addGetterSetter(Node, "position");
  addGetterSetter(Node, "x", 0, getNumberValidator());
  addGetterSetter(Node, "y", 0, getNumberValidator());
  addGetterSetter(Node, "globalCompositeOperation", "source-over", getStringValidator());
  addGetterSetter(Node, "opacity", 1, getNumberValidator());
  addGetterSetter(Node, "name", "", getStringValidator());
  addGetterSetter(Node, "id", "", getStringValidator());
  addGetterSetter(Node, "rotation", 0, getNumberValidator());
  Factory.addComponentsGetterSetter(Node, "scale", ["x", "y"]);
  addGetterSetter(Node, "scaleX", 1, getNumberValidator());
  addGetterSetter(Node, "scaleY", 1, getNumberValidator());
  Factory.addComponentsGetterSetter(Node, "skew", ["x", "y"]);
  addGetterSetter(Node, "skewX", 0, getNumberValidator());
  addGetterSetter(Node, "skewY", 0, getNumberValidator());
  Factory.addComponentsGetterSetter(Node, "offset", ["x", "y"]);
  addGetterSetter(Node, "offsetX", 0, getNumberValidator());
  addGetterSetter(Node, "offsetY", 0, getNumberValidator());
  addGetterSetter(Node, "dragDistance", void 0, getNumberValidator());
  addGetterSetter(Node, "width", 0, getNumberValidator());
  addGetterSetter(Node, "height", 0, getNumberValidator());
  addGetterSetter(Node, "listening", true, getBooleanValidator());
  addGetterSetter(Node, "preventDefault", true, getBooleanValidator());
  addGetterSetter(Node, "filters", void 0, function(val) {
    this._filterUpToDate = false;
    return val;
  });
  addGetterSetter(Node, "visible", true, getBooleanValidator());
  addGetterSetter(Node, "transformsEnabled", "all", getStringValidator());
  addGetterSetter(Node, "size");
  addGetterSetter(Node, "dragBoundFunc");
  addGetterSetter(Node, "draggable", false, getBooleanValidator());
  Factory.backCompat(Node, {
    rotateDeg: "rotate",
    setRotationDeg: "setRotation",
    getRotationDeg: "getRotation"
  });

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/Container.js
  var Container = class extends Node {
    constructor() {
      super(...arguments);
      this.children = [];
    }
    /**
     * returns an array of direct descendant nodes
     * @method
     * @name Konva.Container#getChildren
     * @param {Function} [filterFunc] filter function
     * @returns {Array}
     * @example
     * // get all children
     * var children = layer.getChildren();
     *
     * // get only circles
     * var circles = layer.getChildren(function(node){
     *    return node.getClassName() === 'Circle';
     * });
     */
    getChildren(filterFunc) {
      const children = this.children || [];
      return filterFunc ? children.filter(filterFunc) : children.slice();
    }
    /**
     * determine if node has children
     * @method
     * @name Konva.Container#hasChildren
     * @returns {Boolean}
     */
    hasChildren() {
      return this.children.length > 0;
    }
    /**
     * remove all children. Children will be still in memory.
     * If you want to completely destroy all children please use "destroyChildren" method instead
     * @method
     * @name Konva.Container#removeChildren
     */
    removeChildren() {
      return this._clearChildren("remove");
    }
    /**
     * destroy all children nodes.
     * @method
     * @name Konva.Container#destroyChildren
     */
    destroyChildren() {
      return this._clearChildren("destroy");
    }
    _clearChildren(dispose) {
      return Node._updateBatch(() => {
        this.children.forEach((child) => {
          child.parent = null;
          child.index = 0;
          child[dispose]();
        });
        this.children = [];
        this._notifySubtreeChange();
        this._requestDraw();
        return this;
      });
    }
    /**
     * add a child and children into container
     * @name Konva.Container#add
     * @method
     * @param {...Konva.Node} children
     * @returns {Container}
     * @example
     * layer.add(rect);
     * layer.add(shape1, shape2, shape3);
     * // empty arrays are accepted, though each individual child must be defined
     * layer.add(...shapes);
     */
    add(...children) {
      if (children.length === 0) {
        return this;
      }
      if (children.length > 1) {
        for (let i2 = 0; i2 < children.length; i2++) {
          this.add(children[i2]);
        }
        return this;
      }
      const child = children[0];
      if (child.getParent()) {
        child.moveTo(this);
        return this;
      }
      this._validateAdd(child);
      child.index = this.children.length;
      child.parent = this;
      child._clearCaches();
      this.children.push(child);
      this._fire("add", {
        child
      });
      this._notifySubtreeChange();
      this._requestDraw();
      return this;
    }
    destroy() {
      if (this.hasChildren()) {
        this.destroyChildren();
      }
      super.destroy();
      return this;
    }
    /**
     * return an array of nodes that match the selector.
     * You can provide a string with '#' for id selections and '.' for name selections.
     * Or a function that will return true/false when a node is passed through.  See example below.
     * With strings you can also select by type or class name. Pass multiple selectors
     * separated by a comma.
     * @method
     * @name Konva.Container#find
     * @param {String | Function} selector
     * @returns {Array}
     * @example
     *
     * Passing a string as a selector
     * // select node with id foo
     * var node = stage.find('#foo');
     *
     * // select nodes with name bar inside layer
     * var nodes = layer.find('.bar');
     *
     * // select all groups inside layer
     * var nodes = layer.find('Group');
     *
     * // select all rectangles inside layer
     * var nodes = layer.find('Rect');
     *
     * // select node with an id of foo or a name of bar inside layer
     * var nodes = layer.find('#foo, .bar');
     *
     * Passing a function as a selector
     *
     * // get all groups with a function
     * var groups = stage.find(node => {
     *  return node.getType() === 'Group';
     * });
     *
     * // get only Nodes with partial opacity
     * var alphaNodes = layer.find(node => {
     *  return node.getType() === 'Node' && node.getAbsoluteOpacity() < 1;
     * });
     */
    find(selector) {
      return this._generalFind(selector, false);
    }
    /**
     * return a first node from `find` method
     * @method
     * @name Konva.Container#findOne
     * @param {String | Function} selector
     * @returns {Konva.Node | Undefined}
     * @example
     * // select node with id foo
     * var node = stage.findOne('#foo');
     *
     * // select node with name bar inside layer
     * var nodes = layer.findOne('.bar');
     *
     * // select the first node to return true in a function
     * var node = stage.findOne(node => {
     *  return node.getType() === 'Shape'
     * })
     */
    findOne(selector) {
      const result = this._generalFind(selector, true);
      return result.length > 0 ? result[0] : void 0;
    }
    _generalFind(selector, findOne) {
      const retArr = [];
      this._descendants((node) => {
        const valid = node._isMatch(selector);
        if (valid) {
          retArr.push(node);
        }
        if (valid && findOne) {
          return true;
        }
        return false;
      });
      return retArr;
    }
    _descendants(fn) {
      let shouldStop = false;
      for (const child of this.children) {
        shouldStop = fn(child);
        if (shouldStop) {
          return true;
        }
        if (!child.hasChildren()) {
          continue;
        }
        shouldStop = child._descendants(fn);
        if (shouldStop) {
          return true;
        }
      }
      return false;
    }
    // extenders
    toObject() {
      const obj = Node.prototype.toObject.call(this);
      obj.children = [];
      this.children.forEach((child) => {
        obj.children.push(child.toObject());
      });
      return obj;
    }
    /**
     * determine if node is an ancestor
     * of descendant
     * @method
     * @name Konva.Container#isAncestorOf
     * @param {Konva.Node} node
     */
    isAncestorOf(node) {
      let parent = node.getParent();
      while (parent) {
        if (parent._id === this._id) {
          return true;
        }
        parent = parent.getParent();
      }
      return false;
    }
    clone(obj) {
      const node = Node.prototype.clone.call(this, obj);
      this.children.forEach(function(no) {
        node.add(no.clone());
      });
      return node;
    }
    /**
     * get all shapes that intersect a point.  Note: because this method must clear a temporary
     * canvas and redraw every shape inside the container, it should only be used for special situations
     * because it performs very poorly.  Please use the {@link Konva.Stage#getIntersection} method if at all possible
     * because it performs much better.
     * Nodes with listening set to false or invisible nodes are not detected
     * @method
     * @name Konva.Container#getAllIntersections
     * @param {Object} pos
     * @param {Number} pos.x
     * @param {Number} pos.y
     * @returns {Array} array of shapes
     */
    getAllIntersections(pos) {
      const arr = [];
      this.find("Shape").forEach((shape) => {
        if (shape.isVisible() && shape.intersects(pos)) {
          arr.push(shape);
        }
      });
      return arr;
    }
    _clearSelfAndDescendantCache(attr) {
      var _a2;
      const isAbsTransform = attr === void 0 || attr === "absoluteTransform";
      if (isAbsTransform)
        Node._updateBatchDepth++;
      try {
        super._clearSelfAndDescendantCache(attr);
        if (attr === "absoluteTransform" && this.isCached())
          return;
        (_a2 = this.children) === null || _a2 === void 0 ? void 0 : _a2.forEach(function(node) {
          node._clearSelfAndDescendantCache(attr);
        });
      } finally {
        if (isAbsTransform && --Node._updateBatchDepth === 0) {
          Node._flushUpdateBatch();
        }
      }
    }
    _setChildrenIndices() {
      var _a2;
      (_a2 = this.children) === null || _a2 === void 0 ? void 0 : _a2.forEach(function(child, n) {
        child.index = n;
      });
      this._notifySubtreeChange();
      this._requestDraw();
    }
    drawScene(can, top2) {
      const layer = this.getLayer(), canvas = can || layer && layer.getCanvas(), context = canvas && canvas.getContext(), cachedCanvas = this._getCanvasCache(), cachedSceneCanvas = cachedCanvas && cachedCanvas.scene;
      const caching = top2 === this;
      if (!(top2 ? this._isVisible(top2) : this.isVisible()) && !caching) {
        return this;
      }
      if (cachedSceneCanvas) {
        context.save();
        const m = this.getAbsoluteTransform(top2).getMatrix();
        context.transform(m[0], m[1], m[2], m[3], m[4], m[5]);
        this._drawCachedSceneCanvas(context);
        context.restore();
      } else {
        this._drawChildren("drawScene", canvas, top2);
      }
      return this;
    }
    drawHit(can, top2) {
      if (!this.shouldDrawHit(top2)) {
        return this;
      }
      const layer = this.getLayer(), canvas = can || layer && layer.hitCanvas, context = canvas && canvas.getContext(), cachedHitCanvas = this._getCachedHitCanvas(top2);
      if (cachedHitCanvas) {
        context.save();
        const m = this.getAbsoluteTransform(top2).getMatrix();
        context.transform(m[0], m[1], m[2], m[3], m[4], m[5]);
        this._drawCachedHitCanvas(context, cachedHitCanvas);
        context.restore();
      } else {
        this._drawChildren("drawHit", canvas, top2);
      }
      return this;
    }
    _drawChildren(drawMethod, canvas, top2) {
      const context = canvas && canvas.getContext(), clipWidth = this.clipWidth(), clipHeight = this.clipHeight(), clipFunc = this.clipFunc(), hasClip = typeof clipWidth === "number" && typeof clipHeight === "number" || clipFunc;
      const selfCache = top2 === this;
      if (hasClip) {
        context.save();
        const transform = this.getAbsoluteTransform(top2);
        let m = transform.getMatrix();
        context.transform(m[0], m[1], m[2], m[3], m[4], m[5]);
        context.beginPath();
        let clipArgs;
        if (clipFunc) {
          clipArgs = clipFunc.call(this, context, this);
        } else {
          const clipX = this.clipX();
          const clipY = this.clipY();
          context.rect(clipX || 0, clipY || 0, clipWidth, clipHeight);
        }
        context.clip.apply(context, clipArgs);
        m = transform.copy().invert().getMatrix();
        context.transform(m[0], m[1], m[2], m[3], m[4], m[5]);
      }
      const hasComposition = !selfCache && this.globalCompositeOperation() !== "source-over" && drawMethod === "drawScene";
      if (hasComposition) {
        context.save();
        context._applyGlobalCompositeOperation(this);
      }
      try {
        this._drawChildNodes(drawMethod, canvas, top2);
      } finally {
        if (hasComposition) {
          context.restore();
        }
        if (hasClip) {
          context.restore();
        }
      }
    }
    _drawChildNodes(drawMethod, canvas, top2) {
      var _a2;
      (_a2 = this.children) === null || _a2 === void 0 ? void 0 : _a2.forEach(function(child) {
        child[drawMethod](canvas, top2);
      });
    }
    getClientRect(config2 = {}) {
      var _a2;
      const cachedRect = this._getCachedSceneRect(config2);
      if (cachedRect)
        return cachedRect;
      const skipTransform = config2.skipTransform;
      const relativeTo = config2.relativeTo;
      const [a, b, c2, d2] = this.getAbsoluteTransform().getMatrix();
      const measureTransformed = !skipTransform && (config2._forDrawing || a * d2 - b * c2 === 0);
      let minX, minY, maxX, maxY;
      let selfRect = {
        x: Infinity,
        y: Infinity,
        width: 0,
        height: 0
      };
      const that = this;
      (_a2 = this.children) === null || _a2 === void 0 ? void 0 : _a2.forEach(function(child) {
        if (!child.visible()) {
          return;
        }
        const rect = child.getClientRect({
          relativeTo: measureTransformed ? relativeTo : that,
          _forDrawing: config2._forDrawing,
          skipShadow: config2.skipShadow,
          skipStroke: config2.skipStroke
        });
        if (rect.width === 0 && rect.height === 0 || !isFinite(rect.x + rect.y + rect.width + rect.height)) {
          return;
        }
        if (minX === void 0) {
          minX = rect.x;
          minY = rect.y;
          maxX = rect.x + rect.width;
          maxY = rect.y + rect.height;
        } else {
          minX = Math.min(minX, rect.x);
          minY = Math.min(minY, rect.y);
          maxX = Math.max(maxX, rect.x + rect.width);
          maxY = Math.max(maxY, rect.y + rect.height);
        }
      });
      if (minX !== void 0) {
        selfRect = {
          x: minX,
          y: minY,
          width: maxX - minX,
          height: maxY - minY
        };
      } else {
        selfRect = {
          x: 0,
          y: 0,
          width: 0,
          height: 0
        };
      }
      if (!skipTransform && !measureTransformed) {
        return this._transformedRect(selfRect, relativeTo);
      }
      return selfRect;
    }
  };
  Factory.addComponentsGetterSetter(Container, "clip", [
    "x",
    "y",
    "width",
    "height"
  ]);
  Factory.addGetterSetter(Container, "clipX", void 0, getNumberValidator());
  Factory.addGetterSetter(Container, "clipY", void 0, getNumberValidator());
  Factory.addGetterSetter(Container, "clipWidth", void 0, getNumberValidator());
  Factory.addGetterSetter(Container, "clipHeight", void 0, getNumberValidator());
  Factory.addGetterSetter(Container, "clipFunc");

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/Stage.js
  var STAGE2 = "Stage";
  var STRING = "string";
  var PX = "px";
  var MOUSEOUT = "mouseout";
  var MOUSELEAVE2 = "mouseleave";
  var MOUSEOVER = "mouseover";
  var MOUSEENTER2 = "mouseenter";
  var MOUSEMOVE = "mousemove";
  var MOUSEDOWN = "mousedown";
  var MOUSEUP = "mouseup";
  var POINTERMOVE = "pointermove";
  var POINTERDOWN = "pointerdown";
  var POINTERUP = "pointerup";
  var POINTERCANCEL = "pointercancel";
  var LOSTPOINTERCAPTURE = "lostpointercapture";
  var POINTEROUT = "pointerout";
  var POINTERLEAVE2 = "pointerleave";
  var POINTEROVER = "pointerover";
  var POINTERENTER2 = "pointerenter";
  var CONTEXTMENU = "contextmenu";
  var TOUCHSTART = "touchstart";
  var TOUCHEND = "touchend";
  var TOUCHMOVE = "touchmove";
  var TOUCHCANCEL = "touchcancel";
  var WHEEL = "wheel";
  var MAX_LAYERS_NUMBER = 5;
  var EVENTS = [
    [MOUSEENTER2, "_pointerenter"],
    [MOUSEDOWN, "_pointerdown"],
    [MOUSEMOVE, "_pointermove"],
    [MOUSEUP, "_pointerup"],
    [MOUSELEAVE2, "_pointerleave"],
    [TOUCHSTART, "_pointerdown"],
    [TOUCHMOVE, "_pointermove"],
    [TOUCHEND, "_pointerup"],
    [TOUCHCANCEL, "_pointercancel"],
    [MOUSEOVER, "_pointerover"],
    [WHEEL, "_wheel"],
    [CONTEXTMENU, "_contextmenu"],
    [POINTERDOWN, "_pointerdown"],
    [POINTERMOVE, "_pointermove"],
    [POINTERUP, "_pointerup"],
    [POINTERCANCEL, "_pointercancel"],
    [POINTERLEAVE2, "_pointerleave"],
    [LOSTPOINTERCAPTURE, "_lostpointercapture"]
  ];
  var EVENTS_MAP = {
    mouse: {
      [POINTEROUT]: MOUSEOUT,
      [POINTERLEAVE2]: MOUSELEAVE2,
      [POINTEROVER]: MOUSEOVER,
      [POINTERENTER2]: MOUSEENTER2,
      [POINTERMOVE]: MOUSEMOVE,
      [POINTERDOWN]: MOUSEDOWN,
      [POINTERUP]: MOUSEUP,
      [POINTERCANCEL]: "mousecancel",
      pointerclick: "click",
      pointerdblclick: "dblclick"
    },
    touch: {
      [POINTEROUT]: "touchout",
      [POINTERLEAVE2]: "touchleave",
      [POINTEROVER]: "touchover",
      [POINTERENTER2]: "touchenter",
      [POINTERMOVE]: TOUCHMOVE,
      [POINTERDOWN]: TOUCHSTART,
      [POINTERUP]: TOUCHEND,
      [POINTERCANCEL]: TOUCHCANCEL,
      pointerclick: "tap",
      pointerdblclick: "dbltap"
    },
    pointer: {
      [POINTEROUT]: POINTEROUT,
      [POINTERLEAVE2]: POINTERLEAVE2,
      [POINTEROVER]: POINTEROVER,
      [POINTERENTER2]: POINTERENTER2,
      [POINTERMOVE]: POINTERMOVE,
      [POINTERDOWN]: POINTERDOWN,
      [POINTERUP]: POINTERUP,
      [POINTERCANCEL]: POINTERCANCEL,
      pointerclick: "pointerclick",
      pointerdblclick: "pointerdblclick"
    }
  };
  var getEventsMap = (eventType) => {
    const type2 = Util._getEventType(eventType);
    if (type2 === "pointer") {
      return Konva2.pointerEventsEnabled && EVENTS_MAP.pointer;
    }
    if (type2 === "touch") {
      return EVENTS_MAP.touch;
    }
    if (type2 === "mouse") {
      return EVENTS_MAP.mouse;
    }
  };
  function checkNoClip(attrs = {}) {
    if (attrs.clipFunc || attrs.clipWidth || attrs.clipHeight) {
      Util.warn("Stage does not support clipping. Please use clip for Layers or Groups.");
    }
    return attrs;
  }
  var NO_POINTERS_MESSAGE = `Pointer position is missing and not registered by the stage. Looks like it is outside of the stage container. You can set it manually from event: stage.setPointersPositions(event);`;
  var stages = [];
  var listeningWindows = /* @__PURE__ */ new WeakSet();
  var listenToWindow = (win) => {
    if (!win || listeningWindows.has(win)) {
      return;
    }
    listeningWindows.add(win);
    DD._listenToWindow(win);
    win.document.addEventListener("visibilitychange", () => {
      stages.forEach((stage2) => {
        stage2.batchDraw();
      });
    });
  };
  var Stage = class extends Container {
    constructor(config2) {
      super(checkNoClip(config2));
      this._pointerPositions = [];
      this._changedPointerPositions = [];
      this._pointerStates = /* @__PURE__ */ new Map();
      this._lastClicks = {};
      this._buildDOM();
      this._bindContentEvents();
      stages.push(this);
      this.on("widthChange.konva heightChange.konva", this._resizeDOM);
      this.on("visibleChange.konva", this._checkVisibility);
      this.on("clipWidthChange.konva clipHeightChange.konva clipFuncChange.konva", () => {
        checkNoClip(this.attrs);
      });
      this._checkVisibility();
    }
    _validateAdd(child) {
      const isLayer = child.getType() === "Layer";
      const isFastLayer = child.getType() === "FastLayer";
      const valid = isLayer || isFastLayer;
      if (!valid) {
        Util.throw("You may only add layers to the stage.");
      }
    }
    _checkVisibility() {
      if (!this.content) {
        return;
      }
      const style = this.visible() ? "" : "none";
      this.content.style.display = style;
    }
    /**
     * The window the stage is rendered in. It is not always the window Konva was
     * imported into: the container may belong to an iframe, or to a window
     * opened with `window.open`.
     */
    _getOwnerWindow() {
      var _a2;
      const element = this.content || this.container();
      return ((_a2 = element === null || element === void 0 ? void 0 : element.ownerDocument) === null || _a2 === void 0 ? void 0 : _a2.defaultView) || (Konva2.isBrowser ? window : null);
    }
    /**
     * set container dom element which contains the stage wrapper div element
     * @method
     * @name Konva.Stage#setContainer
     * @param {DomElement} container can pass in a dom element or id string
     */
    setContainer(container) {
      if (typeof container === STRING) {
        let id;
        if (container.charAt(0) === ".") {
          const className = container.slice(1);
          container = document.getElementsByClassName(className)[0];
        } else {
          if (container.charAt(0) !== "#") {
            id = container;
          } else {
            id = container.slice(1);
          }
          container = document.getElementById(id);
        }
        if (!container) {
          throw "Can not find container in document with id " + id;
        }
      }
      this._setAttr("container", container);
      if (this.content) {
        if (this.content.parentElement) {
          this.content.parentElement.removeChild(this.content);
        }
        container.appendChild(this.content);
        listenToWindow(this._getOwnerWindow());
      }
      return this;
    }
    shouldDrawHit() {
      return true;
    }
    /**
     * clear all layers
     * @method
     * @name Konva.Stage#clear
     */
    clear() {
      const layers = this.children, len = layers.length;
      for (let n = 0; n < len; n++) {
        layers[n].clear();
      }
      return this;
    }
    clone(obj) {
      if (!obj) {
        obj = {};
      }
      obj.container = typeof document !== "undefined" && document.createElement("div");
      return Container.prototype.clone.call(this, obj);
    }
    destroy() {
      var _a2;
      super.destroy();
      this._pointerStates.clear();
      this._lastClicks = {};
      const content = this.content;
      (_a2 = content === null || content === void 0 ? void 0 : content.parentNode) === null || _a2 === void 0 ? void 0 : _a2.removeChild(content);
      const index = stages.indexOf(this);
      if (index > -1) {
        stages.splice(index, 1);
      }
      Util.releaseCanvas(this.bufferHitCanvas._canvas);
      return this;
    }
    /**
     * returns ABSOLUTE pointer position which can be a touch position or mouse position
     * pointer position doesn't include any transforms (such as scale) of the stage
     * it is just a plain position of pointer relative to top-left corner of the canvas
     * @method
     * @name Konva.Stage#getPointerPosition
     * @returns {Vector2d|null}
     */
    getPointerPosition() {
      const pos = this._pointerPositions[0] || this._changedPointerPositions[0];
      if (!pos) {
        Util.warn(NO_POINTERS_MESSAGE);
        return null;
      }
      return {
        x: pos.x,
        y: pos.y
      };
    }
    _getPointerById(id) {
      return this._pointerPositions.find((p) => p.id === id);
    }
    getPointersPositions() {
      return this._pointerPositions;
    }
    getStage() {
      return this;
    }
    getContent() {
      return this.content;
    }
    _toKonvaCanvas(config2) {
      config2 = { ...config2 };
      config2.x = config2.x || 0;
      config2.y = config2.y || 0;
      config2.width = config2.width || this.width();
      config2.height = config2.height || this.height();
      const canvas = new SceneCanvas({
        width: config2.width,
        height: config2.height,
        pixelRatio: config2.pixelRatio || 1
      });
      const _context = canvas.getContext()._context;
      const layers = this.children;
      if (config2.x || config2.y) {
        _context.translate(-1 * config2.x, -1 * config2.y);
      }
      layers.forEach(function(layer) {
        if (!layer.isVisible()) {
          return;
        }
        const layerCanvas = layer._toKonvaCanvas(config2);
        _context.drawImage(layerCanvas._canvas, config2.x, config2.y, layerCanvas.getWidth() / layerCanvas.getPixelRatio(), layerCanvas.getHeight() / layerCanvas.getPixelRatio());
        Util.releaseCanvas(layerCanvas._canvas);
      });
      return canvas;
    }
    /**
     * get visible intersection shape. This is the preferred
     *  method for determining if a point intersects a shape or not.
     *  It reads the hit canvas, so it finds what pointer events would: nodes with
     *  listening set to false or invisible nodes are not detected, a shape with opacity 0
     *  is, and `hitStrokeWidth` counts. The position is relative to the top left corner of the
     * stage container, like `stage.getPointerPosition()`, without the stage transform
     * @method
     * @name Konva.Stage#getIntersection
     * @param {Object} pos
     * @param {Number} pos.x
     * @param {Number} pos.y
     * @returns {Konva.Node}
     * @example
     * var shape = stage.getIntersection({x: 50, y: 50});
     */
    getIntersection(pos) {
      if (!pos) {
        return null;
      }
      const layers = this.children, len = layers.length, end = len - 1;
      for (let n = end; n >= 0; n--) {
        const shape = layers[n].getIntersection(pos);
        if (shape) {
          return shape;
        }
      }
      return null;
    }
    _resizeDOM() {
      const width3 = this.width();
      const height3 = this.height();
      if (this.content) {
        this.content.style.width = width3 + PX;
        this.content.style.height = height3 + PX;
      }
      this.children.forEach((layer) => {
        layer._setSize({ width: width3, height: height3 });
        layer.draw();
      });
    }
    add(layer, ...rest) {
      if (arguments.length > 1) {
        for (let i2 = 0; i2 < arguments.length; i2++) {
          this.add(arguments[i2]);
        }
        return this;
      }
      super.add(layer);
      const length = this.children.length;
      if (length > MAX_LAYERS_NUMBER) {
        Util.warn("The stage has " + length + " layers. Recommended maximum number of layers is 3-5. Adding more layers into the stage may drop the performance. Rethink your tree structure, you can use Konva.Group.");
      }
      layer._setSize({ width: this.width(), height: this.height() });
      layer.draw();
      if (Konva2.isBrowser) {
        this.content.appendChild(layer.canvas._canvas);
      }
      return this;
    }
    getParent() {
      return null;
    }
    getLayer() {
      return null;
    }
    hasPointerCapture(pointerId) {
      return hasPointerCapture(pointerId, this);
    }
    setPointerCapture(pointerId) {
      setPointerCapture(pointerId, this);
    }
    releaseCapture(pointerId) {
      releaseCapture(pointerId, this);
    }
    /**
     * returns an array of layers
     * @method
     * @name Konva.Stage#getLayers
     */
    getLayers() {
      return this.getChildren();
    }
    _bindContentEvents() {
      if (!Konva2.isBrowser) {
        return;
      }
      EVENTS.forEach(([event, methodName]) => {
        this.content.addEventListener(event, (evt) => {
          this._batchEvents(() => this[methodName](evt));
        }, { passive: false });
      });
    }
    _batchEvents(callback2) {
      Util._batchEvents(this.eventBatchFunc(), callback2);
    }
    _pointerenter(evt) {
      this.setPointersPositions(evt);
      const events = getEventsMap(evt.type);
      if (events) {
        this._fire(events.pointerenter, {
          evt,
          target: this,
          currentTarget: this
        });
      }
    }
    _pointerover(evt) {
      this.setPointersPositions(evt);
      const events = getEventsMap(evt.type);
      if (events) {
        this._fire(events.pointerover, {
          evt,
          target: this,
          currentTarget: this
        });
      }
    }
    _pointerEventsEnabled() {
      if (Konva2.hitOnDragEnabled)
        return true;
      for (const { node, dragStatus } of DD._dragElements.values()) {
        if (dragStatus === "dragging" && node.getStage() === this)
          return false;
      }
      return !this.getLayers().some((layer) => {
        var _a2;
        return (_a2 = Konva2["Transformer"]) === null || _a2 === void 0 ? void 0 : _a2._isLayerTransforming(layer);
      });
    }
    _cancelClick(pointerId, eventType) {
      const types = eventType ? [eventType] : ["mouse", "touch", "pointer"];
      for (const type2 of types) {
        const state = this._pointerStates.get(`${type2}:${pointerId}`);
        if (!state)
          continue;
        state.clickStartShape = void 0;
        if (state.relatedPointer)
          state.relatedPointer.clickStartShape = void 0;
      }
    }
    _pointerleave(evt) {
      var _a2, _b;
      const events = getEventsMap(evt.type);
      const eventType = Util._getEventType(evt.type);
      if (!events) {
        return;
      }
      this.setPointersPositions(evt);
      const pointerId = (_a2 = this._changedPointerPositions[0]) === null || _a2 === void 0 ? void 0 : _a2.id;
      const key = `${eventType}:${pointerId}`;
      const state = this._pointerStates.get(key);
      const targetShape = ((_b = state === null || state === void 0 ? void 0 : state.targetShape) === null || _b === void 0 ? void 0 : _b.getStage()) === this ? state.targetShape : void 0;
      const eventsEnabled = this._pointerEventsEnabled() || evt.pointerType === "touch" && !(state === null || state === void 0 ? void 0 : state.downPosition);
      if (eventsEnabled) {
        if ((state === null || state === void 0 ? void 0 : state.clickStartShape) !== void 0) {
          state.targetShape = void 0;
        } else {
          this._pointerStates.delete(key);
        }
      }
      if (targetShape && eventsEnabled) {
        targetShape._fireAndBubble(events.pointerout, { evt, pointerId });
        targetShape._fireAndBubble(events.pointerleave, { evt, pointerId });
        this._fire(events.pointerleave, {
          evt,
          target: this,
          currentTarget: this
        });
      } else if (eventsEnabled) {
        this._fire(events.pointerleave, {
          evt,
          target: this,
          currentTarget: this
        });
        this._fire(events.pointerout, {
          evt,
          target: this,
          currentTarget: this
        });
      }
      this.pointerPos = null;
      this._pointerPositions = [];
      this._changedPointerPositions = [];
      this._pointerEventType = void 0;
    }
    _pointerdown(evt) {
      const events = getEventsMap(evt.type);
      const eventType = Util._getEventType(evt.type);
      if (!events) {
        return;
      }
      this.setPointersPositions(evt);
      let triggeredOnShape = false;
      this._changedPointerPositions.forEach((pos) => {
        var _a2;
        const shape = this.getIntersection(pos);
        const key = `${eventType}:${pos.id}`;
        const state = {
          targetShape: (_a2 = this._pointerStates.get(key)) === null || _a2 === void 0 ? void 0 : _a2.targetShape,
          clickStartShape: shape && shape.isListening() ? shape : null,
          lastClick: this._lastClicks[eventType],
          downPosition: pos,
          pointerType: evt.pointerType
        };
        this._pointerStates.delete(key);
        if (eventType !== "pointer") {
          for (const [pointerKey, pointer] of [
            ...this._pointerStates
          ].reverse()) {
            if (!pointerKey.startsWith("pointer:") || !pointer.downPosition || eventType === "touch" && pointer.relatedPointer)
              continue;
            const matches = eventType === "mouse" ? pointer.pointerType !== "touch" : pointer.pointerType === "touch" && pointer.downPosition.x === pos.x && pointer.downPosition.y === pos.y;
            if (matches) {
              state.relatedPointer = pointer;
              pointer.relatedPointer = state;
              if (pointer.clickStartShape === void 0)
                state.clickStartShape = void 0;
              break;
            }
          }
        }
        this._pointerStates.set(key, state);
        for (const elem of DD._dragElements.values()) {
          if (elem.dragStatus === "dragging" && (elem.pointerId === void 0 || elem.pointerEventType === eventType && elem.pointerId === pos.id || elem.pointerEventType === "mouse" && eventType === "pointer" && state.pointerType !== "touch") && elem.node.getStage() === this) {
            if (elem.pointerId === void 0 && eventType !== "pointer") {
              elem.pointerId = pos.id;
              elem.pointerEventType = eventType;
            }
            this._cancelClick(pos.id, eventType);
          }
        }
        if (!shape || !shape.isListening()) {
          return;
        }
        if (Konva2.capturePointerEventsEnabled) {
          shape.setPointerCapture(pos.id);
        }
        shape._fireAndBubble(events.pointerdown, {
          evt,
          pointerId: pos.id
        });
        triggeredOnShape = true;
        const isTouch = evt.type.indexOf("touch") >= 0;
        if (shape.preventDefault() && evt.cancelable && isTouch) {
          evt.preventDefault();
        }
      });
      if (!triggeredOnShape) {
        this._fire(events.pointerdown, {
          evt,
          target: this,
          currentTarget: this,
          pointerId: this._changedPointerPositions[0].id
        });
      }
    }
    _pointermove(evt) {
      const events = getEventsMap(evt.type);
      const eventType = Util._getEventType(evt.type);
      if (!events) {
        return;
      }
      const isTouchPointer = evt.type.indexOf("touch") >= 0 || evt.pointerType === "touch";
      if (evt.cancelable && isTouchPointer) {
        for (const { node, dragStatus } of DD._dragElements.values()) {
          if (dragStatus === "dragging" && node.getStage() === this && node.preventDefault()) {
            evt.preventDefault();
            break;
          }
        }
      }
      this.setPointersPositions(evt);
      const eventsEnabled = this._pointerEventsEnabled();
      if (!eventsEnabled) {
        return;
      }
      const processedShapesIds = {};
      let triggeredOnShape = false;
      this._changedPointerPositions.forEach((pos) => {
        var _a2;
        const key = `${eventType}:${pos.id}`;
        let state = this._pointerStates.get(key);
        if (!state) {
          state = {};
          this._pointerStates.set(key, state);
        }
        const shape = getCapturedShape(pos.id) || this.getIntersection(pos);
        const targetShape = state.targetShape === shape || ((_a2 = state.targetShape) === null || _a2 === void 0 ? void 0 : _a2.getStage()) === this ? state.targetShape : void 0;
        const pointerId = pos.id;
        const event = { evt, pointerId };
        const differentTarget = targetShape !== shape;
        state.targetShape = shape && shape.isListening() ? shape : void 0;
        if (differentTarget && targetShape) {
          targetShape._fireAndBubble(events.pointerout, { ...event }, shape);
          targetShape._fireAndBubble(events.pointerleave, { ...event }, shape);
        }
        if (shape && shape.isListening()) {
          triggeredOnShape = true;
          if (differentTarget) {
            shape._fireAndBubble(events.pointerover, { ...event }, targetShape);
            shape._fireAndBubble(events.pointerenter, { ...event }, targetShape);
          }
          if (!processedShapesIds[shape._id]) {
            processedShapesIds[shape._id] = true;
            shape._fireAndBubble(events.pointermove, { ...event });
          }
        } else {
          if (targetShape) {
            this._fire(events.pointerover, {
              evt,
              target: this,
              currentTarget: this,
              pointerId
            });
          }
        }
      });
      if (!triggeredOnShape) {
        this._fire(events.pointermove, {
          evt,
          target: this,
          currentTarget: this,
          pointerId: this._changedPointerPositions[0].id
        });
      }
    }
    _pointerup(evt) {
      const events = getEventsMap(evt.type);
      const eventType = Util._getEventType(evt.type);
      if (!events) {
        return;
      }
      this.setPointersPositions(evt);
      const processedShapesIds = {};
      let skipPointerUpTrigger = false;
      this._changedPointerPositions.forEach((pos) => {
        var _a2;
        const key = `${eventType}:${pos.id}`;
        const state = this._pointerStates.get(key);
        const listenClick = (state === null || state === void 0 ? void 0 : state.clickStartShape) !== void 0;
        const clickStartShape = state === null || state === void 0 ? void 0 : state.clickStartShape;
        if ((state === null || state === void 0 ? void 0 : state.targetShape) && eventType !== "touch") {
          this._pointerStates.set(key, { targetShape: state.targetShape });
        } else {
          this._pointerStates.delete(key);
        }
        const shape = getCapturedShape(pos.id) || this.getIntersection(pos);
        const alreadyReleased = shape && processedShapesIds[shape._id];
        if (shape) {
          shape.releaseCapture(pos.id);
          processedShapesIds[shape._id] = true;
        }
        const pointerId = pos.id;
        const event = { evt, pointerId };
        const clickTarget = shape && shape.isListening() ? shape : null;
        const lastClick = this._lastClicks[eventType];
        const canClick = listenClick && (!clickTarget || clickStartShape === clickTarget);
        const fireDblClick = canClick && lastClick && (state === null || state === void 0 ? void 0 : state.lastClick) === lastClick && lastClick.shape === clickTarget && Date.now() - lastClick.time < Konva2.dblClickWindow;
        if (canClick) {
          this._lastClicks[eventType] = fireDblClick ? void 0 : { shape: clickTarget, time: Date.now() };
        }
        if (shape && shape.isListening()) {
          skipPointerUpTrigger = true;
          if (!alreadyReleased) {
            shape._fireAndBubble(events.pointerup, { ...event });
          }
          if (listenClick && clickStartShape === shape) {
            shape._fireAndBubble(events.pointerclick, { ...event });
            if (fireDblClick) {
              shape._fireAndBubble(events.pointerdblclick, { ...event });
            }
          }
        } else {
          if (!skipPointerUpTrigger) {
            this._fire(events.pointerup, {
              evt,
              target: this,
              currentTarget: this,
              pointerId: this._changedPointerPositions[0].id
            });
            skipPointerUpTrigger = true;
          }
          if (listenClick) {
            this._fire(events.pointerclick, {
              evt,
              target: this,
              currentTarget: this,
              pointerId
            });
          }
          if (fireDblClick) {
            this._fire(events.pointerdblclick, {
              evt,
              target: this,
              currentTarget: this,
              pointerId
            });
          }
        }
        if (eventType === "touch" && ((_a2 = state === null || state === void 0 ? void 0 : state.targetShape) === null || _a2 === void 0 ? void 0 : _a2.getStage()) === this) {
          state.targetShape._fireAndBubble(events.pointerout, { ...event });
          state.targetShape._fireAndBubble(events.pointerleave, { ...event });
        }
      });
      if (!skipPointerUpTrigger) {
        this._fire(events.pointerup, {
          evt,
          target: this,
          currentTarget: this,
          pointerId: this._changedPointerPositions[0].id
        });
      }
      if (evt.cancelable && eventType !== "touch" && eventType !== "pointer") {
        evt.preventDefault();
      }
    }
    _contextmenu(evt) {
      this.setPointersPositions(evt);
      const shape = this.getIntersection(this.getPointerPosition());
      if (shape && shape.isListening()) {
        shape._fireAndBubble(CONTEXTMENU, { evt });
      } else {
        this._fire(CONTEXTMENU, {
          evt,
          target: this,
          currentTarget: this
        });
      }
    }
    _wheel(evt) {
      this.setPointersPositions(evt);
      const shape = this.getIntersection(this.getPointerPosition());
      if (shape && shape.isListening()) {
        shape._fireAndBubble(WHEEL, { evt });
      } else {
        this._fire(WHEEL, {
          evt,
          target: this,
          currentTarget: this
        });
      }
    }
    _pointercancel(evt) {
      this.setPointersPositions(evt);
      const events = getEventsMap(evt.type);
      this._changedPointerPositions.forEach((pos) => {
        var _a2;
        const eventType = Util._getEventType(evt.type);
        const key = `${eventType}:${pos.id}`;
        this._cancelClick(pos.id, eventType);
        const targetShape = (_a2 = this._pointerStates.get(key)) === null || _a2 === void 0 ? void 0 : _a2.targetShape;
        if (targetShape && eventType !== "touch") {
          this._pointerStates.set(key, { targetShape });
        } else {
          this._pointerStates.delete(key);
        }
        const shape = getCapturedShape(pos.id) || this.getIntersection(pos);
        const event = { evt, pointerId: pos.id };
        if (shape) {
          if (events)
            shape._fireAndBubble(events.pointercancel, { ...event });
          shape._fireAndBubble(POINTERUP, { ...event });
        } else if (events) {
          this._fire(events.pointercancel, {
            ...event,
            target: this,
            currentTarget: this
          });
        }
        releaseCapture(pos.id);
        if (events && eventType === "touch" && (targetShape === null || targetShape === void 0 ? void 0 : targetShape.getStage()) === this) {
          targetShape._fireAndBubble(events.pointerout, { ...event });
          targetShape._fireAndBubble(events.pointerleave, { ...event });
        }
      });
    }
    _lostpointercapture(evt) {
      const captured = getCapturedShape(evt.pointerId, this);
      if (captured) {
        releaseCapture(evt.pointerId);
      }
    }
    /**
     * manually register pointers positions (mouse/touch) in the stage.
     * So you can use stage.getPointerPosition(). Usually you don't need to use that method
     * because all internal events are automatically registered. It may be useful if event
     * is triggered outside of the stage, but you still want to use Konva methods to get pointers position.
     * @method
     * @name Konva.Stage#setPointersPositions
     * @param {Object} evt Event object
     * @example
     *
     * window.addEventListener('mousemove', (e) => {
     *   stage.setPointersPositions(e);
     * });
     */
    setPointersPositions(evt) {
      const contentPosition = this._getContentPosition();
      let x = null, y = null;
      evt = evt ? evt : window.event;
      if (evt.touches !== void 0) {
        this._pointerEventType = "touch";
        this._pointerPositions = [];
        this._changedPointerPositions = [];
        Array.prototype.forEach.call(evt.touches, (touch) => {
          this._pointerPositions.push({
            id: touch.identifier,
            x: (touch.clientX - contentPosition.left) / contentPosition.scaleX,
            y: (touch.clientY - contentPosition.top) / contentPosition.scaleY
          });
        });
        Array.prototype.forEach.call(evt.changedTouches || evt.touches, (touch) => {
          this._changedPointerPositions.push({
            id: touch.identifier,
            x: (touch.clientX - contentPosition.left) / contentPosition.scaleX,
            y: (touch.clientY - contentPosition.top) / contentPosition.scaleY
          });
        });
      } else {
        this._pointerEventType = evt.pointerId === void 0 ? "mouse" : "pointer";
        x = (evt.clientX - contentPosition.left) / contentPosition.scaleX;
        y = (evt.clientY - contentPosition.top) / contentPosition.scaleY;
        this.pointerPos = {
          x,
          y
        };
        this._pointerPositions = [{ x, y, id: Util._getFirstPointerId(evt) }];
        this._changedPointerPositions = [
          { x, y, id: Util._getFirstPointerId(evt) }
        ];
      }
    }
    _setPointerPosition(evt) {
      Util.warn('Method _setPointerPosition is deprecated. Use "stage.setPointersPositions(event)" instead.');
      this.setPointersPositions(evt);
    }
    _getContentPosition() {
      if (!this.content || !this.content.getBoundingClientRect) {
        return {
          top: 0,
          left: 0,
          scaleX: 1,
          scaleY: 1
        };
      }
      const rect = this.content.getBoundingClientRect();
      return {
        top: rect.top,
        left: rect.left,
        // sometimes clientWidth can be equals to 0
        // i saw it in react-konva test, looks like it is because of hidden testing element
        scaleX: rect.width / this.content.clientWidth || 1,
        scaleY: rect.height / this.content.clientHeight || 1
      };
    }
    _buildDOM() {
      this.bufferHitCanvas = new HitCanvas({
        pixelRatio: 1,
        width: 0,
        height: 0
      });
      if (!Konva2.isBrowser) {
        return;
      }
      const container = this.container();
      if (!container) {
        throw "Stage has no container. A container is required.";
      }
      container.innerHTML = "";
      this.content = container.ownerDocument.createElement("div");
      this.content.style.position = "relative";
      this.content.style.userSelect = "none";
      this.content.className = "konvajs-content";
      this.content.setAttribute("role", "presentation");
      container.appendChild(this.content);
      listenToWindow(this._getOwnerWindow());
      this._resizeDOM();
    }
    // currently cache function is now working for stage, because stage has no its own canvas element
    cache() {
      Util.warn("Cache function is not allowed for stage. You may use cache only for layers, groups and shapes.");
      return this;
    }
    clearCache() {
      return this;
    }
    /**
     * batch draw
     * @method
     * @name Konva.Stage#batchDraw
     * @return {Konva.Stage} this
     */
    batchDraw() {
      var _a2;
      (_a2 = this.children) === null || _a2 === void 0 ? void 0 : _a2.forEach(function(layer) {
        layer.batchDraw();
      });
      return this;
    }
  };
  Stage.prototype.nodeType = STAGE2;
  _registerNode(Stage);
  Factory.addGetterSetter(Stage, "container");
  Factory.addGetterSetter(Stage, "eventBatchFunc");

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/Shape.js
  var HAS_SHADOW = "hasShadow";
  var HAS_FILL = "hasFill";
  var HAS_STROKE = "hasStroke";
  var SHADOW_RGBA = "shadowRGBA";
  var patternImage = "patternImage";
  var linearGradient = "linearGradient";
  var radialGradient = "radialGradient";
  var dummyContext;
  function getDummyContext() {
    if (dummyContext) {
      return dummyContext;
    }
    dummyContext = Util.createCanvasElement().getContext("2d");
    return dummyContext;
  }
  var shapes = {};
  function _fillFunc(context) {
    const fillRule = this.attrs.fillRule;
    if (fillRule) {
      context.fill(fillRule);
    } else {
      context.fill();
    }
  }
  function _strokeFunc(context) {
    context.stroke();
  }
  function _clearHasShadowCache() {
    this._clearCache(HAS_SHADOW);
  }
  function _clearHasFillCache() {
    this._clearCache(HAS_FILL);
  }
  function _clearHasStrokeCache() {
    this._clearCache(HAS_STROKE);
  }
  function _clearGetShadowRGBACache() {
    this._clearCache(SHADOW_RGBA);
  }
  function _clearFillPatternCache() {
    this._clearCache(patternImage);
  }
  function _clearLinearGradientCache() {
    this._clearCache(linearGradient);
  }
  function _clearRadialGradientCache() {
    this._clearCache(radialGradient);
  }
  var Shape = class _Shape extends Node {
    constructor(config2) {
      super(config2);
      let key;
      let attempts = 0;
      while (true) {
        key = Util.getHitColor();
        if (key && !(key in shapes)) {
          break;
        }
        attempts++;
        if (attempts >= 1e4) {
          Util.warn("Failed to find a unique color key for a shape. Konva may work incorrectly. Most likely your browser is using canvas farbling. Consider disabling it.");
          key = Util.getRandomColor();
          break;
        }
      }
      this.colorKey = key;
      shapes[key] = this;
    }
    /**
     * @deprecated
     */
    getContext() {
      Util.warn("shape.getContext() method is deprecated. Please do not use it.");
      return this.getLayer().getContext();
    }
    /**
     * @deprecated
     */
    getCanvas() {
      Util.warn("shape.getCanvas() method is deprecated. Please do not use it.");
      return this.getLayer().getCanvas();
    }
    getSceneFunc() {
      return this.attrs.sceneFunc || this["_sceneFunc"];
    }
    getHitFunc() {
      return this.attrs.hitFunc || this["_hitFunc"];
    }
    /**
     * returns whether or not a shadow will be rendered
     * @method
     * @name Konva.Shape#hasShadow
     * @returns {Boolean}
     */
    hasShadow() {
      return this._getCache(HAS_SHADOW, this._hasShadow);
    }
    _hasShadow() {
      return this.shadowEnabled() && this.shadowOpacity() !== 0 && !!(this.shadowColor() || this.shadowBlur() || this.shadowOffsetX() || this.shadowOffsetY());
    }
    _getFillPattern() {
      return this._getCache(patternImage, this.__getFillPattern);
    }
    __getFillPattern() {
      if (this.fillPatternImage()) {
        const ctx = getDummyContext();
        const pattern = ctx.createPattern(this.fillPatternImage(), this.fillPatternRepeat() || "repeat");
        if (pattern && pattern.setTransform) {
          const tr = new Transform();
          tr.translate(this.fillPatternX(), this.fillPatternY());
          tr.rotate(Konva2.getAngle(this.fillPatternRotation()));
          tr.scale(this.fillPatternScaleX(), this.fillPatternScaleY());
          tr.translate(-1 * this.fillPatternOffsetX(), -1 * this.fillPatternOffsetY());
          const m = tr.getMatrix();
          const matrix = typeof DOMMatrix === "undefined" ? {
            a: m[0],
            // Horizontal scaling. A value of 1 results in no scaling.
            b: m[1],
            // Vertical skewing.
            c: m[2],
            // Horizontal skewing.
            d: m[3],
            e: m[4],
            // Horizontal translation (moving).
            f: m[5]
            // Vertical translation (moving).
          } : new DOMMatrix(m);
          pattern.setTransform(matrix);
        }
        return pattern;
      }
    }
    _getLinearGradient() {
      return this._getCache(linearGradient, this.__getLinearGradient);
    }
    __getLinearGradient() {
      const colorStops = this.fillLinearGradientColorStops();
      if (colorStops) {
        const ctx = getDummyContext();
        const start = this.fillLinearGradientStartPoint();
        const end = this.fillLinearGradientEndPoint();
        const grd = ctx.createLinearGradient(start.x, start.y, end.x, end.y);
        for (let n = 0; n < colorStops.length; n += 2) {
          grd.addColorStop(colorStops[n], colorStops[n + 1]);
        }
        return grd;
      }
    }
    _getRadialGradient() {
      return this._getCache(radialGradient, this.__getRadialGradient);
    }
    __getRadialGradient() {
      const colorStops = this.fillRadialGradientColorStops();
      if (colorStops) {
        const ctx = getDummyContext();
        const start = this.fillRadialGradientStartPoint();
        const end = this.fillRadialGradientEndPoint();
        const grd = ctx.createRadialGradient(start.x, start.y, this.fillRadialGradientStartRadius(), end.x, end.y, this.fillRadialGradientEndRadius());
        for (let n = 0; n < colorStops.length; n += 2) {
          grd.addColorStop(colorStops[n], colorStops[n + 1]);
        }
        return grd;
      }
    }
    getShadowRGBA() {
      return this._getCache(SHADOW_RGBA, this._getShadowRGBA);
    }
    _getShadowRGBA() {
      if (!this.hasShadow()) {
        return;
      }
      const rgba = Util.colorToRGBA(this.shadowColor());
      if (rgba) {
        return "rgba(" + rgba.r + "," + rgba.g + "," + rgba.b + "," + rgba.a * (this.shadowOpacity() || 1) + ")";
      }
    }
    /**
     * returns whether or not the shape will be filled
     * @method
     * @name Konva.Shape#hasFill
     * @returns {Boolean}
     */
    hasFill() {
      return this._getCache(HAS_FILL, this._hasFill);
    }
    _hasFill() {
      return this.fillEnabled() && !!(this.fill() || this.fillPatternImage() || this.fillLinearGradientColorStops() || this.fillRadialGradientColorStops());
    }
    /**
     * returns whether or not the shape will be stroked
     * @method
     * @name Konva.Shape#hasStroke
     * @returns {Boolean}
     */
    hasStroke() {
      return this._getCache(HAS_STROKE, this._hasStroke);
    }
    _hasStroke() {
      return this.strokeEnabled() && !!(this.strokeWidth() && (this.stroke() || this.strokeLinearGradientColorStops()));
    }
    hasHitStroke() {
      const width3 = this.hitStrokeWidth();
      if (width3 === "auto") {
        return this.hasStroke();
      }
      return this.strokeEnabled() && !!width3;
    }
    /**
     * determines if point is in the shape, regardless if other shapes are on top of it.  Note: because
     *  this method clears a temporary canvas and then redraws the shape, it performs very poorly if executed many times
     *  consecutively.  Please use the {@link Konva.Stage#getIntersection} method if at all possible
     *  because it performs much better. A shape that is invisible, not listening or not on a stage
     *  never intersects
     * @method
     * @name Konva.Shape#intersects
     * @param {Object} point
     * @param {Number} point.x
     * @param {Number} point.y
     * @returns {Boolean}
     */
    intersects(point) {
      const stage2 = this.getStage();
      if (!stage2) {
        return false;
      }
      const bufferHitCanvas = stage2.bufferHitCanvas;
      bufferHitCanvas.setSizeIfChanged(stage2.width(), stage2.height());
      bufferHitCanvas.getContext().clear();
      this.drawHit(bufferHitCanvas);
      const p = bufferHitCanvas.context.getImageData(Math.floor(point.x), Math.floor(point.y), 1, 1).data;
      return p[3] > 0;
    }
    destroy() {
      Node.prototype.destroy.call(this);
      delete shapes[this.colorKey];
      delete this.colorKey;
      return this;
    }
    // why do we need buffer canvas?
    // it give better result when a shape has
    // stroke with fill and with some opacity
    _useBufferCanvas(forceFill, opacity = this.getAbsoluteOpacity()) {
      var _a2;
      const perfectDrawEnabled = (_a2 = this.attrs.perfectDrawEnabled) !== null && _a2 !== void 0 ? _a2 : true;
      if (!perfectDrawEnabled) {
        return false;
      }
      const hasFill = forceFill || this.hasFill();
      const hasStroke = this.hasStroke();
      const isTransparent = !this._isUnderCache && opacity !== 1;
      if (hasFill && hasStroke && isTransparent) {
        return true;
      }
      const hasShadow = this.hasShadow();
      const strokeForShadow = this.shadowForStrokeEnabled();
      if (hasFill && hasStroke && hasShadow && strokeForShadow) {
        return true;
      }
      return false;
    }
    setStrokeHitEnabled(val) {
      Util.warn("strokeHitEnabled property is deprecated. Please use hitStrokeWidth instead.");
      if (val) {
        this.hitStrokeWidth("auto");
      } else {
        this.hitStrokeWidth(0);
      }
    }
    getStrokeHitEnabled() {
      if (this.hitStrokeWidth() === 0) {
        return false;
      } else {
        return true;
      }
    }
    /**
     * return self rectangle (x, y, width, height) of shape.
     * This method are not taken into account transformation and styles.
     * @method
     * @name Konva.Shape#getSelfRect
     * @returns {Object} rect with {x, y, width, height} properties
     * @example
     *
     * rect.getSelfRect();  // return {x:0, y:0, width:rect.width(), height:rect.height()}
     * circle.getSelfRect();  // return {x: - circle.width() / 2, y: - circle.height() / 2, width:circle.width(), height:circle.height()}
     *
     */
    getSelfRect() {
      const selfRectFunc = this.attrs.selfRectFunc;
      if (selfRectFunc)
        return { ...selfRectFunc.call(this, this) };
      const size = this.size();
      return {
        x: this._centroid ? -size.width / 2 : 0,
        y: this._centroid ? -size.height / 2 : 0,
        width: size.width,
        height: size.height
      };
    }
    _getSelfRectForDrawing() {
      return this.getSelfRect();
    }
    getClientRect(config2 = {}) {
      const cachedRect = this._getCachedSceneRect(config2);
      if (cachedRect)
        return cachedRect;
      const skipTransform = config2.skipTransform;
      const relativeTo = config2.relativeTo;
      const forDrawing = config2._forDrawing;
      let fillRect = forDrawing ? this._getSelfRectForDrawing() : this.getSelfRect();
      if (forDrawing && !this.strokeScaleEnabled()) {
        fillRect = this._transformedRect(fillRect, relativeTo);
      } else if (fillRect.width < 0 || fillRect.height < 0) {
        fillRect = new Transform()._getTransformedRect(fillRect);
      }
      const applyStroke = !config2.skipStroke && this.hasStroke();
      const strokeWidth = applyStroke ? forDrawing ? this._getStrokePadding() * 2 : this.strokeWidth() : 0;
      let strokeWidthX = strokeWidth;
      let strokeWidthY = strokeWidth;
      let collapsedStroke;
      if (!forDrawing && strokeWidth && !this.strokeScaleEnabled()) {
        let top2 = this;
        while (top2 && !top2.isCached() && !top2._isUnderCache)
          top2 = top2.parent;
        const [a, b, c2, d2] = this.getAbsoluteTransform(top2).getMatrix();
        const determinant = Math.abs(a * d2 - b * c2);
        if (determinant) {
          strokeWidthX *= Math.hypot(c2, d2) / determinant;
          strokeWidthY *= Math.hypot(a, b) / determinant;
        } else if (!skipTransform) {
          strokeWidthX = strokeWidthY = 0;
          collapsedStroke = top2 ? top2.getAbsoluteTransform().copy() : new Transform();
          if (relativeTo) {
            const relativeTransform = relativeTo.getAbsoluteTransform();
            const [a2, b2, c3, d3] = relativeTransform.getMatrix();
            collapsedStroke = a2 * d3 - b2 * c3 ? relativeTransform.copy().invert().multiply(collapsedStroke) : new Transform();
          }
        }
      }
      let rect = {
        x: fillRect.x - strokeWidthX / 2,
        y: fillRect.y - strokeWidthY / 2,
        width: fillRect.width + strokeWidthX,
        height: fillRect.height + strokeWidthY
      };
      if (forDrawing && this.strokeScaleEnabled()) {
        rect = this._transformedRect(rect, relativeTo);
      }
      if (!config2.skipShadow && this.hasShadow()) {
        const scale2 = forDrawing ? this.getAbsoluteScale() : { x: 1, y: 1 };
        const dx = this.shadowOffsetX() * scale2.x;
        const dy = this.shadowOffsetY() * scale2.y;
        const blur = this.shadowBlur() * (forDrawing ? 2 * Math.min(Math.abs(scale2.x), Math.abs(scale2.y)) : 1);
        rect.x += Math.min(0, dx) - blur;
        rect.y += Math.min(0, dy) - blur;
        rect.width += Math.abs(dx) + blur * 2;
        rect.height += Math.abs(dy) + blur * 2;
      }
      if (forDrawing) {
        return rect;
      }
      if (!skipTransform) {
        const transformed = this._transformedRect(rect, relativeTo);
        if (collapsedStroke) {
          const [a, b, c2, d2] = collapsedStroke.getMatrix();
          const x = strokeWidth * Math.hypot(a, c2) / 2;
          const y = strokeWidth * Math.hypot(b, d2) / 2;
          transformed.x -= x;
          transformed.y -= y;
          transformed.width += x * 2;
          transformed.height += y * 2;
        }
        return transformed;
      }
      return rect;
    }
    _getStrokePadding(miterLimit = this.miterLimit() || 10) {
      if (this.attrs.sceneFunc)
        miterLimit = this.miterLimit() || 10;
      return Math.abs(this.strokeWidth()) / 2 * Math.max(this.lineCap() === "square" ? Math.SQRT2 : 1, (this.lineJoin() || "miter") === "miter" ? miterLimit : 1);
    }
    drawScene(can, top2) {
      const layer = this.getLayer();
      const canvas = can || layer.getCanvas(), context = canvas.getContext(), cachedCanvas = this._getCanvasCache(), drawFunc = this.getSceneFunc(), hasShadow = this.hasShadow();
      const cachingSelf = top2 === this;
      if (!(top2 ? this._isVisible(top2) : this.isVisible()) && !cachingSelf) {
        return this;
      }
      if (cachedCanvas) {
        context.save();
        const m = this.getAbsoluteTransform(top2).getMatrix();
        context.transform(m[0], m[1], m[2], m[3], m[4], m[5]);
        this._drawCachedSceneCanvas(context);
        context.restore();
        return this;
      }
      if (!drawFunc) {
        return this;
      }
      context.save();
      try {
        if (canvas.width && canvas.height && this._useBufferCanvas(void 0, context._getOpacity(this))) {
          const bounded = !!context._opacityRoot || !!this.attrs.selfRectFunc && this.getSelfRect === _Shape.prototype.getSelfRect || !this.attrs.sceneFunc && !this.attrs.charRenderFunc && _boundedShapes.has(this.constructor);
          const bc = canvas._prepareIsolationCanvas(bounded ? this.getClientRect({
            _forDrawing: true,
            relativeTo: top2,
            skipShadow: true
          }) : void 0);
          const bufferContext = bc.getContext();
          bufferContext.save();
          bufferContext._applyLineJoin(this);
          bufferContext._applyMiterLimit(this);
          const o = this.getAbsoluteTransform(top2).getMatrix();
          bufferContext.transform(o[0], o[1], o[2], o[3], o[4], o[5]);
          drawFunc.call(this, bufferContext, this);
          bufferContext.restore();
          if (hasShadow) {
            context._applyShadow(this);
          }
          if (!cachingSelf) {
            context._applyOpacity(this);
            context._applyGlobalCompositeOperation(this);
          }
          context._drawDeviceBuffer(bc);
        } else {
          context._applyLineJoin(this);
          context._applyMiterLimit(this);
          if (!cachingSelf) {
            const o = this.getAbsoluteTransform(top2).getMatrix();
            context.transform(o[0], o[1], o[2], o[3], o[4], o[5]);
            context._applyOpacity(this);
            context._applyGlobalCompositeOperation(this);
          }
          if (hasShadow) {
            context._applyShadow(this);
          }
          drawFunc.call(this, context, this);
        }
      } catch (error) {
        canvas._releaseIsolationCanvas();
        throw error;
      } finally {
        context.restore();
      }
      return this;
    }
    drawHit(can, top2) {
      if (!this.shouldDrawHit(top2)) {
        return this;
      }
      const layer = this.getLayer(), canvas = can || layer.hitCanvas, context = canvas && canvas.getContext(), drawFunc = this.hitFunc() || this.sceneFunc(), cachedHitCanvas = this._getCachedHitCanvas(top2);
      if (!this.colorKey) {
        Util.warn("Looks like your canvas has a destroyed shape in it. Do not reuse shape after you destroyed it. If you want to reuse shape you should call remove() instead of destroy()");
      }
      if (cachedHitCanvas) {
        context.save();
        const m = this.getAbsoluteTransform(top2).getMatrix();
        context.transform(m[0], m[1], m[2], m[3], m[4], m[5]);
        this._drawCachedHitCanvas(context, cachedHitCanvas);
        context.restore();
        return this;
      }
      if (!drawFunc) {
        return this;
      }
      context.save();
      context._applyLineJoin(this);
      context._applyMiterLimit(this);
      const selfCache = this === top2;
      if (!selfCache) {
        const o = this.getAbsoluteTransform(top2).getMatrix();
        context.transform(o[0], o[1], o[2], o[3], o[4], o[5]);
      }
      try {
        drawFunc.call(this, context, this);
      } finally {
        context.restore();
      }
      return this;
    }
    /**
     * draw hit graph using the cached scene canvas
     * @method
     * @name Konva.Shape#drawHitFromCache
     * @param {Integer} alphaThreshold alpha channel threshold that determines whether or not
     *  a pixel should be drawn onto the hit graph.  Must be a value between 0 and 255.
     *  The default is 0
     * @returns {Konva.Shape}
     * @example
     * shape.cache();
     * shape.drawHitFromCache();
     */
    drawHitFromCache(alphaThreshold = 0) {
      const sceneCanvas = this._getCachedSceneCanvas(), hitCanvas = this._getCachedHitCanvas(), hitContext = hitCanvas.getContext(), hitWidth = hitCanvas.getWidth(), hitHeight = hitCanvas.getHeight();
      hitContext.clear();
      hitContext.drawImage(sceneCanvas._canvas, 0, 0, hitWidth / hitCanvas.pixelRatio, hitHeight / hitCanvas.pixelRatio);
      try {
        const hitImageData = hitContext.getImageData(0, 0, hitWidth, hitHeight);
        const hitData = hitImageData.data;
        const len = hitData.length;
        const rgbColorKey = Util._hexToRgb(this.colorKey);
        for (let i2 = 0; i2 < len; i2 += 4) {
          const alpha = hitData[i2 + 3];
          if (alpha > alphaThreshold) {
            hitData[i2] = rgbColorKey.r;
            hitData[i2 + 1] = rgbColorKey.g;
            hitData[i2 + 2] = rgbColorKey.b;
            hitData[i2 + 3] = 255;
          } else {
            hitData[i2 + 3] = 0;
          }
        }
        hitContext.putImageData(hitImageData, 0, 0);
      } catch (e) {
        Util.error("Unable to draw hit graph from cached scene canvas. " + e.message);
      }
      return this;
    }
    hasPointerCapture(pointerId) {
      return hasPointerCapture(pointerId, this);
    }
    setPointerCapture(pointerId) {
      setPointerCapture(pointerId, this);
    }
    releaseCapture(pointerId) {
      releaseCapture(pointerId, this);
    }
  };
  Shape.prototype._fillFunc = _fillFunc;
  Shape.prototype._strokeFunc = _strokeFunc;
  Shape.prototype._fillFuncHit = _fillFunc;
  Shape.prototype._strokeFuncHit = _strokeFunc;
  Shape.prototype._centroid = false;
  Shape.prototype.nodeType = "Shape";
  _registerNode(Shape);
  Shape.prototype.on("shadowColorChange.konva shadowBlurChange.konva shadowOffsetXChange.konva shadowOffsetYChange.konva shadowOpacityChange.konva shadowEnabledChange.konva", _clearHasShadowCache);
  Shape.prototype.on("shadowColorChange.konva shadowOpacityChange.konva shadowEnabledChange.konva", _clearGetShadowRGBACache);
  Shape.prototype.on("fillEnabledChange.konva fillChange.konva fillPatternImageChange.konva fillLinearGradientColorStopsChange.konva fillRadialGradientColorStopsChange.konva", _clearHasFillCache);
  Shape.prototype.on("strokeEnabledChange.konva strokeWidthChange.konva strokeChange.konva strokeLinearGradientColorStopsChange.konva", _clearHasStrokeCache);
  Shape.prototype.on("fillPriorityChange.konva fillPatternImageChange.konva fillPatternRepeatChange.konva fillPatternScaleXChange.konva fillPatternScaleYChange.konva fillPatternOffsetXChange.konva fillPatternOffsetYChange.konva fillPatternXChange.konva fillPatternYChange.konva fillPatternRotationChange.konva", _clearFillPatternCache);
  Shape.prototype.on("fillPriorityChange.konva fillLinearGradientColorStopsChange.konva fillLinearGradientStartPointXChange.konva fillLinearGradientStartPointYChange.konva fillLinearGradientEndPointXChange.konva fillLinearGradientEndPointYChange.konva", _clearLinearGradientCache);
  Shape.prototype.on("fillPriorityChange.konva fillRadialGradientColorStopsChange.konva fillRadialGradientStartPointXChange.konva fillRadialGradientStartPointYChange.konva fillRadialGradientEndPointXChange.konva fillRadialGradientEndPointYChange.konva fillRadialGradientStartRadiusChange.konva fillRadialGradientEndRadiusChange.konva", _clearRadialGradientCache);
  Factory.addGetterSetter(Shape, "stroke", void 0, getStringOrGradientValidator());
  Factory.addGetterSetter(Shape, "strokeWidth", 2, getNumberValidator());
  Factory.addGetterSetter(Shape, "fillAfterStrokeEnabled", false);
  Factory.addGetterSetter(Shape, "hitStrokeWidth", "auto", getNumberOrAutoValidator());
  Factory.addGetterSetter(Shape, "strokeHitEnabled", true, getBooleanValidator());
  Factory.addGetterSetter(Shape, "perfectDrawEnabled", true, getBooleanValidator());
  Factory.addGetterSetter(Shape, "shadowForStrokeEnabled", true, getBooleanValidator());
  Factory.addGetterSetter(Shape, "lineJoin");
  Factory.addGetterSetter(Shape, "lineCap");
  Factory.addGetterSetter(Shape, "miterLimit");
  Factory.addGetterSetter(Shape, "sceneFunc");
  Factory.addGetterSetter(Shape, "hitFunc");
  Factory.addGetterSetter(Shape, "selfRectFunc");
  Factory.addGetterSetter(Shape, "dash");
  Factory.addGetterSetter(Shape, "dashOffset", 0, getNumberValidator());
  Factory.addGetterSetter(Shape, "shadowColor", void 0, getStringValidator());
  Factory.addGetterSetter(Shape, "shadowBlur", 0, getNumberValidator());
  Factory.addGetterSetter(Shape, "shadowOpacity", 1, getNumberValidator());
  Factory.addComponentsGetterSetter(Shape, "shadowOffset", ["x", "y"]);
  Factory.addGetterSetter(Shape, "shadowOffsetX", 0, getNumberValidator());
  Factory.addGetterSetter(Shape, "shadowOffsetY", 0, getNumberValidator());
  Factory.addGetterSetter(Shape, "fillPatternImage");
  Factory.addGetterSetter(Shape, "fill", void 0, getStringOrGradientValidator());
  Factory.addGetterSetter(Shape, "fillPatternX", 0, getNumberValidator());
  Factory.addGetterSetter(Shape, "fillPatternY", 0, getNumberValidator());
  Factory.addGetterSetter(Shape, "fillLinearGradientColorStops");
  Factory.addGetterSetter(Shape, "strokeLinearGradientColorStops");
  Factory.addGetterSetter(Shape, "fillRadialGradientStartRadius", 0);
  Factory.addGetterSetter(Shape, "fillRadialGradientEndRadius", 0);
  Factory.addGetterSetter(Shape, "fillRadialGradientColorStops");
  Factory.addGetterSetter(Shape, "fillPatternRepeat", "repeat");
  Factory.addGetterSetter(Shape, "fillEnabled", true);
  Factory.addGetterSetter(Shape, "strokeEnabled", true);
  Factory.addGetterSetter(Shape, "shadowEnabled", true);
  Factory.addGetterSetter(Shape, "dashEnabled", true);
  Factory.addGetterSetter(Shape, "strokeScaleEnabled", true);
  Factory.addGetterSetter(Shape, "fillPriority", "color");
  Factory.addComponentsGetterSetter(Shape, "fillPatternOffset", ["x", "y"]);
  Factory.addGetterSetter(Shape, "fillPatternOffsetX", 0, getNumberValidator());
  Factory.addGetterSetter(Shape, "fillPatternOffsetY", 0, getNumberValidator());
  Factory.addComponentsGetterSetter(Shape, "fillPatternScale", ["x", "y"]);
  Factory.addGetterSetter(Shape, "fillPatternScaleX", 1, getNumberValidator());
  Factory.addGetterSetter(Shape, "fillPatternScaleY", 1, getNumberValidator());
  Factory.addComponentsGetterSetter(Shape, "fillLinearGradientStartPoint", [
    "x",
    "y"
  ]);
  Factory.addComponentsGetterSetter(Shape, "strokeLinearGradientStartPoint", [
    "x",
    "y"
  ]);
  Factory.addGetterSetter(Shape, "fillLinearGradientStartPointX", 0);
  Factory.addGetterSetter(Shape, "strokeLinearGradientStartPointX", 0);
  Factory.addGetterSetter(Shape, "fillLinearGradientStartPointY", 0);
  Factory.addGetterSetter(Shape, "strokeLinearGradientStartPointY", 0);
  Factory.addComponentsGetterSetter(Shape, "fillLinearGradientEndPoint", [
    "x",
    "y"
  ]);
  Factory.addComponentsGetterSetter(Shape, "strokeLinearGradientEndPoint", [
    "x",
    "y"
  ]);
  Factory.addGetterSetter(Shape, "fillLinearGradientEndPointX", 0);
  Factory.addGetterSetter(Shape, "strokeLinearGradientEndPointX", 0);
  Factory.addGetterSetter(Shape, "fillLinearGradientEndPointY", 0);
  Factory.addGetterSetter(Shape, "strokeLinearGradientEndPointY", 0);
  Factory.addComponentsGetterSetter(Shape, "fillRadialGradientStartPoint", [
    "x",
    "y"
  ]);
  Factory.addGetterSetter(Shape, "fillRadialGradientStartPointX", 0);
  Factory.addGetterSetter(Shape, "fillRadialGradientStartPointY", 0);
  Factory.addComponentsGetterSetter(Shape, "fillRadialGradientEndPoint", [
    "x",
    "y"
  ]);
  Factory.addGetterSetter(Shape, "fillRadialGradientEndPointX", 0);
  Factory.addGetterSetter(Shape, "fillRadialGradientEndPointY", 0);
  Factory.addGetterSetter(Shape, "fillPatternRotation", 0);
  Factory.addGetterSetter(Shape, "fillRule", void 0, getStringValidator());
  Factory.backCompat(Shape, {
    dashArray: "dash",
    getDashArray: "getDash",
    setDashArray: "setDash",
    drawFunc: "sceneFunc",
    getDrawFunc: "getSceneFunc",
    setDrawFunc: "setSceneFunc",
    drawHitFunc: "hitFunc",
    getDrawHitFunc: "getHitFunc",
    setDrawHitFunc: "setHitFunc"
  });

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/Layer.js
  var BEFORE_DRAW = "beforeDraw";
  var DRAW = "draw";
  var HIT_SEARCH_RADIUS = 10;
  var HIT_SEARCH_MAX_DISTANCE = 256;
  function getHitShape(data, i2) {
    return data[i2 + 3] >= 128 ? shapes[Util.getHitColorKey(data[i2], data[i2 + 1], data[i2 + 2])] : void 0;
  }
  var Layer = class extends Container {
    constructor(config2) {
      super(config2);
      this.canvas = new SceneCanvas();
      this.hitCanvas = new HitCanvas({
        pixelRatio: 1
      });
      this._waitingForDraw = false;
      this.on("visibleChange.konva", this._checkVisibility);
      this._checkVisibility();
      this.on("imageSmoothingEnabledChange.konva", this._setSmoothEnabled);
      this._setSmoothEnabled();
    }
    // for nodejs?
    createPNGStream() {
      const c2 = this.canvas._canvas;
      return c2.createPNGStream();
    }
    /**
     * get layer canvas wrapper
     * @method
     * @name Konva.Layer#getCanvas
     */
    getCanvas() {
      return this.canvas;
    }
    /**
     * get native canvas element
     * @method
     * @name Konva.Layer#getNativeCanvasElement
     */
    getNativeCanvasElement() {
      return this.canvas._canvas;
    }
    /**
     * get layer hit canvas
     * @method
     * @name Konva.Layer#getHitCanvas
     */
    getHitCanvas() {
      return this.hitCanvas;
    }
    /**
     * get layer canvas context
     * @method
     * @name Konva.Layer#getContext
     */
    getContext() {
      return this.getCanvas().getContext();
    }
    /**
     * clear the scene and hit canvas of the layer. The nodes stay and are
     * drawn again by the next `draw()`
     * @method
     * @name Konva.Layer#clear
     * @param {Object} [bounds] clear only this rectangle: `{ x, y, width, height }`
     * @returns {Konva.Layer}
     * @example
     * layer.clear();
     * layer.clear({ x: 0, y: 0, width: 100, height: 100 });
     */
    clear(bounds) {
      this.getContext().clear(bounds);
      this.getHitCanvas().getContext().clear(bounds);
      return this;
    }
    // extend Node.prototype.setZIndex
    setZIndex(index) {
      super.setZIndex(index);
      const stage2 = this.getStage();
      if (stage2 && stage2.content) {
        stage2.content.removeChild(this.getNativeCanvasElement());
        if (index < stage2.children.length - 1) {
          stage2.content.insertBefore(this.getNativeCanvasElement(), stage2.children[index + 1].getCanvas()._canvas);
        } else {
          stage2.content.appendChild(this.getNativeCanvasElement());
        }
      }
      return this;
    }
    moveToTop() {
      Node.prototype.moveToTop.call(this);
      const stage2 = this.getStage();
      if (stage2 && stage2.content) {
        stage2.content.removeChild(this.getNativeCanvasElement());
        stage2.content.appendChild(this.getNativeCanvasElement());
      }
      return true;
    }
    moveUp() {
      const moved = Node.prototype.moveUp.call(this);
      if (!moved) {
        return false;
      }
      const stage2 = this.getStage();
      if (!stage2 || !stage2.content) {
        return false;
      }
      stage2.content.removeChild(this.getNativeCanvasElement());
      if (this.index < stage2.children.length - 1) {
        stage2.content.insertBefore(this.getNativeCanvasElement(), stage2.children[this.index + 1].getCanvas()._canvas);
      } else {
        stage2.content.appendChild(this.getNativeCanvasElement());
      }
      return true;
    }
    // extend Node.prototype.moveDown
    moveDown() {
      if (Node.prototype.moveDown.call(this)) {
        const stage2 = this.getStage();
        if (stage2) {
          const children = stage2.children;
          if (stage2.content) {
            stage2.content.removeChild(this.getNativeCanvasElement());
            stage2.content.insertBefore(this.getNativeCanvasElement(), children[this.index + 1].getCanvas()._canvas);
          }
        }
        return true;
      }
      return false;
    }
    // extend Node.prototype.moveToBottom
    moveToBottom() {
      if (Node.prototype.moveToBottom.call(this)) {
        const stage2 = this.getStage();
        if (stage2) {
          const children = stage2.children;
          if (stage2.content) {
            stage2.content.removeChild(this.getNativeCanvasElement());
            stage2.content.insertBefore(this.getNativeCanvasElement(), children[1].getCanvas()._canvas);
          }
        }
        return true;
      }
      return false;
    }
    getLayer() {
      return this;
    }
    remove() {
      var _a2, _b;
      super.remove();
      const scene = this.getNativeCanvasElement();
      const hit = this.getHitCanvas()._canvas;
      (_a2 = scene.parentNode) === null || _a2 === void 0 ? void 0 : _a2.removeChild(scene);
      (_b = hit.parentNode) === null || _b === void 0 ? void 0 : _b.removeChild(hit);
      return this;
    }
    getStage() {
      return this.parent;
    }
    // the canvases follow the stage size. The public size() of a layer, like
    // width() and height(), warns and does nothing
    _setSize({ width: width3, height: height3 }) {
      this.canvas.setSize(width3, height3);
      this._syncHitCanvasSize();
      this._setSmoothEnabled();
      return this;
    }
    // the hit canvas is only allocated while the layer is listening;
    // for a non-listening layer it is kept released (0x0), so a purely
    // presentational layer does not pay for a stage-sized hit bitmap
    // https://github.com/konvajs/konva/issues/2009
    _syncHitCanvasSize() {
      const listening = this.isListening();
      this.hitCanvas.setSizeIfChanged((listening ? this.getWidth() : 0) || 0, (listening ? this.getHeight() : 0) || 0);
    }
    _validateAdd(child) {
      const type2 = child.getType();
      if (type2 !== "Group" && type2 !== "Shape") {
        Util.throw("You may only add groups and shapes to a layer.");
      }
    }
    _toKonvaCanvas(config2) {
      config2 = { ...config2 };
      config2.width = config2.width || this.getWidth();
      config2.height = config2.height || this.getHeight();
      config2.x = config2.x !== void 0 ? config2.x : this.x();
      config2.y = config2.y !== void 0 ? config2.y : this.y();
      return Node.prototype._toKonvaCanvas.call(this, config2);
    }
    _checkVisibility() {
      const visible = this.visible();
      if (visible) {
        this.canvas._canvas.style.display = "block";
      } else {
        this.canvas._canvas.style.display = "none";
      }
    }
    _setSmoothEnabled() {
      this.getContext()._context.imageSmoothingEnabled = this.imageSmoothingEnabled();
    }
    /**
     * get/set width of layer. getter return width of stage. setter doing nothing.
     * if you want change width use `stage.width(value);`
     * @name Konva.Layer#width
     * @method
     * @returns {Number}
     * @example
     * var width = layer.width();
     */
    getWidth() {
      if (this.parent) {
        return this.parent.width();
      }
    }
    setWidth() {
      Util.warn('Can not change width of layer. Use "stage.width(value)" function instead.');
    }
    /**
     * get/set height of layer.getter return height of stage. setter doing nothing.
     * if you want change height use `stage.height(value);`
     * @name Konva.Layer#height
     * @method
     * @returns {Number}
     * @example
     * var height = layer.height();
     */
    getHeight() {
      if (this.parent) {
        return this.parent.height();
      }
    }
    setHeight() {
      Util.warn('Can not change height of layer. Use "stage.height(value)" function instead.');
    }
    /**
     * batch draw. this function will not do immediate draw
     * but it will schedule drawing to next tick (requestAnimFrame)
     * @method
     * @name Konva.Layer#batchDraw
     * @return {Konva.Layer} this
     */
    batchDraw() {
      var _a2;
      if (!this._waitingForDraw) {
        this._waitingForDraw = true;
        Util.requestAnimFrame(() => {
          this._waitingForDraw = false;
          this.draw();
        }, (_a2 = this.getStage()) === null || _a2 === void 0 ? void 0 : _a2._getOwnerWindow());
      }
      return this;
    }
    /**
     * get visible intersection shape. This is the preferred
     * method for determining if a point intersects a shape or not.
     * It reads the hit canvas, so it finds what pointer events would: nodes with
     * listening set to false or invisible nodes are not detected, a shape with opacity 0
     * is, and `hitStrokeWidth` counts. The position is relative to the top left corner of the
     * stage container, like `stage.getPointerPosition()`, without the stage transform
     * @method
     * @name Konva.Layer#getIntersection
     * @param {Object} pos
     * @param {Number} pos.x
     * @param {Number} pos.y
     * @returns {Konva.Node}
     * @example
     * var shape = layer.getIntersection({x: 50, y: 50});
     */
    getIntersection(pos) {
      if (!this.isListening() || !this.isVisible()) {
        return null;
      }
      const hit = this._getIntersection(pos);
      if (hit.shape) {
        return hit.shape;
      }
      if (!hit.antialiased) {
        return null;
      }
      const ratio = this.hitCanvas.pixelRatio, cx = Math.floor(pos.x * ratio), cy = Math.floor(pos.y * ratio);
      const read = (r2) => this.hitCanvas.context.getImageData(cx - r2, cy - r2, r2 * 2 + 1, r2 * 2 + 1).data;
      let r = HIT_SEARCH_RADIUS, size = r * 2 + 1, data = read(r), previousMax = data[(r * size + r) * 4 + 3];
      for (let d2 = 1; d2 <= HIT_SEARCH_MAX_DISTANCE; d2++) {
        if (d2 > r) {
          r = Math.min(HIT_SEARCH_MAX_DISTANCE, r * 2);
          size = r * 2 + 1;
          data = read(r);
        }
        let max = 0;
        for (let y = -d2; y <= d2; y++) {
          const step = Math.abs(y) === d2 ? 1 : d2 * 2;
          for (let x = -d2; x <= d2; x += step) {
            const i2 = ((y + r) * size + x + r) * 4;
            const shape = getHitShape(data, i2);
            if (shape) {
              return shape;
            }
            max = Math.max(max, data[i2 + 3]);
          }
        }
        if (max <= previousMax && max !== 255) {
          return null;
        }
        previousMax = max;
      }
      return null;
    }
    _getIntersection(pos) {
      if (!this.hitCanvas.width || !this.hitCanvas.height) {
        return {};
      }
      const ratio = this.hitCanvas.pixelRatio;
      const p = this.hitCanvas.context.getImageData(Math.floor(pos.x * ratio), Math.floor(pos.y * ratio), 1, 1).data;
      const shape = getHitShape(p, 0);
      if (shape) {
        return { shape };
      }
      if (p[3] > 0) {
        return { antialiased: true };
      }
      return {};
    }
    drawScene(can, top2) {
      const layer = this.getLayer(), canvas = can || layer && layer.getCanvas();
      this._fire(BEFORE_DRAW, {
        node: this
      });
      if (this.clearBeforeDraw()) {
        canvas.getContext().clear();
      }
      Container.prototype.drawScene.call(this, canvas, top2);
      canvas._trimIsolationCanvas();
      this._fire(DRAW, {
        node: this
      });
      return this;
    }
    // the hit graph is skipped while a node of the layer (or the stage) is
    // dragged or a transformer on the layer, or of a node on it, is
    // transforming, as the layer is redrawn every frame; the draw that follows
    // restores it
    shouldDrawHit(top2) {
      var _a2;
      if (!super.shouldDrawHit(top2)) {
        return false;
      }
      if (top2 || Konva2.hitOnDragEnabled) {
        return true;
      }
      let underDrag = false;
      DD._dragElements.forEach((elem) => {
        if (elem.dragStatus === "dragging" && (elem.node === this.getStage() || elem.node.getLayer() === this)) {
          underDrag = true;
        }
      });
      return !underDrag && !((_a2 = Konva2["Transformer"]) === null || _a2 === void 0 ? void 0 : _a2._isLayerTransforming(this));
    }
    drawHit(can, top2) {
      const layer = this.getLayer(), canvas = can || layer && layer.hitCanvas;
      if (!can && layer) {
        layer._syncHitCanvasSize();
        if (layer.clearBeforeDraw()) {
          layer.getHitCanvas().getContext().clear();
        }
      }
      Container.prototype.drawHit.call(this, canvas, top2);
      return this;
    }
    /**
     * enable hit graph. **DEPRECATED!** Use `layer.listening(true)` instead.
     * @name Konva.Layer#enableHitGraph
     * @method
     * @returns {Layer}
     */
    enableHitGraph() {
      this.hitGraphEnabled(true);
      return this;
    }
    /**
     * disable hit graph. **DEPRECATED!** Use `layer.listening(false)` instead.
     * @name Konva.Layer#disableHitGraph
     * @method
     * @returns {Layer}
     */
    disableHitGraph() {
      this.hitGraphEnabled(false);
      return this;
    }
    setHitGraphEnabled(val) {
      Util.warn("hitGraphEnabled method is deprecated. Please use layer.listening() instead.");
      this.listening(val);
    }
    getHitGraphEnabled(val) {
      Util.warn("hitGraphEnabled method is deprecated. Please use layer.listening() instead.");
      return this.listening();
    }
    /**
     * Show or hide hit canvas over the stage. May be useful for debugging custom hitFunc
     * @name Konva.Layer#toggleHitCanvas
     * @method
     */
    toggleHitCanvas() {
      if (!this.parent || !this.parent["content"]) {
        return;
      }
      const parent = this.parent;
      const added = !!this.hitCanvas._canvas.parentNode;
      if (added) {
        parent.content.removeChild(this.hitCanvas._canvas);
      } else {
        parent.content.appendChild(this.hitCanvas._canvas);
      }
    }
    destroy() {
      this.getCanvas()._releaseIsolationCanvas();
      Util.releaseCanvas(this.getNativeCanvasElement(), this.getHitCanvas()._canvas);
      return super.destroy();
    }
  };
  Layer.prototype.nodeType = "Layer";
  _registerNode(Layer);
  Factory.addGetterSetter(Layer, "imageSmoothingEnabled", true);
  Factory.addGetterSetter(Layer, "clearBeforeDraw", true);
  Factory.addOverloadedGetterSetter(Layer, "hitGraphEnabled");

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/FastLayer.js
  var FastLayer = class extends Layer {
    constructor(attrs) {
      super(attrs);
      this.listening(false);
      Util.warn('Konva.FastLayer is deprecated. Please use "new Konva.Layer({ listening: false })" instead.');
    }
  };
  FastLayer.prototype.nodeType = "FastLayer";
  _registerNode(FastLayer);

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/Group.js
  var Group = class extends Container {
    _validateAdd(child) {
      const type2 = child.getType();
      if (type2 !== "Group" && type2 !== "Shape") {
        Util.throw("You may only add groups and shapes to groups.");
      }
    }
    _drawChildNodes(drawMethod, canvas, top2) {
      if (drawMethod !== "drawScene" || !this.isolated() || top2 === this) {
        return super._drawChildNodes(drawMethod, canvas, top2);
      }
      if (!canvas.width || !canvas.height) {
        return;
      }
      const context = canvas.getContext();
      const surface = canvas._prepareIsolationCanvas(this.getClientRect({ _forDrawing: true, relativeTo: top2 }));
      const surfaceContext = surface.getContext();
      surfaceContext._opacityRoot = this;
      context.save();
      try {
        super._drawChildNodes(drawMethod, surface, top2);
        context._applyOpacity(this);
        context._drawDeviceBuffer(surface);
      } catch (error) {
        canvas._releaseIsolationCanvas();
        throw error;
      } finally {
        context.restore();
        surfaceContext._opacityRoot = void 0;
      }
    }
  };
  Factory.addGetterSetter(Group, "isolated", false, getBooleanValidator());
  Group.prototype.nodeType = "Group";
  _registerNode(Group);

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/Animation.js
  var _a;
  var now = ((_a = glob.performance) === null || _a === void 0 ? void 0 : _a.now) ? () => glob.performance.now() : Date.now;
  var Animation = class _Animation {
    constructor(func, layers) {
      this.id = _Animation.animIdCounter++;
      this.frame = {
        time: 0,
        timeDiff: 0,
        lastTime: now(),
        frameRate: 0
      };
      this.func = func;
      this.setLayers(layers);
    }
    /**
     * set layers to be redrawn on each animation frame
     * @method
     * @name Konva.Animation#setLayers
     * @param {Konva.Layer|Array} [layers] layer(s) to be redrawn. Can be a layer, an array of layers, or null.  Not specifying a node will result in no redraw.
     * @return {Konva.Animation} this
     */
    setLayers(layers) {
      this.layers = layers ? [].concat(layers) : [];
      return this;
    }
    /**
     * get layers
     * @method
     * @name Konva.Animation#getLayers
     * @return {Array} Array of Konva.Layer
     */
    getLayers() {
      return this.layers;
    }
    /**
     * add layer.  Returns true if the layer was added, and false if it was not
     * @method
     * @name Konva.Animation#addLayer
     * @param {Konva.Layer} layer to add
     * @return {Bool} true if layer is added to animation, otherwise false
     */
    addLayer(layer) {
      const layers = this.layers;
      const len = layers.length;
      for (let n = 0; n < len; n++) {
        if (layers[n]._id === layer._id) {
          return false;
        }
      }
      this.layers.push(layer);
      return true;
    }
    /**
     * determine if animation is running or not.  returns true or false
     * @method
     * @name Konva.Animation#isRunning
     * @return {Bool} is animation running?
     */
    isRunning() {
      return _Animation.animations.has(this);
    }
    /**
     * start animation
     * @method
     * @name Konva.Animation#start
     * @return {Konva.Animation} this
     */
    start() {
      this.stop();
      this.frame.timeDiff = 0;
      this.frame.lastTime = now();
      _Animation._addAnimation(this);
      return this;
    }
    /**
     * stop animation
     * @method
     * @name Konva.Animation#stop
     * @return {Konva.Animation} this
     */
    stop() {
      _Animation._removeAnimation(this);
      return this;
    }
    _updateFrameObject(time) {
      this.frame.timeDiff = time - this.frame.lastTime;
      this.frame.lastTime = time;
      this.frame.time += this.frame.timeDiff;
      this.frame.frameRate = 1e3 / this.frame.timeDiff;
    }
    static _addAnimation(anim) {
      this.animations.add(anim);
      this._handleAnimation();
    }
    static _removeAnimation(anim) {
      this.animations.delete(anim);
    }
    static _runFrames() {
      const layersToDraw = /* @__PURE__ */ new Set();
      Node._updateBatch(() => {
        Array.from(this.animations).forEach((anim) => {
          if (!this.animations.has(anim)) {
            return;
          }
          anim._updateFrameObject(now());
          if (anim.func && anim.func.call(anim, anim.frame) === false) {
            return;
          }
          anim.layers.forEach((layer) => layer && layersToDraw.add(layer));
        });
      });
      layersToDraw.forEach((layer) => layer.batchDraw());
    }
    static _animationLoop() {
      const Anim = _Animation;
      if (Anim.animations.size) {
        Anim._runFrames();
        Util.requestAnimFrame(Anim._animationLoop);
      } else {
        Anim.animRunning = false;
      }
    }
    static _handleAnimation() {
      if (!this.animRunning) {
        this.animRunning = true;
        Util.requestAnimFrame(this._animationLoop);
      }
    }
  };
  Animation.animations = /* @__PURE__ */ new Set();
  Animation.animIdCounter = 0;
  Animation.animRunning = false;

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/Tween.js
  var blacklist = {
    node: 1,
    duration: 1,
    easing: 1,
    onFinish: 1,
    onUpdate: 1,
    onReset: 1,
    yoyo: 1
  };
  var PAUSED = 1;
  var PLAYING = 2;
  var REVERSING = 3;
  var colorAttrs = ["fill", "stroke", "shadowColor"];
  var idCounter2 = 0;
  function colorToRGBA(color) {
    return Util.colorToRGBA(color) || Util.throw('can not tween the color "' + color + '", because it is not a valid color.');
  }
  function colorDiff(start, end) {
    return {
      r: end.r - start.r,
      g: end.g - start.g,
      b: end.b - start.b,
      a: end.a - start.a
    };
  }
  function tweenColor(start, diff, i2) {
    return "rgba(" + Math.round(start.r + diff.r * i2) + "," + Math.round(start.g + diff.g * i2) + "," + Math.round(start.b + diff.b * i2) + "," + (start.a + diff.a * i2) + ")";
  }
  var TweenEngine = class {
    constructor(prop, propFunc, func, begin, finish, duration, yoyo) {
      this.prop = prop;
      this.propFunc = propFunc;
      this.begin = begin;
      this._pos = begin;
      this.duration = duration;
      this._change = 0;
      this.prevPos = 0;
      this.yoyo = yoyo;
      this._time = 0;
      this._position = 0;
      this._startTime = 0;
      this._finish = 0;
      this.func = func;
      this._change = finish - this.begin;
      this.pause();
    }
    fire(str) {
      const handler = this[str];
      if (handler) {
        handler();
      }
    }
    setTime(t) {
      if (t > this.duration) {
        if (this.yoyo) {
          this._time = this.duration;
          this.reverse();
        } else {
          this.finish();
        }
      } else if (t < 0) {
        if (this.yoyo) {
          this._time = 0;
          this.play();
        } else {
          this.reset();
        }
      } else {
        this._time = t;
        this.update();
      }
    }
    getTime() {
      return this._time;
    }
    setPosition(p) {
      this.prevPos = this._pos;
      this.propFunc(p);
      this._pos = p;
    }
    getPosition(t) {
      if (t === void 0) {
        t = this._time;
      }
      return this.func(t, this.begin, this._change, this.duration);
    }
    play() {
      this.state = PLAYING;
      this._startTime = this.getTimer() - this._time;
      this.fire("onPlay");
      this.onEnterFrame();
    }
    reverse() {
      this.state = REVERSING;
      this._time = this.duration - this._time;
      this._startTime = this.getTimer() - this._time;
      this.fire("onReverse");
      this.onEnterFrame();
    }
    seek(t) {
      this.pause();
      this._time = t;
      this.update();
      this.fire("onSeek");
    }
    reset() {
      this.pause();
      this._time = 0;
      this.update();
      this.fire("onReset");
    }
    finish() {
      this.pause();
      this._time = this.duration;
      this.update();
      this.fire("onFinish");
    }
    update() {
      this.setPosition(this.getPosition(this._time));
      this.fire("onUpdate");
    }
    onEnterFrame() {
      const t = this.getTimer() - this._startTime;
      if (this.state === PLAYING) {
        this.setTime(t);
      } else if (this.state === REVERSING) {
        this.setTime(this.duration - t);
      }
    }
    pause() {
      this.state = PAUSED;
      this.fire("onPause");
    }
    getTimer() {
      return Date.now();
    }
  };
  var Tween = class _Tween {
    constructor(config2) {
      const that = this, node = config2.node, nodeId = node._id, easing = config2.easing || Easings.Linear, yoyo = !!config2.yoyo;
      let duration, key;
      if (typeof config2.duration === "undefined") {
        duration = 0.3;
      } else if (config2.duration === 0) {
        duration = 1e-3;
      } else {
        duration = config2.duration;
      }
      this.node = node;
      this._id = idCounter2++;
      const layers = node.getLayer() || (node instanceof Konva2["Stage"] ? node.getLayers() : null);
      if (!layers) {
        Util.error("Tween constructor have `node` that is not in a layer. Please add node into layer first.");
      }
      this.anim = new Animation(function() {
        that.tween.onEnterFrame();
      }, layers);
      this.tween = new TweenEngine(key, function(i2) {
        that._tweenFunc(i2);
      }, easing, 0, 1, duration * 1e3, yoyo);
      this._addListeners();
      if (!_Tween.attrs[nodeId]) {
        _Tween.attrs[nodeId] = {};
      }
      if (!_Tween.attrs[nodeId][this._id]) {
        _Tween.attrs[nodeId][this._id] = {};
      }
      if (!_Tween.tweens[nodeId]) {
        _Tween.tweens[nodeId] = {};
      }
      for (key in config2) {
        if (blacklist[key] === void 0) {
          this._addAttr(key, config2[key]);
        }
      }
      this.reset();
      this.onFinish = config2.onFinish;
      this.onReset = config2.onReset;
      this.onUpdate = config2.onUpdate;
    }
    _addAttr(key, end) {
      if (Util._isPlainObject(end)) {
        for (const component in end) {
          this._addAttr(key + Util._capitalize(component), end[component]);
        }
        return;
      }
      const node = this.node, nodeId = node._id;
      let diff, len, trueEnd, trueStart;
      const tweenId = _Tween.tweens[nodeId][key];
      if (tweenId !== void 0) {
        delete _Tween.attrs[nodeId][tweenId][key];
      }
      let start = node.getAttr(key);
      if (Util._isArray(end) || Util._isArray(start)) {
        diff = [];
        trueStart = start;
        trueEnd = end;
        start = Util._isArray(start) ? start.slice() : new Array(end.length).fill(start || 0);
        if (!Util._isArray(end)) {
          end = new Array(start.length).fill(end);
        }
        len = Math.max(end.length, start.length);
        if (key === "points" && end.length !== start.length) {
          if (end.length > start.length) {
            start = Util._prepareArrayForTween(start, end, node.closed());
          } else {
            end = Util._prepareArrayForTween(end, start, node.closed());
          }
        }
        if (key.endsWith("ColorStops")) {
          for (let n = 0; n < len; n++) {
            if (n % 2 === 0) {
              diff.push((end[n] || 0) - (start[n] || 0));
            } else {
              const startRGBA = colorToRGBA(start[n]);
              start[n] = startRGBA;
              diff.push(colorDiff(startRGBA, colorToRGBA(end[n])));
            }
          }
        } else {
          for (let n = 0; n < len; n++) {
            diff.push((end[n] || 0) - (start[n] || 0));
          }
        }
      } else if (colorAttrs.indexOf(key) !== -1) {
        start = colorToRGBA(start);
        diff = colorDiff(start, colorToRGBA(end));
      } else {
        diff = end - start;
      }
      _Tween.attrs[nodeId][this._id][key] = {
        start,
        diff,
        end,
        trueEnd,
        trueStart
      };
      _Tween.tweens[nodeId][key] = this._id;
    }
    _tweenFunc(i2) {
      var _a2;
      const node = this.node, attrs = (_a2 = _Tween.attrs[node._id]) === null || _a2 === void 0 ? void 0 : _a2[this._id];
      let key, attr, start, diff, newVal, n, len, end;
      for (key in attrs) {
        attr = attrs[key];
        start = attr.start;
        diff = attr.diff;
        end = attr.end;
        if (Util._isArray(start)) {
          newVal = [];
          len = Math.max(start.length, end.length);
          if (key.endsWith("ColorStops")) {
            for (n = 0; n < len; n++) {
              if (n % 2 === 0) {
                newVal.push((start[n] || 0) + diff[n] * i2);
              } else {
                newVal.push(tweenColor(start[n], diff[n], i2));
              }
            }
          } else {
            for (n = 0; n < len; n++) {
              newVal.push((start[n] || 0) + diff[n] * i2);
            }
          }
        } else if (colorAttrs.indexOf(key) !== -1) {
          newVal = tweenColor(start, diff, i2);
        } else {
          newVal = start + diff * i2;
        }
        node.setAttr(key, newVal);
      }
    }
    _addListeners() {
      const destroyEvent = `destroy.konva-tween${this._id}`;
      const onDestroy = () => this.destroy();
      const start = () => {
        this.node.off(destroyEvent).on(destroyEvent, onDestroy);
        this.anim.start();
      };
      this.tween.onPlay = start;
      this.tween.onReverse = start;
      this.tween.onPause = () => {
        this.node.off(destroyEvent);
        this.anim.stop();
      };
      const end = (edge, callback2) => {
        var _a2;
        const attrs = (_a2 = _Tween.attrs[this.node._id]) === null || _a2 === void 0 ? void 0 : _a2[this._id];
        if (!attrs) {
          return;
        }
        for (const key in attrs) {
          if (attrs[key][edge] !== void 0) {
            this.node.setAttr(key, attrs[key][edge]);
          }
        }
        callback2 === null || callback2 === void 0 ? void 0 : callback2.call(this);
      };
      this.tween.onFinish = () => end("trueEnd", this.onFinish);
      this.tween.onReset = () => end("trueStart", this.onReset);
      this.tween.onUpdate = () => {
        if (this.onUpdate) {
          this.onUpdate.call(this);
        }
      };
    }
    /**
     * play
     * @method
     * @name Konva.Tween#play
     * @returns {Tween}
     */
    play() {
      this.tween.play();
      return this;
    }
    /**
     * reverse
     * @method
     * @name Konva.Tween#reverse
     * @returns {Tween}
     */
    reverse() {
      this.tween.reverse();
      return this;
    }
    /**
     * reset
     * @method
     * @name Konva.Tween#reset
     * @returns {Tween}
     */
    reset() {
      this.tween.reset();
      return this;
    }
    /**
     * seek
     * @method
     * @name Konva.Tween#seek
     * @param {Number} t time in seconds between 0 and the duration
     * @returns {Tween}
     */
    seek(t) {
      this.tween.seek(t * 1e3);
      return this;
    }
    /**
     * pause
     * @method
     * @name Konva.Tween#pause
     * @returns {Tween}
     */
    pause() {
      this.tween.pause();
      return this;
    }
    /**
     * finish
     * @method
     * @name Konva.Tween#finish
     * @returns {Tween}
     */
    finish() {
      this.tween.finish();
      return this;
    }
    /**
     * destroy
     * @method
     * @name Konva.Tween#destroy
     */
    destroy() {
      var _a2;
      const nodeId = this.node._id, thisId = this._id, owned = (_a2 = _Tween.attrs[nodeId]) === null || _a2 === void 0 ? void 0 : _a2[thisId], owners = _Tween.tweens[nodeId];
      this.pause();
      if (this.anim) {
        this.anim.stop();
      }
      if (owned) {
        if (owners) {
          for (const key in owned) {
            delete owners[key];
          }
          if (Object.keys(owners).length === 0) {
            delete _Tween.tweens[nodeId];
          }
        }
        delete _Tween.attrs[nodeId][thisId];
        if (Object.keys(_Tween.attrs[nodeId]).length === 0) {
          delete _Tween.attrs[nodeId];
        }
      }
    }
  };
  Tween.attrs = {};
  Tween.tweens = {};
  Node.prototype.to = function(params) {
    const onFinish = params.onFinish;
    const tween2 = new Tween({
      ...params,
      node: this,
      onFinish() {
        tween2.destroy();
        if (onFinish) {
          onFinish();
        }
      }
    });
    tween2.play();
    return tween2;
  };
  var Easings = {
    /**
     * back ease in
     * @function
     * @memberof Konva.Easings
     */
    BackEaseIn(t, b, c2, d2) {
      const s = 1.70158;
      return c2 * (t /= d2) * t * ((s + 1) * t - s) + b;
    },
    /**
     * back ease out
     * @function
     * @memberof Konva.Easings
     */
    BackEaseOut(t, b, c2, d2) {
      const s = 1.70158;
      return c2 * ((t = t / d2 - 1) * t * ((s + 1) * t + s) + 1) + b;
    },
    /**
     * back ease in out
     * @function
     * @memberof Konva.Easings
     */
    BackEaseInOut(t, b, c2, d2) {
      let s = 1.70158;
      if ((t /= d2 / 2) < 1) {
        return c2 / 2 * (t * t * (((s *= 1.525) + 1) * t - s)) + b;
      }
      return c2 / 2 * ((t -= 2) * t * (((s *= 1.525) + 1) * t + s) + 2) + b;
    },
    /**
     * elastic ease in
     * @function
     * @memberof Konva.Easings
     */
    ElasticEaseIn(t, b, c2, d2, a, p) {
      let s = 0;
      if (t === 0) {
        return b;
      }
      if ((t /= d2) === 1) {
        return b + c2;
      }
      if (!p) {
        p = d2 * 0.3;
      }
      if (!a || a < Math.abs(c2)) {
        a = c2;
        s = p / 4;
      } else {
        s = p / (2 * Math.PI) * Math.asin(c2 / a);
      }
      return -(a * Math.pow(2, 10 * (t -= 1)) * Math.sin((t * d2 - s) * (2 * Math.PI) / p)) + b;
    },
    /**
     * elastic ease out
     * @function
     * @memberof Konva.Easings
     */
    ElasticEaseOut(t, b, c2, d2, a, p) {
      let s = 0;
      if (t === 0) {
        return b;
      }
      if ((t /= d2) === 1) {
        return b + c2;
      }
      if (!p) {
        p = d2 * 0.3;
      }
      if (!a || a < Math.abs(c2)) {
        a = c2;
        s = p / 4;
      } else {
        s = p / (2 * Math.PI) * Math.asin(c2 / a);
      }
      return a * Math.pow(2, -10 * t) * Math.sin((t * d2 - s) * (2 * Math.PI) / p) + c2 + b;
    },
    /**
     * elastic ease in out
     * @function
     * @memberof Konva.Easings
     */
    ElasticEaseInOut(t, b, c2, d2, a, p) {
      let s = 0;
      if (t === 0) {
        return b;
      }
      if ((t /= d2 / 2) === 2) {
        return b + c2;
      }
      if (!p) {
        p = d2 * (0.3 * 1.5);
      }
      if (!a || a < Math.abs(c2)) {
        a = c2;
        s = p / 4;
      } else {
        s = p / (2 * Math.PI) * Math.asin(c2 / a);
      }
      if (t < 1) {
        return -0.5 * (a * Math.pow(2, 10 * (t -= 1)) * Math.sin((t * d2 - s) * (2 * Math.PI) / p)) + b;
      }
      return a * Math.pow(2, -10 * (t -= 1)) * Math.sin((t * d2 - s) * (2 * Math.PI) / p) * 0.5 + c2 + b;
    },
    /**
     * bounce ease out
     * @function
     * @memberof Konva.Easings
     */
    BounceEaseOut(t, b, c2, d2) {
      if ((t /= d2) < 1 / 2.75) {
        return c2 * (7.5625 * t * t) + b;
      } else if (t < 2 / 2.75) {
        return c2 * (7.5625 * (t -= 1.5 / 2.75) * t + 0.75) + b;
      } else if (t < 2.5 / 2.75) {
        return c2 * (7.5625 * (t -= 2.25 / 2.75) * t + 0.9375) + b;
      } else {
        return c2 * (7.5625 * (t -= 2.625 / 2.75) * t + 0.984375) + b;
      }
    },
    /**
     * bounce ease in
     * @function
     * @memberof Konva.Easings
     */
    BounceEaseIn(t, b, c2, d2) {
      return c2 - Easings.BounceEaseOut(d2 - t, 0, c2, d2) + b;
    },
    /**
     * bounce ease in out
     * @function
     * @memberof Konva.Easings
     */
    BounceEaseInOut(t, b, c2, d2) {
      if (t < d2 / 2) {
        return Easings.BounceEaseIn(t * 2, 0, c2, d2) * 0.5 + b;
      } else {
        return Easings.BounceEaseOut(t * 2 - d2, 0, c2, d2) * 0.5 + c2 * 0.5 + b;
      }
    },
    /**
     * ease in
     * @function
     * @memberof Konva.Easings
     */
    EaseIn(t, b, c2, d2) {
      return c2 * (t /= d2) * t + b;
    },
    /**
     * ease out
     * @function
     * @memberof Konva.Easings
     */
    EaseOut(t, b, c2, d2) {
      return -c2 * (t /= d2) * (t - 2) + b;
    },
    /**
     * ease in out
     * @function
     * @memberof Konva.Easings
     */
    EaseInOut(t, b, c2, d2) {
      if ((t /= d2 / 2) < 1) {
        return c2 / 2 * t * t + b;
      }
      return -c2 / 2 * (--t * (t - 2) - 1) + b;
    },
    /**
     * strong ease in
     * @function
     * @memberof Konva.Easings
     */
    StrongEaseIn(t, b, c2, d2) {
      return c2 * (t /= d2) * t * t * t * t + b;
    },
    /**
     * strong ease out
     * @function
     * @memberof Konva.Easings
     */
    StrongEaseOut(t, b, c2, d2) {
      return c2 * ((t = t / d2 - 1) * t * t * t * t + 1) + b;
    },
    /**
     * strong ease in out
     * @function
     * @memberof Konva.Easings
     */
    StrongEaseInOut(t, b, c2, d2) {
      if ((t /= d2 / 2) < 1) {
        return c2 / 2 * t * t * t * t * t + b;
      }
      return c2 / 2 * ((t -= 2) * t * t * t * t + 2) + b;
    },
    /**
     * linear
     * @function
     * @memberof Konva.Easings
     */
    Linear(t, b, c2, d2) {
      return c2 * t / d2 + b;
    }
  };

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/_CoreInternals.js
  var Konva3 = Util._assign(Konva2, {
    /**
     * Defer automatic Konva.Transformer updates across many synchronous node changes
     * and run them once when the returned function is called.
     * A Transformer normally updates after every change of an attached node, so a loop
     * over N selected nodes costs N updates, each measuring all N nodes. In a batch it costs one.
     * A single setAttrs(), position(), destroyChildren(), removeChildren() call or animation frame is
     * already batched; use this for anything else, for example a React commit or an undo.
     * Attributes and change events stay synchronous. Inside the batch, the Transformer's own
     * x(), y(), width(), height() and getClientRect() are computed on read; its anchors are laid out
     * when the batch finishes, or earlier if something draws or measures them.
     * Change events fire inside the batch, so a listener sees the new attributes and the
     * Transformer's box, but not its anchors; call transformer.update() there if it needs them.
     * Batches nest. Call the returned function in a finally block, and do not keep a batch
     * open across an await or an animation frame.
     * @method
     * @name Konva.beginUpdateBatch
     * @returns {Function} finishes the batch and runs the pending updates
     * @example
     * const finish = Konva.beginUpdateBatch();
     * try {
     *   selectedNodes.forEach((node) => node.width(100));
     * } finally {
     *   finish();
     * }
     */
    beginUpdateBatch: Node._beginUpdateBatch,
    Util,
    Transform,
    Node,
    Container,
    Stage,
    stages,
    Layer,
    FastLayer,
    Group,
    DD,
    Shape,
    shapes,
    Animation,
    Tween,
    Easings,
    Context,
    Canvas
  });

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/shapes/Arc.js
  var Arc = class extends Shape {
    _sceneFunc(context) {
      const angle = Konva2.getAngle(this.angle()), clockwise = this.clockwise();
      context.beginPath();
      context.arc(0, 0, Math.abs(this.outerRadius()), 0, angle, clockwise);
      context.arc(0, 0, Math.abs(this.innerRadius()), angle, 0, !clockwise);
      context.closePath();
      context.fillStrokeShape(this);
    }
    getWidth() {
      return Math.abs(this.outerRadius()) * 2;
    }
    getHeight() {
      return Math.abs(this.outerRadius()) * 2;
    }
    setWidth(width3) {
      this.outerRadius(width3 / 2);
    }
    setHeight(height3) {
      this.outerRadius(height3 / 2);
    }
    getSelfRect() {
      const r1 = Math.abs(this.innerRadius()), r2 = Math.abs(this.outerRadius());
      const innerRadius = Math.min(r1, r2), outerRadius = Math.max(r1, r2);
      const clockwise = this.clockwise();
      const rawAngle = Konva2.getAngle(this.angle());
      if (rawAngle % (Math.PI * 2) === 0) {
        return rawAngle !== 0 ? {
          x: -outerRadius,
          y: -outerRadius,
          width: outerRadius * 2,
          height: outerRadius * 2
        } : { x: innerRadius, y: 0, width: outerRadius - innerRadius, height: 0 };
      }
      const turn = Math.PI * 2;
      const sweep = clockwise ? -rawAngle : rawAngle;
      const angle = sweep >= turn ? turn : (sweep % turn + turn) % turn;
      const boundLeftRatio = Math.cos(Math.min(angle, Math.PI));
      const boundRightRatio = 1;
      const boundTopRatio = Math.sin(Math.min(Math.max(Math.PI, angle), 3 * Math.PI / 2));
      const boundBottomRatio = Math.sin(Math.min(angle, Math.PI / 2));
      const boundLeft = boundLeftRatio * (boundLeftRatio > 0 ? innerRadius : outerRadius);
      const boundRight = boundRightRatio * (boundRightRatio > 0 ? outerRadius : innerRadius);
      const boundTop = boundTopRatio * (boundTopRatio > 0 ? innerRadius : outerRadius);
      const boundBottom = boundBottomRatio * (boundBottomRatio > 0 ? outerRadius : innerRadius);
      return {
        x: boundLeft,
        y: clockwise ? -1 * boundBottom : boundTop,
        width: boundRight - boundLeft,
        height: boundBottom - boundTop
      };
    }
  };
  Arc.prototype._centroid = true;
  Arc.prototype.className = "Arc";
  Arc.prototype._attrsAffectingSize = [
    "innerRadius",
    "outerRadius",
    "angle",
    "clockwise"
  ];
  _registerNode(Arc, true);
  Factory.addGetterSetter(Arc, "innerRadius", 0, getNumberValidator());
  Factory.addGetterSetter(Arc, "outerRadius", 0, getNumberValidator());
  Factory.addGetterSetter(Arc, "angle", 0, getNumberValidator());
  Factory.addGetterSetter(Arc, "clockwise", false, getBooleanValidator());

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/BezierFunctions.js
  var tValues20 = [
    -0.07652652113349734,
    0.07652652113349734,
    -0.22778585114164507,
    0.22778585114164507,
    -0.37370608871541955,
    0.37370608871541955,
    -0.5108670019508271,
    0.5108670019508271,
    -0.636053680726515,
    0.636053680726515,
    -0.7463319064601508,
    0.7463319064601508,
    -0.8391169718222188,
    0.8391169718222188,
    -0.912234428251326,
    0.912234428251326,
    -0.9639719272779138,
    0.9639719272779138,
    -0.9931285991850949,
    0.9931285991850949
  ];
  var cValues20 = [
    0.15275338713072584,
    0.15275338713072584,
    0.14917298647260374,
    0.14917298647260374,
    0.14209610931838204,
    0.14209610931838204,
    0.13168863844917664,
    0.13168863844917664,
    0.11819453196151841,
    0.11819453196151841,
    0.10193011981724044,
    0.10193011981724044,
    0.08327674157670475,
    0.08327674157670475,
    0.06267204833410907,
    0.06267204833410907,
    0.04060142980038694,
    0.04060142980038694,
    0.017614007139152118,
    0.017614007139152118
  ];
  var getCubicArcLength = (xs, ys, t) => {
    const z = t / 2;
    let sum = 0;
    for (let i2 = 0; i2 < tValues20.length; i2++) {
      const correctedT = z * tValues20[i2] + z;
      sum += cValues20[i2] * BFunc(xs, ys, correctedT);
    }
    return z * sum;
  };
  var getQuadraticArcLength = (xs, ys, t = 1) => getCubicArcLength([
    xs[0],
    xs[0] + 2 / 3 * (xs[1] - xs[0]),
    xs[2] + 2 / 3 * (xs[1] - xs[2]),
    xs[2]
  ], [
    ys[0],
    ys[0] + 2 / 3 * (ys[1] - ys[0]),
    ys[2] + 2 / 3 * (ys[1] - ys[2]),
    ys[2]
  ], t);
  function BFunc(xs, ys, t) {
    const mt = 1 - t;
    const a = mt * mt;
    const b = 2 * mt * t;
    const c2 = t * t;
    const dx = a * (3 * (xs[1] - xs[0])) + b * (3 * (xs[2] - xs[1])) + c2 * (3 * (xs[3] - xs[2]));
    const dy = a * (3 * (ys[1] - ys[0])) + b * (3 * (ys[2] - ys[1])) + c2 * (3 * (ys[3] - ys[2]));
    return Math.sqrt(dx * dx + dy * dy);
  }
  var t2length = (length, totalLength, func) => {
    let error = 1;
    let t = length / totalLength;
    let step = (length - func(t)) / totalLength;
    let numIterations = 0;
    while (error > 1e-3) {
      const increasedTLength = func(t + step);
      const increasedTError = Math.abs(length - increasedTLength) / totalLength;
      if (increasedTError < error) {
        error = increasedTError;
        t += step;
      } else {
        const decreasedTLength = func(t - step);
        const decreasedTError = Math.abs(length - decreasedTLength) / totalLength;
        if (decreasedTError < error) {
          error = decreasedTError;
          t -= step;
        } else {
          step /= 2;
        }
      }
      numIterations++;
      if (numIterations > 500) {
        break;
      }
    }
    return t;
  };
  var quadraticAt = (p0, p1, p2, t) => {
    const mt = 1 - t;
    return mt * mt * p0 + 2 * mt * t * p1 + t * t * p2;
  };
  var getQuadraticExtremaPoints = (x0, y0, x1, y1, x2, y2) => {
    const extrema = [];
    for (const axis of [
      [x0, x1, x2],
      [y0, y1, y2]
    ]) {
      const t = (axis[0] - axis[1]) / (axis[0] - 2 * axis[1] + axis[2]);
      if (t > 0 && t < 1) {
        extrema.push(quadraticAt(x0, x1, x2, t), quadraticAt(y0, y1, y2, t));
      }
    }
    return extrema;
  };
  var cubicAt = (p0, p1, p2, p3, t) => {
    const mt = 1 - t;
    return mt * mt * mt * p0 + 3 * mt * mt * t * p1 + 3 * mt * t * t * p2 + t * t * t * p3;
  };
  var getCubicExtremaPoints = (x0, y0, x1, y1, x2, y2, x3, y3) => {
    const extrema = [];
    for (const axis of [
      [x0, x1, x2, x3],
      [y0, y1, y2, y3]
    ]) {
      const a = -3 * axis[0] + 9 * axis[1] - 9 * axis[2] + 3 * axis[3];
      const b = 6 * axis[0] - 12 * axis[1] + 6 * axis[2];
      const c2 = -3 * axis[0] + 3 * axis[1];
      const discriminant = b * b - 4 * a * c2;
      if (discriminant < 0) {
        continue;
      }
      const q = -(b + (b < 0 ? -1 : 1) * Math.sqrt(discriminant)) / 2;
      for (const t of [q / a, c2 / q]) {
        if (t > 0 && t < 1) {
          extrema.push(cubicAt(x0, x1, x2, x3, t), cubicAt(y0, y1, y2, y3, t));
        }
      }
    }
    return extrema;
  };

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/shapes/Line.js
  function getControlPoints(x0, y0, x1, y1, x2, y2, t) {
    const d01 = Math.sqrt(Math.pow(x1 - x0, 2) + Math.pow(y1 - y0, 2)), d12 = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2)), dSum = d01 + d12;
    if (dSum === 0) {
      return [x1, y1, x1, y1];
    }
    const fa = t * d01 / dSum, fb = t * d12 / dSum, p1x = x1 - fa * (x2 - x0), p1y = y1 - fa * (y2 - y0), p2x = x1 + fb * (x2 - x0), p2y = y1 + fb * (y2 - y0);
    return [p1x, p1y, p2x, p2y];
  }
  function expandPoints(p, tension) {
    const len = p.length, allPoints = [];
    for (let n = 2; n < len - 2; n += 2) {
      const cp = getControlPoints(p[n - 2], p[n - 1], p[n], p[n + 1], p[n + 2], p[n + 3], tension);
      if (isNaN(cp[0])) {
        continue;
      }
      allPoints.push(cp[0]);
      allPoints.push(cp[1]);
      allPoints.push(p[n]);
      allPoints.push(p[n + 1]);
      allPoints.push(cp[2]);
      allPoints.push(cp[3]);
    }
    return allPoints;
  }
  function getBezierExtremaPoints(points) {
    const extrema = [];
    for (let n = 0; n + 7 < points.length; n += 6) {
      extrema.push(points[n + 6], points[n + 7], ...getCubicExtremaPoints(points[n], points[n + 1], points[n + 2], points[n + 3], points[n + 4], points[n + 5], points[n + 6], points[n + 7]));
    }
    return extrema;
  }
  var Line = class extends Shape {
    constructor(config2) {
      super(config2);
      this.on("pointsChange.konva tensionChange.konva closedChange.konva bezierChange.konva", function() {
        this._clearCache("tensionPoints");
      });
    }
    _hasTension() {
      return this.tension() !== 0 && this.points().length > 4;
    }
    /**
     * Report every curve segment of a line with a tension, in draw order. Both
     * the scene function and the bounding rect read the shape through this, so
     * that they can not disagree about which curve the line is.
     *
     * The handlers take plain numbers, because this runs on every frame.
     */
    _eachTensionSegment(onQuadratic, onCubic) {
      const points = this.points(), length = points.length, closed = this.closed(), tp = this.getTensionPoints(), len = tp.length;
      let x0 = points[0], y0 = points[1], n = closed ? 0 : 4;
      if (!closed) {
        onQuadratic(x0, y0, tp[0], tp[1], tp[2], tp[3]);
        x0 = tp[2];
        y0 = tp[3];
      }
      while (n < len - 2) {
        const cp1x = tp[n++], cp1y = tp[n++], cp2x = tp[n++], cp2y = tp[n++], x = tp[n++], y = tp[n++];
        onCubic(x0, y0, cp1x, cp1y, cp2x, cp2y, x, y);
        x0 = x;
        y0 = y;
      }
      if (!closed) {
        onQuadratic(x0, y0, tp[len - 2], tp[len - 1], points[length - 2], points[length - 1]);
      }
    }
    _getStrokePadding(miterLimit = this.points().length === 4 && !this.closed() ? 1 : void 0) {
      return super._getStrokePadding(miterLimit);
    }
    _sceneFunc(context) {
      const points = this.points(), length = points.length, closed = this.closed(), bezier = this.bezier();
      if (!length) {
        return;
      }
      let n = 0;
      context.beginPath();
      context.moveTo(points[0], points[1]);
      if (this._hasTension()) {
        this._eachTensionSegment((_x0, _y0, cpx, cpy, x, y) => context.quadraticCurveTo(cpx, cpy, x, y), (_x0, _y0, cp1x, cp1y, cp2x, cp2y, x, y) => context.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, x, y));
      } else if (bezier) {
        n = 2;
        while (n < length) {
          context.bezierCurveTo(points[n++], points[n++], points[n++], points[n++], points[n++], points[n++]);
        }
      } else {
        for (n = 2; n < length; n += 2) {
          context.lineTo(points[n], points[n + 1]);
        }
      }
      if (closed) {
        context.closePath();
        context.fillStrokeShape(this);
      } else {
        context.strokeShape(this);
      }
    }
    getTensionPoints() {
      return this._getCache("tensionPoints", this._getTensionPoints);
    }
    _getTensionPoints() {
      if (this.closed()) {
        return this._getTensionPointsClosed();
      } else {
        return expandPoints(this.points(), this.tension());
      }
    }
    _getTensionPointsClosed() {
      const p = this.points(), len = p.length, tension = this.tension(), firstControlPoints = getControlPoints(p[len - 2], p[len - 1], p[0], p[1], p[2], p[3], tension), lastControlPoints = getControlPoints(p[len - 4], p[len - 3], p[len - 2], p[len - 1], p[0], p[1], tension), middle = expandPoints(p, tension), tp = [firstControlPoints[2], firstControlPoints[3]].concat(middle).concat([
        lastControlPoints[0],
        lastControlPoints[1],
        p[len - 2],
        p[len - 1],
        lastControlPoints[2],
        lastControlPoints[3],
        firstControlPoints[0],
        firstControlPoints[1],
        p[0],
        p[1]
      ]);
      return tp;
    }
    getWidth() {
      return this.getSelfRect().width;
    }
    getHeight() {
      return this.getSelfRect().height;
    }
    // overload size detection
    getSelfRect() {
      let points = this.points();
      if (points.length < 4) {
        return {
          x: points[0] || 0,
          y: points[1] || 0,
          width: 0,
          height: 0
        };
      }
      if (this._hasTension()) {
        const bounds = [points[0], points[1]];
        this._eachTensionSegment((x0, y0, cpx, cpy, x, y) => bounds.push(x, y, ...getQuadraticExtremaPoints(x0, y0, cpx, cpy, x, y)), (x0, y0, cp1x, cp1y, cp2x, cp2y, x, y) => bounds.push(x, y, ...getCubicExtremaPoints(x0, y0, cp1x, cp1y, cp2x, cp2y, x, y)));
        points = bounds;
      } else if (this.bezier()) {
        points = [points[0], points[1], ...getBezierExtremaPoints(points)];
      }
      return Util._getPointsRect(points);
    }
  };
  Line.prototype.className = "Line";
  Line.prototype._attrsAffectingSize = ["points", "bezier", "tension", "closed"];
  _registerNode(Line, true);
  Factory.addGetterSetter(Line, "closed", false);
  Factory.addGetterSetter(Line, "bezier", false);
  Factory.addGetterSetter(Line, "tension", 0, getNumberValidator());
  Factory.addGetterSetter(Line, "points", [], getNumberArrayValidator());

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/shapes/Path.js
  var PARAM_COUNT = {
    m: 2,
    l: 2,
    h: 1,
    v: 1,
    c: 6,
    s: 4,
    q: 4,
    t: 2,
    a: 7,
    z: 0
  };
  var TAU = Math.PI * 2;
  var Path = class _Path extends Shape {
    constructor(config2) {
      super(config2);
      this.dataArray = [];
      this.pathLength = 0;
      this._readDataAttribute();
      this.on("dataChange.konva", function() {
        this._readDataAttribute();
      });
    }
    _readDataAttribute() {
      this.dataArray = _Path.parsePathData(this.data());
      this.pathLength = _Path.getPathLength(this.dataArray);
    }
    _sceneFunc(context) {
      const ca = this.dataArray;
      context.beginPath();
      let isClosed = false;
      for (let n = 0; n < ca.length; n++) {
        const c2 = ca[n].command;
        const p = ca[n].points;
        switch (c2) {
          case "L":
            context.lineTo(p[0], p[1]);
            break;
          case "M":
            context.moveTo(p[0], p[1]);
            break;
          case "C":
            context.bezierCurveTo(p[0], p[1], p[2], p[3], p[4], p[5]);
            break;
          case "Q":
            context.quadraticCurveTo(p[0], p[1], p[2], p[3]);
            break;
          case "A":
            context.ellipse(p[0], p[1], p[2], p[3], p[6], p[4], p[4] + p[5], !p[7]);
            break;
          case "z":
            isClosed = true;
            context.closePath();
            break;
        }
      }
      if (!isClosed && !this.hasFill()) {
        context.strokeShape(this);
      } else {
        context.fillStrokeShape(this);
      }
    }
    getWidth() {
      return this.getSelfRect().width;
    }
    getHeight() {
      return this.getSelfRect().height;
    }
    getSelfRect() {
      const points = [];
      this.dataArray.forEach(function(data) {
        if (data.command === "A") {
          const [cx, cy, rx, ry, start, dTheta, psi] = data.points;
          const cos = Math.cos(psi), sin = Math.sin(psi);
          const end = _Path.getPointOnEllipticalArc(cx, cy, rx, ry, start + dTheta, psi);
          points.push(data.start.x, data.start.y, end.x, end.y);
          const tx = Math.atan2(-ry * sin, rx * cos);
          const ty = Math.atan2(ry * cos, rx * sin);
          [tx, tx + Math.PI, ty, ty + Math.PI].forEach((t) => {
            const k2 = ((t - start) * Math.sign(dTheta) % TAU + TAU) % TAU;
            if (k2 < Math.abs(dTheta)) {
              const point = _Path.getPointOnEllipticalArc(cx, cy, rx, ry, t, psi);
              points.push(point.x, point.y);
            }
          });
        } else if (data.command === "C") {
          points.push(data.start.x, data.start.y, data.points[4], data.points[5], ...getCubicExtremaPoints(data.start.x, data.start.y, data.points[0], data.points[1], data.points[2], data.points[3], data.points[4], data.points[5]));
        } else if (data.command === "Q") {
          points.push(data.start.x, data.start.y, data.points[2], data.points[3], ...getQuadraticExtremaPoints(data.start.x, data.start.y, data.points[0], data.points[1], data.points[2], data.points[3]));
        } else {
          points.push(...data.points);
        }
      });
      return Util._getPointsRect(points);
    }
    /**
     * Return length of the path.
     * @method
     * @name Konva.Path#getLength
     * @returns {Number} length
     * @example
     * var length = path.getLength();
     */
    getLength() {
      return this.pathLength;
    }
    /**
     * Get point on path at specific length of the path
     * @method
     * @name Konva.Path#getPointAtLength
     * @param {Number} length length
     * @returns {Object} point {x,y} point
     * @example
     * var point = path.getPointAtLength(10);
     */
    getPointAtLength(length) {
      return _Path.getPointAtLengthOfDataArray(length, this.dataArray);
    }
    static getLineLength(x1, y1, x2, y2) {
      return Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1));
    }
    static getPathLength(dataArray) {
      let pathLength = 0;
      for (let i2 = 0; i2 < dataArray.length; ++i2) {
        pathLength += dataArray[i2].pathLength;
      }
      return pathLength;
    }
    // The optional cursor is for sequential lookups within one continuous subpath.
    static getPointAtLengthOfDataArray(length, dataArray, cursor) {
      var _a2, _b;
      let points, i2 = (_a2 = cursor === null || cursor === void 0 ? void 0 : cursor.index) !== null && _a2 !== void 0 ? _a2 : 0, offset = (_b = cursor === null || cursor === void 0 ? void 0 : cursor.offset) !== null && _b !== void 0 ? _b : 0, ii = dataArray.length;
      if (!ii) {
        return null;
      }
      while (i2 > 0 && length <= offset) {
        offset -= dataArray[--i2].pathLength;
      }
      length -= offset;
      while (i2 < ii && length > dataArray[i2].pathLength) {
        const segmentLength = dataArray[i2].pathLength;
        length -= segmentLength;
        offset += segmentLength;
        ++i2;
      }
      if (cursor && i2 < ii) {
        cursor.index = i2;
        cursor.offset = offset;
      }
      if (i2 === ii) {
        i2--;
        length = dataArray[i2].pathLength;
      }
      if (length < 0.01) {
        const cmd = dataArray[i2].command;
        if (cmd === "M") {
          points = dataArray[i2].points.slice(0, 2);
          return {
            x: points[0],
            y: points[1]
          };
        } else {
          return {
            x: dataArray[i2].start.x,
            y: dataArray[i2].start.y
          };
        }
      }
      const cp = dataArray[i2];
      const p = cp.points;
      switch (cp.command) {
        case "L":
        case "z":
          return _Path.getPointOnLine(length, cp.start.x, cp.start.y, p[0], p[1]);
        case "C":
          return _Path.getPointOnCubicBezier(t2length(length, cp.pathLength, (i3) => {
            return getCubicArcLength([cp.start.x, p[0], p[2], p[4]], [cp.start.y, p[1], p[3], p[5]], i3);
          }), cp.start.x, cp.start.y, p[0], p[1], p[2], p[3], p[4], p[5]);
        case "Q":
          return _Path.getPointOnQuadraticBezier(t2length(length, cp.pathLength, (i3) => {
            return getQuadraticArcLength([cp.start.x, p[0], p[2]], [cp.start.y, p[1], p[3]], i3);
          }), cp.start.x, cp.start.y, p[0], p[1], p[2], p[3]);
        case "A":
          return _Path.getPointOnEllipticalArc(
            p[0],
            p[1],
            p[2],
            p[3],
            // on a circle angle is proportional to distance, so the walk is only
            // needed for a real ellipse
            p[2] === p[3] ? p[4] + p[5] * length / cp.pathLength : _Path._walkArc(p, length).theta,
            p[6]
          );
      }
      return null;
    }
    static getPointOnLine(dist, P1x, P1y, P2x, P2y, fromX, fromY) {
      fromX = fromX !== null && fromX !== void 0 ? fromX : P1x;
      fromY = fromY !== null && fromY !== void 0 ? fromY : P1y;
      const len = this.getLineLength(P1x, P1y, P2x, P2y);
      if (len < 1e-10) {
        return { x: P1x, y: P1y };
      }
      if (P2x === P1x) {
        return { x: fromX, y: fromY + (P2y > P1y ? dist : -dist) };
      }
      const m = (P2y - P1y) / (P2x - P1x);
      const run = Math.sqrt(dist * dist / (1 + m * m)) * (P2x < P1x ? -1 : 1);
      const rise = m * run;
      if (Math.abs(fromY - P1y - m * (fromX - P1x)) < 1e-10) {
        return { x: fromX + run, y: fromY + rise };
      }
      const u = ((fromX - P1x) * (P2x - P1x) + (fromY - P1y) * (P2y - P1y)) / (len * len);
      const ix = P1x + u * (P2x - P1x);
      const iy = P1y + u * (P2y - P1y);
      const pRise = this.getLineLength(fromX, fromY, ix, iy);
      const pRun = Math.sqrt(dist * dist - pRise * pRise);
      const adjustedRun = Math.sqrt(pRun * pRun / (1 + m * m)) * (P2x < P1x ? -1 : 1);
      const adjustedRise = m * adjustedRun;
      return { x: ix + adjustedRun, y: iy + adjustedRise };
    }
    static getPointOnCubicBezier(pct, P1x, P1y, P2x, P2y, P3x, P3y, P4x, P4y) {
      function CB1(t) {
        return t * t * t;
      }
      function CB2(t) {
        return 3 * t * t * (1 - t);
      }
      function CB3(t) {
        return 3 * t * (1 - t) * (1 - t);
      }
      function CB4(t) {
        return (1 - t) * (1 - t) * (1 - t);
      }
      const x = P4x * CB1(pct) + P3x * CB2(pct) + P2x * CB3(pct) + P1x * CB4(pct);
      const y = P4y * CB1(pct) + P3y * CB2(pct) + P2y * CB3(pct) + P1y * CB4(pct);
      return { x, y };
    }
    static getPointOnQuadraticBezier(pct, P1x, P1y, P2x, P2y, P3x, P3y) {
      function QB1(t) {
        return t * t;
      }
      function QB2(t) {
        return 2 * t * (1 - t);
      }
      function QB3(t) {
        return (1 - t) * (1 - t);
      }
      const x = P3x * QB1(pct) + P2x * QB2(pct) + P1x * QB3(pct);
      const y = P3y * QB1(pct) + P2y * QB2(pct) + P1y * QB3(pct);
      return { x, y };
    }
    static getPointOnEllipticalArc(cx, cy, rx, ry, theta, psi) {
      const cosPsi = Math.cos(psi), sinPsi = Math.sin(psi);
      const pt = {
        x: rx * Math.cos(theta),
        y: ry * Math.sin(theta)
      };
      return {
        x: cx + (pt.x * cosPsi - pt.y * sinPsi),
        y: cy + (pt.x * sinPsi + pt.y * cosPsi)
      };
    }
    /*
     * get parsed data array from the data
     *  string.  V, v, H, h, and l data are converted to
     *  L data for the purpose of high performance Path
     *  rendering
     */
    static parsePathData(data) {
      if (!data) {
        return [];
      }
      let cs = data;
      const cc = [
        "m",
        "M",
        "l",
        "L",
        "v",
        "V",
        "h",
        "H",
        "z",
        "Z",
        "c",
        "C",
        "q",
        "Q",
        "t",
        "T",
        "s",
        "S",
        "a",
        "A"
      ];
      cs = cs.replace(new RegExp(" ", "g"), ",");
      for (let n = 0; n < cc.length; n++) {
        cs = cs.replace(new RegExp(cc[n], "g"), "|" + cc[n]);
      }
      const arr = cs.split("|");
      const ca = [];
      const coords = [];
      let cpx = 0;
      let cpy = 0;
      let spx = 0;
      let spy = 0;
      const re = /([-+]?((\d+\.\d+)|((\d+)|(\.\d+)))(?:e[-+]?\d+)?)/gi;
      let match;
      for (let n = 1; n < arr.length; n++) {
        let str = arr[n];
        let c2 = str.charAt(0);
        str = str.slice(1);
        coords.length = 0;
        while (match = re.exec(str)) {
          coords.push(match[0]);
        }
        const p = [];
        let arcParamIndex = c2 === "A" || c2 === "a" ? 0 : -1;
        for (let j = 0, jlen = coords.length; j < jlen; j++) {
          let token = coords[j];
          while ((arcParamIndex === 3 || arcParamIndex === 4) && token.length > 1 && (token[0] === "0" || token[0] === "1")) {
            p.push(+token[0]);
            arcParamIndex++;
            token = token.slice(1);
          }
          const parsed = parseFloat(token);
          p.push(isNaN(parsed) ? 0 : parsed);
          if (arcParamIndex >= 0) {
            arcParamIndex = (arcParamIndex + 1) % 7;
          }
        }
        let pIndex = 0;
        while (pIndex < p.length) {
          if (p.length - pIndex < PARAM_COUNT[c2.toLowerCase()] || c2 === "z" || c2 === "Z") {
            break;
          }
          let cmd = "";
          let points = [];
          const startX = cpx, startY = cpy;
          let prevCmd, ctlPtx, ctlPty;
          let rx, ry, psi, fa, fs, x1, y1;
          switch (c2) {
            // Note: Keep the lineTo's above the moveTo's in this switch
            case "l":
              cpx += p[pIndex++];
              cpy += p[pIndex++];
              cmd = "L";
              points.push(cpx, cpy);
              break;
            case "L":
              cpx = p[pIndex++];
              cpy = p[pIndex++];
              points.push(cpx, cpy);
              break;
            // Note: lineTo handlers need to be above this point
            case "m":
              cpx += p[pIndex++];
              cpy += p[pIndex++];
              cmd = "M";
              spx = cpx;
              spy = cpy;
              points.push(cpx, cpy);
              c2 = "l";
              break;
            case "M":
              cpx = p[pIndex++];
              cpy = p[pIndex++];
              cmd = "M";
              spx = cpx;
              spy = cpy;
              points.push(cpx, cpy);
              c2 = "L";
              break;
            case "h":
              cpx += p[pIndex++];
              cmd = "L";
              points.push(cpx, cpy);
              break;
            case "H":
              cpx = p[pIndex++];
              cmd = "L";
              points.push(cpx, cpy);
              break;
            case "v":
              cpy += p[pIndex++];
              cmd = "L";
              points.push(cpx, cpy);
              break;
            case "V":
              cpy = p[pIndex++];
              cmd = "L";
              points.push(cpx, cpy);
              break;
            case "C":
              points.push(p[pIndex++], p[pIndex++], p[pIndex++], p[pIndex++]);
              cpx = p[pIndex++];
              cpy = p[pIndex++];
              points.push(cpx, cpy);
              break;
            case "c":
              points.push(cpx + p[pIndex++], cpy + p[pIndex++], cpx + p[pIndex++], cpy + p[pIndex++]);
              cpx += p[pIndex++];
              cpy += p[pIndex++];
              cmd = "C";
              points.push(cpx, cpy);
              break;
            case "S":
              ctlPtx = cpx;
              ctlPty = cpy;
              prevCmd = ca[ca.length - 1];
              if ((prevCmd === null || prevCmd === void 0 ? void 0 : prevCmd.command) === "C") {
                ctlPtx = cpx + (cpx - prevCmd.points[2]);
                ctlPty = cpy + (cpy - prevCmd.points[3]);
              }
              points.push(ctlPtx, ctlPty, p[pIndex++], p[pIndex++]);
              cpx = p[pIndex++];
              cpy = p[pIndex++];
              cmd = "C";
              points.push(cpx, cpy);
              break;
            case "s":
              ctlPtx = cpx;
              ctlPty = cpy;
              prevCmd = ca[ca.length - 1];
              if ((prevCmd === null || prevCmd === void 0 ? void 0 : prevCmd.command) === "C") {
                ctlPtx = cpx + (cpx - prevCmd.points[2]);
                ctlPty = cpy + (cpy - prevCmd.points[3]);
              }
              points.push(ctlPtx, ctlPty, cpx + p[pIndex++], cpy + p[pIndex++]);
              cpx += p[pIndex++];
              cpy += p[pIndex++];
              cmd = "C";
              points.push(cpx, cpy);
              break;
            case "Q":
              points.push(p[pIndex++], p[pIndex++]);
              cpx = p[pIndex++];
              cpy = p[pIndex++];
              points.push(cpx, cpy);
              break;
            case "q":
              points.push(cpx + p[pIndex++], cpy + p[pIndex++]);
              cpx += p[pIndex++];
              cpy += p[pIndex++];
              cmd = "Q";
              points.push(cpx, cpy);
              break;
            case "T":
              ctlPtx = cpx;
              ctlPty = cpy;
              prevCmd = ca[ca.length - 1];
              if ((prevCmd === null || prevCmd === void 0 ? void 0 : prevCmd.command) === "Q") {
                ctlPtx = cpx + (cpx - prevCmd.points[0]);
                ctlPty = cpy + (cpy - prevCmd.points[1]);
              }
              cpx = p[pIndex++];
              cpy = p[pIndex++];
              cmd = "Q";
              points.push(ctlPtx, ctlPty, cpx, cpy);
              break;
            case "t":
              ctlPtx = cpx;
              ctlPty = cpy;
              prevCmd = ca[ca.length - 1];
              if ((prevCmd === null || prevCmd === void 0 ? void 0 : prevCmd.command) === "Q") {
                ctlPtx = cpx + (cpx - prevCmd.points[0]);
                ctlPty = cpy + (cpy - prevCmd.points[1]);
              }
              cpx += p[pIndex++];
              cpy += p[pIndex++];
              cmd = "Q";
              points.push(ctlPtx, ctlPty, cpx, cpy);
              break;
            case "A":
            case "a":
              rx = Math.abs(p[pIndex++]);
              ry = Math.abs(p[pIndex++]);
              psi = p[pIndex++];
              fa = p[pIndex++];
              fs = p[pIndex++];
              x1 = cpx;
              y1 = cpy;
              if (c2 === "a") {
                cpx += p[pIndex++];
                cpy += p[pIndex++];
              } else {
                cpx = p[pIndex++];
                cpy = p[pIndex++];
              }
              cmd = "A";
              if (cpx === x1 && cpy === y1) {
                continue;
              } else if (!rx || !ry) {
                cmd = "L";
                points.push(cpx, cpy);
              } else {
                points = this.convertEndpointToCenterParameterization(x1, y1, cpx, cpy, fa, fs, rx, ry, psi);
              }
              break;
          }
          ca.push({
            command: cmd || c2,
            points,
            start: {
              x: startX,
              y: startY
            },
            pathLength: this.calcLength(startX, startY, cmd || c2, points)
          });
        }
        if (c2 === "z" || c2 === "Z") {
          ca.push({
            command: "z",
            points: [spx, spy],
            start: { x: cpx, y: cpy },
            pathLength: this.getLineLength(cpx, cpy, spx, spy)
          });
          cpx = spx;
          cpy = spy;
        }
      }
      return ca;
    }
    /**
     * Walks an arc in one degree steps, accumulating its length. Returns the
     * angle `length` along the arc, or its end angle and total length when
     * `length` is past the end.
     */
    static _walkArc(points, length) {
      const [cx, cy, rx, ry, start, dTheta] = points;
      const steps = Math.max(1, Math.ceil(Math.abs(dTheta) / (Math.PI / 180)));
      let p1 = _Path.getPointOnEllipticalArc(cx, cy, rx, ry, start, 0);
      let prev = start;
      let len = 0;
      for (let i2 = 1; i2 <= steps; i2++) {
        const t = start + dTheta * i2 / steps;
        const p2 = _Path.getPointOnEllipticalArc(cx, cy, rx, ry, t, 0);
        const d2 = _Path.getLineLength(p1.x, p1.y, p2.x, p2.y);
        if (len + d2 >= length) {
          return { theta: prev + (t - prev) * ((length - len) / d2), length };
        }
        len += d2;
        p1 = p2;
        prev = t;
      }
      return { theta: prev, length: len };
    }
    static calcLength(x, y, cmd, points) {
      const path = _Path;
      switch (cmd) {
        case "L":
          return path.getLineLength(x, y, points[0], points[1]);
        case "C":
          return getCubicArcLength([x, points[0], points[2], points[4]], [y, points[1], points[3], points[5]], 1);
        case "Q":
          return getQuadraticArcLength([x, points[0], points[2]], [y, points[1], points[3]], 1);
        case "A":
          return path._walkArc(points, Infinity).length;
      }
      return 0;
    }
    static convertEndpointToCenterParameterization(x1, y1, x2, y2, fa, fs, rx, ry, psiDeg) {
      const psi = psiDeg * (Math.PI / 180);
      const xp = Math.cos(psi) * (x1 - x2) / 2 + Math.sin(psi) * (y1 - y2) / 2;
      const yp = -1 * Math.sin(psi) * (x1 - x2) / 2 + Math.cos(psi) * (y1 - y2) / 2;
      const lambda = xp * xp / (rx * rx) + yp * yp / (ry * ry);
      if (lambda > 1) {
        rx *= Math.sqrt(lambda);
        ry *= Math.sqrt(lambda);
      }
      let f = Math.sqrt((rx * rx * (ry * ry) - rx * rx * (yp * yp) - ry * ry * (xp * xp)) / (rx * rx * (yp * yp) + ry * ry * (xp * xp)));
      if (fa === fs) {
        f *= -1;
      }
      if (isNaN(f)) {
        f = 0;
      }
      const cxp = f * rx * yp / ry;
      const cyp = f * -ry * xp / rx;
      const cx = (x1 + x2) / 2 + Math.cos(psi) * cxp - Math.sin(psi) * cyp;
      const cy = (y1 + y2) / 2 + Math.sin(psi) * cxp + Math.cos(psi) * cyp;
      const vMag = function(v3) {
        return Math.sqrt(v3[0] * v3[0] + v3[1] * v3[1]);
      };
      const vRatio = function(u2, v3) {
        return (u2[0] * v3[0] + u2[1] * v3[1]) / (vMag(u2) * vMag(v3));
      };
      const vAngle = function(u2, v3) {
        return (u2[0] * v3[1] < u2[1] * v3[0] ? -1 : 1) * Math.acos(vRatio(u2, v3));
      };
      const theta = vAngle([1, 0], [(xp - cxp) / rx, (yp - cyp) / ry]);
      const u = [(xp - cxp) / rx, (yp - cyp) / ry];
      const v2 = [(-1 * xp - cxp) / rx, (-1 * yp - cyp) / ry];
      let dTheta = vAngle(u, v2);
      if (vRatio(u, v2) <= -1) {
        dTheta = Math.PI;
      }
      if (vRatio(u, v2) >= 1) {
        dTheta = 0;
      }
      if (fs === 0 && dTheta > 0) {
        dTheta = dTheta - 2 * Math.PI;
      }
      if (fs === 1 && dTheta < 0) {
        dTheta = dTheta + 2 * Math.PI;
      }
      return [cx, cy, rx, ry, theta, dTheta, psi, fs];
    }
  };
  Path.prototype.className = "Path";
  Path.prototype._attrsAffectingSize = ["data"];
  _registerNode(Path, true);
  Factory.addGetterSetter(Path, "data");

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/shapes/Arrow.js
  var Arrow = class extends Line {
    _getStrokePadding() {
      return super._getStrokePadding(this.pointerAtBeginning() || this.pointerAtEnding() ? this.miterLimit() || 10 : void 0);
    }
    _sceneFunc(ctx) {
      super._sceneFunc(ctx);
      const points = this.points();
      const n = points.length;
      if (n < 4)
        return;
      const length = this.pointerLength();
      const width3 = this.pointerWidth();
      if (this.pointerAtEnding()) {
        ctx.save();
        ctx.beginPath();
        ctx.translate(points[n - 2], points[n - 1]);
        ctx.rotate(this._getPointerAngle(false));
        ctx.moveTo(0, 0);
        ctx.lineTo(-length, width3 / 2);
        ctx.lineTo(-length, -width3 / 2);
        ctx.closePath();
        ctx.restore();
        this.__fillStroke(ctx);
      }
      if (this.pointerAtBeginning()) {
        ctx.save();
        ctx.beginPath();
        ctx.translate(points[0], points[1]);
        ctx.rotate(this._getPointerAngle(true));
        ctx.moveTo(0, 0);
        ctx.lineTo(-length, width3 / 2);
        ctx.lineTo(-length, -width3 / 2);
        ctx.closePath();
        ctx.restore();
        this.__fillStroke(ctx);
      }
    }
    _getPointerAngle(atBeginning) {
      const points = this.points();
      const n = points.length;
      const fromTension = this.tension() !== 0 && n > 4;
      const tp = fromTension ? this.getTensionPoints() : points;
      const ex = atBeginning ? points[0] : points[n - 2], ey = atBeginning ? points[1] : points[n - 1];
      let dx = 0, dy = 0;
      if (fromTension && atBeginning) {
        dx = ex - (tp[0] + tp[2]) / 2;
        dy = ey - (tp[1] + tp[3]) / 2;
      } else if (fromTension) {
        const x = tp[tp.length - 4], y = tp[tp.length - 3];
        const controlX = tp[tp.length - 2], controlY = tp[tp.length - 1];
        const lastLength = Path.calcLength(x, y, "Q", [
          controlX,
          controlY,
          ex,
          ey
        ]);
        const previous = Path.getPointOnQuadraticBezier(lastLength ? Math.max(0, 1 - this.pointerLength() / lastLength) : 0, x, y, controlX, controlY, ex, ey);
        dx = ex - previous.x;
        dy = ey - previous.y;
      }
      for (let i2 = atBeginning ? 0 : tp.length - 2; !dx && !dy && i2 >= 0 && i2 < tp.length; i2 += atBeginning ? 2 : -2) {
        dx = ex - tp[i2];
        dy = ey - tp[i2 + 1];
      }
      const turn = Math.PI * 2;
      return (Math.atan2(dy, dx) + turn) % turn;
    }
    __fillStroke(ctx) {
      const isDashEnabled = this.dashEnabled();
      if (isDashEnabled) {
        this.attrs.dashEnabled = false;
        ctx.setLineDash([]);
      }
      ctx.fillStrokeShape(this);
      if (isDashEnabled) {
        this.attrs.dashEnabled = true;
      }
    }
    getSelfRect() {
      const lineRect = super.getSelfRect();
      const points = this.points();
      if (points.length < 4)
        return lineRect;
      let minX = lineRect.x, minY = lineRect.y;
      let maxX = minX + lineRect.width, maxY = minY + lineRect.height;
      for (const beginning of [false, true]) {
        if (!(beginning ? this.pointerAtBeginning() : this.pointerAtEnding()))
          continue;
        const index = beginning ? 0 : points.length - 2;
        const angle = this._getPointerAngle(beginning);
        const cos = Math.cos(angle), sin = Math.sin(angle);
        const x = points[index] - this.pointerLength() * cos;
        const y = points[index + 1] - this.pointerLength() * sin;
        const dx = Math.abs(this.pointerWidth() * sin / 2);
        const dy = Math.abs(this.pointerWidth() * cos / 2);
        minX = Math.min(minX, x - dx);
        minY = Math.min(minY, y - dy);
        maxX = Math.max(maxX, x + dx);
        maxY = Math.max(maxY, y + dy);
      }
      return { x: minX, y: minY, width: maxX - minX, height: maxY - minY };
    }
  };
  Arrow.prototype.className = "Arrow";
  Arrow.prototype._attrsAffectingSize = [
    ...Line.prototype._attrsAffectingSize,
    "pointerLength",
    "pointerWidth",
    "pointerAtBeginning",
    "pointerAtEnding"
  ];
  _registerNode(Arrow, true);
  Factory.addGetterSetter(Arrow, "pointerLength", 10, getNumberValidator());
  Factory.addGetterSetter(Arrow, "pointerWidth", 10, getNumberValidator());
  Factory.addGetterSetter(Arrow, "pointerAtBeginning", false);
  Factory.addGetterSetter(Arrow, "pointerAtEnding", true);

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/shapes/Circle.js
  var Circle = class extends Shape {
    _getStrokePadding() {
      return super._getStrokePadding(1);
    }
    _sceneFunc(context) {
      context.beginPath();
      context.arc(0, 0, Math.abs(this.attrs.radius || 0), 0, Math.PI * 2, false);
      context.closePath();
      context.fillStrokeShape(this);
    }
    getWidth() {
      return Math.abs(this.radius()) * 2;
    }
    getHeight() {
      return Math.abs(this.radius()) * 2;
    }
    setWidth(width3) {
      this.radius(width3 / 2);
    }
    setHeight(height3) {
      this.radius(height3 / 2);
    }
  };
  Circle.prototype._centroid = true;
  Circle.prototype.className = "Circle";
  Circle.prototype._attrsAffectingSize = ["radius"];
  _registerNode(Circle, true);
  Factory.addGetterSetter(Circle, "radius", 0, getNumberValidator());

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/shapes/Ellipse.js
  var Ellipse = class extends Shape {
    _getStrokePadding() {
      return super._getStrokePadding(1);
    }
    _sceneFunc(context) {
      const rx = Math.abs(this.radiusX()), ry = Math.abs(this.radiusY());
      context.beginPath();
      context.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2, false);
      context.closePath();
      context.fillStrokeShape(this);
    }
    getWidth() {
      return Math.abs(this.radiusX()) * 2;
    }
    getHeight() {
      return Math.abs(this.radiusY()) * 2;
    }
    setWidth(width3) {
      this.radiusX(width3 / 2);
    }
    setHeight(height3) {
      this.radiusY(height3 / 2);
    }
  };
  Ellipse.prototype.className = "Ellipse";
  Ellipse.prototype._centroid = true;
  Ellipse.prototype._attrsAffectingSize = ["radiusX", "radiusY"];
  _registerNode(Ellipse, true);
  Factory.addComponentsGetterSetter(Ellipse, "radius", ["x", "y"]);
  Factory.addGetterSetter(Ellipse, "radiusX", 0, getNumberValidator());
  Factory.addGetterSetter(Ellipse, "radiusY", 0, getNumberValidator());

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/shapes/Image.js
  var Image2 = class _Image extends Shape {
    constructor(attrs) {
      super(attrs);
      this._loadListener = () => {
        this._requestDraw();
      };
      this.on("imageChange.konva", (props) => {
        this._removeImageLoad(props.oldVal);
        this._setImageLoad();
      });
      this._setImageLoad();
    }
    _setImageLoad() {
      var _a2;
      const image = this.image();
      if ((image === null || image === void 0 ? void 0 : image.complete) && image.src || (image === null || image === void 0 ? void 0 : image.readyState) >= 2) {
        return;
      }
      (_a2 = image === null || image === void 0 ? void 0 : image.addEventListener) === null || _a2 === void 0 ? void 0 : _a2.call(image, "videoWidth" in image ? "loadeddata" : "load", this._loadListener);
    }
    _removeImageLoad(image) {
      var _a2;
      (_a2 = image === null || image === void 0 ? void 0 : image.removeEventListener) === null || _a2 === void 0 ? void 0 : _a2.call(image, "videoWidth" in image ? "loadeddata" : "load", this._loadListener);
    }
    destroy() {
      this._removeImageLoad(this.image());
      super.destroy();
      return this;
    }
    _useBufferCanvas(forceFill, opacity = this.getAbsoluteOpacity()) {
      if (this.attrs.perfectDrawEnabled === false)
        return false;
      const hasCornerRadius = !!this.cornerRadius();
      const hasShadow = this.hasShadow();
      if (hasCornerRadius && hasShadow) {
        return true;
      }
      return super._useBufferCanvas(true, opacity);
    }
    _getStrokePadding() {
      return super._getStrokePadding(this.strokeScaleEnabled() ? 1 : void 0);
    }
    _sceneFunc(context) {
      const width3 = this.getWidth();
      const height3 = this.getHeight();
      const cornerRadius = this.cornerRadius();
      const image = this.attrs.image;
      if (this.hasFill() || this.hasStroke() || cornerRadius) {
        context.beginPath();
        cornerRadius ? Util.drawRoundedRectPath(context, width3, height3, cornerRadius) : context.rect(0, 0, width3, height3);
        context.closePath();
        context.fillStrokeShape(this);
      }
      if (image) {
        if (cornerRadius) {
          context.clip();
        }
        const cropWidth = this.attrs.cropWidth;
        const cropHeight = this.attrs.cropHeight;
        if (cropWidth && cropHeight) {
          context.drawImage(image, this.cropX(), this.cropY(), cropWidth, cropHeight, 0, 0, width3, height3);
        } else {
          context.drawImage(image, 0, 0, width3, height3);
        }
      }
    }
    _hitFunc(context) {
      const width3 = this.width(), height3 = this.height(), cornerRadius = this.cornerRadius();
      context.beginPath();
      if (!cornerRadius) {
        context.rect(0, 0, width3, height3);
      } else {
        Util.drawRoundedRectPath(context, width3, height3, cornerRadius);
      }
      context.closePath();
      context.fillStrokeShape(this);
    }
    getWidth() {
      var _a2, _b, _c;
      const image = this.image();
      return (_c = (_b = (_a2 = this.attrs.width) !== null && _a2 !== void 0 ? _a2 : image === null || image === void 0 ? void 0 : image.videoWidth) !== null && _b !== void 0 ? _b : image === null || image === void 0 ? void 0 : image.width) !== null && _c !== void 0 ? _c : 0;
    }
    getHeight() {
      var _a2, _b, _c;
      const image = this.image();
      return (_c = (_b = (_a2 = this.attrs.height) !== null && _a2 !== void 0 ? _a2 : image === null || image === void 0 ? void 0 : image.videoHeight) !== null && _b !== void 0 ? _b : image === null || image === void 0 ? void 0 : image.height) !== null && _c !== void 0 ? _c : 0;
    }
    /**
     * load image from given url and create `Konva.Image` instance
     * @method
     * @memberof Konva.Image
     * @param {String} url image source
     * @param {Function} callback with Konva.Image instance as first argument
     * @param {Function} onError optional error handler
     * @example
     *  Konva.Image.fromURL(imageURL, function(image){
     *    // image is Konva.Image instance
     *    layer.add(image);
     *  });
     */
    static fromURL(url, callback2, onError = null) {
      const img = Util.createImageElement();
      img.onload = () => {
        img.onload = img.onerror = null;
        callback2(new _Image({ image: img }));
      };
      img.onerror = onError;
      img.crossOrigin = "Anonymous";
      img.src = url;
    }
  };
  Image2.prototype.className = "Image";
  Image2.prototype._attrsAffectingSize = ["image"];
  _registerNode(Image2, true);
  Factory.addGetterSetter(Image2, "cornerRadius", 0, getNumberOrArrayOfNumbersValidator(4));
  Factory.addGetterSetter(Image2, "image");
  Factory.addComponentsGetterSetter(Image2, "crop", ["x", "y", "width", "height"]);
  Factory.addGetterSetter(Image2, "cropX", 0, getNumberValidator());
  Factory.addGetterSetter(Image2, "cropY", 0, getNumberValidator());
  Factory.addGetterSetter(Image2, "cropWidth", 0, getNumberValidator());
  Factory.addGetterSetter(Image2, "cropHeight", 0, getNumberValidator());

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/shapes/Text.js
  var segmenter = typeof Intl !== "undefined" && Intl.Segmenter ? new Intl.Segmenter(void 0, { granularity: "grapheme" }) : null;
  function getDecorationLineWidth(fontSize) {
    return fontSize / 15;
  }
  function stringToArray(string) {
    if (!segmenter) {
      return string.match(/\p{RI}\p{RI}|\P{M}(?:\p{M}|\p{Emoji_Modifier}|\uFE0F|\u200D\P{M})*|\p{M}+/gu) || [];
    }
    return Array.from(segmenter.segment(string), (s) => s.segment);
  }
  var AUTO = "auto";
  var CENTER = "center";
  var INHERIT = "inherit";
  var JUSTIFY = "justify";
  var CHANGE_KONVA = "Change.konva";
  var CONTEXT_2D = "2d";
  var DASH = "-";
  var LEFT = "left";
  var TEXT = "text";
  var TEXT_UPPER = "Text";
  var TOP = "top";
  var BOTTOM = "bottom";
  var MIDDLE = "middle";
  var NORMAL = "normal";
  var PX_SPACE = "px ";
  var SPACE2 = " ";
  var RIGHT = "right";
  var RTL = "rtl";
  var WORD = "word";
  var CHAR = "char";
  var NONE = "none";
  var ELLIPSIS = "\u2026";
  var ATTR_CHANGE_LIST = [
    "direction",
    "fontFamily",
    "fontSize",
    "fontStyle",
    "fontVariant",
    "padding",
    "align",
    "verticalAlign",
    "lineHeight",
    "text",
    "width",
    "height",
    "wrap",
    "ellipsis",
    "letterSpacing"
  ];
  var _shadowOpacityBuggy = null;
  function hasShadowOpacityBug() {
    if (_shadowOpacityBuggy !== null) {
      return _shadowOpacityBuggy;
    }
    _shadowOpacityBuggy = false;
    let c2;
    try {
      c2 = Util.createCanvasElement();
      c2.width = 10;
      c2.height = 10;
      const ctx = c2.getContext(CONTEXT_2D);
      if (ctx) {
        ctx.globalAlpha = 0;
        ctx.shadowColor = "black";
        ctx.shadowBlur = 5;
        ctx.shadowOffsetX = 5;
        ctx.shadowOffsetY = 5;
        ctx.fillStyle = "black";
        ctx.font = "10px Arial";
        ctx.fillText("X", 0, 10);
        const data = ctx.getImageData(0, 0, 10, 10).data;
        for (let i2 = 3; i2 < data.length; i2 += 4) {
          if (data[i2] > 0) {
            _shadowOpacityBuggy = true;
            break;
          }
        }
      }
    } catch (e) {
    } finally {
      if (c2) {
        Util.releaseCanvas(c2);
      }
    }
    return _shadowOpacityBuggy;
  }
  function normalizeFontFamily(fontFamily) {
    return fontFamily.split(",").map((family) => {
      family = family.trim();
      const hasSpace = family.indexOf(" ") >= 0;
      const hasQuotes = family.indexOf('"') >= 0 || family.indexOf("'") >= 0;
      if (hasSpace && !hasQuotes) {
        family = `"${family}"`;
      }
      return family;
    }).join(", ");
  }
  var dummyContext2;
  function getDummyContext2() {
    if (dummyContext2) {
      return dummyContext2;
    }
    dummyContext2 = Util.createCanvasElement().getContext(CONTEXT_2D);
    return dummyContext2;
  }
  function _fillFunc2(context) {
    if (this._partialFillStyle) {
      context.setAttr("fillStyle", this._partialFillStyle);
    }
    context.fillText(this._partialText, this._partialTextX, this._partialTextY);
  }
  function _strokeFunc2(context) {
    context.setAttr("miterLimit", 2);
    if (this._partialStrokeStyle) {
      context.setAttr("strokeStyle", this._partialStrokeStyle);
    }
    context.strokeText(this._partialText, this._partialTextX, this._partialTextY);
  }
  function checkDefaultFill(config2) {
    config2 = config2 || {};
    const hasFill = config2.fill || config2.fillLinearGradientColorStops || config2.fillRadialGradientColorStops || config2.fillPatternImage;
    return hasFill ? config2 : { ...config2, fill: "black" };
  }
  var Text = class extends Shape {
    constructor(config2) {
      super(checkDefaultFill(config2));
      this._partialTextX = 0;
      this._partialTextY = 0;
      this._baselineShift = 0;
      this._setTextData();
    }
    _sceneFunc(context) {
      var _a2, _b;
      const textArr = this.textArr, textArrLen = textArr.length;
      if (!this.text()) {
        return;
      }
      let padding = this.padding(), fontSize = this.fontSize(), lineHeightPx = this.lineHeight() * fontSize, direction = this.direction(), align = this.align(), totalWidth = this.getWidth(), letterSpacing = this.letterSpacing(), charRenderFunc = this.charRenderFunc(), textDecoration = this.textDecoration(), shouldUnderline = textDecoration.indexOf("underline") !== -1, shouldLineThrough = textDecoration.indexOf("line-through") !== -1, n;
      let translateY = lineHeightPx / 2;
      let baseline = MIDDLE;
      if (!Konva2.legacyTextRendering) {
        const metrics = this.measureSize("M");
        baseline = "alphabetic";
        const ascent = (_a2 = metrics.fontBoundingBoxAscent) !== null && _a2 !== void 0 ? _a2 : metrics.actualBoundingBoxAscent;
        const descent = (_b = metrics.fontBoundingBoxDescent) !== null && _b !== void 0 ? _b : metrics.actualBoundingBoxDescent;
        translateY = (ascent - descent) / 2 + lineHeightPx / 2;
      }
      if (direction !== INHERIT) {
        context.setAttr("direction", direction);
      } else {
        direction = context.direction;
      }
      context.setAttr("font", this._getContextFont());
      context.setAttr("textBaseline", baseline);
      context.setAttr("textAlign", LEFT);
      context.translate(padding, this._getTextTop());
      if (charRenderFunc) {
        const style = context._getFillStyle(this);
        if (style !== void 0)
          context.fillStyle = style;
        if (this.hasStroke())
          context._applyStrokeStyle(this);
      }
      const fillStyleBefore = charRenderFunc ? context.fillStyle : void 0;
      const strokeStyleBefore = charRenderFunc ? context.strokeStyle : void 0;
      let charIndex = 0;
      for (n = 0; n < textArrLen; n++) {
        let lineTranslateX = 0;
        let lineTranslateY = 0;
        const obj = textArr[n], text = obj.text, width3 = obj.width, lastLine = obj.lastInParagraph;
        context.save();
        if (align === RIGHT) {
          lineTranslateX += totalWidth - width3 - padding * 2;
        } else if (align === CENTER) {
          lineTranslateX += (totalWidth - width3 - padding * 2) / 2;
        }
        if (shouldUnderline) {
          context.save();
          context.beginPath();
          const yOffset = this._getUnderlineOffset();
          const x = lineTranslateX;
          const y = translateY + lineTranslateY + yOffset;
          context.moveTo(x, y);
          const lineWidth = align === JUSTIFY && !lastLine ? totalWidth - padding * 2 : width3;
          context.lineTo(x + Math.round(lineWidth), y);
          context.lineWidth = getDecorationLineWidth(fontSize);
          context.strokeStyle = context._getFillStyle(this);
          context.stroke();
          context.restore();
        }
        const lineThroughStartX = lineTranslateX;
        if (direction !== RTL && (letterSpacing !== 0 || align === JUSTIFY || charRenderFunc)) {
          const spacesNumber = text.split(" ").length - 1;
          const array = stringToArray(text);
          for (let li = 0; li < array.length; li++) {
            const letter = array[li];
            if (letter === " " && !lastLine && align === JUSTIFY) {
              lineTranslateX += (totalWidth - padding * 2 - width3) / spacesNumber;
            }
            this._partialTextX = lineTranslateX;
            this._partialTextY = translateY + lineTranslateY;
            this._partialText = letter;
            const letterWidth = context.measureText(letter).width;
            if (charRenderFunc) {
              context.save();
              charRenderFunc({
                char: letter,
                index: charIndex,
                x: lineTranslateX,
                y: translateY + lineTranslateY,
                lineIndex: n,
                column: li,
                isLastInLine: li === array.length - 1,
                width: letterWidth,
                context
              });
              const fillStyleAfter = context.fillStyle;
              if (fillStyleAfter !== fillStyleBefore) {
                this._partialFillStyle = fillStyleAfter;
              }
              const strokeStyleAfter = context.strokeStyle;
              if (strokeStyleAfter !== strokeStyleBefore) {
                this._partialStrokeStyle = strokeStyleAfter;
              }
            }
            context.fillStrokeShape(this);
            if (charRenderFunc) {
              this._partialFillStyle = void 0;
              this._partialStrokeStyle = void 0;
              context.restore();
            }
            lineTranslateX += letterWidth + letterSpacing;
            charIndex++;
          }
        } else {
          if (letterSpacing !== 0) {
            context.setAttr("letterSpacing", `${letterSpacing}px`);
          }
          this._partialTextX = lineTranslateX;
          this._partialTextY = translateY + lineTranslateY;
          this._partialText = text;
          context.fillStrokeShape(this);
        }
        if (shouldLineThrough) {
          context.save();
          context.beginPath();
          const yOffset = !Konva2.legacyTextRendering ? -Math.round(fontSize / 4) : 0;
          const x = lineThroughStartX;
          context.moveTo(x, translateY + lineTranslateY + yOffset);
          const lineWidth = align === JUSTIFY && !lastLine ? totalWidth - padding * 2 : width3;
          context.lineTo(x + Math.round(lineWidth), translateY + lineTranslateY + yOffset);
          context.lineWidth = getDecorationLineWidth(fontSize);
          context.strokeStyle = context._getFillStyle(this);
          context.stroke();
          context.restore();
        }
        context.restore();
        if (textArrLen > 1) {
          translateY += lineHeightPx;
        }
      }
    }
    _getTextTop() {
      const padding = this.padding(), free = this.getHeight() - this.textArr.length * this.lineHeight() * this.fontSize() - padding * 2, verticalAlign = this.verticalAlign();
      if (verticalAlign === MIDDLE)
        return padding + free / 2;
      if (verticalAlign === BOTTOM)
        return padding + free;
      return padding;
    }
    _getUnderlineOffset() {
      var _a2;
      return (_a2 = this.underlineOffset()) !== null && _a2 !== void 0 ? _a2 : Math.round(this.fontSize() / (!Konva2.legacyTextRendering ? 4 : 2));
    }
    getSelfRect() {
      const rect = super.getSelfRect();
      const lines = this.textArr.length;
      if (!lines || this.textDecoration().indexOf("underline") === -1) {
        return rect;
      }
      const fontSize = this.fontSize(), lineHeightPx = this.lineHeight() * fontSize;
      let bottom = this._getTextTop() + lines * lineHeightPx - lineHeightPx / 2;
      if (!Konva2.legacyTextRendering) {
        bottom += this._baselineShift;
      }
      bottom += this._getUnderlineOffset() + getDecorationLineWidth(fontSize) / 2;
      rect.height = Math.max(rect.y + rect.height, bottom) - rect.y;
      return rect;
    }
    _getSelfRectForDrawing() {
      const rect = this.getSelfRect(), fontSize = this.fontSize(), padding = this.padding(), lineHeightPx = this.lineHeight() * fontSize, available = this.getWidth() - padding * 2, align = this.align(), blockHeight = this.textArr.length * lineHeightPx, top2 = this._getTextTop();
      let left = rect.x, right = rect.x + rect.width;
      for (const { text, width: width3 } of this.textArr) {
        const x = padding + (align === RIGHT ? available - width3 : align === CENTER ? (available - width3) / 2 : 0);
        const back2 = Math.min(0, this.letterSpacing()) * text.length;
        left = Math.min(left, x + back2);
        right = Math.max(right, x + width3 - back2);
      }
      const underline = this.textDecoration().includes("underline");
      const y = Math.min(rect.y, top2 + (underline ? Math.min(0, this._getUnderlineOffset()) : 0));
      return {
        x: left - fontSize,
        y: y - fontSize,
        width: right - left + fontSize * 2,
        height: Math.max(rect.y + rect.height, top2 + blockHeight) - y + fontSize * 2
      };
    }
    _hitFunc(context) {
      const width3 = this.getWidth(), height3 = this.getHeight();
      context.beginPath();
      context.rect(0, 0, width3, height3);
      context.closePath();
      context.fillStrokeShape(this);
    }
    setText(text) {
      const str = Util._isString(text) ? text : text === null || text === void 0 ? "" : text + "";
      this._setAttr(TEXT, str);
      return this;
    }
    getWidth() {
      const isAuto = this.attrs.width === AUTO || this.attrs.width === void 0;
      return isAuto ? this.getTextWidth() + this.padding() * 2 : this.attrs.width;
    }
    getHeight() {
      const isAuto = this.attrs.height === AUTO || this.attrs.height === void 0;
      return isAuto ? this.fontSize() * this.textArr.length * this.lineHeight() + this.padding() * 2 : this.attrs.height;
    }
    /**
     * get pure text width without padding
     * @method
     * @name Konva.Text#getTextWidth
     * @returns {Number}
     */
    getTextWidth() {
      return this.textWidth;
    }
    getTextHeight() {
      Util.warn("text.getTextHeight() method is deprecated. Use text.height() - for full height and text.fontSize() - for one line height.");
      return this.textHeight;
    }
    /**
     * measure string with the font of current text shape.
     * That method can't handle multiline text.
     * @method
     * @name Konva.Text#measureSize
     * @param {String} text text to measure
     * @returns {Object} { width , height } of measured text
     */
    measureSize(text) {
      var _a2, _b, _c, _d, _e, _f, _g, _h, _j, _k, _l;
      let _context = getDummyContext2(), fontSize = this.fontSize(), metrics;
      _context.save();
      _context.font = this._getContextFont();
      metrics = _context.measureText(text);
      _context.restore();
      const scaleFactor = fontSize / 100;
      return {
        actualBoundingBoxAscent: (_a2 = metrics.actualBoundingBoxAscent) !== null && _a2 !== void 0 ? _a2 : 71.58203125 * scaleFactor,
        actualBoundingBoxDescent: (_b = metrics.actualBoundingBoxDescent) !== null && _b !== void 0 ? _b : 0,
        // Remains zero as there is no descent in the provided metrics
        actualBoundingBoxLeft: (_c = metrics.actualBoundingBoxLeft) !== null && _c !== void 0 ? _c : -7.421875 * scaleFactor,
        actualBoundingBoxRight: (_d = metrics.actualBoundingBoxRight) !== null && _d !== void 0 ? _d : 75.732421875 * scaleFactor,
        alphabeticBaseline: (_e = metrics.alphabeticBaseline) !== null && _e !== void 0 ? _e : 0,
        // Remains zero as it's typically relative to the baseline itself
        emHeightAscent: (_f = metrics.emHeightAscent) !== null && _f !== void 0 ? _f : 100 * scaleFactor,
        emHeightDescent: (_g = metrics.emHeightDescent) !== null && _g !== void 0 ? _g : -20 * scaleFactor,
        fontBoundingBoxAscent: (_h = metrics.fontBoundingBoxAscent) !== null && _h !== void 0 ? _h : 91 * scaleFactor,
        fontBoundingBoxDescent: (_j = metrics.fontBoundingBoxDescent) !== null && _j !== void 0 ? _j : 21 * scaleFactor,
        hangingBaseline: (_k = metrics.hangingBaseline) !== null && _k !== void 0 ? _k : 72.80000305175781 * scaleFactor,
        ideographicBaseline: (_l = metrics.ideographicBaseline) !== null && _l !== void 0 ? _l : -21 * scaleFactor,
        width: metrics.width,
        height: fontSize
        // Typically set to the font size
      };
    }
    _getContextFont() {
      return this.fontStyle() + SPACE2 + this.fontVariant() + SPACE2 + (this.fontSize() + PX_SPACE) + // wrap font family into " so font families with spaces works ok
      normalizeFontFamily(this.fontFamily());
    }
    _addTextLine(line) {
      const align = this.align();
      if (align === JUSTIFY) {
        line = line.trim();
      }
      const width3 = this._getTextWidth(line);
      return this.textArr.push({
        text: line,
        width: width3,
        lastInParagraph: false
      });
    }
    _getTextWidth(text, graphemes) {
      const letterSpacing = this.letterSpacing();
      const spacing = letterSpacing ? letterSpacing * (graphemes !== null && graphemes !== void 0 ? graphemes : stringToArray(text).length) : 0;
      return getDummyContext2().measureText(text).width + spacing;
    }
    _setTextData() {
      let lines = this.text().split("\n"), fontSize = +this.fontSize(), lineHeightPx = this.lineHeight() * fontSize, width3 = this.attrs.width, height3 = this.attrs.height, fixedWidth = width3 !== AUTO && width3 !== void 0, fixedHeight = height3 !== AUTO && height3 !== void 0, padding = this.padding(), maxWidth = width3 - padding * 2, maxHeightPx = height3 - padding * 2, currentHeightPx = 0, wrap = this.wrap(), shouldWrap = wrap !== NONE, wrapAtWord = wrap !== CHAR && shouldWrap, shouldAddEllipsis = this.ellipsis();
      const sample = this.measureSize("M");
      this._baselineShift = (sample.fontBoundingBoxAscent - sample.fontBoundingBoxDescent) / 2;
      this.textArr = [];
      const dummyContext3 = getDummyContext2();
      dummyContext3.font = this._getContextFont();
      dummyContext3.fontKerning = this.direction() !== RTL && (this.letterSpacing() !== 0 || this.align() === JUSTIFY || !!this.charRenderFunc()) ? "none" : "auto";
      const additionalWidth = shouldAddEllipsis ? this._getTextWidth(ELLIPSIS) : 0;
      for (let i2 = 0, max = lines.length; i2 < max; ++i2) {
        let line = lines[i2];
        let lineWidth = this._getTextWidth(line);
        if (fixedWidth && lineWidth > maxWidth) {
          const graphemes = stringToArray(line);
          const length = graphemes.length;
          let start = 0;
          const text = (end) => graphemes.slice(start, end).join("");
          const isBreak = (char) => char === SPACE2 || char === DASH;
          const perLine = Math.max(1, Math.ceil(length * maxWidth / lineWidth));
          while (start < length) {
            const extraWidth = shouldAddEllipsis && fixedHeight && currentHeightPx + lineHeightPx > maxHeightPx ? additionalWidth : 0;
            const fits = (end) => {
              const width4 = this._getTextWidth(text(end), end - start);
              if (width4 + extraWidth > maxWidth) {
                return false;
              }
              return true;
            };
            let low = start, high = Math.min(length, start + perLine);
            while (fits(high)) {
              low = high;
              if (high === length) {
                break;
              }
              high = Math.min(length, high + (high - start));
            }
            while (high - low > 1) {
              const mid = low + high >>> 1;
              if (fits(mid)) {
                low = mid;
              } else {
                high = mid;
              }
            }
            if (low === start) {
              break;
            }
            if (low === length) {
              this._addTextLine(text(length));
              currentHeightPx += lineHeightPx;
              if (fixedHeight && currentHeightPx + lineHeightPx > maxHeightPx && i2 < max - 1) {
                this._tryToAddEllipsisToLastLine();
              }
              break;
            }
            if (wrapAtWord && !isBreak(graphemes[low])) {
              let wrapIndex = low - 1;
              while (wrapIndex >= start && !isBreak(graphemes[wrapIndex])) {
                wrapIndex--;
              }
              if (wrapIndex >= start) {
                low = wrapIndex + 1;
              }
            }
            this._addTextLine(text(low).trimRight());
            currentHeightPx += lineHeightPx;
            if (this._shouldHandleEllipsis(currentHeightPx)) {
              this._tryToAddEllipsisToLastLine();
              break;
            }
            start = low;
            while (start < length && !graphemes[start].trim()) {
              start++;
            }
          }
        } else {
          this._addTextLine(line);
          currentHeightPx += lineHeightPx;
          if (fixedHeight && currentHeightPx + lineHeightPx > maxHeightPx && i2 < max - 1) {
            this._tryToAddEllipsisToLastLine();
          }
        }
        if (this.textArr[this.textArr.length - 1]) {
          this.textArr[this.textArr.length - 1].lastInParagraph = true;
        }
        if (fixedHeight && currentHeightPx + lineHeightPx > maxHeightPx) {
          break;
        }
      }
      this.textHeight = fontSize;
      this.textWidth = this.textArr.reduce((width4, line) => Math.max(width4, line.width), 0);
    }
    /**
     * whether to handle ellipsis, there are two cases:
     * 1. the current line is the last line
     * 2. wrap is NONE
     * @param {Number} currentHeightPx
     * @returns {Boolean}
     */
    _shouldHandleEllipsis(currentHeightPx) {
      const fontSize = +this.fontSize(), lineHeightPx = this.lineHeight() * fontSize, height3 = this.attrs.height, fixedHeight = height3 !== AUTO && height3 !== void 0, padding = this.padding(), maxHeightPx = height3 - padding * 2, wrap = this.wrap(), shouldWrap = wrap !== NONE;
      return !shouldWrap || fixedHeight && currentHeightPx + lineHeightPx > maxHeightPx;
    }
    _tryToAddEllipsisToLastLine() {
      const width3 = this.attrs.width, fixedWidth = width3 !== AUTO && width3 !== void 0, padding = this.padding(), maxWidth = width3 - padding * 2, shouldAddEllipsis = this.ellipsis();
      const lastLine = this.textArr[this.textArr.length - 1];
      if (!lastLine || !shouldAddEllipsis) {
        return;
      }
      let text = lastLine.text + ELLIPSIS;
      if (fixedWidth) {
        const graphemes = stringToArray(lastLine.text);
        while (graphemes.length && this._getTextWidth(text) > maxWidth) {
          graphemes.pop();
          text = graphemes.join("") + ELLIPSIS;
        }
        if (this._getTextWidth(text) > maxWidth)
          text = "";
      }
      lastLine.text = text;
      lastLine.width = this._getTextWidth(text);
    }
    // for text we can't disable stroke scaling
    // if we do, the result will be unexpected
    getStrokeScaleEnabled() {
      return true;
    }
    _getStrokePadding() {
      return super._getStrokePadding(2);
    }
    _useBufferCanvas(forceFill, opacity = this.getAbsoluteOpacity()) {
      if (this.attrs.perfectDrawEnabled === false)
        return false;
      const hasLine = this.textDecoration().indexOf("underline") !== -1 || this.textDecoration().indexOf("line-through") !== -1;
      const hasShadow = this.hasShadow();
      if (hasLine && hasShadow) {
        return true;
      }
      if (hasShadow && opacity !== 1 && hasShadowOpacityBug()) {
        return true;
      }
      return super._useBufferCanvas(forceFill, opacity);
    }
  };
  Text.prototype._fillFunc = _fillFunc2;
  Text.prototype._strokeFunc = _strokeFunc2;
  Text.prototype.className = TEXT_UPPER;
  Text.prototype._attrsAffectingSize = ATTR_CHANGE_LIST.filter((attr) => attr !== "width" && attr !== "height").concat(["textDecoration", "underlineOffset"]);
  _registerNode(Text, true);
  Text.prototype.on(ATTR_CHANGE_LIST.map((attr) => attr + CHANGE_KONVA).join(" "), function() {
    this._setTextData();
  });
  Factory.overWriteSetter(Text, "width", getNumberOrAutoValidator());
  Factory.overWriteSetter(Text, "height", getNumberOrAutoValidator());
  Factory.addGetterSetter(Text, "direction", INHERIT);
  Factory.addGetterSetter(Text, "fontFamily", "Arial");
  Factory.addGetterSetter(Text, "fontSize", 12, getNumberValidator());
  Factory.addGetterSetter(Text, "fontStyle", NORMAL);
  Factory.addGetterSetter(Text, "fontVariant", NORMAL);
  Factory.addGetterSetter(Text, "padding", 0, getNumberValidator());
  Factory.addGetterSetter(Text, "align", LEFT);
  Factory.addGetterSetter(Text, "verticalAlign", TOP);
  Factory.addGetterSetter(Text, "lineHeight", 1, getNumberValidator());
  Factory.addGetterSetter(Text, "wrap", WORD);
  Factory.addGetterSetter(Text, "ellipsis", false, getBooleanValidator());
  Factory.addGetterSetter(Text, "letterSpacing", 0, getNumberValidator());
  Factory.addGetterSetter(Text, "text", "", getStringValidator());
  Factory.addGetterSetter(Text, "textDecoration", "");
  Factory.addGetterSetter(Text, "underlineOffset", void 0, getNumberValidator());
  Factory.addGetterSetter(Text, "charRenderFunc", void 0);

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/shapes/Label.js
  var ATTR_CHANGE_LIST2 = [
    ...Text.prototype._attrsAffectingSize,
    "width",
    "height",
    "pointerDirection",
    "pointerWidth",
    "pointerHeight"
  ];
  var CHANGE_EVENTS = ATTR_CHANGE_LIST2.map((attr) => attr + "Change.konva").join(" ");
  var NONE2 = "none";
  var UP = "up";
  var RIGHT2 = "right";
  var DOWN = "down";
  var LEFT2 = "left";
  var Label = class extends Group {
    constructor(config2) {
      super(config2);
      this._sync = this._sync.bind(this);
      this.on("add.konva", function(evt) {
        evt.child.off(CHANGE_EVENTS, this._sync).on(CHANGE_EVENTS, this._sync);
        this._sync();
      });
    }
    /**
     * get Text shape for the label.  You need to access the Text shape in order to update
     * the text properties
     * @name Konva.Label#getText
     * @method
     * @example
     * label.getText().fill('red')
     */
    getText() {
      return this.find("Text")[0];
    }
    /**
     * get Tag shape for the label.  You need to access the Tag shape in order to update
     * the pointer properties and the corner radius
     * @name Konva.Label#getTag
     * @method
     */
    getTag() {
      return this.find("Tag")[0];
    }
    getWidth() {
      return this.getText().width();
    }
    getHeight() {
      return this.getText().height();
    }
    _sync() {
      let text = this.getText(), tag = this.getTag(), width3, height3, pointerDirection, pointerWidth, x, y, pointerHeight;
      if (text && tag) {
        width3 = text.width();
        height3 = text.height();
        pointerDirection = tag.pointerDirection();
        pointerWidth = tag.pointerWidth();
        pointerHeight = tag.pointerHeight();
        x = 0;
        y = 0;
        switch (pointerDirection) {
          case UP:
            x = width3 / 2;
            y = -1 * pointerHeight;
            break;
          case RIGHT2:
            x = width3 + pointerWidth;
            y = height3 / 2;
            break;
          case DOWN:
            x = width3 / 2;
            y = height3 + pointerHeight;
            break;
          case LEFT2:
            x = -1 * pointerWidth;
            y = height3 / 2;
            break;
        }
        tag.setAttrs({
          x: -1 * x,
          y: -1 * y,
          width: width3,
          height: height3
        });
        text.setAttrs({
          x: -1 * x,
          y: -1 * y
        });
      }
    }
  };
  Label.prototype.className = "Label";
  _registerNode(Label);
  var Tag = class extends Shape {
    _sceneFunc(context) {
      const width3 = this.width(), height3 = this.height(), pointerDirection = this.pointerDirection(), pointerWidth = this.pointerWidth(), pointerHeight = this.pointerHeight(), cornerRadius = this.cornerRadius();
      const [topLeft, topRight, bottomRight, bottomLeft] = Util._cornerRadii(cornerRadius, width3, height3);
      context.beginPath();
      context.moveTo(topLeft, 0);
      if (pointerDirection === UP) {
        context.lineTo((width3 - pointerWidth) / 2, 0);
        context.lineTo(width3 / 2, -1 * pointerHeight);
        context.lineTo((width3 + pointerWidth) / 2, 0);
      }
      context.lineTo(width3 - topRight, 0);
      context.arc(width3 - topRight, topRight, topRight, Math.PI * 3 / 2, 0, false);
      if (pointerDirection === RIGHT2) {
        context.lineTo(width3, (height3 - pointerHeight) / 2);
        context.lineTo(width3 + pointerWidth, height3 / 2);
        context.lineTo(width3, (height3 + pointerHeight) / 2);
      }
      context.lineTo(width3, height3 - bottomRight);
      context.arc(width3 - bottomRight, height3 - bottomRight, bottomRight, 0, Math.PI / 2, false);
      if (pointerDirection === DOWN) {
        context.lineTo((width3 + pointerWidth) / 2, height3);
        context.lineTo(width3 / 2, height3 + pointerHeight);
        context.lineTo((width3 - pointerWidth) / 2, height3);
      }
      context.lineTo(bottomLeft, height3);
      context.arc(bottomLeft, height3 - bottomLeft, bottomLeft, Math.PI / 2, Math.PI, false);
      if (pointerDirection === LEFT2) {
        context.lineTo(0, (height3 + pointerHeight) / 2);
        context.lineTo(-1 * pointerWidth, height3 / 2);
        context.lineTo(0, (height3 - pointerHeight) / 2);
      }
      context.lineTo(0, topLeft);
      context.arc(topLeft, topLeft, topLeft, Math.PI, Math.PI * 3 / 2, false);
      context.closePath();
      context.fillStrokeShape(this);
    }
    getSelfRect() {
      const pointerWidth = this.pointerWidth(), pointerHeight = this.pointerHeight(), direction = this.pointerDirection(), width3 = this.width(), height3 = this.height();
      if (direction === UP || direction === DOWN) {
        return {
          x: Math.min(0, (width3 - pointerWidth) / 2),
          y: direction === UP ? -pointerHeight : 0,
          width: Math.max(width3, pointerWidth),
          height: height3 + pointerHeight
        };
      }
      if (direction === LEFT2 || direction === RIGHT2) {
        return {
          x: direction === LEFT2 ? -pointerWidth : 0,
          y: Math.min(0, (height3 - pointerHeight) / 2),
          width: width3 + pointerWidth,
          height: Math.max(height3, pointerHeight)
        };
      }
      return { x: 0, y: 0, width: width3, height: height3 };
    }
  };
  Tag.prototype.className = "Tag";
  _registerNode(Tag, true);
  Factory.addGetterSetter(Tag, "pointerDirection", NONE2);
  Factory.addGetterSetter(Tag, "pointerWidth", 0, getNumberValidator());
  Factory.addGetterSetter(Tag, "pointerHeight", 0, getNumberValidator());
  Factory.addGetterSetter(Tag, "cornerRadius", 0, getNumberOrArrayOfNumbersValidator(4));

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/shapes/Rect.js
  var Rect = class extends Shape {
    _getStrokePadding() {
      return super._getStrokePadding(this.strokeScaleEnabled() ? 1 : void 0);
    }
    _sceneFunc(context) {
      const cornerRadius = this.cornerRadius(), width3 = this.width(), height3 = this.height();
      context.beginPath();
      if (!cornerRadius) {
        context.rect(0, 0, width3, height3);
      } else {
        Util.drawRoundedRectPath(context, width3, height3, cornerRadius);
      }
      context.closePath();
      context.fillStrokeShape(this);
    }
  };
  Rect.prototype.className = "Rect";
  _registerNode(Rect, true);
  Factory.addGetterSetter(Rect, "cornerRadius", 0, getNumberOrArrayOfNumbersValidator(4));

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/shapes/RegularPolygon.js
  var RegularPolygon = class extends Shape {
    _sceneFunc(context) {
      const points = this._getPoints(), radius = this.radius(), sides = this.sides(), cornerRadius = this.cornerRadius();
      if (!points.length) {
        return;
      }
      context.beginPath();
      if (!cornerRadius) {
        context.moveTo(points[0].x, points[0].y);
        for (let n = 1; n < points.length; n++) {
          context.lineTo(points[n].x, points[n].y);
        }
      } else {
        Util.drawRoundedPolygonPath(context, points, sides, radius, cornerRadius);
      }
      context.closePath();
      context.fillStrokeShape(this);
    }
    _getPoints() {
      const sides = this.attrs.sides;
      const radius = this.attrs.radius || 0;
      const points = [];
      for (let n = 0; n < sides; n++) {
        points.push({
          x: radius * Math.sin(n * 2 * Math.PI / sides),
          y: -1 * radius * Math.cos(n * 2 * Math.PI / sides)
        });
      }
      return points;
    }
    getSelfRect() {
      const points = this._getPoints();
      if (!points.length) {
        return { x: 0, y: 0, width: 0, height: 0 };
      }
      let minX = points[0].x;
      let maxX = points[0].x;
      let minY = points[0].y;
      let maxY = points[0].y;
      points.forEach((point) => {
        minX = Math.min(minX, point.x);
        maxX = Math.max(maxX, point.x);
        minY = Math.min(minY, point.y);
        maxY = Math.max(maxY, point.y);
      });
      return {
        x: minX,
        y: minY,
        width: maxX - minX,
        height: maxY - minY
      };
    }
    getWidth() {
      return this.radius() * 2;
    }
    getHeight() {
      return this.radius() * 2;
    }
    setWidth(width3) {
      this.radius(width3 / 2);
    }
    setHeight(height3) {
      this.radius(height3 / 2);
    }
  };
  RegularPolygon.prototype.className = "RegularPolygon";
  RegularPolygon.prototype._centroid = true;
  RegularPolygon.prototype._attrsAffectingSize = ["radius", "sides"];
  _registerNode(RegularPolygon, true);
  Factory.addGetterSetter(RegularPolygon, "radius", 0, getNumberValidator());
  Factory.addGetterSetter(RegularPolygon, "sides", 0, getNumberValidator());
  Factory.addGetterSetter(RegularPolygon, "cornerRadius", 0, getNumberOrArrayOfNumbersValidator(4));

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/shapes/Ring.js
  var PIx2 = Math.PI * 2;
  var Ring = class extends Shape {
    _getStrokePadding() {
      return super._getStrokePadding(1);
    }
    _sceneFunc(context) {
      const innerRadius = Math.abs(this.innerRadius()), outerRadius = Math.abs(this.outerRadius());
      context.beginPath();
      context.arc(0, 0, innerRadius, 0, PIx2, false);
      context.moveTo(outerRadius, 0);
      context.arc(0, 0, outerRadius, PIx2, 0, true);
      context.closePath();
      context.fillStrokeShape(this);
    }
    getSelfRect() {
      const radius = Math.max(Math.abs(this.innerRadius()), Math.abs(this.outerRadius()));
      return { x: -radius, y: -radius, width: radius * 2, height: radius * 2 };
    }
    getWidth() {
      return Math.abs(this.outerRadius()) * 2;
    }
    getHeight() {
      return Math.abs(this.outerRadius()) * 2;
    }
    setWidth(width3) {
      this.outerRadius(width3 / 2);
    }
    setHeight(height3) {
      this.outerRadius(height3 / 2);
    }
  };
  Ring.prototype.className = "Ring";
  Ring.prototype._centroid = true;
  Ring.prototype._attrsAffectingSize = ["innerRadius", "outerRadius"];
  _registerNode(Ring, true);
  Factory.addGetterSetter(Ring, "innerRadius", 0, getNumberValidator());
  Factory.addGetterSetter(Ring, "outerRadius", 0, getNumberValidator());

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/shapes/Sprite.js
  var Sprite = class extends Shape {
    constructor(config2) {
      super(config2);
      this._updated = true;
      this.anim = new Animation(() => {
        const updated = this._updated;
        this._updated = false;
        return updated;
      });
      this.on("animationChange.konva", function() {
        this.frameIndex(0);
      });
      this.on("frameIndexChange.konva", function() {
        this._updated = true;
      });
      this.on("frameRateChange.konva", function() {
        if (!this.anim.isRunning()) {
          return;
        }
        clearInterval(this.interval);
        this._setInterval();
      });
    }
    // the current frame: its box in the sprite sheet and where it is drawn,
    // or nothing when the animation key or the frame index does not exist
    // (then nothing is drawn, like an image without an image)
    _getFrame() {
      var _a2, _b;
      const anim = this.animation(), set = (_a2 = this.animations()) === null || _a2 === void 0 ? void 0 : _a2[anim], index = this.frameIndex(), ix4 = index * 4;
      if (!set || !Number.isInteger(index) || ix4 < 0 || ix4 + 4 > set.length) {
        return;
      }
      const offset = ((_b = this.frameOffsets()) === null || _b === void 0 ? void 0 : _b[anim]) || [];
      return {
        x: set[ix4],
        y: set[ix4 + 1],
        width: set[ix4 + 2],
        height: set[ix4 + 3],
        offsetX: offset[index * 2] || 0,
        offsetY: offset[index * 2 + 1] || 0
      };
    }
    _getStrokePadding() {
      return super._getStrokePadding(this.strokeScaleEnabled() ? 1 : void 0);
    }
    _sceneFunc(context) {
      const frame = this._getFrame();
      if (!frame) {
        return;
      }
      const { x, y, width: width3, height: height3, offsetX, offsetY } = frame;
      const image = this.image();
      if (this.hasFill() || this.hasStroke()) {
        context.beginPath();
        context.rect(offsetX, offsetY, width3, height3);
        context.closePath();
        context.fillStrokeShape(this);
      }
      if (image) {
        context.drawImage(image, x, y, width3, height3, offsetX, offsetY, width3, height3);
      }
    }
    _hitFunc(context) {
      const { x, y, width: width3, height: height3 } = this.getSelfRect();
      context.beginPath();
      context.rect(x, y, width3, height3);
      context.closePath();
      context.fillShape(this);
    }
    getSelfRect() {
      const frame = this._getFrame();
      return frame ? {
        x: frame.offsetX,
        y: frame.offsetY,
        width: frame.width,
        height: frame.height
      } : { x: 0, y: 0, width: 0, height: 0 };
    }
    _useBufferCanvas(forceFill, opacity = this.getAbsoluteOpacity()) {
      return super._useBufferCanvas(true, opacity);
    }
    _setInterval() {
      const that = this;
      this.interval = setInterval(function() {
        that._updateIndex();
      }, 1e3 / this.frameRate());
    }
    /**
     * start sprite animation
     * @method
     * @name Konva.Sprite#start
     */
    start() {
      if (this.isRunning()) {
        return;
      }
      const layer = this.getLayer();
      this.anim.setLayers(layer);
      this._setInterval();
      this.anim.start();
    }
    /**
     * stop sprite animation
     * @method
     * @name Konva.Sprite#stop
     */
    stop() {
      this.anim.stop();
      clearInterval(this.interval);
    }
    destroy() {
      this.stop();
      return super.destroy();
    }
    /**
     * determine if animation of sprite is running or not.  returns true or false
     * @method
     * @name Konva.Sprite#isRunning
     * @returns {Boolean}
     */
    isRunning() {
      return this.anim.isRunning();
    }
    _updateIndex() {
      var _a2;
      const index = this.frameIndex(), set = (_a2 = this.animations()) === null || _a2 === void 0 ? void 0 : _a2[this.animation()], len = set ? set.length / 4 : 0;
      this.frameIndex(index < len - 1 ? index + 1 : 0);
    }
  };
  Sprite.prototype.className = "Sprite";
  _registerNode(Sprite, true);
  Factory.addGetterSetter(Sprite, "animation");
  Factory.addGetterSetter(Sprite, "animations");
  Factory.addGetterSetter(Sprite, "frameOffsets");
  Factory.addGetterSetter(Sprite, "image");
  Factory.addGetterSetter(Sprite, "frameIndex", 0, getNumberValidator());
  Factory.addGetterSetter(Sprite, "frameRate", 17, getNumberValidator());
  Factory.backCompat(Sprite, {
    index: "frameIndex",
    getIndex: "getFrameIndex",
    setIndex: "setFrameIndex"
  });

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/shapes/Star.js
  var Star = class extends Shape {
    _sceneFunc(context) {
      const innerRadius = this.innerRadius(), outerRadius = this.outerRadius(), numPoints = this.numPoints();
      context.beginPath();
      context.moveTo(0, 0 - outerRadius);
      for (let n = 1; n < numPoints * 2; n++) {
        const radius = n % 2 === 0 ? outerRadius : innerRadius;
        const x = radius * Math.sin(n * Math.PI / numPoints);
        const y = -1 * radius * Math.cos(n * Math.PI / numPoints);
        context.lineTo(x, y);
      }
      context.closePath();
      context.fillStrokeShape(this);
    }
    getSelfRect() {
      const radius = Math.max(Math.abs(this.innerRadius()), Math.abs(this.outerRadius()));
      return { x: -radius, y: -radius, width: radius * 2, height: radius * 2 };
    }
    getWidth() {
      return this.outerRadius() * 2;
    }
    getHeight() {
      return this.outerRadius() * 2;
    }
    setWidth(width3) {
      this.outerRadius(width3 / 2);
    }
    setHeight(height3) {
      this.outerRadius(height3 / 2);
    }
  };
  Star.prototype.className = "Star";
  Star.prototype._centroid = true;
  Star.prototype._attrsAffectingSize = ["innerRadius", "outerRadius"];
  _registerNode(Star, true);
  Factory.addGetterSetter(Star, "numPoints", 5, getNumberValidator());
  Factory.addGetterSetter(Star, "innerRadius", 0, getNumberValidator());
  Factory.addGetterSetter(Star, "outerRadius", 0, getNumberValidator());

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/shapes/TextPath.js
  var EMPTY_STRING2 = "";
  var NORMAL2 = "normal";
  function _fillFunc3(context) {
    context.fillText(this.partialText, 0, 0);
  }
  function _strokeFunc3(context) {
    context.strokeText(this.partialText, 0, 0);
  }
  var TextPath = class extends Shape {
    constructor(config2) {
      super(config2);
      this.dataArray = [];
      this._readDataAttribute();
      this._setTextData();
    }
    _getTextPathLength() {
      return Path.getPathLength(this.dataArray);
    }
    _getPointAtLength(length, cursor) {
      if (!this.attrs.data) {
        return null;
      }
      const totalLength = this.pathLength;
      if (length > totalLength) {
        return null;
      }
      return Path.getPointAtLengthOfDataArray(length, this.dataArray, cursor);
    }
    _readDataAttribute() {
      this.dataArray = Path.parsePathData(this.attrs.data);
      this.pathLength = this._getTextPathLength();
    }
    _sceneFunc(context) {
      context.setAttr("font", this._getContextFont());
      context.setAttr("textBaseline", this.textBaseline());
      context.setAttr("textAlign", "left");
      context.save();
      const textDecoration = this.textDecoration();
      const fill = this.fill();
      const fontSize = this.fontSize();
      const glyphInfo = this.glyphInfo;
      const hasUnderline = textDecoration.indexOf("underline") !== -1;
      const hasLineThrough = textDecoration.indexOf("line-through") !== -1;
      if (hasUnderline) {
        context.beginPath();
      }
      for (let i2 = 0; i2 < glyphInfo.length; i2++) {
        context.save();
        const p0 = glyphInfo[i2].p0;
        context.translate(p0.x, p0.y);
        context.rotate(glyphInfo[i2].rotation);
        this.partialText = glyphInfo[i2].text;
        context.fillStrokeShape(this);
        if (hasUnderline) {
          if (i2 === 0) {
            context.moveTo(0, fontSize / 2 + 1);
          }
          context.lineTo(glyphInfo[i2].width, fontSize / 2 + 1);
        }
        context.restore();
      }
      if (hasUnderline) {
        context.strokeStyle = fill;
        context.lineWidth = getDecorationLineWidth(fontSize);
        context.stroke();
      }
      if (hasLineThrough) {
        context.beginPath();
        for (let i2 = 0; i2 < glyphInfo.length; i2++) {
          context.save();
          const p0 = glyphInfo[i2].p0;
          context.translate(p0.x, p0.y);
          context.rotate(glyphInfo[i2].rotation);
          if (i2 === 0) {
            context.moveTo(0, 0);
          }
          context.lineTo(glyphInfo[i2].width, 0);
          context.restore();
        }
        context.strokeStyle = fill;
        context.lineWidth = getDecorationLineWidth(fontSize);
        context.stroke();
      }
      context.restore();
    }
    _hitFunc(context) {
      context.beginPath();
      const glyphInfo = this.glyphInfo;
      if (glyphInfo.length >= 1) {
        const p0 = glyphInfo[0].p0;
        context.moveTo(p0.x, p0.y);
      }
      for (let i2 = 0; i2 < glyphInfo.length; i2++) {
        const p1 = glyphInfo[i2].p1;
        context.lineTo(p1.x, p1.y);
      }
      context.setAttr("lineWidth", this.fontSize());
      context.setAttr("strokeStyle", this.colorKey);
      context.stroke();
    }
    /**
     * get text width in pixels
     * @method
     * @name Konva.TextPath#getTextWidth
     */
    getTextWidth() {
      return this.textWidth;
    }
    getTextHeight() {
      Util.warn("text.getTextHeight() method is deprecated. Use text.height() - for full height and text.fontSize() - for one line height.");
      return this.textHeight;
    }
    setText(text) {
      return Text.prototype.setText.call(this, text);
    }
    _getContextFont() {
      return Text.prototype._getContextFont.call(this);
    }
    _getTextSize(text) {
      const _context = getDummyContext2();
      _context.save();
      _context.font = this._getContextFont();
      _context.fontKerning = "auto";
      const metrics = _context.measureText(text);
      _context.restore();
      return {
        width: metrics.width,
        height: parseInt(`${this.fontSize()}`, 10)
      };
    }
    _setTextData() {
      const charArr = stringToArray(this.text());
      if (this.direction() === "rtl") {
        charArr.reverse();
      }
      const kerningFunc = this.kerningFunc();
      const chars = [];
      let width3 = 0;
      for (let i2 = 0; i2 < charArr.length; i2++) {
        let kern = 0;
        if (kerningFunc && i2 > 0) {
          try {
            kern = kerningFunc(charArr[i2 - 1], charArr[i2]) * this.fontSize();
          } catch (e) {
          }
        }
        chars.push({
          char: charArr[i2],
          width: this._getTextSize(charArr[i2]).width,
          kern
        });
        width3 += chars[i2].width + kern;
      }
      const { width: fullTextWidth, height: height3 } = this._getTextSize(this.attrs.text);
      this.textWidth = width3;
      this.textHeight = height3;
      this.glyphInfo = [];
      if (!this.attrs.data) {
        return null;
      }
      const letterSpacing = this.letterSpacing();
      const align = this.align();
      const numberOfSpaces = align === "justify" ? this.text().split(" ").length - 1 : 0;
      const kerningAdjustment = Math.max(0, width3 - fullTextWidth);
      const textWidth = Math.max(this.textWidth + (charArr.length - 1) * letterSpacing, 0);
      let offset = 0;
      if (align === "center") {
        offset = Math.max(0, this.pathLength / 2 - textWidth / 2);
      }
      if (align === "right") {
        offset = Math.max(0, this.pathLength - textWidth);
      }
      let offsetToGlyph = offset;
      const cursor = this.dataArray.some((segment, index) => index > 0 && segment.command === "M") ? void 0 : { index: 0, offset: 0 };
      for (let i2 = 0; i2 < chars.length; i2++) {
        offsetToGlyph += chars[i2].kern;
        const charStartPoint = this._getPointAtLength(offsetToGlyph, cursor);
        if (!charStartPoint)
          return;
        const char = chars[i2].char;
        let glyphWidth = chars[i2].width + (i2 < chars.length - 1 ? letterSpacing : 0);
        if (char === " " && align === "justify") {
          glyphWidth += (this.pathLength - textWidth) / numberOfSpaces;
        }
        const charEndLength = offsetToGlyph + glyphWidth;
        const charEndPoint = this._getPointAtLength(charEndLength > this.pathLength && charEndLength - this.pathLength <= kerningAdjustment ? this.pathLength : charEndLength, cursor);
        if (!charEndPoint) {
          return;
        }
        const width4 = Path.getLineLength(charStartPoint.x, charStartPoint.y, charEndPoint.x, charEndPoint.y);
        const rotation = Math.atan2(charEndPoint.y - charStartPoint.y, charEndPoint.x - charStartPoint.x);
        this.glyphInfo.push({
          text: charArr[i2],
          rotation,
          p0: charStartPoint,
          p1: charEndPoint,
          width: width4
        });
        offsetToGlyph += glyphWidth;
      }
    }
    getSelfRect() {
      if (!this.glyphInfo.length) {
        return {
          x: 0,
          y: 0,
          width: 0,
          height: 0
        };
      }
      const points = [];
      this.glyphInfo.forEach(function(info3) {
        points.push(info3.p0.x);
        points.push(info3.p0.y);
        points.push(info3.p1.x);
        points.push(info3.p1.y);
      });
      const rect = Util._getPointsRect(points);
      const fontSize = this.fontSize();
      return {
        x: rect.x - fontSize / 2,
        y: rect.y - fontSize / 2,
        width: rect.width + fontSize,
        height: rect.height + fontSize
      };
    }
    // Like Text: a glyph stroke is drawn with the text, so it always scales.
    getStrokeScaleEnabled() {
      return true;
    }
    _getSelfRectForDrawing() {
      const rect = this.getSelfRect(), pad = this.fontSize();
      return {
        x: rect.x - pad,
        y: rect.y - pad,
        width: rect.width + pad * 2,
        height: rect.height + pad * 2
      };
    }
  };
  TextPath.prototype._fillFunc = _fillFunc3;
  TextPath.prototype._strokeFunc = _strokeFunc3;
  TextPath.prototype._fillFuncHit = _fillFunc3;
  TextPath.prototype._strokeFuncHit = _strokeFunc3;
  TextPath.prototype.className = "TextPath";
  TextPath.prototype._attrsAffectingSize = [
    "text",
    "fontSize",
    "data",
    "align",
    "letterSpacing",
    "kerningFunc",
    "fontFamily",
    "fontStyle",
    "fontVariant",
    "direction"
  ];
  _registerNode(TextPath, true);
  TextPath.prototype.on("dataChange.konva", function() {
    this._readDataAttribute();
    this._setTextData();
  });
  TextPath.prototype.on(TextPath.prototype._attrsAffectingSize.filter((attr) => attr !== "data").map((attr) => attr + "Change.konva").join(" "), function() {
    this._setTextData();
  });
  Factory.addGetterSetter(TextPath, "data");
  Factory.addGetterSetter(TextPath, "fontFamily", "Arial");
  Factory.addGetterSetter(TextPath, "fontSize", 12, getNumberValidator());
  Factory.addGetterSetter(TextPath, "fontStyle", NORMAL2);
  Factory.addGetterSetter(TextPath, "align", "left");
  Factory.addGetterSetter(TextPath, "letterSpacing", 0, getNumberValidator());
  Factory.addGetterSetter(TextPath, "textBaseline", "middle");
  Factory.addGetterSetter(TextPath, "fontVariant", NORMAL2);
  Factory.addGetterSetter(TextPath, "text", EMPTY_STRING2);
  Factory.addGetterSetter(TextPath, "textDecoration", "");
  Factory.addGetterSetter(TextPath, "kerningFunc", void 0);
  Factory.addGetterSetter(TextPath, "direction", "inherit");

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/shapes/Transformer.js
  var EVENTS_NAME = "tr-konva";
  var ATTR_CHANGE_LIST3 = [
    "resizeEnabledChange",
    "rotateAnchorOffsetChange",
    "rotateAnchorAngleChange",
    "rotateEnabledChange",
    "rotateModeChange",
    "enabledAnchorsChange",
    "anchorSizeChange",
    "borderEnabledChange",
    "shouldOverdrawWholeAreaChange",
    "borderStrokeChange",
    "borderStrokeWidthChange",
    "borderDashChange",
    "anchorStrokeChange",
    "anchorStrokeWidthChange",
    "anchorFillChange",
    "anchorCornerRadiusChange",
    "ignoreStrokeChange",
    "anchorStyleFuncChange",
    "paddingChange"
  ].map((e) => e + `.${EVENTS_NAME}`).join(" ");
  var NODES_RECT = "nodesRect";
  var TRANSFORM_CHANGE_STR2 = [
    "widthChange",
    "heightChange",
    "scaleXChange",
    "scaleYChange",
    "skewXChange",
    "skewYChange",
    "rotationChange",
    "offsetXChange",
    "offsetYChange",
    "transformsEnabledChange",
    "strokeWidthChange",
    "strokeChange",
    "selfRectFuncChange",
    "strokeLinearGradientColorStopsChange",
    "strokeScaleEnabledChange",
    "strokeEnabledChange",
    "draggableChange"
  ];
  var ANGLES = {
    "top-left": -45,
    "top-center": 0,
    "top-right": 45,
    "middle-right": -90,
    "middle-left": 90,
    "bottom-left": -135,
    "bottom-center": 180,
    "bottom-right": 135
  };
  var TOUCH_DEVICE = "ontouchstart" in Konva2._global;
  var ROTATE_ZONE_NAMES = [
    "rotater-top-left",
    "rotater-top-right",
    "rotater-bottom-left",
    "rotater-bottom-right"
  ];
  function isRotateAnchor(anchorName) {
    return anchorName.startsWith("rotater");
  }
  var SHIFT_ROTATION_STEP = Math.PI / 12;
  function getRotateZoneCursor(deg, fallback) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24"><g transform="rotate(${deg} 12 12)" stroke-linejoin="round"><path d="M5 8 A11 11 0 0 1 16 19" fill="none" stroke="white" stroke-width="4"/><path d="M2 8 L6 4.5 L6 11.5 Z M16 22 L12.5 18 L19.5 18 Z" fill="black" stroke="white"/><path d="M5 8 A11 11 0 0 1 16 19" fill="none" stroke="black" stroke-width="1.5"/></g></svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}") 12 12, ${fallback}`;
  }
  function getCursor(anchorName, rad, rotateCursor) {
    if (anchorName === "rotater") {
      return rotateCursor;
    }
    if (isRotateAnchor(anchorName)) {
      const corner = anchorName.slice("rotater-".length);
      const deg = Math.round(Util.radToDeg(rad) + ANGLES[corner] - 45);
      return getRotateZoneCursor(deg, rotateCursor);
    }
    rad += Util.degToRad(ANGLES[anchorName] || 0);
    const angle = (Util.radToDeg(rad) % 360 + 360) % 360;
    if (Util._inRange(angle, 315 + 22.5, 360) || Util._inRange(angle, 0, 22.5)) {
      return "ns-resize";
    } else if (Util._inRange(angle, 45 - 22.5, 45 + 22.5)) {
      return "nesw-resize";
    } else if (Util._inRange(angle, 90 - 22.5, 90 + 22.5)) {
      return "ew-resize";
    } else if (Util._inRange(angle, 135 - 22.5, 135 + 22.5)) {
      return "nwse-resize";
    } else if (Util._inRange(angle, 180 - 22.5, 180 + 22.5)) {
      return "ns-resize";
    } else if (Util._inRange(angle, 225 - 22.5, 225 + 22.5)) {
      return "nesw-resize";
    } else if (Util._inRange(angle, 270 - 22.5, 270 + 22.5)) {
      return "ew-resize";
    } else if (Util._inRange(angle, 315 - 22.5, 315 + 22.5)) {
      return "nwse-resize";
    } else {
      Util.error("Transformer has unknown angle for cursor detection: " + angle);
      return "pointer";
    }
  }
  var ANCHORS_NAMES = [
    "top-left",
    "top-center",
    "top-right",
    "middle-right",
    "middle-left",
    "bottom-left",
    "bottom-center",
    "bottom-right"
  ];
  var MAX_SAFE_INTEGER = 1e8;
  function getCenter(shape) {
    return {
      x: shape.x + shape.width / 2 * Math.cos(shape.rotation) + shape.height / 2 * Math.sin(-shape.rotation),
      y: shape.y + shape.height / 2 * Math.cos(shape.rotation) + shape.width / 2 * Math.sin(shape.rotation)
    };
  }
  function rotateAroundPoint(shape, angleRad, point) {
    const x = point.x + (shape.x - point.x) * Math.cos(angleRad) - (shape.y - point.y) * Math.sin(angleRad);
    const y = point.y + (shape.x - point.x) * Math.sin(angleRad) + (shape.y - point.y) * Math.cos(angleRad);
    return {
      ...shape,
      rotation: shape.rotation + angleRad,
      x,
      y
    };
  }
  function rotateAroundCenter(shape, deltaRad) {
    const center4 = getCenter(shape);
    return rotateAroundPoint(shape, deltaRad, center4);
  }
  function getSnap(snaps, newRotationRad, tol) {
    let snapped = newRotationRad;
    let nearest = tol;
    for (let i2 = 0; i2 < snaps.length; i2++) {
      const angle = Konva2.getAngle(snaps[i2]);
      const absDiff = Math.abs(angle - newRotationRad) % (Math.PI * 2);
      const dif = Math.min(absDiff, Math.PI * 2 - absDiff);
      if (dif < nearest) {
        nearest = dif;
        snapped = angle;
      }
    }
    return snapped;
  }
  function getRotaterLine(tr, width3, height3) {
    const rad = Util.degToRad(tr.rotateAnchorAngle());
    const dirX = Math.sin(rad);
    const dirY = -Math.cos(rad);
    const cx = width3 / 2;
    const cy = height3 / 2;
    let t = Infinity;
    if (dirY < 0) {
      t = Math.min(t, -cy / dirY);
    } else if (dirY > 0) {
      t = Math.min(t, (height3 - cy) / dirY);
    }
    if (dirX < 0) {
      t = Math.min(t, -cx / dirX);
    } else if (dirX > 0) {
      t = Math.min(t, (width3 - cx) / dirX);
    }
    const edgeX = cx + dirX * t;
    const edgeY = cy + dirY * t;
    const offset = tr.rotateAnchorOffset() + tr.padding();
    return {
      edgeX,
      edgeY,
      endX: edgeX + dirX * offset,
      endY: edgeY + dirY * offset
    };
  }
  var activeTransformers = /* @__PURE__ */ new Set();
  var Transformer = class extends Group {
    // the hit graph of a layer is not drawn while a transformer on it, or of
    // a node on it, is transforming (see Layer.shouldDrawHit)
    static _isLayerTransforming(layer) {
      for (const tr of activeTransformers) {
        if (tr.getLayer() === layer || tr._nodes.some((node) => node.getLayer() === layer)) {
          return true;
        }
      }
      return false;
    }
    constructor(config2) {
      super(config2);
      this._movingAnchorName = null;
      this._anchors = {};
      this._transforming = false;
      this._fitting = false;
      this._transformWindow = null;
      this._elementsCreated = false;
      this._updatePending = false;
      this._createElements();
      this._handleMouseMove = this._handleMouseMove.bind(this);
      this._handleMouseUp = this._handleMouseUp.bind(this);
      this.update = this.update.bind(this);
      this._syncUpdate = this._syncUpdate.bind(this);
      this.on(ATTR_CHANGE_LIST3, (event) => {
        if (event.type === "ignoreStrokeChange")
          this._resetTransformCache();
        this.update();
      });
      this.on(`rotationChange.${EVENTS_NAME}`, () => this._clearCache(NODES_RECT));
      if (this.getNode()) {
        this.update();
      }
    }
    /**
     * alias to `tr.nodes([shape])`/ This method is deprecated and will be removed soon.
     * @method
     * @name Konva.Transformer#attachTo
     * @returns {Konva.Transformer}
     * @example
     * transformer.attachTo(shape);
     */
    attachTo(node) {
      this.setNode(node);
      return this;
    }
    setNode(node) {
      Util.warn("tr.setNode(shape), tr.node(shape) and tr.attachTo(shape) methods are deprecated. Please use tr.nodes(nodesArray) instead.");
      return this.setNodes([node]);
    }
    getNode() {
      return this._nodes && this._nodes[0];
    }
    _getEventNamespace() {
      return EVENTS_NAME + this._id;
    }
    setNodes(nodes = []) {
      if (this._nodes && this._nodes.length) {
        this.detach();
      }
      const selected3 = new Set(nodes);
      for (const node of selected3) {
        if (node.isAncestorOf(this)) {
          Util.error("Konva.Transformer cannot be an a child of the node you are trying to attach");
          selected3.delete(node);
        }
      }
      const filteredNodes = Array.from(selected3).filter((node) => {
        for (let parent = node.getParent(); parent; parent = parent.getParent()) {
          if (selected3.has(parent))
            return false;
        }
        return true;
      });
      this._nodes = nodes = filteredNodes;
      this._resetRotation();
      this._nodes.forEach((node) => {
        const onChange = () => {
          var _a2;
          if (this._fitting) {
            (_a2 = this._nodeRectCache) === null || _a2 === void 0 ? void 0 : _a2.delete(node);
            return;
          }
          if (this.nodes().length === 1 && this.useSingleNodeRotation()) {
            this.rotation(this.nodes()[0].getAbsoluteRotation());
          }
          this._resetTransformCache(node);
          if (!this.isDragging()) {
            this._scheduleUpdate();
          }
        };
        if (node._attrsAffectingSize.length) {
          const additionalEvents = node._attrsAffectingSize.map((prop) => prop + "Change." + this._getEventNamespace()).join(" ");
          node.on(additionalEvents, onChange);
        }
        node.on(TRANSFORM_CHANGE_STR2.map((e) => e + `.${this._getEventNamespace()}`).join(" "), onChange);
        node.on(`absoluteTransformChange.${this._getEventNamespace()}`, onChange);
        if (node instanceof Container)
          node._addSubtreeObserver(this);
        node.on(`destroy.${this._getEventNamespace()}`, () => {
          this._removeNode(node);
        });
        this._proxyDrag(node);
      });
      this._resetTransformCache();
      if (this._elementsCreated) {
        this.update();
      }
      return this;
    }
    _proxyDrag(node) {
      let lastPos;
      node.on(`dragstart.${this._getEventNamespace()}`, (e) => {
        lastPos = node.getAbsolutePosition();
        if (!this.isDragging() && node !== this._back) {
          this.startDrag(e, false);
        }
      });
      node.on(`dragmove.${this._getEventNamespace()}`, (e) => {
        if (!lastPos) {
          return;
        }
        const abs = node.getAbsolutePosition();
        const dx = abs.x - lastPos.x;
        const dy = abs.y - lastPos.y;
        this.nodes().forEach((otherNode) => {
          if (otherNode === node) {
            return;
          }
          if (otherNode.isDragging()) {
            return;
          }
          const otherAbs = otherNode.getAbsolutePosition();
          otherNode.setAbsolutePosition({
            x: otherAbs.x + dx,
            y: otherAbs.y + dy
          });
          otherNode.startDrag(e);
        });
        lastPos = null;
      });
    }
    _detachNode(node) {
      node.off("." + this._getEventNamespace());
      node._removeSubtreeObserver(this);
    }
    _resetRotation() {
      const single = this._nodes.length === 1 && this.useSingleNodeRotation();
      this.rotation(single ? this._nodes[0].getAbsoluteRotation() : 0);
    }
    // Drops one destroyed node. Re-attaching the survivors instead costs
    // O(N) listener rebinds per destroyed node, O(N^2) for a deleted selection.
    _removeNode(node) {
      this._detachNode(node);
      this._nodes = this._nodes.filter((n) => n !== node);
      this._resetRotation();
      this._resetTransformCache(node);
      this._scheduleUpdate();
    }
    getNodes() {
      return this._nodes || [];
    }
    /**
     * return the name of current active anchor
     * @method
     * @name Konva.Transformer#getActiveAnchor
     * @returns {String | Null}
     * @example
     * transformer.getActiveAnchor();
     */
    getActiveAnchor() {
      return this._movingAnchorName;
    }
    /**
     * detach transformer from an attached node
     * @method
     * @name Konva.Transformer#detach
     * @returns {Konva.Transformer}
     * @example
     * transformer.detach();
     */
    detach() {
      var _a2, _b;
      (_a2 = this._nodes) === null || _a2 === void 0 ? void 0 : _a2.forEach((node) => this._detachNode(node));
      this._nodes = [];
      this._updatePending = false;
      this._resetTransformCache();
      (_b = this.getLayer()) === null || _b === void 0 ? void 0 : _b.batchDraw();
    }
    /**
     * bind events to the Transformer. You can use events: `transform`, `transformstart`, `transformend`, `dragstart`, `dragmove`, `dragend`
     * @method
     * @name Konva.Transformer#on
     * @param {String} evtStr e.g. 'transform'
     * @param {Function} handler The handler function. The first argument of that function is event object. Event object has `target` as main target of the event, `currentTarget` as current node listener and `evt` as native browser event.
     * @returns {Konva.Transformer}
     * @example
     * // add click listener
     * tr.on('transformstart', function() {
     *   console.log('transform started');
     * });
     */
    _resetTransformCache(changedNode) {
      var _a2, _b;
      if (changedNode)
        (_a2 = this._nodeRectCache) === null || _a2 === void 0 ? void 0 : _a2.delete(changedNode);
      else
        (_b = this._nodeRectCache) === null || _b === void 0 ? void 0 : _b.clear();
      this._clearCache(NODES_RECT);
      this._clearCache("transform");
      this._clearSelfAndDescendantCache("absoluteTransform");
    }
    // Called for every change below an attached container. A burst of child
    // changes only drops cached values here. The new bounds are measured once,
    // before the next frame, or earlier if a draw or transform step comes first
    // (_syncUpdate).
    _onSubtreeChange(node) {
      var _a2, _b;
      if (this._fitting)
        return;
      const measured = !this._updatePending || !!this._cache[NODES_RECT];
      if (measured)
        this._resetTransformCache(node);
      if (Node._updateBatchDepth > 0) {
        this._scheduleUpdate();
        return;
      }
      if (!this._updatePending) {
        this._updatePending = true;
        Util.requestAnimFrame(this._syncUpdate, (_a2 = this.getStage()) === null || _a2 === void 0 ? void 0 : _a2._getOwnerWindow());
        (_b = this.getLayer()) === null || _b === void 0 ? void 0 : _b.batchDraw();
      }
    }
    // Runs a deferred update before anything draws or measures the anchors.
    _syncUpdate() {
      if (this._updatePending && !this._fitting && !this.isDragging()) {
        this._update();
      }
    }
    drawScene(can, top2) {
      this._syncUpdate();
      return super.drawScene(can, top2);
    }
    drawHit(can, top2) {
      this._syncUpdate();
      return super.drawHit(can, top2);
    }
    _getNodeRect() {
      return this._getCache(NODES_RECT, this.__getNodeRect);
    }
    __getNodeRect() {
      var _a2;
      const node = this.getNode();
      if (!node) {
        return {
          x: -MAX_SAFE_INTEGER,
          y: -MAX_SAFE_INTEGER,
          width: 0,
          height: 0,
          rotation: 0
        };
      }
      const rotation = Konva2.getAngle(this.rotation());
      const ignoreStroke = this.ignoreStroke();
      const tr = new Transform();
      tr.rotate(-rotation);
      const cache = this._nodeRectCache || (this._nodeRectCache = /* @__PURE__ */ new Map());
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      for (const node2 of this.nodes()) {
        const cacheable = node2 instanceof Shape && node2.getSelfRect === Shape.prototype.getSelfRect && !node2.attrs.selfRectFunc && !node2._hasCachedAncestor();
        const width3 = cacheable ? node2.width() : 0;
        const height3 = cacheable ? node2.height() : 0;
        if (cacheable)
          (_a2 = node2._attrsVersion) !== null && _a2 !== void 0 ? _a2 : node2._attrsVersion = 0;
        let bounds = cacheable ? cache.get(node2) : void 0;
        if (!bounds || bounds.rotation !== rotation || bounds.ignoreStroke !== ignoreStroke || bounds.version !== node2._attrsVersion || bounds.width !== width3 || bounds.height !== height3) {
          let trans = node2.getAbsoluteTransform();
          const [a, b, c2, d2] = trans.getMatrix();
          const collapsed = a * d2 - b * c2 === 0;
          const box = node2.getClientRect({
            skipTransform: !collapsed,
            skipShadow: true,
            skipStroke: ignoreStroke
          });
          const points = [
            { x: box.x, y: box.y },
            { x: box.x + box.width, y: box.y },
            { x: box.x + box.width, y: box.y + box.height },
            { x: box.x, y: box.y + box.height }
          ];
          if (collapsed)
            trans = new Transform();
          bounds = {
            rotation,
            ignoreStroke,
            width: width3,
            height: height3,
            version: node2._attrsVersion || 0,
            minX: Infinity,
            minY: Infinity,
            maxX: -Infinity,
            maxY: -Infinity
          };
          for (const point of points) {
            const projected = tr.point(trans.point(point));
            bounds.minX = Math.min(bounds.minX, projected.x);
            bounds.minY = Math.min(bounds.minY, projected.y);
            bounds.maxX = Math.max(bounds.maxX, projected.x);
            bounds.maxY = Math.max(bounds.maxY, projected.y);
          }
          if (cacheable)
            cache.set(node2, bounds);
        }
        minX = Math.min(minX, bounds.minX);
        minY = Math.min(minY, bounds.minY);
        maxX = Math.max(maxX, bounds.maxX);
        maxY = Math.max(maxY, bounds.maxY);
      }
      tr.invert();
      const p = tr.point({ x: minX, y: minY });
      return {
        x: p.x,
        y: p.y,
        width: maxX - minX,
        height: maxY - minY,
        rotation: Konva2.getAngle(this.rotation())
      };
    }
    getX() {
      return this._getNodeRect().x;
    }
    getY() {
      return this._getNodeRect().y;
    }
    getWidth() {
      return this._getNodeRect().width;
    }
    getHeight() {
      return this._getNodeRect().height;
    }
    _createElements() {
      this._createBack();
      ROTATE_ZONE_NAMES.forEach((name) => {
        this._createAnchor(name, "_rotate-zone").setAttrs({
          fill: "transparent",
          strokeEnabled: false,
          visible: false
        });
      });
      ANCHORS_NAMES.forEach((name) => {
        this._createAnchor(name);
      });
      this._createAnchor("rotater");
      this._elementsCreated = true;
    }
    _createAnchor(name, className = "_anchor") {
      const anchor = new Rect({
        stroke: "rgb(0, 161, 255)",
        fill: "white",
        strokeWidth: 1,
        name: name + " " + className,
        dragDistance: 0,
        // make it draggable,
        // so activating the anchor will not start drag&drop of any parent
        draggable: true,
        hitStrokeWidth: TOUCH_DEVICE ? 10 : "auto"
      });
      this._anchors[name] = anchor;
      const self2 = this;
      anchor.on("mousedown touchstart", function(e) {
        self2._handleMouseDown(e);
      });
      anchor.on("dragstart", (e) => {
        anchor.stopDrag();
        e.cancelBubble = true;
      });
      anchor.on("dragend", (e) => {
        e.cancelBubble = true;
      });
      anchor.on("mouseenter", () => {
        if (this.isTransforming())
          return;
        this._setAnchorCursor(name);
        this._cursorChange = true;
      });
      anchor.on("mouseout", () => {
        this._cursorChange = false;
        if (this.isTransforming())
          return;
        anchor.getStage().content && (anchor.getStage().content.style.cursor = "");
      });
      this.add(anchor);
      return anchor;
    }
    _setAnchorCursor(name, rad = Konva2.getAngle(this.rotation())) {
      var _a2;
      const content = (_a2 = this.getStage()) === null || _a2 === void 0 ? void 0 : _a2.content;
      if (content) {
        content.style.cursor = getCursor(name, rad, this.rotateAnchorCursor());
      }
    }
    _createBack() {
      const back2 = new Shape({
        name: "back",
        width: 0,
        height: 0,
        sceneFunc(ctx, shape) {
          const tr = shape.getParent();
          if (!tr.borderEnabled())
            return;
          const padding = tr.padding();
          const width3 = shape.width();
          const height3 = shape.height();
          ctx.beginPath();
          ctx.rect(-padding, -padding, width3 + padding * 2, height3 + padding * 2);
          if (tr.rotateEnabled() && tr.rotateLineVisible() && tr.rotateMode() !== "corners") {
            const line = getRotaterLine(tr, width3, height3);
            ctx.moveTo(line.edgeX, line.edgeY);
            ctx.lineTo(line.endX, line.endY);
          }
          ctx.fillStrokeShape(shape);
        },
        hitFunc: (ctx, shape) => {
          if (!this.shouldOverdrawWholeArea()) {
            return;
          }
          const padding = this.padding();
          ctx.beginPath();
          ctx.rect(-padding, -padding, shape.width() + padding * 2, shape.height() + padding * 2);
          ctx.fillStrokeShape(shape);
        }
      });
      this._back = back2;
      this.add(back2);
      this._proxyDrag(back2);
      back2.on("dragstart", (e) => {
        e.cancelBubble = true;
      });
      back2.on("dragmove", (e) => {
        e.cancelBubble = true;
      });
      back2.on("dragend", (e) => {
        e.cancelBubble = true;
      });
      this.on("dragmove", (e) => {
        this.update();
      });
    }
    _handleMouseDown(e) {
      var _a2, _b;
      if (e.evt.button !== void 0 && !Konva2.dragButtons.includes(e.evt.button))
        return;
      if (this._transforming) {
        return;
      }
      this._movingAnchorName = e.target.name().split(" ")[0];
      const attrs = this._getNodeRect();
      const width3 = attrs.width;
      const height3 = attrs.height;
      const hypotenuse = Math.sqrt(Math.pow(width3, 2) + Math.pow(height3, 2));
      this.sin = Math.abs(height3 / hypotenuse);
      this.cos = Math.abs(width3 / hypotenuse);
      const win = (_a2 = this.getStage()) === null || _a2 === void 0 ? void 0 : _a2._getOwnerWindow();
      this._transformWindow = win || null;
      if (win) {
        win.addEventListener("mousemove", this._handleMouseMove);
        win.addEventListener("touchmove", this._handleMouseMove);
        win.addEventListener("mouseup", this._handleMouseUp, true);
        win.addEventListener("touchend", this._handleMouseUp, true);
        win.addEventListener("touchcancel", this._handleMouseUp, true);
      }
      this._transforming = true;
      this._pointerId = (_b = e.pointerId) !== null && _b !== void 0 ? _b : Util._getFirstPointerId(e.evt);
      const ap = e.target.getAbsolutePosition();
      const pos = e.target.getStage()._getPointerById(this._pointerId);
      this._anchorDragOffset = {
        x: pos.x - ap.x,
        y: pos.y - ap.y
      };
      if (isRotateAnchor(this._movingAnchorName)) {
        const center4 = getCenter(attrs);
        this._rotateStart = {
          pointerAngle: Math.atan2(pos.y - center4.y, pos.x - center4.x),
          rotation: attrs.rotation
        };
      }
      activeTransformers.add(this);
      this._fire("transformstart", { evt: e.evt, target: this.getNode() });
      this._nodes.forEach((target) => {
        target._fire("transformstart", { evt: e.evt, target });
      });
    }
    _handleMouseMove(e) {
      var _a2;
      (_a2 = this.getStage()) === null || _a2 === void 0 ? void 0 : _a2._batchEvents(() => this._moveTransform(e));
    }
    _moveTransform(e) {
      this._syncUpdate();
      let x, y, newHypotenuse;
      const anchorNode = this._anchors[this._movingAnchorName];
      const stage2 = anchorNode.getStage();
      stage2.setPointersPositions(e);
      const pp = stage2._getPointerById(this._pointerId);
      if (!pp) {
        return;
      }
      let newNodePos = {
        x: pp.x - this._anchorDragOffset.x,
        y: pp.y - this._anchorDragOffset.y
      };
      const oldAbs = anchorNode.getAbsolutePosition();
      if (this.anchorDragBoundFunc()) {
        newNodePos = this.anchorDragBoundFunc()(oldAbs, newNodePos, e);
      }
      anchorNode.setAbsolutePosition(newNodePos);
      const newAbs = anchorNode.getAbsolutePosition();
      if (oldAbs.x === newAbs.x && oldAbs.y === newAbs.y) {
        return;
      }
      if (isRotateAnchor(this._movingAnchorName)) {
        const attrs = this._getNodeRect();
        const center4 = getCenter(attrs);
        const start = this._rotateStart;
        const point = {
          x: newAbs.x + this._anchorDragOffset.x,
          y: newAbs.y + this._anchorDragOffset.y
        };
        const pointerAngle = Math.atan2(point.y - center4.y, point.x - center4.x);
        const newRotation = start.rotation + pointerAngle - start.pointerAngle;
        let snappedRot;
        if (e.shiftKey && this.shiftBehavior() !== "none") {
          snappedRot = Math.round(newRotation / SHIFT_ROTATION_STEP) * SHIFT_ROTATION_STEP;
        } else {
          const tol = Konva2.getAngle(this.rotationSnapTolerance());
          snappedRot = getSnap(this.rotationSnaps(), newRotation, tol);
        }
        if (this._movingAnchorName !== "rotater") {
          this._setAnchorCursor(this._movingAnchorName, snappedRot);
        }
        const diff = snappedRot - attrs.rotation;
        const shape = rotateAroundCenter(attrs, diff);
        this._fitNodesInto(shape, e);
        return;
      }
      const shiftBehavior = this.shiftBehavior();
      let keepProportion;
      if (shiftBehavior === "inverted") {
        keepProportion = this.keepRatio() && !e.shiftKey;
      } else if (shiftBehavior === "none") {
        keepProportion = this.keepRatio();
      } else {
        keepProportion = this.keepRatio() || e.shiftKey;
      }
      let centeredScaling = this.centeredScaling() || e.altKey;
      let anchorProjected = false;
      if (this._movingAnchorName === "top-left") {
        if (keepProportion) {
          anchorProjected = true;
          const comparePoint = centeredScaling ? {
            x: this.width() / 2,
            y: this.height() / 2
          } : {
            x: this._anchors["bottom-right"].x(),
            y: this._anchors["bottom-right"].y()
          };
          newHypotenuse = Math.sqrt(Math.pow(comparePoint.x - anchorNode.x(), 2) + Math.pow(comparePoint.y - anchorNode.y(), 2));
          const reverseX = this._anchors["top-left"].x() > comparePoint.x ? -1 : 1;
          const reverseY = this._anchors["top-left"].y() > comparePoint.y ? -1 : 1;
          x = newHypotenuse * this.cos * reverseX;
          y = newHypotenuse * this.sin * reverseY;
          this._anchors["top-left"].x(comparePoint.x - x);
          this._anchors["top-left"].y(comparePoint.y - y);
        }
      } else if (this._movingAnchorName === "top-center") {
        this._anchors["top-left"].y(anchorNode.y());
      } else if (this._movingAnchorName === "top-right") {
        if (keepProportion) {
          anchorProjected = true;
          const comparePoint = centeredScaling ? {
            x: this.width() / 2,
            y: this.height() / 2
          } : {
            x: this._anchors["bottom-left"].x(),
            y: this._anchors["bottom-left"].y()
          };
          newHypotenuse = Math.sqrt(Math.pow(anchorNode.x() - comparePoint.x, 2) + Math.pow(comparePoint.y - anchorNode.y(), 2));
          const reverseX = this._anchors["top-right"].x() < comparePoint.x ? -1 : 1;
          const reverseY = this._anchors["top-right"].y() > comparePoint.y ? -1 : 1;
          x = newHypotenuse * this.cos * reverseX;
          y = newHypotenuse * this.sin * reverseY;
          this._anchors["top-right"].x(comparePoint.x + x);
          this._anchors["top-right"].y(comparePoint.y - y);
        }
        var pos = anchorNode.position();
        this._anchors["top-left"].y(pos.y);
        this._anchors["bottom-right"].x(pos.x);
      } else if (this._movingAnchorName === "middle-left") {
        this._anchors["top-left"].x(anchorNode.x());
      } else if (this._movingAnchorName === "middle-right") {
        this._anchors["bottom-right"].x(anchorNode.x());
      } else if (this._movingAnchorName === "bottom-left") {
        if (keepProportion) {
          anchorProjected = true;
          const comparePoint = centeredScaling ? {
            x: this.width() / 2,
            y: this.height() / 2
          } : {
            x: this._anchors["top-right"].x(),
            y: this._anchors["top-right"].y()
          };
          newHypotenuse = Math.sqrt(Math.pow(comparePoint.x - anchorNode.x(), 2) + Math.pow(anchorNode.y() - comparePoint.y, 2));
          const reverseX = comparePoint.x < anchorNode.x() ? -1 : 1;
          const reverseY = anchorNode.y() < comparePoint.y ? -1 : 1;
          x = newHypotenuse * this.cos * reverseX;
          y = newHypotenuse * this.sin * reverseY;
          anchorNode.x(comparePoint.x - x);
          anchorNode.y(comparePoint.y + y);
        }
        pos = anchorNode.position();
        this._anchors["top-left"].x(pos.x);
        this._anchors["bottom-right"].y(pos.y);
      } else if (this._movingAnchorName === "bottom-center") {
        this._anchors["bottom-right"].y(anchorNode.y());
      } else if (this._movingAnchorName === "bottom-right") {
        if (keepProportion) {
          anchorProjected = true;
          const comparePoint = centeredScaling ? {
            x: this.width() / 2,
            y: this.height() / 2
          } : {
            x: this._anchors["top-left"].x(),
            y: this._anchors["top-left"].y()
          };
          newHypotenuse = Math.sqrt(Math.pow(anchorNode.x() - comparePoint.x, 2) + Math.pow(anchorNode.y() - comparePoint.y, 2));
          const reverseX = this._anchors["bottom-right"].x() < comparePoint.x ? -1 : 1;
          const reverseY = this._anchors["bottom-right"].y() < comparePoint.y ? -1 : 1;
          x = newHypotenuse * this.cos * reverseX;
          y = newHypotenuse * this.sin * reverseY;
          this._anchors["bottom-right"].x(comparePoint.x + x);
          this._anchors["bottom-right"].y(comparePoint.y + y);
        }
      } else {
        console.error(new Error("Wrong position argument of selection resizer: " + this._movingAnchorName));
      }
      centeredScaling = this.centeredScaling() || e.altKey;
      if (centeredScaling) {
        const topLeft = this._anchors["top-left"];
        const bottomRight = this._anchors["bottom-right"];
        const topOffsetX = topLeft.x();
        const topOffsetY = topLeft.y();
        const bottomOffsetX = this.getWidth() - bottomRight.x();
        const bottomOffsetY = this.getHeight() - bottomRight.y();
        bottomRight.move({
          x: -topOffsetX,
          y: -topOffsetY
        });
        topLeft.move({
          x: bottomOffsetX,
          y: bottomOffsetY
        });
      }
      const absPos = this._anchors["top-left"].getAbsolutePosition();
      x = absPos.x;
      y = absPos.y;
      const width3 = this._anchors["bottom-right"].x() - this._anchors["top-left"].x();
      const height3 = this._anchors["bottom-right"].y() - this._anchors["top-left"].y();
      this._fitNodesInto({
        x,
        y,
        width: width3,
        height: height3,
        rotation: Konva2.getAngle(this.rotation())
      }, e, anchorProjected);
    }
    _handleMouseUp(e) {
      const stage2 = this.getStage();
      if (stage2) {
        stage2.setPointersPositions(e);
        if (!stage2._changedPointerPositions.some((p) => p.id === this._pointerId)) {
          return;
        }
      }
      if (stage2)
        stage2._batchEvents(() => this._removeEvents(e));
      else
        this._removeEvents(e);
    }
    // the transformer positions itself in absolute coordinates (see
    // _getNodeRect), whatever the transforms of its ancestors are
    getAbsoluteTransform(top2) {
      const at = this.getTransform();
      return top2 ? top2.getAbsoluteTransform().copy().invert().multiply(at) : at;
    }
    _removeEvents(e) {
      var _a2, _b;
      if (this._transforming) {
        this._transforming = false;
        const content = (_a2 = this.getStage()) === null || _a2 === void 0 ? void 0 : _a2.content;
        if (content && !this._cursorChange)
          content.style.cursor = "";
        const win = this._transformWindow;
        this._transformWindow = null;
        if (win) {
          win.removeEventListener("mousemove", this._handleMouseMove);
          win.removeEventListener("touchmove", this._handleMouseMove);
          win.removeEventListener("mouseup", this._handleMouseUp, true);
          win.removeEventListener("touchend", this._handleMouseUp, true);
          win.removeEventListener("touchcancel", this._handleMouseUp, true);
        }
        const node = this.getNode();
        activeTransformers.delete(this);
        this._fire("transformend", { evt: e, target: node });
        (_b = this.getLayer()) === null || _b === void 0 ? void 0 : _b.batchDraw();
        if (node) {
          this._nodes.forEach((target) => {
            var _a3;
            target._fire("transformend", { evt: e, target });
            (_a3 = target.getLayer()) === null || _a3 === void 0 ? void 0 : _a3.batchDraw();
          });
        }
        this._movingAnchorName = null;
      }
    }
    _fitNodesInto(newAttrs, evt, anchorProjected = false) {
      this._fitting = true;
      try {
        return this._doFitNodesInto(newAttrs, evt, anchorProjected);
      } finally {
        this._fitting = false;
      }
    }
    _doFitNodesInto(newAttrs, evt, anchorProjected = false) {
      const oldAttrs = this._getNodeRect();
      const minSize = 1;
      if (!oldAttrs.width || !oldAttrs.height || Util._inRange(newAttrs.width, -this.padding() * 2 - minSize, minSize) || Util._inRange(newAttrs.height, -this.padding() * 2 - minSize, minSize)) {
        this.update();
        return;
      }
      const t = new Transform();
      t.rotate(Konva2.getAngle(this.rotation()));
      const flipPadding = anchorProjected ? 0 : this.padding() * 2;
      let widthFlip = null;
      let heightFlip = null;
      if (this._movingAnchorName && newAttrs.width < 0 && this._movingAnchorName.indexOf("left") >= 0) {
        const offset = t.point({
          x: -flipPadding,
          y: 0
        });
        newAttrs.x += offset.x;
        newAttrs.y += offset.y;
        newAttrs.width += flipPadding;
        widthFlip = { axis: "width", from: "left", to: "right", offset };
      } else if (this._movingAnchorName && newAttrs.width < 0 && this._movingAnchorName.indexOf("right") >= 0) {
        const offset = t.point({
          x: flipPadding,
          y: 0
        });
        newAttrs.width += flipPadding;
        widthFlip = { axis: "width", from: "right", to: "left", offset };
      }
      if (this._movingAnchorName && newAttrs.height < 0 && this._movingAnchorName.indexOf("top") >= 0) {
        const offset = t.point({
          x: 0,
          y: -flipPadding
        });
        newAttrs.x += offset.x;
        newAttrs.y += offset.y;
        newAttrs.height += flipPadding;
        heightFlip = { axis: "height", from: "top", to: "bottom", offset };
      } else if (this._movingAnchorName && newAttrs.height < 0 && this._movingAnchorName.indexOf("bottom") >= 0) {
        const offset = t.point({
          x: 0,
          y: flipPadding
        });
        newAttrs.height += flipPadding;
        heightFlip = { axis: "height", from: "bottom", to: "top", offset };
      }
      if (this.boundBoxFunc()) {
        const bounded = this.boundBoxFunc()(oldAttrs, newAttrs);
        if (bounded) {
          newAttrs = bounded;
        } else {
          Util.warn("boundBoxFunc returned falsy. You should return new bound rect from it!");
        }
      }
      for (const flip of [widthFlip, heightFlip]) {
        if (flip && newAttrs[flip.axis] < 0 && this._movingAnchorName) {
          this._movingAnchorName = this._movingAnchorName.replace(flip.from, flip.to);
          this._anchorDragOffset.x -= flip.offset.x;
          this._anchorDragOffset.y -= flip.offset.y;
        }
      }
      const baseSize = 1e7;
      const oldTr = new Transform();
      oldTr.translate(oldAttrs.x, oldAttrs.y);
      oldTr.rotate(oldAttrs.rotation);
      oldTr.scale(oldAttrs.width / baseSize, oldAttrs.height / baseSize);
      const newTr = new Transform();
      const newScaleX = newAttrs.width / baseSize;
      const newScaleY = newAttrs.height / baseSize;
      if (this.flipEnabled() === false) {
        newTr.translate(newAttrs.x, newAttrs.y);
        newTr.rotate(newAttrs.rotation);
        newTr.translate(newAttrs.width < 0 ? newAttrs.width : 0, newAttrs.height < 0 ? newAttrs.height : 0);
        newTr.scale(Math.abs(newScaleX), Math.abs(newScaleY));
      } else {
        newTr.translate(newAttrs.x, newAttrs.y);
        newTr.rotate(newAttrs.rotation);
        newTr.scale(newScaleX, newScaleY);
      }
      const delta = newTr.multiply(oldTr.invert());
      const layersToDraw = /* @__PURE__ */ new Set();
      this._nodes.forEach((node) => {
        if (!node.getStage()) {
          return;
        }
        const parentTransform = node.getParent().getAbsoluteTransform();
        const localTransform = node.getTransform().copy();
        localTransform.translate(node.offsetX(), node.offsetY());
        const newLocalTransform = new Transform();
        newLocalTransform.multiply(parentTransform.copy().invert()).multiply(delta).multiply(parentTransform).multiply(localTransform);
        const attrs = newLocalTransform.decompose();
        node.setAttrs(attrs);
        const layer = node.getLayer();
        if (layer) {
          layersToDraw.add(layer);
        }
      });
      this.rotation(Util._getRotation(newAttrs.rotation));
      this._nodes.forEach((node) => {
        this._fire("transform", { evt, target: node });
        node._fire("transform", { evt, target: node });
      });
      this._resetTransformCache();
      this.update();
      layersToDraw.add(this.getLayer());
      layersToDraw.forEach((layer) => layer && layer.batchDraw());
    }
    // deferred to the batch flush when one is open, else synchronous
    _scheduleUpdate() {
      this._updatePending = true;
      Node._runAfterUpdateBatch(this._syncUpdate);
    }
    /**
     * force update of Konva.Transformer.
     * The transformer follows attribute changes of attached nodes and, for an attached group, any change of its descendants.
     * Use it after a change that sets no attribute, for example a `Line` points array mutated in place
     * or a custom `getSelfRect()` that depends on outside state.
     * @method
     * @name Konva.Transformer#forceUpdate
     */
    forceUpdate() {
      this._resetTransformCache();
      this.update();
    }
    update() {
      this._lastNodeRect = void 0;
      this._update();
    }
    _update() {
      var _a2;
      this._updatePending = false;
      const attrs = this._getNodeRect();
      this._updateElements(attrs);
      const draggable = this.nodes().some((node) => node.draggable());
      if (this._back.draggable() !== draggable) {
        this._back.draggable(draggable);
      }
      const styleFunc = this.anchorStyleFunc();
      if (styleFunc) {
        Object.values(this._anchors).forEach((node) => node.hasName("_anchor") && styleFunc(node));
      }
      (_a2 = this.getLayer()) === null || _a2 === void 0 ? void 0 : _a2.batchDraw();
    }
    _updateElements(attrs) {
      const previous = this._lastNodeRect;
      if (previous && !this.anchorStyleFunc() && attrs.x === previous.x && attrs.y === previous.y && attrs.width === previous.width && attrs.height === previous.height && attrs.rotation === previous.rotation) {
        return;
      }
      this._lastNodeRect = { ...attrs };
      const width3 = attrs.width;
      const height3 = attrs.height;
      const enabledAnchors = this.enabledAnchors();
      const resizeEnabled = this.resizeEnabled();
      const padding = this.padding();
      const anchorSize = this.anchorSize();
      const anchors = Object.values(this._anchors).filter((node) => node.hasName("_anchor"));
      anchors.forEach((node) => {
        node.setAttrs({
          width: anchorSize,
          height: anchorSize,
          offsetX: anchorSize / 2,
          offsetY: anchorSize / 2,
          stroke: this.anchorStroke(),
          strokeWidth: this.anchorStrokeWidth(),
          fill: this.anchorFill(),
          cornerRadius: this.anchorCornerRadius()
        });
      });
      this._anchors["top-left"].setAttrs({
        x: 0,
        y: 0,
        offsetX: anchorSize / 2 + padding,
        offsetY: anchorSize / 2 + padding,
        visible: resizeEnabled && enabledAnchors.indexOf("top-left") >= 0
      });
      this._anchors["top-center"].setAttrs({
        x: width3 / 2,
        y: 0,
        offsetY: anchorSize / 2 + padding,
        visible: resizeEnabled && enabledAnchors.indexOf("top-center") >= 0
      });
      this._anchors["top-right"].setAttrs({
        x: width3,
        y: 0,
        offsetX: anchorSize / 2 - padding,
        offsetY: anchorSize / 2 + padding,
        visible: resizeEnabled && enabledAnchors.indexOf("top-right") >= 0
      });
      this._anchors["middle-left"].setAttrs({
        x: 0,
        y: height3 / 2,
        offsetX: anchorSize / 2 + padding,
        visible: resizeEnabled && enabledAnchors.indexOf("middle-left") >= 0
      });
      this._anchors["middle-right"].setAttrs({
        x: width3,
        y: height3 / 2,
        offsetX: anchorSize / 2 - padding,
        visible: resizeEnabled && enabledAnchors.indexOf("middle-right") >= 0
      });
      this._anchors["bottom-left"].setAttrs({
        x: 0,
        y: height3,
        offsetX: anchorSize / 2 + padding,
        offsetY: anchorSize / 2 - padding,
        visible: resizeEnabled && enabledAnchors.indexOf("bottom-left") >= 0
      });
      this._anchors["bottom-center"].setAttrs({
        x: width3 / 2,
        y: height3,
        offsetY: anchorSize / 2 - padding,
        visible: resizeEnabled && enabledAnchors.indexOf("bottom-center") >= 0
      });
      this._anchors["bottom-right"].setAttrs({
        x: width3,
        y: height3,
        offsetX: anchorSize / 2 - padding,
        offsetY: anchorSize / 2 - padding,
        visible: resizeEnabled && enabledAnchors.indexOf("bottom-right") >= 0
      });
      const rotateMode = this.rotateMode();
      const rotaterLine = getRotaterLine(this, width3, height3);
      this._anchors["rotater"].setAttrs({
        x: rotaterLine.endX,
        y: rotaterLine.endY,
        visible: this.rotateEnabled() && rotateMode !== "corners"
      });
      const zoneSize = anchorSize * 2;
      const zonesVisible = this.rotateEnabled() && rotateMode !== "handle";
      const near = -padding - zoneSize;
      ROTATE_ZONE_NAMES.forEach((name) => {
        this._anchors[name].setAttrs({
          x: name.includes("left") ? near : width3 + padding,
          y: name.includes("top") ? near : height3 + padding,
          width: zoneSize,
          height: zoneSize,
          visible: zonesVisible
        });
      });
      this._back.setAttrs({
        width: width3,
        height: height3,
        visible: this.borderEnabled() || this.shouldOverdrawWholeArea(),
        stroke: this.borderStroke(),
        strokeWidth: this.borderStrokeWidth(),
        dash: this.borderDash(),
        x: 0,
        y: 0
      });
    }
    /**
     * determine if transformer is in active transform
     * @method
     * @name Konva.Transformer#isTransforming
     * @returns {Boolean}
     */
    isTransforming() {
      return this._transforming;
    }
    /**
     * Stop active transform action
     * @method
     * @name Konva.Transformer#stopTransform
     * @returns {Boolean}
     */
    stopTransform() {
      if (this._transforming) {
        this._removeEvents();
      }
    }
    destroy() {
      if (this.getStage() && this._cursorChange) {
        this.getStage().content && (this.getStage().content.style.cursor = "");
      }
      Group.prototype.destroy.call(this);
      this.detach();
      this._removeEvents();
      return this;
    }
    // Transformer manages its own internal children (anchors, back shape).
    // Adding external nodes as children can cause infinite recursion because
    // the Transformer's absoluteTransform depends on nodes' transforms.
    // Use tr.nodes([node]) to attach nodes instead.
    add(...children) {
      if (this._elementsCreated) {
        Util.error("You cannot add external nodes to the Transformer. Use tr.nodes([node]) instead.");
        return this;
      }
      return super.add(...children);
    }
    // do not work as a container
    // we will recreate inner nodes manually
    toObject() {
      return Node.prototype.toObject.call(this);
    }
    // overwrite clone to NOT use method from Container
    clone(obj) {
      const node = Node.prototype.clone.call(this, obj);
      return node;
    }
    getClientRect(config2) {
      this._syncUpdate();
      if (this.nodes().length > 0) {
        return super.getClientRect(config2);
      } else {
        return { x: 0, y: 0, width: 0, height: 0 };
      }
    }
  };
  Transformer.isTransforming = () => {
    return activeTransformers.size > 0;
  };
  function validateAnchors(val) {
    if (!(val instanceof Array)) {
      Util.warn("enabledAnchors value should be an array");
    }
    if (val instanceof Array) {
      val.forEach(function(name) {
        if (ANCHORS_NAMES.indexOf(name) === -1) {
          Util.warn("Unknown anchor name: " + name + ". Available names are: " + ANCHORS_NAMES.join(", "));
        }
      });
    }
    return val || [];
  }
  Transformer.prototype.className = "Transformer";
  _registerNode(Transformer);
  Factory.addGetterSetter(Transformer, "enabledAnchors", ANCHORS_NAMES, validateAnchors);
  Factory.addGetterSetter(Transformer, "flipEnabled", true, getBooleanValidator());
  Factory.addGetterSetter(Transformer, "resizeEnabled", true);
  Factory.addGetterSetter(Transformer, "anchorSize", 10, getNumberValidator());
  Factory.addGetterSetter(Transformer, "rotateEnabled", true);
  Factory.addGetterSetter(Transformer, "rotateLineVisible", true);
  Factory.addGetterSetter(Transformer, "rotationSnaps", []);
  Factory.addGetterSetter(Transformer, "rotateAnchorOffset", 50, getNumberValidator());
  Factory.addGetterSetter(Transformer, "rotateAnchorAngle", 0, getNumberValidator());
  Factory.addGetterSetter(Transformer, "rotateAnchorCursor", "crosshair");
  Factory.addGetterSetter(Transformer, "rotateMode", "handle");
  Factory.addGetterSetter(Transformer, "rotationSnapTolerance", 5, getNumberValidator());
  Factory.addGetterSetter(Transformer, "borderEnabled", true);
  Factory.addGetterSetter(Transformer, "anchorStroke", "rgb(0, 161, 255)");
  Factory.addGetterSetter(Transformer, "anchorStrokeWidth", 1, getNumberValidator());
  Factory.addGetterSetter(Transformer, "anchorFill", "white");
  Factory.addGetterSetter(Transformer, "anchorCornerRadius", 0, getNumberValidator());
  Factory.addGetterSetter(Transformer, "borderStroke", "rgb(0, 161, 255)");
  Factory.addGetterSetter(Transformer, "borderStrokeWidth", 1, getNumberValidator());
  Factory.addGetterSetter(Transformer, "borderDash");
  Factory.addGetterSetter(Transformer, "keepRatio", true);
  Factory.addGetterSetter(Transformer, "shiftBehavior", "default");
  Factory.addGetterSetter(Transformer, "centeredScaling", false);
  Factory.addGetterSetter(Transformer, "ignoreStroke", false);
  Factory.addGetterSetter(Transformer, "padding", 0, getNumberValidator());
  Factory.addGetterSetter(Transformer, "nodes");
  Factory.addGetterSetter(Transformer, "node");
  Factory.addGetterSetter(Transformer, "boundBoxFunc");
  Factory.addGetterSetter(Transformer, "anchorDragBoundFunc");
  Factory.addGetterSetter(Transformer, "anchorStyleFunc");
  Factory.addGetterSetter(Transformer, "shouldOverdrawWholeArea", false);
  Factory.addGetterSetter(Transformer, "useSingleNodeRotation", true);
  Factory.backCompat(Transformer, {
    lineEnabled: "borderEnabled",
    rotateHandlerOffset: "rotateAnchorOffset",
    enabledHandlers: "enabledAnchors"
  });

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/shapes/Wedge.js
  var Wedge = class extends Shape {
    _sceneFunc(context) {
      context.beginPath();
      context.arc(0, 0, Math.abs(this.radius()), 0, Konva2.getAngle(this.angle()), this.clockwise());
      context.lineTo(0, 0);
      context.closePath();
      context.fillStrokeShape(this);
    }
    getWidth() {
      return Math.abs(this.radius()) * 2;
    }
    getHeight() {
      return Math.abs(this.radius()) * 2;
    }
    setWidth(width3) {
      this.radius(width3 / 2);
    }
    setHeight(height3) {
      this.radius(height3 / 2);
    }
  };
  Wedge.prototype.className = "Wedge";
  Wedge.prototype._centroid = true;
  Wedge.prototype._attrsAffectingSize = ["radius"];
  _registerNode(Wedge, true);
  Factory.addGetterSetter(Wedge, "radius", 0, getNumberValidator());
  Factory.addGetterSetter(Wedge, "angle", 0, getNumberValidator());
  Factory.addGetterSetter(Wedge, "clockwise", false);
  Factory.backCompat(Wedge, {
    angleDeg: "angle",
    getAngleDeg: "getAngle",
    setAngleDeg: "setAngle"
  });

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/filters/Blur.js
  function BlurStack() {
    this.r = 0;
    this.g = 0;
    this.b = 0;
    this.a = 0;
    this.next = null;
  }
  var mul_table = [
    512,
    512,
    456,
    512,
    328,
    456,
    335,
    512,
    405,
    328,
    271,
    456,
    388,
    335,
    292,
    512,
    454,
    405,
    364,
    328,
    298,
    271,
    496,
    456,
    420,
    388,
    360,
    335,
    312,
    292,
    273,
    512,
    482,
    454,
    428,
    405,
    383,
    364,
    345,
    328,
    312,
    298,
    284,
    271,
    259,
    496,
    475,
    456,
    437,
    420,
    404,
    388,
    374,
    360,
    347,
    335,
    323,
    312,
    302,
    292,
    282,
    273,
    265,
    512,
    497,
    482,
    468,
    454,
    441,
    428,
    417,
    405,
    394,
    383,
    373,
    364,
    354,
    345,
    337,
    328,
    320,
    312,
    305,
    298,
    291,
    284,
    278,
    271,
    265,
    259,
    507,
    496,
    485,
    475,
    465,
    456,
    446,
    437,
    428,
    420,
    412,
    404,
    396,
    388,
    381,
    374,
    367,
    360,
    354,
    347,
    341,
    335,
    329,
    323,
    318,
    312,
    307,
    302,
    297,
    292,
    287,
    282,
    278,
    273,
    269,
    265,
    261,
    512,
    505,
    497,
    489,
    482,
    475,
    468,
    461,
    454,
    447,
    441,
    435,
    428,
    422,
    417,
    411,
    405,
    399,
    394,
    389,
    383,
    378,
    373,
    368,
    364,
    359,
    354,
    350,
    345,
    341,
    337,
    332,
    328,
    324,
    320,
    316,
    312,
    309,
    305,
    301,
    298,
    294,
    291,
    287,
    284,
    281,
    278,
    274,
    271,
    268,
    265,
    262,
    259,
    257,
    507,
    501,
    496,
    491,
    485,
    480,
    475,
    470,
    465,
    460,
    456,
    451,
    446,
    442,
    437,
    433,
    428,
    424,
    420,
    416,
    412,
    408,
    404,
    400,
    396,
    392,
    388,
    385,
    381,
    377,
    374,
    370,
    367,
    363,
    360,
    357,
    354,
    350,
    347,
    344,
    341,
    338,
    335,
    332,
    329,
    326,
    323,
    320,
    318,
    315,
    312,
    310,
    307,
    304,
    302,
    299,
    297,
    294,
    292,
    289,
    287,
    285,
    282,
    280,
    278,
    275,
    273,
    271,
    269,
    267,
    265,
    263,
    261,
    259
  ];
  var shg_table = [
    9,
    11,
    12,
    13,
    13,
    14,
    14,
    15,
    15,
    15,
    15,
    16,
    16,
    16,
    16,
    17,
    17,
    17,
    17,
    17,
    17,
    17,
    18,
    18,
    18,
    18,
    18,
    18,
    18,
    18,
    18,
    19,
    19,
    19,
    19,
    19,
    19,
    19,
    19,
    19,
    19,
    19,
    19,
    19,
    19,
    20,
    20,
    20,
    20,
    20,
    20,
    20,
    20,
    20,
    20,
    20,
    20,
    20,
    20,
    20,
    20,
    20,
    20,
    21,
    21,
    21,
    21,
    21,
    21,
    21,
    21,
    21,
    21,
    21,
    21,
    21,
    21,
    21,
    21,
    21,
    21,
    21,
    21,
    21,
    21,
    21,
    21,
    21,
    21,
    21,
    22,
    22,
    22,
    22,
    22,
    22,
    22,
    22,
    22,
    22,
    22,
    22,
    22,
    22,
    22,
    22,
    22,
    22,
    22,
    22,
    22,
    22,
    22,
    22,
    22,
    22,
    22,
    22,
    22,
    22,
    22,
    22,
    22,
    22,
    22,
    22,
    22,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    23,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24,
    24
  ];
  function premultiply(channel, alpha) {
    return alpha === 255 ? channel : channel * alpha / 255;
  }
  var MAX_RADIUS = 180;
  function filterGaussBlurRGBA(imageData, radius) {
    const pixels = imageData.data, width3 = imageData.width, height3 = imageData.height;
    let p, yi, yw, r_sum, g_sum, b_sum, a_sum, r_out_sum, g_out_sum, b_out_sum, a_out_sum, r_in_sum, g_in_sum, b_in_sum, a_in_sum, pr, pg, pb, pa, rbs;
    const div = radius + radius + 1, widthMinus1 = width3 - 1, heightMinus1 = height3 - 1, radiusPlus1 = radius + 1, sumFactor = radiusPlus1 * (radiusPlus1 + 1) / 2, stackStart = new BlurStack(), normalization = radius <= MAX_RADIUS ? mul_table[radius] / 2 ** shg_table[radius] : 1 / (radiusPlus1 * radiusPlus1);
    let stackEnd = null, stack = stackStart, stackIn = null, stackOut = null;
    for (let i2 = 1; i2 < div; i2++) {
      stack = stack.next = new BlurStack();
      if (i2 === radiusPlus1) {
        stackEnd = stack;
      }
    }
    stack.next = stackStart;
    yw = yi = 0;
    for (let y = 0; y < height3; y++) {
      r_in_sum = g_in_sum = b_in_sum = a_in_sum = r_sum = g_sum = b_sum = a_sum = 0;
      pa = pixels[yi + 3];
      pr = premultiply(pixels[yi], pa);
      pg = premultiply(pixels[yi + 1], pa);
      pb = premultiply(pixels[yi + 2], pa);
      r_out_sum = radiusPlus1 * pr;
      g_out_sum = radiusPlus1 * pg;
      b_out_sum = radiusPlus1 * pb;
      a_out_sum = radiusPlus1 * pa;
      r_sum += sumFactor * pr;
      g_sum += sumFactor * pg;
      b_sum += sumFactor * pb;
      a_sum += sumFactor * pa;
      stack = stackStart;
      for (let i2 = 0; i2 < radiusPlus1; i2++) {
        stack.r = pr;
        stack.g = pg;
        stack.b = pb;
        stack.a = pa;
        stack = stack.next;
      }
      for (let i2 = 1; i2 < radiusPlus1; i2++) {
        p = yi + ((widthMinus1 < i2 ? widthMinus1 : i2) << 2);
        pa = pixels[p + 3];
        r_sum += (stack.r = pr = premultiply(pixels[p], pa)) * (rbs = radiusPlus1 - i2);
        g_sum += (stack.g = pg = premultiply(pixels[p + 1], pa)) * rbs;
        b_sum += (stack.b = pb = premultiply(pixels[p + 2], pa)) * rbs;
        a_sum += (stack.a = pa) * rbs;
        r_in_sum += pr;
        g_in_sum += pg;
        b_in_sum += pb;
        a_in_sum += pa;
        stack = stack.next;
      }
      stackIn = stackStart;
      stackOut = stackEnd;
      for (let x = 0; x < width3; x++) {
        pixels[yi] = Math.floor(r_sum * normalization);
        pixels[yi + 1] = Math.floor(g_sum * normalization);
        pixels[yi + 2] = Math.floor(b_sum * normalization);
        pixels[yi + 3] = Math.floor(a_sum * normalization);
        r_sum -= r_out_sum;
        g_sum -= g_out_sum;
        b_sum -= b_out_sum;
        a_sum -= a_out_sum;
        r_out_sum -= stackIn.r;
        g_out_sum -= stackIn.g;
        b_out_sum -= stackIn.b;
        a_out_sum -= stackIn.a;
        p = yw + ((p = x + radius + 1) < widthMinus1 ? p : widthMinus1) << 2;
        pa = pixels[p + 3];
        r_in_sum += stackIn.r = premultiply(pixels[p], pa);
        g_in_sum += stackIn.g = premultiply(pixels[p + 1], pa);
        b_in_sum += stackIn.b = premultiply(pixels[p + 2], pa);
        a_in_sum += stackIn.a = pa;
        r_sum += r_in_sum;
        g_sum += g_in_sum;
        b_sum += b_in_sum;
        a_sum += a_in_sum;
        stackIn = stackIn.next;
        r_out_sum += pr = stackOut.r;
        g_out_sum += pg = stackOut.g;
        b_out_sum += pb = stackOut.b;
        a_out_sum += pa = stackOut.a;
        r_in_sum -= pr;
        g_in_sum -= pg;
        b_in_sum -= pb;
        a_in_sum -= pa;
        stackOut = stackOut.next;
        yi += 4;
      }
      yw += width3;
    }
    for (let x = 0; x < width3; x++) {
      g_in_sum = b_in_sum = a_in_sum = r_in_sum = g_sum = b_sum = a_sum = r_sum = 0;
      yi = x << 2;
      r_out_sum = radiusPlus1 * (pr = pixels[yi]);
      g_out_sum = radiusPlus1 * (pg = pixels[yi + 1]);
      b_out_sum = radiusPlus1 * (pb = pixels[yi + 2]);
      a_out_sum = radiusPlus1 * (pa = pixels[yi + 3]);
      r_sum += sumFactor * pr;
      g_sum += sumFactor * pg;
      b_sum += sumFactor * pb;
      a_sum += sumFactor * pa;
      stack = stackStart;
      for (let i2 = 0; i2 < radiusPlus1; i2++) {
        stack.r = pr;
        stack.g = pg;
        stack.b = pb;
        stack.a = pa;
        stack = stack.next;
      }
      let yp = Math.min(1, heightMinus1) * width3;
      for (let i2 = 1; i2 <= radius; i2++) {
        yi = yp + x << 2;
        r_sum += (stack.r = pr = pixels[yi]) * (rbs = radiusPlus1 - i2);
        g_sum += (stack.g = pg = pixels[yi + 1]) * rbs;
        b_sum += (stack.b = pb = pixels[yi + 2]) * rbs;
        a_sum += (stack.a = pa = pixels[yi + 3]) * rbs;
        r_in_sum += pr;
        g_in_sum += pg;
        b_in_sum += pb;
        a_in_sum += pa;
        stack = stack.next;
        if (i2 < heightMinus1) {
          yp += width3;
        }
      }
      yi = x;
      stackIn = stackStart;
      stackOut = stackEnd;
      for (let y = 0; y < height3; y++) {
        p = yi << 2;
        pixels[p + 3] = pa = Math.floor(a_sum * normalization);
        if (pa > 0) {
          pa = 255 / pa;
          pixels[p] = Math.floor(r_sum * normalization) * pa;
          pixels[p + 1] = Math.floor(g_sum * normalization) * pa;
          pixels[p + 2] = Math.floor(b_sum * normalization) * pa;
        } else {
          pixels[p] = pixels[p + 1] = pixels[p + 2] = 0;
        }
        r_sum -= r_out_sum;
        g_sum -= g_out_sum;
        b_sum -= b_out_sum;
        a_sum -= a_out_sum;
        r_out_sum -= stackIn.r;
        g_out_sum -= stackIn.g;
        b_out_sum -= stackIn.b;
        a_out_sum -= stackIn.a;
        p = x + ((p = y + radiusPlus1) < heightMinus1 ? p : heightMinus1) * width3 << 2;
        r_sum += r_in_sum += stackIn.r = pixels[p];
        g_sum += g_in_sum += stackIn.g = pixels[p + 1];
        b_sum += b_in_sum += stackIn.b = pixels[p + 2];
        a_sum += a_in_sum += stackIn.a = pixels[p + 3];
        stackIn = stackIn.next;
        r_out_sum += pr = stackOut.r;
        g_out_sum += pg = stackOut.g;
        b_out_sum += pb = stackOut.b;
        a_out_sum += pa = stackOut.a;
        r_in_sum -= pr;
        g_in_sum -= pg;
        b_in_sum -= pb;
        a_in_sum -= pa;
        stackOut = stackOut.next;
        yi += width3;
      }
    }
  }
  var Blur = function Blur2(imageData, pixelRatio = 1) {
    const radius = Math.round(Math.min(this.blurRadius(), MAX_RADIUS) * pixelRatio);
    if (radius > 0) {
      filterGaussBlurRGBA(imageData, radius);
    }
  };
  Factory.addGetterSetter(Node, "blurRadius", 0, getNumberValidator(), Factory.afterSetFilter);

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/filters/Brighten.js
  var Brighten = function(imageData) {
    const brightness = this.brightness() * 255, data = imageData.data, len = data.length;
    for (let i2 = 0; i2 < len; i2 += 4) {
      data[i2] += brightness;
      data[i2 + 1] += brightness;
      data[i2 + 2] += brightness;
    }
  };
  Factory.addGetterSetter(Node, "brightness", 0, getNumberValidator(), Factory.afterSetFilter);

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/filters/Brightness.js
  var Brightness = function(imageData) {
    const brightness = this.attrs.brightness === void 0 ? 1 : this.brightness(), data = imageData.data, len = data.length;
    for (let i2 = 0; i2 < len; i2 += 4) {
      data[i2] = Math.min(255, data[i2] * brightness);
      data[i2 + 1] = Math.min(255, data[i2 + 1] * brightness);
      data[i2 + 2] = Math.min(255, data[i2 + 2] * brightness);
    }
  };

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/filters/Contrast.js
  var Contrast = function(imageData) {
    const adjust = Math.pow((this.contrast() + 100) / 100, 2);
    const data = imageData.data, nPixels = data.length;
    let red = 150, green = 150, blue = 150;
    for (let i2 = 0; i2 < nPixels; i2 += 4) {
      red = data[i2];
      green = data[i2 + 1];
      blue = data[i2 + 2];
      red /= 255;
      red -= 0.5;
      red *= adjust;
      red += 0.5;
      red *= 255;
      green /= 255;
      green -= 0.5;
      green *= adjust;
      green += 0.5;
      green *= 255;
      blue /= 255;
      blue -= 0.5;
      blue *= adjust;
      blue += 0.5;
      blue *= 255;
      red = red < 0 ? 0 : red > 255 ? 255 : red;
      green = green < 0 ? 0 : green > 255 ? 255 : green;
      blue = blue < 0 ? 0 : blue > 255 ? 255 : blue;
      data[i2] = red;
      data[i2 + 1] = green;
      data[i2 + 2] = blue;
    }
  };
  Factory.addGetterSetter(Node, "contrast", 0, getNumberValidator(), Factory.afterSetFilter);

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/filters/Emboss.js
  var Emboss = function(imageData) {
    var _a2, _b, _c, _d, _e, _f, _g, _h, _j;
    const data = imageData.data;
    const w = imageData.width;
    const h = imageData.height;
    const strength01 = Math.min(1, Math.max(0, (_b = (_a2 = this.embossStrength) === null || _a2 === void 0 ? void 0 : _a2.call(this)) !== null && _b !== void 0 ? _b : 0.5));
    const whiteLevel01 = Math.min(1, Math.max(0, (_d = (_c = this.embossWhiteLevel) === null || _c === void 0 ? void 0 : _c.call(this)) !== null && _d !== void 0 ? _d : 0.5));
    const directionMap = {
      "top-left": 315,
      top: 270,
      "top-right": 225,
      right: 180,
      "bottom-right": 135,
      bottom: 90,
      "bottom-left": 45,
      left: 0
    };
    const directionDeg = (_g = directionMap[(_f = (_e = this.embossDirection) === null || _e === void 0 ? void 0 : _e.call(this)) !== null && _f !== void 0 ? _f : "top-left"]) !== null && _g !== void 0 ? _g : 315;
    const blend = !!((_j = (_h = this.embossBlend) === null || _h === void 0 ? void 0 : _h.call(this)) !== null && _j !== void 0 ? _j : false);
    const strength = strength01 * 10;
    const bias = whiteLevel01 * 255;
    const dirRad = directionDeg * Math.PI / 180;
    const cx = Math.cos(dirRad);
    const cy = Math.sin(dirRad);
    const SCALE = 128 / 1020 * strength;
    const lum = new Float32Array(w * h);
    for (let p = 0, i2 = 0; i2 < data.length; i2 += 4, p++) {
      lum[p] = 0.2126 * data[i2] + 0.7152 * data[i2 + 1] + 0.0722 * data[i2 + 2];
    }
    const Gx = [-1, 0, 1, -2, 0, 2, -1, 0, 1];
    const Gy = [-1, -2, -1, 0, 0, 0, 1, 2, 1];
    const clamp8 = (v2) => v2 < 0 ? 0 : v2 > 255 ? 255 : v2;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        let sx = 0, sy = 0, k2 = 0;
        for (let dy = -1; dy <= 1; dy++) {
          const row = Math.max(0, Math.min(h - 1, y + dy)) * w;
          for (let dx = -1; dx <= 1; dx++, k2++) {
            const sample = lum[row + Math.max(0, Math.min(w - 1, x + dx))];
            sx += sample * Gx[k2];
            sy += sample * Gy[k2];
          }
        }
        const p = y * w + x;
        const r = cx * sx + cy * sy;
        const outGray = clamp8(bias + r * SCALE);
        const o = p * 4;
        if (blend) {
          const delta = outGray - bias;
          data[o] = clamp8(data[o] + delta);
          data[o + 1] = clamp8(data[o + 1] + delta);
          data[o + 2] = clamp8(data[o + 2] + delta);
        } else {
          data[o] = data[o + 1] = data[o + 2] = outGray;
        }
      }
    }
    return imageData;
  };
  Factory.addGetterSetter(Node, "embossStrength", 0.5, getNumberValidator(), Factory.afterSetFilter);
  Factory.addGetterSetter(Node, "embossWhiteLevel", 0.5, getNumberValidator(), Factory.afterSetFilter);
  Factory.addGetterSetter(Node, "embossDirection", "top-left", void 0, Factory.afterSetFilter);
  Factory.addGetterSetter(Node, "embossBlend", false, void 0, Factory.afterSetFilter);

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/filters/Enhance.js
  function remap(fromValue, fromMin, fromMax, toMin, toMax) {
    const fromRange = fromMax - fromMin, toRange = toMax - toMin;
    if (fromRange === 0) {
      return toMin + toRange / 2;
    }
    if (toRange === 0) {
      return toMin;
    }
    let toValue = (fromValue - fromMin) / fromRange;
    toValue = toRange * toValue + toMin;
    return toValue;
  }
  var Enhance = function(imageData) {
    const data = imageData.data, nSubPixels = data.length;
    let rMin = data[0], rMax = rMin, r, gMin = data[1], gMax = gMin, g2, bMin = data[2], bMax = bMin, b;
    const enhanceAmount = this.enhance();
    if (enhanceAmount === 0) {
      return;
    }
    for (let i2 = 0; i2 < nSubPixels; i2 += 4) {
      r = data[i2 + 0];
      if (r < rMin) {
        rMin = r;
      } else if (r > rMax) {
        rMax = r;
      }
      g2 = data[i2 + 1];
      if (g2 < gMin) {
        gMin = g2;
      } else if (g2 > gMax) {
        gMax = g2;
      }
      b = data[i2 + 2];
      if (b < bMin) {
        bMin = b;
      } else if (b > bMax) {
        bMax = b;
      }
    }
    if (rMax === rMin) {
      rMax = 255;
      rMin = 0;
    }
    if (gMax === gMin) {
      gMax = 255;
      gMin = 0;
    }
    if (bMax === bMin) {
      bMax = 255;
      bMin = 0;
    }
    let rGoalMax, rGoalMin, gGoalMax, gGoalMin, bGoalMax, bGoalMin;
    if (enhanceAmount > 0) {
      rGoalMax = rMax + enhanceAmount * (255 - rMax);
      rGoalMin = rMin - enhanceAmount * (rMin - 0);
      gGoalMax = gMax + enhanceAmount * (255 - gMax);
      gGoalMin = gMin - enhanceAmount * (gMin - 0);
      bGoalMax = bMax + enhanceAmount * (255 - bMax);
      bGoalMin = bMin - enhanceAmount * (bMin - 0);
    } else {
      const rMid = (rMax + rMin) * 0.5;
      rGoalMax = rMax + enhanceAmount * (rMax - rMid);
      rGoalMin = rMin + enhanceAmount * (rMin - rMid);
      const gMid = (gMax + gMin) * 0.5;
      gGoalMax = gMax + enhanceAmount * (gMax - gMid);
      gGoalMin = gMin + enhanceAmount * (gMin - gMid);
      const bMid = (bMax + bMin) * 0.5;
      bGoalMax = bMax + enhanceAmount * (bMax - bMid);
      bGoalMin = bMin + enhanceAmount * (bMin - bMid);
    }
    for (let i2 = 0; i2 < nSubPixels; i2 += 4) {
      data[i2 + 0] = remap(data[i2 + 0], rMin, rMax, rGoalMin, rGoalMax);
      data[i2 + 1] = remap(data[i2 + 1], gMin, gMax, gGoalMin, gGoalMax);
      data[i2 + 2] = remap(data[i2 + 2], bMin, bMax, bGoalMin, bGoalMax);
    }
  };
  Factory.addGetterSetter(Node, "enhance", 0, getNumberValidator(), Factory.afterSetFilter);

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/filters/Grayscale.js
  var Grayscale = function(imageData) {
    const data = imageData.data, len = data.length;
    for (let i2 = 0; i2 < len; i2 += 4) {
      const brightness = 0.34 * data[i2] + 0.5 * data[i2 + 1] + 0.16 * data[i2 + 2];
      data[i2] = brightness;
      data[i2 + 1] = brightness;
      data[i2 + 2] = brightness;
    }
  };

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/filters/HSL.js
  Factory.addGetterSetter(Node, "hue", 0, getNumberValidator(), Factory.afterSetFilter);
  Factory.addGetterSetter(Node, "saturation", 0, getNumberValidator(), Factory.afterSetFilter);
  Factory.addGetterSetter(Node, "luminance", 0, getNumberValidator(), Factory.afterSetFilter);
  var HSL = function(imageData) {
    const data = imageData.data, nPixels = data.length, v2 = 1, s = Math.pow(2, this.saturation()), h = (this.hue() % 360 + 360) % 360, l = this.luminance() * 127;
    const vsu = v2 * s * Math.cos(h * Math.PI / 180), vsw = v2 * s * Math.sin(h * Math.PI / 180);
    const rr = 0.299 * v2 + 0.701 * vsu + 0.168 * vsw, rg = 0.587 * v2 - 0.587 * vsu + 0.33 * vsw, rb = 0.114 * v2 - 0.114 * vsu - 0.497 * vsw;
    const gr = 0.299 * v2 - 0.299 * vsu - 0.328 * vsw, gg = 0.587 * v2 + 0.413 * vsu + 0.035 * vsw, gb = 0.114 * v2 - 0.114 * vsu + 0.292 * vsw;
    const br = 0.299 * v2 - 0.3 * vsu + 1.25 * vsw, bg = 0.587 * v2 - 0.588 * vsu - 1.05 * vsw, bb = 0.114 * v2 + 0.886 * vsu - 0.203 * vsw;
    let r, g2, b, a;
    for (let i2 = 0; i2 < nPixels; i2 += 4) {
      r = data[i2 + 0];
      g2 = data[i2 + 1];
      b = data[i2 + 2];
      a = data[i2 + 3];
      data[i2 + 0] = rr * r + rg * g2 + rb * b + l;
      data[i2 + 1] = gr * r + gg * g2 + gb * b + l;
      data[i2 + 2] = br * r + bg * g2 + bb * b + l;
      data[i2 + 3] = a;
    }
  };

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/filters/HSV.js
  var HSV = function(imageData) {
    const data = imageData.data, nPixels = data.length, v2 = Math.pow(2, this.value()), s = Math.pow(2, this.saturation()), h = (this.hue() % 360 + 360) % 360;
    const vsu = v2 * s * Math.cos(h * Math.PI / 180), vsw = v2 * s * Math.sin(h * Math.PI / 180);
    const rr = 0.299 * v2 + 0.701 * vsu + 0.168 * vsw, rg = 0.587 * v2 - 0.587 * vsu + 0.33 * vsw, rb = 0.114 * v2 - 0.114 * vsu - 0.497 * vsw;
    const gr = 0.299 * v2 - 0.299 * vsu - 0.328 * vsw, gg = 0.587 * v2 + 0.413 * vsu + 0.035 * vsw, gb = 0.114 * v2 - 0.114 * vsu + 0.292 * vsw;
    const br = 0.299 * v2 - 0.3 * vsu + 1.25 * vsw, bg = 0.587 * v2 - 0.588 * vsu - 1.05 * vsw, bb = 0.114 * v2 + 0.886 * vsu - 0.203 * vsw;
    for (let i2 = 0; i2 < nPixels; i2 += 4) {
      const r = data[i2 + 0];
      const g2 = data[i2 + 1];
      const b = data[i2 + 2];
      const a = data[i2 + 3];
      data[i2 + 0] = rr * r + rg * g2 + rb * b;
      data[i2 + 1] = gr * r + gg * g2 + gb * b;
      data[i2 + 2] = br * r + bg * g2 + bb * b;
      data[i2 + 3] = a;
    }
  };
  Factory.addGetterSetter(Node, "hue", 0, getNumberValidator(), Factory.afterSetFilter);
  Factory.addGetterSetter(Node, "saturation", 0, getNumberValidator(), Factory.afterSetFilter);
  Factory.addGetterSetter(Node, "value", 0, getNumberValidator(), Factory.afterSetFilter);

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/filters/Invert.js
  var Invert = function(imageData) {
    const data = imageData.data, len = data.length;
    for (let i2 = 0; i2 < len; i2 += 4) {
      data[i2] = 255 - data[i2];
      data[i2 + 1] = 255 - data[i2 + 1];
      data[i2 + 2] = 255 - data[i2 + 2];
    }
  };

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/filters/Kaleidoscope.js
  var ToPolar = function(src, dst, opt) {
    const srcPixels = src.data, dstPixels = dst.data, xSize = src.width, ySize = src.height, xMid = opt.polarCenterX || xSize / 2, yMid = opt.polarCenterY || ySize / 2;
    let rMax = Math.sqrt(xMid * xMid + yMid * yMid);
    let x = xSize - xMid;
    let y = ySize - yMid;
    const rad = Math.sqrt(x * x + y * y);
    rMax = rad > rMax ? rad : rMax;
    const rSize = ySize, tSize = xSize;
    const conversion = 360 / tSize * Math.PI / 180;
    for (let theta = 0; theta < tSize; theta += 1) {
      const sin = Math.sin(theta * conversion);
      const cos = Math.cos(theta * conversion);
      for (let radius = 0; radius < rSize; radius += 1) {
        x = Math.floor(xMid + rMax * radius / rSize * cos);
        y = Math.floor(yMid + rMax * radius / rSize * sin);
        let i2 = (y * xSize + x) * 4;
        const r = srcPixels[i2 + 0];
        const g2 = srcPixels[i2 + 1];
        const b = srcPixels[i2 + 2];
        const a = srcPixels[i2 + 3];
        i2 = (theta + radius * xSize) * 4;
        dstPixels[i2 + 0] = r;
        dstPixels[i2 + 1] = g2;
        dstPixels[i2 + 2] = b;
        dstPixels[i2 + 3] = a;
      }
    }
  };
  var FromPolar = function(src, dst, opt) {
    const srcPixels = src.data, dstPixels = dst.data, xSize = src.width, ySize = src.height, xMid = opt.polarCenterX || xSize / 2, yMid = opt.polarCenterY || ySize / 2;
    let rMax = Math.sqrt(xMid * xMid + yMid * yMid);
    let x = xSize - xMid;
    let y = ySize - yMid;
    const rad = Math.sqrt(x * x + y * y);
    rMax = rad > rMax ? rad : rMax;
    const rSize = ySize, tSize = xSize, phaseShift = opt.polarRotation || 0;
    let x1, y1;
    for (x = 0; x < xSize; x += 1) {
      for (y = 0; y < ySize; y += 1) {
        const dx = x - xMid;
        const dy = y - yMid;
        const radius = Math.sqrt(dx * dx + dy * dy) * rSize / rMax;
        let theta = (Math.atan2(dy, dx) * 180 / Math.PI + 360 + phaseShift) % 360;
        theta = theta * tSize / 360;
        x1 = Math.floor(theta);
        y1 = Math.floor(radius);
        let i2 = (y1 * xSize + x1) * 4;
        const r = srcPixels[i2 + 0];
        const g2 = srcPixels[i2 + 1];
        const b = srcPixels[i2 + 2];
        const a = srcPixels[i2 + 3];
        i2 = (y * xSize + x) * 4;
        dstPixels[i2 + 0] = r;
        dstPixels[i2 + 1] = g2;
        dstPixels[i2 + 2] = b;
        dstPixels[i2 + 3] = a;
      }
    }
  };
  var Kaleidoscope = function(imageData) {
    const xSize = imageData.width, ySize = imageData.height;
    let x, y, xoff, i2, r, g2, b, a, srcPos, dstPos;
    let power = Math.round(this.kaleidoscopePower());
    const angle = Math.round(this.kaleidoscopeAngle());
    const offset = Math.floor(xSize * ((angle % 360 + 360) % 360) / 360);
    if (power < 1) {
      return;
    }
    const scratchData = {
      width: xSize,
      height: ySize,
      data: new Uint8ClampedArray(xSize * ySize * 4)
    };
    ToPolar(imageData, scratchData, {
      polarCenterX: xSize / 2,
      polarCenterY: ySize / 2
    });
    let minSectionSize = xSize / Math.pow(2, power);
    while (minSectionSize <= 8) {
      minSectionSize = minSectionSize * 2;
      power -= 1;
    }
    minSectionSize = Math.ceil(minSectionSize);
    let sectionSize = minSectionSize;
    let xStart = 0, xEnd = sectionSize, xDelta = 1;
    if (offset + minSectionSize > xSize) {
      xStart = sectionSize;
      xEnd = 0;
      xDelta = -1;
    }
    for (y = 0; y < ySize; y += 1) {
      for (x = xStart; x !== xEnd; x += xDelta) {
        xoff = Math.round(x + offset) % xSize;
        srcPos = (xSize * y + xoff) * 4;
        r = scratchData.data[srcPos + 0];
        g2 = scratchData.data[srcPos + 1];
        b = scratchData.data[srcPos + 2];
        a = scratchData.data[srcPos + 3];
        dstPos = (xSize * y + x) * 4;
        scratchData.data[dstPos + 0] = r;
        scratchData.data[dstPos + 1] = g2;
        scratchData.data[dstPos + 2] = b;
        scratchData.data[dstPos + 3] = a;
      }
    }
    for (y = 0; y < ySize; y += 1) {
      sectionSize = Math.floor(minSectionSize);
      for (i2 = 0; i2 < power; i2 += 1) {
        for (x = 0; x < sectionSize + 1; x += 1) {
          srcPos = (xSize * y + x) * 4;
          r = scratchData.data[srcPos + 0];
          g2 = scratchData.data[srcPos + 1];
          b = scratchData.data[srcPos + 2];
          a = scratchData.data[srcPos + 3];
          dstPos = (xSize * y + sectionSize * 2 - x - 1) * 4;
          scratchData.data[dstPos + 0] = r;
          scratchData.data[dstPos + 1] = g2;
          scratchData.data[dstPos + 2] = b;
          scratchData.data[dstPos + 3] = a;
        }
        sectionSize *= 2;
      }
    }
    FromPolar(scratchData, imageData, { polarRotation: 0 });
  };
  Factory.addGetterSetter(Node, "kaleidoscopePower", 2, getNumberValidator(), Factory.afterSetFilter);
  Factory.addGetterSetter(Node, "kaleidoscopeAngle", 0, getNumberValidator(), Factory.afterSetFilter);

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/filters/Mask.js
  function pixelAt(idata, x, y) {
    let idx = (y * idata.width + x) * 4;
    const d2 = [];
    d2.push(idata.data[idx++], idata.data[idx++], idata.data[idx++], idata.data[idx++]);
    return d2;
  }
  function rgbDistance(p1, p2) {
    return Math.sqrt(Math.pow(p1[0] - p2[0], 2) + Math.pow(p1[1] - p2[1], 2) + Math.pow(p1[2] - p2[2], 2));
  }
  function rgbMean(pTab) {
    const m = [0, 0, 0];
    for (let i2 = 0; i2 < pTab.length; i2++) {
      m[0] += pTab[i2][0];
      m[1] += pTab[i2][1];
      m[2] += pTab[i2][2];
    }
    m[0] /= pTab.length;
    m[1] /= pTab.length;
    m[2] /= pTab.length;
    return m;
  }
  function backgroundMask(idata, threshold) {
    const rgbv_no = pixelAt(idata, 0, 0);
    const rgbv_ne = pixelAt(idata, idata.width - 1, 0);
    const rgbv_so = pixelAt(idata, 0, idata.height - 1);
    const rgbv_se = pixelAt(idata, idata.width - 1, idata.height - 1);
    if (rgbDistance(rgbv_no, rgbv_ne) < threshold && rgbDistance(rgbv_ne, rgbv_se) < threshold && rgbDistance(rgbv_se, rgbv_so) < threshold && rgbDistance(rgbv_so, rgbv_no) < threshold) {
      const mean = rgbMean([rgbv_ne, rgbv_no, rgbv_se, rgbv_so]);
      const mask2 = [];
      for (let i2 = 0; i2 < idata.width * idata.height; i2++) {
        const d2 = rgbDistance(mean, [
          idata.data[i2 * 4],
          idata.data[i2 * 4 + 1],
          idata.data[i2 * 4 + 2]
        ]);
        mask2[i2] = d2 < threshold ? 0 : 255;
      }
      return mask2;
    }
  }
  function applyMask(idata, mask2) {
    for (let i2 = 0; i2 < idata.width * idata.height; i2++) {
      idata.data[4 * i2 + 3] = mask2[i2];
    }
  }
  function erodeMask(mask2, sw, sh) {
    const weights = [1, 1, 1, 1, 0, 1, 1, 1, 1];
    const side2 = Math.round(Math.sqrt(weights.length));
    const halfSide = Math.floor(side2 / 2);
    const maskResult = [];
    for (let y = 0; y < sh; y++) {
      for (let x = 0; x < sw; x++) {
        const so = y * sw + x;
        let a = 0;
        for (let cy = 0; cy < side2; cy++) {
          for (let cx = 0; cx < side2; cx++) {
            const scy = y + cy - halfSide;
            const scx = x + cx - halfSide;
            if (scy >= 0 && scy < sh && scx >= 0 && scx < sw) {
              const srcOff = scy * sw + scx;
              const wt = weights[cy * side2 + cx];
              a += mask2[srcOff] * wt;
            }
          }
        }
        maskResult[so] = a === 255 * 8 ? 255 : 0;
      }
    }
    return maskResult;
  }
  function dilateMask(mask2, sw, sh) {
    const weights = [1, 1, 1, 1, 1, 1, 1, 1, 1];
    const side2 = Math.round(Math.sqrt(weights.length));
    const halfSide = Math.floor(side2 / 2);
    const maskResult = [];
    for (let y = 0; y < sh; y++) {
      for (let x = 0; x < sw; x++) {
        const so = y * sw + x;
        let a = 0;
        for (let cy = 0; cy < side2; cy++) {
          for (let cx = 0; cx < side2; cx++) {
            const scy = y + cy - halfSide;
            const scx = x + cx - halfSide;
            if (scy >= 0 && scy < sh && scx >= 0 && scx < sw) {
              const srcOff = scy * sw + scx;
              const wt = weights[cy * side2 + cx];
              a += mask2[srcOff] * wt;
            }
          }
        }
        maskResult[so] = a >= 255 * 4 ? 255 : 0;
      }
    }
    return maskResult;
  }
  function smoothEdgeMask(mask2, sw, sh) {
    const weights = [
      1 / 9,
      1 / 9,
      1 / 9,
      1 / 9,
      1 / 9,
      1 / 9,
      1 / 9,
      1 / 9,
      1 / 9
    ];
    const side2 = Math.round(Math.sqrt(weights.length));
    const halfSide = Math.floor(side2 / 2);
    const maskResult = [];
    for (let y = 0; y < sh; y++) {
      for (let x = 0; x < sw; x++) {
        const so = y * sw + x;
        let a = 0;
        for (let cy = 0; cy < side2; cy++) {
          for (let cx = 0; cx < side2; cx++) {
            const scy = y + cy - halfSide;
            const scx = x + cx - halfSide;
            if (scy >= 0 && scy < sh && scx >= 0 && scx < sw) {
              const srcOff = scy * sw + scx;
              const wt = weights[cy * side2 + cx];
              a += mask2[srcOff] * wt;
            }
          }
        }
        maskResult[so] = a;
      }
    }
    return maskResult;
  }
  var Mask = function(imageData) {
    var _a2;
    const threshold = (_a2 = this.attrs.threshold) !== null && _a2 !== void 0 ? _a2 : 10;
    let mask2 = backgroundMask(imageData, threshold);
    if (mask2) {
      mask2 = erodeMask(mask2, imageData.width, imageData.height);
      mask2 = dilateMask(mask2, imageData.width, imageData.height);
      mask2 = smoothEdgeMask(mask2, imageData.width, imageData.height);
      applyMask(imageData, mask2);
    }
    return imageData;
  };
  Factory.addGetterSetter(Node, "threshold", 0.5, getNumberValidator(), Factory.afterSetFilter);

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/filters/Noise.js
  var Noise = function(imageData) {
    const amount = this.noise() * 255, data = imageData.data, nPixels = data.length, half = amount / 2;
    for (let i2 = 0; i2 < nPixels; i2 += 4) {
      data[i2 + 0] += half - 2 * half * Math.random();
      data[i2 + 1] += half - 2 * half * Math.random();
      data[i2 + 2] += half - 2 * half * Math.random();
    }
  };
  Factory.addGetterSetter(Node, "noise", 0.2, getNumberValidator(), Factory.afterSetFilter);

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/filters/Pixelate.js
  var Pixelate = function(imageData, pixelRatio = 1) {
    let pixelSize = Math.ceil(this.pixelSize() * pixelRatio), width3 = imageData.width, height3 = imageData.height, nBinsX = Math.ceil(width3 / pixelSize), nBinsY = Math.ceil(height3 / pixelSize), data = imageData.data;
    if (pixelSize <= 0) {
      Util.error("pixelSize value can not be <= 0");
      return;
    }
    for (let xBin = 0; xBin < nBinsX; xBin += 1) {
      for (let yBin = 0; yBin < nBinsY; yBin += 1) {
        let red = 0;
        let green = 0;
        let blue = 0;
        let alpha = 0;
        const xBinStart = xBin * pixelSize;
        const xBinEnd = Math.min(xBinStart + pixelSize, width3);
        const yBinStart = yBin * pixelSize;
        const yBinEnd = Math.min(yBinStart + pixelSize, height3);
        for (let x = xBinStart; x < xBinEnd; x += 1) {
          for (let y = yBinStart; y < yBinEnd; y += 1) {
            const i2 = (width3 * y + x) * 4;
            const a = data[i2 + 3];
            red += data[i2 + 0] * a;
            green += data[i2 + 1] * a;
            blue += data[i2 + 2] * a;
            alpha += a;
          }
        }
        if (alpha) {
          red = red / alpha;
          green = green / alpha;
          blue = blue / alpha;
        }
        alpha = alpha / ((xBinEnd - xBinStart) * (yBinEnd - yBinStart));
        for (let x = xBinStart; x < xBinEnd; x += 1) {
          for (let y = yBinStart; y < yBinEnd; y += 1) {
            const i2 = (width3 * y + x) * 4;
            data[i2 + 0] = red;
            data[i2 + 1] = green;
            data[i2 + 2] = blue;
            data[i2 + 3] = alpha;
          }
        }
      }
    }
  };
  Factory.addGetterSetter(Node, "pixelSize", 8, getNumberValidator(), Factory.afterSetFilter);

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/filters/Posterize.js
  var Posterize = function(imageData) {
    const levels = Math.round(this.levels() * 254) + 1, data = imageData.data, len = data.length, scale2 = 255 / levels;
    for (let i2 = 0; i2 < len; i2 += 1) {
      data[i2] = Math.floor(data[i2] / scale2) * scale2;
    }
  };
  Factory.addGetterSetter(Node, "levels", 0.5, getNumberValidator(), Factory.afterSetFilter);

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/filters/RGB.js
  var RGB = function(imageData) {
    const data = imageData.data, nPixels = data.length, red = this.red(), green = this.green(), blue = this.blue();
    for (let i2 = 0; i2 < nPixels; i2 += 4) {
      const brightness = (0.34 * data[i2] + 0.5 * data[i2 + 1] + 0.16 * data[i2 + 2]) / 255;
      data[i2] = brightness * red;
      data[i2 + 1] = brightness * green;
      data[i2 + 2] = brightness * blue;
      data[i2 + 3] = data[i2 + 3];
    }
  };
  Factory.addGetterSetter(Node, "red", 0, RGBComponent, Factory.afterSetFilter);
  Factory.addGetterSetter(Node, "green", 0, RGBComponent, Factory.afterSetFilter);
  Factory.addGetterSetter(Node, "blue", 0, RGBComponent, Factory.afterSetFilter);

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/filters/RGBA.js
  var RGBA = function(imageData) {
    const data = imageData.data, nPixels = data.length, red = this.red(), green = this.green(), blue = this.blue(), alpha = this.alpha();
    for (let i2 = 0; i2 < nPixels; i2 += 4) {
      const ia = 1 - alpha;
      data[i2] = red * alpha + data[i2] * ia;
      data[i2 + 1] = green * alpha + data[i2 + 1] * ia;
      data[i2 + 2] = blue * alpha + data[i2 + 2] * ia;
    }
  };
  Factory.addGetterSetter(Node, "alpha", 1, (val) => Math.min(1, Math.max(0, val)), Factory.afterSetFilter);

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/filters/Sepia.js
  var Sepia = function(imageData) {
    const data = imageData.data, nPixels = data.length;
    for (let i2 = 0; i2 < nPixels; i2 += 4) {
      const r = data[i2 + 0];
      const g2 = data[i2 + 1];
      const b = data[i2 + 2];
      data[i2 + 0] = Math.min(255, r * 0.393 + g2 * 0.769 + b * 0.189);
      data[i2 + 1] = Math.min(255, r * 0.349 + g2 * 0.686 + b * 0.168);
      data[i2 + 2] = Math.min(255, r * 0.272 + g2 * 0.534 + b * 0.131);
    }
  };

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/filters/Solarize.js
  var Solarize = function(imageData) {
    const threshold = 128;
    const d2 = imageData.data;
    for (let i2 = 0; i2 < d2.length; i2 += 4) {
      const r = d2[i2], g2 = d2[i2 + 1], b = d2[i2 + 2];
      const L = 0.2126 * r + 0.7152 * g2 + 0.0722 * b;
      if (L >= threshold) {
        d2[i2] = 255 - r;
        d2[i2 + 1] = 255 - g2;
        d2[i2 + 2] = 255 - b;
      }
    }
    return imageData;
  };

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/filters/Threshold.js
  var Threshold = function(imageData) {
    const level = this.threshold() * 255, data = imageData.data, len = data.length;
    for (let i2 = 0; i2 < len; i2 += 1) {
      data[i2] = data[i2] < level ? 0 : 255;
    }
  };
  Factory.addGetterSetter(Node, "threshold", 0.5, getNumberValidator(), Factory.afterSetFilter);

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/_FullInternals.js
  var Konva4 = Konva3.Util._assign(Konva3, {
    Arc,
    Arrow,
    Circle,
    Ellipse,
    Image: Image2,
    Label,
    Tag,
    Line,
    Path,
    Rect,
    RegularPolygon,
    Ring,
    Sprite,
    Star,
    Text,
    TextPath,
    Transformer,
    Wedge,
    /**
     * @namespace Filters
     * @memberof Konva
     */
    Filters: {
      Blur,
      Brightness,
      Brighten,
      Contrast,
      Emboss,
      Enhance,
      Grayscale,
      HSL,
      HSV,
      Invert,
      Kaleidoscope,
      Mask,
      Noise,
      Pixelate,
      Posterize,
      RGB,
      RGBA,
      Sepia,
      Solarize,
      Threshold
    }
  });

  // ../../../../../home/uablrek/lib/npm/lib/node_modules/konva/lib/index.js
  var lib_default = Konva4;

  // node_modules/@uablrek/hex-games/lib/grid.js
  var grid_exports = {};
  __export(grid_exports, {
    axialDistance: () => axialDistance,
    axialToHex: () => axialToHex,
    configure: () => configure,
    flatAxialToHex: () => flatAxialToHex,
    hexToAxial: () => hexToAxial,
    hexToPixel: () => hexToPixel,
    hmask: () => hmask,
    inRangeAxial: () => inRangeAxial,
    mapFunctions: () => mapFunctions,
    movementAxial: () => movementAxial,
    neighboursAxial: () => neighboursAxial,
    patternScale: () => patternScale,
    patternSvg: () => patternSvg,
    pixelToHex: () => pixelToHex,
    pointyAxialToHex: () => pointyAxialToHex
  });

  // node_modules/@uablrek/hex-games/lib/map.js
  var map_exports = {};
  __export(map_exports, {
    addUnit: () => addUnit,
    allHexes: () => allHexes,
    axMap: () => axMap,
    center: () => center2,
    createHex: () => createHex,
    getAxial: () => getAxial,
    getHex: () => getHex,
    height: () => height,
    hexMap: () => hexMap,
    init: () => init3,
    mask: () => mask,
    removeUnit: () => removeUnit,
    scroll: () => scroll,
    width: () => width
  });

  // node_modules/@uablrek/hex-games/lib/ui.js
  var ui_exports = {};
  __export(ui_exports, {
    board: () => board,
    center: () => center,
    clearKeys: () => clearKeys,
    env: () => env,
    getHelp: () => getHelp,
    imageFrom: () => imageFrom,
    info: () => info,
    init: () => init2,
    map: () => map,
    mapImage: () => mapImage,
    parseHelp: () => parseHelp,
    removeKeys: () => removeKeys,
    selected: () => selected,
    setClicks: () => setClicks,
    setKeys: () => setKeys,
    stage: () => stage,
    unitClick: () => unitClick
  });

  // node_modules/@uablrek/hex-games/lib/unit.js
  var unit_exports = {};
  __export(unit_exports, {
    UnitBox: () => UnitBox,
    addMark1: () => addMark1,
    addMark2: () => addMark2,
    addTxt: () => addTxt,
    addUnitGenerator: () => addUnitGenerator,
    c: () => c,
    config: () => config,
    defaultDragend: () => defaultDragend,
    fromImg: () => fromImg,
    getDeplyment: () => getDeplyment,
    init: () => init,
    moveTo: () => moveTo,
    pathAirRaw: () => pathAirRaw,
    place: () => place,
    regretMove: () => regretMove,
    remove: () => remove,
    removeMark1: () => removeMark1,
    removeMark2: () => removeMark2,
    rotateStack: () => rotateStack,
    scale: () => scale,
    setDragend: () => setDragend,
    setDragstart: () => setDragstart,
    setUgroup: () => setUgroup,
    setUnitArray: () => setUnitArray,
    side: () => side,
    snapToHex: () => snapToHex,
    toImages: () => toImages,
    toStr: () => toStr,
    unitTypePath: () => unitTypePath,
    units: () => units2
  });
  function polarToCartesian(centerX, centerY, radius, angleInDegrees) {
    const angleInRadians = (angleInDegrees - 90) * Math.PI / 180;
    return {
      x: centerX + radius * Math.cos(angleInRadians),
      y: centerY + radius * Math.sin(angleInRadians)
    };
  }
  function describeArc(x, y, radius, startAngle, endAngle) {
    const start = polarToCartesian(x, y, radius, endAngle);
    const end = polarToCartesian(x, y, radius, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";
    const d2 = [
      "M",
      start.x,
      start.y,
      "A",
      radius,
      radius,
      0,
      largeArcFlag,
      0,
      end.x,
      end.y
    ].join(" ");
    return d2;
  }
  var scale = 1;
  var units2 = [];
  var nations = {};
  var side = 55;
  var c = {
    // Rectangle
    rx: side * 0.2,
    ry: side * 0.18,
    rw: side * 0.55,
    rh: side * 0.35,
    // Stat
    tx: side * 0.48,
    ty: side * 0.58,
    tz: side * 0.38,
    // Lbl/ll
    lx: side * 0.78,
    ly: side * 0.4,
    lz: side * 0.18,
    llx: side * 0,
    // sz
    szx: side * 0.5,
    szy: side * 0,
    szz: side * 0.18,
    fontFamily: "sans-serif",
    fontStyle: "bold",
    cornerRadius: side * 0.12
  };
  function config(obj) {
    for (const p in obj)
      if (p in c) c[p] = obj[p];
  }
  var unitBase = new lib_default.Rect({
    height: side,
    width: side
  });
  var pathSq = `M0,1h${c.rw}v${c.rh}h${-c.rw}v${-c.rh - 1}`;
  var pathX = `M0,1l${c.rw},${c.rh}M0,${c.rh}l${c.rw},${-c.rh + 2}`;
  var pathPz = `M${c.rw * 0.3},${c.rh * 0.3}` + describeArc(side * 0.18, side / 5, 5, 180, 360) + describeArc(side * 0.38, side / 5, 5, 0, 180) + `h${-side * 0.2 - 1}m0,10h${side * 0.2 + 2}`;
  var pathCav = `M0,${c.rh + 1}L${c.rw},1`;
  var pathAirRaw = describeArc(side * 0.14, side / 5, 3, 175, 365) + describeArc(side * 0.4, side / 5, 3, 0, 185) + `l${-side * 0.26}},6m0,-6l${side * 0.26},6`;
  var pathAir = `M${c.rw * 0.3},${c.rh * 0.3}` + pathAirRaw;
  var paraPath = `M${c.rw * 0.25},${c.rh * 0.93}q${c.rw * 0.18},${-c.rh * 0.3},${c.rw * 0.25},0q${c.rw * 0.07},${-c.rh * 0.3},${c.rw * 0.25},0`;
  var unitTypePath = {
    res: pathSq,
    inf: pathSq + pathX,
    pz: pathSq + pathPz,
    mec: pathSq + pathX + pathPz,
    cav: pathSq + pathCav,
    air: pathSq + pathAir,
    par: pathSq + pathX + paraPath,
    rec: pathSq + pathCav + pathPz
  };
  function createImg(obj = {}) {
    const conf2 = {
      color: "olive",
      stroke: "black",
      type: "res",
      stat: "",
      sz: "",
      lbl: "",
      ll: ""
    };
    for (const prop in obj) {
      if (prop in conf2) conf2[prop] = obj[prop];
    }
    conf2.u = obj;
    if ("nat" in obj && obj.nat in nations) {
      if (!("color" in obj)) {
        conf2.color = nations[obj.nat].color;
        if ("stroke" in nations[obj.nat])
          conf2.stroke = nations[obj.nat].stroke;
      }
    }
    let u = new lib_default.Group({
      offset: { x: side / 2, y: side / 2 }
    });
    u.add(unitBase.clone({
      fill: conf2.color,
      name: "base"
    }));
    if (conf2.type in unitGenerators) {
      if (unitGenerators[conf2.type](conf2, u, side)) {
        if (scale != 1) u.scale({ x: scale, y: scale });
        return u;
      }
    }
    let upath = pathSq;
    if (conf2.type in unitTypePath) upath = unitTypePath[conf2.type];
    u.add(new lib_default.Path({
      data: upath,
      x: c.rx,
      y: c.ry,
      stroke: conf2.stroke
    }));
    return addTxt(conf2, u);
  }
  function addTxt(conf2, u) {
    if (conf2.stat) {
      let txt = new lib_default.Text({
        text: conf2.stat,
        x: c.tx,
        y: c.ty,
        fontSize: c.tz,
        fontStyle: c.fontStyle,
        fontFamily: c.fontFamily,
        fill: conf2.stroke,
        name: "stat"
      });
      txt.offsetX(txt.width() / 2);
      u.add(txt);
    }
    if (conf2.sz) {
      let stxt = new lib_default.Text({
        text: conf2.sz,
        fontSize: c.szz,
        fontFamily: c.fontFamily,
        fill: conf2.stroke
      });
      stxt.offsetX(stxt.width() / 2);
      stxt.position({ x: c.szx, y: c.szy });
      u.add(stxt);
    }
    if (conf2.lbl) {
      let txt = new lib_default.Text({
        text: conf2.lbl,
        fontSize: c.lz,
        fontFamily: c.fontFamily,
        fill: conf2.stroke
      });
      if (txt.width() < c.rw)
        txt.offsetX(txt.width() / 2);
      else
        txt.offsetX(txt.width() - c.rw / 2);
      txt.position({ x: c.lx, y: c.ly });
      txt.rotate(-90);
      u.add(txt);
    }
    if (conf2.ll) {
      let txt = new lib_default.Text({
        text: conf2.ll,
        fontSize: c.llz ? c.llz : c.lz,
        fontFamily: c.fontFamily,
        fill: conf2.stroke
      });
      if (txt.width() < c.rw)
        txt.offsetX(txt.width() / 2);
      else
        txt.offsetX(txt.width() - c.rw / 2);
      txt.position({ x: c.llx, y: c.ly });
      txt.rotate(-90);
      u.add(txt);
    }
    if (scale != 1) u.scale({ x: scale, y: scale });
    return u;
  }
  var unitGenerators = {
    art: ugenArt
  };
  function addUnitGenerator(type2, fn) {
    unitGenerators[type2] = fn;
  }
  function ugenArt(conf2, u) {
    u.add(new lib_default.Circle({
      fill: conf2.stroke,
      x: c.rx + c.rw / 2,
      y: c.ry + 1 + c.rh / 2,
      radius: c.rh / 4
    }));
    return false;
  }
  function setUnitArray(ua) {
    units2 = ua;
  }
  var ugroup;
  function setUgroup(ug) {
    ugroup = ug;
  }
  function fromImg(img) {
    let g2 = img.findAncestor("Group", true);
    i = Number(g2.id().substring(5));
    return units2[i];
  }
  function toStr(u) {
    const def = {
      nat: "earth",
      type: "res",
      stat: "",
      sz: "",
      lbl: ""
    };
    for (const prop in u) if (prop in def) def[prop] = u[prop];
    return `${def.nat},${def.type},${def.stat},${def.sz},${def.lbl}`;
  }
  function snapToHex(e) {
    const u = fromImg(e.target);
    const hex = grid_exports.pixelToHex(e.target.position());
    u.hex = hex;
    let pos = grid_exports.hexToPixel(hex);
    e.target.position(pos);
  }
  function place(u, hex, draggable = true) {
    if (u.hex) remove(u);
    map_exports.addUnit(u, hex);
    u.img.position(grid_exports.hexToPixel(hex));
    u.img.off("dragstart");
    u.img.off("dragend");
    u.img.draggable(draggable);
    if (draggable) {
      u.img.on("dragstart", dragstart);
      u.img.on("dragend", dragend);
    }
    if (ugroup)
      ugroup.add(u.img);
    else
      ui_exports.board.add(u.img);
    updateShadow(hex);
  }
  function updateShadow(hex) {
    if (!hex) return;
    let h = map_exports.getHex(hex);
    if (!h || !h.units) return;
    if (h.units.size > 1) {
      for (const u of h.units.values()) {
        let base = u.img.findOne(".base");
        base.shadowEnabled(true);
        base.shadowColor("gray");
        base.shadowBlur(10);
        base.shadowOffset({ x: 4, y: 4 });
      }
    } else {
      for (const u of h.units) {
        let base = u.img.findOne(".base");
        base.shadowEnabled(false);
      }
    }
  }
  function moveTo(u, hex, tween2 = true, mark = true) {
    if (!hex) return;
    u.ohex = u.hex;
    map_exports.removeUnit(u);
    map_exports.addUnit(u, hex);
    updateShadow(u.ohex);
    let pos = grid_exports.hexToPixel(hex);
    if (tween2 && u.ohex) {
      if (mark) addMark1(u, "red");
      const tween3 = new lib_default.Tween({
        node: u.img,
        x: pos.x,
        y: pos.y,
        duration: 0.5,
        easing: lib_default.Easings.EaseInOut,
        onFinish: () => tween3.destroy()
      });
      tween3.play();
    } else
      u.img.position(pos);
    updateShadow(hex);
  }
  function regretMove(u) {
    if (!u || !u.ohex) return;
    moveTo(u, u.ohex);
    u.ohex = null;
    removeMark1(u);
  }
  function remove(u) {
    if (!u || !u.hex) return;
    const hex = u.hex;
    map_exports.removeUnit(u);
    u.img.remove();
    updateShadow(hex);
  }
  function rotateStack(hex) {
    let h = map_exports.getHex(hex);
    if (!h) return;
    if (h.units && h.units.size > 1) {
      let bottomUnit, z = 1e6;
      for (const u of h.units) {
        if (u.img.zIndex() < z) {
          z = u.img.zIndex();
          bottomUnit = u;
        }
      }
      bottomUnit.img.moveToTop();
      return bottomUnit;
    }
    return null;
  }
  var dragend = defaultDragend;
  function setDragend(fn) {
    dragend = fn;
  }
  function defaultDragend(e) {
    const u = fromImg(e.target);
    delete u.ohex;
    const ohex = u.hex;
    const hex = grid_exports.pixelToHex(e.target.position());
    moveTo(u, hex, tween = false);
    if (!u.hex) {
      moveTo(u, ohex, tween = false);
    }
  }
  var dragstart = function(e) {
    e.target.moveToTop();
  };
  function setDragstart(fn) {
    dragstart = fn;
  }
  function getDeplyment(units4) {
    let ua = [];
    for (const u of units4) {
      if (!u.hex) continue;
      ua.push({ u: unit.toStr(u), hex: u.hex, i: u.i });
    }
    function cmp(a, b) {
      if (a.u == b.u) return 0;
      if (a.u < b.u) return 1;
      return -1;
    }
    return ua.sort(cmp);
  }
  var markTemplate = new lib_default.Rect({
    width: side / 6,
    height: side / 6
  });
  function addMark1(u, fill) {
    let mark = u.img.findOne(".mark1");
    if (mark) {
      mark.fill(fill);
      return;
    }
    mark = markTemplate.clone({
      x: 0,
      y: side / 10,
      fill,
      name: "mark1"
    });
    u.img.add(mark);
  }
  function removeMark1(u) {
    let mark = u.img.findOne(".mark1");
    if (mark) mark.destroy();
  }
  function addMark2(u, fill) {
    let mark = u.img.findOne(".mark2");
    if (mark) {
      mark.fill(fill);
      return;
    }
    mark = markTemplate.clone({
      x: 0,
      y: side / 3,
      fill,
      name: "mark2"
    });
    u.img.add(mark);
  }
  function removeMark2(u) {
    let mark = u.img.findOne(".mark2");
    if (mark) mark.destroy();
  }
  var unitBoxCnt = 0;
  var unitBoxes = /* @__PURE__ */ new Map();
  var unitSquareSide;
  var unitSquareTemplate;
  var UnitBox = class _UnitBox {
    cols = 4;
    text = "Units";
    box;
    destroyCallback;
    unitTypes = [];
    userRef;
    mustBeEmpty = false;
    destroyable = true;
    #sizeC = unitSquareSide + 6;
    #offsetX = 10;
    #offsetY = 50;
    #units = /* @__PURE__ */ new Set();
    #colCnt = [];
    constructor(obj = {}) {
      for (const prop in obj) {
        if (obj.hasOwnProperty(prop)) {
          this[prop] = obj[prop];
        }
      }
      if (this.unitTypes.length > 0) this.cols = this.unitTypes.length;
      for (let c2 = 0; c2 < this.cols; c2++) this.#colCnt.push(0);
      unitBoxCnt++;
      this.box = new lib_default.Group({
        name: "unitbox",
        id: `unitbox${unitBoxCnt}`,
        draggable: true
      });
      unitBoxes.set(this.box.id(), this);
      this.box.on("dragstart", (e) => e.target.moveToTop());
      let width3 = this.cols * this.#sizeC + this.#offsetX * 2;
      let height3 = side * scale + 100;
      this.box.add(new lib_default.Rect({
        x: 0,
        y: 0,
        width: width3,
        height: height3,
        fill: "gray",
        opacity: 0.75,
        cornerRadius: 20
      }));
      if (this.destroyable) {
        let close2 = box_exports.X.clone({
          x: width3 - 40,
          y: 15
        });
        box_exports.setStrokeX(close2, "white");
        this.box.add(close2);
        close2.on("click", _UnitBox.#destroy);
      }
      this.box.add(new lib_default.Text({
        x: 25,
        y: 15,
        fontSize: 22,
        fill: "white",
        text: this.text,
        name: "txt"
      }));
      for (let c2 = 0; c2 < this.cols; c2++) this.#addUnitSquare(c2);
    }
    #addUnitSquare(col) {
      this.box.add(unitSquareTemplate.clone({
        x: col * this.#sizeC + this.#offsetX,
        y: this.#offsetY
      }));
      this.box.add(new lib_default.Text({
        text: "0",
        fill: "white",
        x: col * this.#sizeC + 3 + this.#sizeC / 2,
        y: this.#offsetY + this.#sizeC,
        align: "center",
        name: `ctxt${col}`,
        fontStyle: c.fontStyle,
        fontSize: 16,
        fontFamily: c.fontFamily
      }));
      if (this.unitTypes.length == 0) return;
      for (const [c2, t] of this.unitTypes.entries()) {
        const img = createImg({
          color: "gray",
          stroke: "#bbbbbb",
          type: t.type,
          stat: t.stat
        });
        img.position({
          x: c2 * this.#sizeC + this.#sizeC / 2 + this.#offsetX - 3,
          y: this.#offsetY + this.#sizeC * 0.5 - 3
        });
        img.opacity(0.6);
        this.box.add(img);
      }
    }
    updateUnitSquare() {
      for (let c2 = 0; c2 < this.cols; c2++) {
        let name = `.ctxt${c2}`;
        let cnt = this.#colCnt[c2];
        this.box.findOne(name).text(`${cnt}`);
      }
    }
    updateText(txt) {
      this.box.findOne("txt").text(txt);
    }
    empty() {
      return this.#units.size == 0;
    }
    destroy() {
      if (this.mustBeEmpty && this.#units.size > 0) {
        alert("Please, place all units");
        return;
      }
      unitBoxes.delete(this.box.id());
      this.box.hide();
      for (const u of this.#units) {
        u.img.remove();
        u.img.off("dragend");
        u.img.off("dragstart");
        delete u.col;
      }
      this.#units.clear();
      this.box.destroy();
      if (this.destroyCallback) this.destroyCallback(this);
    }
    // Find this object from a child, e.g. on click
    static #me(e) {
      let box = e.target.findAncestor(".unitbox");
      return unitBoxes.get(box.id());
    }
    // This is a 'click' event callback
    static #destroy(e) {
      _UnitBox.#me(e).destroy();
    }
    // dragstart for units in the box
    static #dragstart(e) {
      _UnitBox.#me(e).place(e);
    }
    // dragend for units in the box
    static #dragend(e) {
      let u = fromImg(e.target);
      let hex = grid_exports.pixelToHex(e.target.position());
      place(u, hex);
    }
    place(e) {
      e.target.moveTo(this.box.getParent());
      e.target.moveToTop();
      let u = fromImg(e.target);
      this.#colCnt[u.col]--;
      this.updateUnitSquare();
      delete u.col;
      this.#units.delete(u);
    }
    addUnit(u, col) {
      if (this.#units.has(u)) return;
      if (typeof col == "undefined") {
        col = this.#findCol(u);
        if (col < 0) {
          alert("BUG: adding unknown unit to UnitBox");
          return;
        }
      }
      this.#units.add(u);
      u.col = col;
      this.#colCnt[col]++;
      this.updateUnitSquare();
      u.img.draggable(true);
      u.img.on("dragstart", _UnitBox.#dragstart);
      u.img.on("dragend", _UnitBox.#dragend);
      let x = col * this.#sizeC + this.#offsetX + side * scale / 2 + 3;
      let y = this.#offsetY + side * scale / 2 + 3;
      u.img.x(x);
      u.img.y(y);
      this.box.add(u.img);
    }
    #findCol(u) {
      for (const [i2, t] of this.unitTypes.entries()) {
        if (u.type == t.type) {
          if (u.type == "gen" || u.type == "ab")
            return i2;
          if (u.stat == t.stat) return i2;
        }
      }
      return -1;
    }
  };
  async function toImages(filterOut) {
    if (!filterOut) filterOut = () => false;
    function cImage(img) {
      const u = this;
      u.img.destroy();
      u.img = new lib_default.Group({
        offset: { x: side / 2 * scale, y: side / 2 * scale },
        id: `iunit${u.i}`
      });
      u.img.add(new lib_default.Image({
        image: img,
        name: "base"
      }));
    }
    const p = [];
    for (const u of units2) {
      if (filterOut(u)) continue;
      p.push(u.img.toImage({
        callback: cImage.bind(u)
      }));
    }
    return Promise.all(p);
  }
  function init(_units, _nations = {}, _scale = 1) {
    scale = _scale;
    units2 = _units;
    nations = _nations;
    unitBase.cornerRadius(c.cornerRadius);
    for (const [i2, u] of units2.entries()) {
      u.i = i2;
      u.img = createImg(u);
      u.img.id(`hunit${i2}`);
    }
    unitSquareSide = side * scale + 6;
    unitSquareTemplate = new lib_default.Rect({
      width: unitSquareSide,
      height: unitSquareSide,
      stroke: "#bbbbbb"
    });
  }

  // node_modules/@uablrek/hex-games/lib/ui.js
  var board;
  var map;
  var stage;
  var info;
  var conf = {
    container: "container",
    width: window.innerWidth,
    height: window.innerHeight
  };
  function init2(obj = {}) {
    for (let p in obj) conf[p] = obj[p];
    stage = new lib_default.Stage(conf);
    board = new lib_default.Layer({
      draggable: true,
      name: "board"
    });
    stage.add(board);
    info = new lib_default.Layer();
    stage.add(info);
    const observer = new ResizeObserver(() => {
      if (conf.resizeFn) {
        conf.resizeFn();
        return;
      }
      stage.size({
        width: window.innerWidth,
        height: window.innerHeight
      });
    });
    observer.observe(stage.container());
    stage.container().tabIndex = 1;
    stage.container().focus();
    stage.container().addEventListener("keydown", keydown);
    stage.container().addEventListener("keyup", keyup);
    return board;
  }
  var keyDown = /* @__PURE__ */ new Map();
  var keyUp = /* @__PURE__ */ new Map();
  function keydown(e) {
    if (e.repeat) return;
    const fn = keyDown.get(e.key);
    if (fn) fn(e);
  }
  function keyup(e) {
    if (e.repeat) return;
    const fn = keyUp.get(e.key);
    if (fn) fn(e);
  }
  function setKeys(keyDownFn, keyUpFn) {
    for (const kf of keyDownFn) keyDown.set(kf.key, kf.fn);
    if (!keyUpFn) return;
    for (const kf of keyUpFn) keyUp.set(kf.key, kf.fn);
  }
  function removeKeys(...keys) {
    for (const key of keys) {
      keyDown.delete(key);
      keyUp.delete(key);
    }
  }
  function clearKeys() {
    keyDown.clear();
    keyUp.clear();
  }
  async function imageFrom(data, conf2 = {}) {
    const img = new Image();
    img.src = data;
    await new Promise((resolve) => img.onload = resolve);
    conf2.image = img;
    return new lib_default.Image(conf2);
  }
  async function mapImage(mapData) {
    map = await imageFrom(mapData);
    map.addName("map");
    map.cache();
    return map;
  }
  function center(shape, mid = { x: 0.5, y: 0.5 }) {
    const pos = { x: stage.width() * mid.x, y: stage.height() * mid.y };
    if (shape) {
      pos.x -= shape.width() / 2;
      pos.y -= shape.height() / 2;
    }
    return pos;
  }
  var selected = {
    u: null,
    h: null,
    hex: null,
    fn: null,
    unitClick: null,
    boardClick: null
  };
  function setClicks(uClick, bClick, fn) {
    board.on("click", boardClick);
    for (const u of units2) {
      if (u.bimg) {
        u.fimg.on("click", unitClick);
        u.bimg.on("click", unitClick);
      } else
        u.img.on("click", unitClick);
    }
    if (uClick) selected.unitClick = uClick;
    if (bClick) selected.boardClick = bClick;
    if (fn) selected.fn = fn;
  }
  function unitClick(e) {
    selected.u = fromImg(e.target);
    selected.hex = selected.u.hex;
    selected.h = getHex(selected.u.hex);
    e.cancelBubble = true;
    if (selected.fn) selected.fn(e);
    if (selected.unitClick) selected.unitClick(e);
  }
  function boardClick(e) {
    const pos = board.getRelativePointerPosition();
    selected.hex = pixelToHex(pos);
    selected.h = getHex(selected.hex);
    selected.u = null;
    if (selected.fn) selected.fn(e);
    if (selected.boardClick) selected.boardClick(e);
  }
  var help = /* @__PURE__ */ new Map();
  var env = /* @__PURE__ */ new Map();
  function parseHelp(shelp) {
    shelp = shelp.replaceAll("\n", " ");
    shelp = shelp.replaceAll("^", "\n");
    const items = shelp.split("|");
    for (let i2 = 1; i2 < items.length; i2 += 2) {
      help.set(items[i2], items[i2 + 1].trim());
    }
  }
  function getHelp(key, _env = env) {
    if (!help.has(key)) return "";
    let txt = help.get(key);
    for (const [k2, v2] of _env.entries()) txt = txt.replace(k2, v2);
    return txt;
  }

  // node_modules/@uablrek/hex-games/lib/map.js
  var hexMap = /* @__PURE__ */ new Map();
  var axMap = /* @__PURE__ */ new Map();
  var allHexes = /* @__PURE__ */ new Set();
  var width = 0;
  var height = 0;
  function createHex(x, y) {
    let hex, ax, h, key;
    hex = { x, y };
    ax = hexToAxial(hex);
    h = { hex, ax };
    key = x + 1e3 * y;
    hexMap.set(key, h);
    key = ax.q + 1e3 * ax.r;
    axMap.set(key, h);
    allHexes.add(h);
    return h;
  }
  function init3(obj) {
    if ("width" in obj) width = obj.width;
    let mapHeight = 0;
    if ("height" in obj) height = obj.height;
    for (let x = 0; x < width; x++) {
      for (let y = 0; y < height; y++) {
        createHex(x, y);
      }
    }
    if (!obj.mapProperties) return;
    let maxWidth = 0;
    let maxHeight = 0;
    for (const hp of obj.mapProperties) {
      let h = getHex(hp.hex);
      if (hp.hex.x > maxWidth) maxWidth = hp.hex.x;
      if (hp.hex.y > maxHeight) maxHeight = hp.hex.y;
      if (!h) h = createHex(hp.hex.x, hp.hex.y);
      for (k in hp) h[k] = hp[k];
    }
    if (maxWidth > width) width = maxWidth;
    if (maxHeight > height) height = maxHeight;
  }
  function getHex(hex) {
    const k2 = hex.x + hex.y * 1e3;
    return hexMap.get(k2);
  }
  function getAxial(ax) {
    const k2 = ax.q + 1e3 * ax.r;
    return axMap.get(k2);
  }
  function removeUnit(u) {
    if (!u.hex) return;
    let h = getHex(u.hex);
    u.hex = null;
    if (h.units) h.units.delete(u);
  }
  function addUnit(u, hex) {
    let h = getHex(hex);
    if (!h) return;
    u.hex = hex;
    if (!h.units) h.units = /* @__PURE__ */ new Set();
    h.units.add(u);
  }
  function mask(hexes) {
    const mask2 = new lib_default.Group();
    for (const h of hexes) {
      mask2.add(hmask.clone({
        fill: "black",
        opacity: 0.3,
        position: hexToPixel(h.hex)
      }));
    }
    return mask2;
  }
  function scroll(e, clamp) {
    const ul = { x: -board.x(), y: -board.y() };
    const margin = 100;
    switch (e.key) {
      case "ArrowUp":
        ul.y -= board.height() - margin;
        break;
      case "ArrowDown":
        ul.y += board.height() - margin;
        break;
      case "ArrowLeft":
        ul.x -= board.width() - margin;
        break;
      case "ArrowRight":
        ul.x += board.width() - margin;
        break;
    }
    if (clamp) {
      if (ul.x < 0) ul.x = 0;
      if (ul.y < 0) ul.y = 0;
      const xmax = clamp.x - board.width();
      if (ul.x > xmax) ul.x = xmax;
      const ymax = clamp.y - board.height();
      if (ul.y > ymax) ul.y = ymax;
    }
    new lib_default.Tween({
      node: board,
      x: -ul.x,
      y: -ul.y,
      duration: 0.5,
      easing: lib_default.Easings.EaseInOut
    }).play();
  }
  function center2(pos) {
    const ul = { x: pos.x - board.width() / 2, y: pos.y - board.height() / 2 };
    new lib_default.Tween({
      node: board,
      x: -ul.x,
      y: -ul.y,
      duration: 0.5,
      easing: lib_default.Easings.EaseInOut
    }).play();
  }

  // node_modules/@uablrek/hex-games/lib/grid.js
  var hsize = 50;
  var hscale = 1;
  var osize = hsize * hscale * Math.sqrt(3);
  var odist = osize / 2;
  var gridOffset = { x: 0, y: 0 };
  var flattop = false;
  var hmask;
  function configure(size, scale2 = 1, offset = { x: 0, y: 0 }, _flattop = false) {
    hsize = size;
    hscale = scale2;
    gridOffset = offset;
    flattop = _flattop;
    osize = size * scale2 * Math.sqrt(3);
    odist = osize / 2;
    if (flattop) {
      pixelToHex = flatPixelToHex;
      hexToPixel = flatHexToPixel;
      hexToAxial = flatHexToAxial;
      axialToHex = flatAxialToHex;
    } else {
      pixelToHex = pointyPixelToHex;
      hexToPixel = pointyHexToPixel;
      hexToAxial = pointyHexToAxial;
      axialToHex = pointyAxialToHex;
    }
    hmask = new Konva.RegularPolygon({
      sides: 6,
      radius: hsize / 2 * 1.14,
      scaleY: scale2
    });
    if (flattop) hmask.rotate(90);
  }
  var pixelToHex = pointyPixelToHex;
  var hexToPixel = pointyHexToPixel;
  var hexToAxial = pointyHexToAxial;
  var axialToHex = pointyAxialToHex;
  function pointyPixelToHex(pos) {
    pos = { x: pos.x + gridOffset.x, y: pos.y + gridOffset.y };
    let x, y = Math.round(pos.y / odist - 0.42);
    if (y % 2 == 0) {
      x = Math.round(pos.x / hsize);
    } else {
      x = Math.round(pos.x / hsize - 0.5);
    }
    return { x, y };
  }
  function pointyHexToPixel(hex) {
    let x, y = Math.round(hex.y * odist + odist / 3);
    if (hex.y % 2 == 0) {
      x = Math.round(hex.x * hsize);
    } else {
      x = Math.round(hex.x * hsize + hsize / 2);
    }
    return { x: x - gridOffset.x, y: y - gridOffset.y };
  }
  function pointyHexToAxial(hex) {
    let q;
    if (hex.y % 2 == 0) {
      q = hex.x - hex.y / 2;
    } else {
      q = hex.x - (hex.y - 1) / 2;
    }
    return { q, r: hex.y };
  }
  function pointyAxialToHex(ax) {
    let x;
    if (ax.r % 2 == 0) {
      x = ax.q + ax.r / 2;
    } else {
      x = ax.q + (ax.r - 1) / 2;
    }
    return { x, y: ax.r };
  }
  function flatPixelToHex(pos) {
    pos = { x: pos.x + gridOffset.x, y: pos.y + gridOffset.y };
    let y, x = Math.round(pos.x / odist - 0.42);
    if (x % 2 == 0) {
      y = Math.round(pos.y / hsize);
    } else {
      y = Math.round(pos.y / hsize - 0.5);
    }
    return { x, y };
  }
  function flatHexToPixel(hex) {
    let y, x = Math.round(hex.x * odist + odist / 3);
    if (hex.x % 2 == 0) {
      y = Math.round(hex.y * hsize);
    } else {
      y = Math.round(hex.y * hsize + hsize / 2);
    }
    return { x: x - gridOffset.x, y: y - gridOffset.y };
  }
  function flatHexToAxial(hex) {
    let r;
    if (hex.x % 2 == 0) {
      r = hex.y - hex.x / 2;
    } else {
      r = hex.y - (hex.x - 1) / 2;
    }
    return { q: hex.x, r };
  }
  function flatAxialToHex(ax) {
    let y;
    if (ax.q % 2 == 0) {
      y = ax.r + ax.q / 2;
    } else {
      y = ax.r + (ax.q - 1) / 2;
    }
    return { x: ax.q, y };
  }
  function patternSvg(stroke = "black") {
    let d2 = osize;
    let s2 = (hsize / 2).toFixed(4);
    let d3 = (d2 / 3).toFixed(4);
    let d6 = (d2 / 6).toFixed(4);
    let p, pw, ph;
    if (flattop) {
      p = `m 0 ${s2} l ${d3} 0 l ${d6} -${s2} l ${d3} 0 l ${d6} ${s2} l -${d6} ${s2} l -${d3} 0 l -${d6} -${s2}`;
      pw = d2.toFixed(4);
      ph = hsize;
    } else {
      pw = hsize;
      ph = d2.toFixed(4);
      p = `m ${s2} 0 l 0 ${d3} l -${s2} ${d6} l 0 ${d3} l ${s2} ${d6} l ${s2} -${d6} l 0 -${d3} l -${s2} -${d6}`;
    }
    return `data:image/svg+xml,<svg width="${pw}" height="${ph}" viewBox="0 0 ${pw} ${ph}" xmlns="http://www.w3.org/2000/svg"><path fill="none" stroke="${stroke}" stroke-width="1" d="${p}" /></svg>`;
  }
  function patternScale() {
    let h = hsize / Math.round(hsize);
    let o = osize / Math.round(osize);
    if (flattop) return { x: o, y: h };
    return { x: h, y: o };
  }
  function mapFunctions(_getAxial, _blocked, _getMovementCost, _removeD) {
    getAxial2 = _getAxial;
    if (_blocked) blocked = _blocked;
    if (_getMovementCost) getMovementCost = _getMovementCost;
    if (_removeD) removeD = _removeD;
  }
  var getAxial2 = (ax) => ax;
  var blocked = (h, n, i2) => false;
  var removeD = function() {
    for (const h of allHexes) h.d = -1;
  };
  var getMovementCost = (h, n, i2, ref) => 1;
  function inRangeAxial(N, ax) {
    let s = /* @__PURE__ */ new Set();
    for (let q = -N; q <= N; q++) {
      for (let r = Math.max(-N, -q - N); r <= Math.min(+N, -q + N); r++) {
        let h = getAxial2({ r: ax.r + r, q: ax.q + q });
        if (h) s.add(h);
      }
    }
    return s;
  }
  function axialDistance(a, b) {
    let abs = Math.abs;
    return (abs(a.q - b.q) + abs(a.q + a.r - b.q - b.r) + abs(a.r - b.r)) / 2;
  }
  var neighbourOffset = [
    { r: -1, q: 1 },
    { r: 0, q: 1 },
    { r: 1, q: 0 },
    { r: 1, q: -1 },
    { r: 0, q: -1 },
    { r: -1, q: 0 }
  ];
  function neighboursAxial(ax) {
    let n = [];
    let me2 = getAxial2(ax);
    if (!me2) return n;
    for (const [i2, o] of neighbourOffset.entries()) {
      let h = getAxial2({ r: ax.r + o.r, q: ax.q + o.q });
      if (!h || blocked(me2, h, i2)) {
        n.push(void 0);
      } else
        n.push(h);
    }
    return n;
  }
  function movementAxial(N, ax, userRef) {
    removeD();
    let me2 = getAxial2(ax);
    let s = /* @__PURE__ */ new Set();
    crawl(N, me2, s, userRef);
    s.delete(me2);
    return s;
  }
  function crawl(N, h, s, userRef) {
    if (N < 0) return;
    if (s.has(h) && h.d >= N) return;
    h.d = N;
    s.add(h);
    if (N == 0) return;
    if (!h.neigh) h.neigh = neighboursAxial(h.ax);
    for (const [i2, n] of h.neigh.entries()) {
      if (!n) continue;
      let cost = getMovementCost(h, n, i2, userRef);
      crawl(N - cost, n, s, userRef);
    }
  }

  // node_modules/@uablrek/hex-games/lib/sequence.js
  var sequence_exports = {};
  __export(sequence_exports, {
    Sequence: () => Sequence,
    add: () => add,
    back: () => back,
    currentSequence: () => currentSequence,
    jump: () => jump,
    nextStep: () => nextStep,
    proceed: () => proceed,
    restore: () => restore,
    setTrace: () => setTrace,
    snapshot: () => snapshot
  });
  var sequences = /* @__PURE__ */ new Map();
  var top;
  var trace = function(seq) {
  };
  function setTrace(fn) {
    trace = fn;
  }
  function currentSequence() {
    if (!top) return null;
    let seq = top;
    while (seq.next) seq = sequences.get(seq.next);
    return seq;
  }
  function add(seq, _top = false) {
    sequences.set(seq.name, seq);
    if (_top) top = seq;
  }
  function snapshot() {
    if (!top) return [];
    let s = [];
    let seq = top;
    while (seq) {
      s.push({ name: seq.name, index: seq.index, next: seq.next });
      seq = sequences.get(seq.next);
    }
    return s;
  }
  function restore(s) {
    if (!s) return;
    let prev, seq;
    for (const si of s) {
      seq = sequences.get(si.name);
      seq.index = si.index;
      seq.next = si.next;
      seq.currentStep = seq.steps[seq.index];
      if (prev) seq.prev = prev;
      prev = seq.name;
    }
    return seq;
  }
  function nextStep() {
    if (!top) alert("No top sequence");
    let seq = top;
    while (seq.next) seq = sequences.get(seq.next);
    seq.nextStep();
  }
  function jump(from, _to, obj = {}) {
    let to = sequences.get(_to);
    from.next = to.name;
    to.prev = from.name;
    to.reset();
    for (const prop in obj) to[prop] = obj[prop];
    to.nextStep();
  }
  function back(seq) {
    let prev = sequences.get(seq.prev);
    delete seq.prev;
    delete prev.next;
    prev.nextStep();
  }
  function proceed(seq) {
    seq.nextStep();
  }
  var Sequence = class {
    name = "seq";
    prev;
    next;
    // step: { start:fn(), end:fn(), whatever...}
    steps = [];
    // an array of steps
    currentStep;
    index = 0;
    constructor(obj) {
      for (var prop in obj) {
        if (obj.hasOwnProperty(prop)) {
          this[prop] = obj[prop];
        }
      }
    }
    reset() {
      this.currentStep = null;
      this.index = 0;
    }
    nextStep() {
      if (!this.currentStep) {
        if (!this.steps || this.index >= this.steps.length) return;
        this.currentStep = this.steps[0];
        trace(this);
        if (this.currentStep.start) this.currentStep.start(this);
        return;
      }
      if (this.currentStep.end) this.currentStep.end(this);
      this.index++;
      if (this.index >= this.steps.length) {
        this.currentStep = null;
        trace(this);
        return;
      }
      this.currentStep = this.steps[this.index];
      trace(this);
      if (this.currentStep.start) this.currentStep.start(this);
    }
    repeatStep() {
      if (!this.currentStep) return;
      trace(this);
      if (this.currentStep.start) this.currentStep.start(this);
    }
    gotoStep(name) {
      for (const [i2, s] of this.steps.entries()) {
        if (s.name == name) {
          this.index = i2;
          this.currentStep = s;
          trace(this);
          if (s.start) s.start(this);
          return;
        }
      }
      alert(`FAIL: goto ${name} in ${this.name}`);
    }
  };

  // node_modules/@uablrek/hex-games/lib/box.js
  var box_exports = {};
  __export(box_exports, {
    X: () => X,
    choice: () => choice2,
    choiceBox: () => choiceBox,
    destroyCallback: () => destroyCallback,
    info: () => info2,
    setStrokeX: () => setStrokeX,
    update: () => update
  });
  var X = new lib_default.Group({ scale: { x: 0.3, y: 0.3 } });
  X.add(new lib_default.Rect({
    x: 2,
    y: 2,
    width: 76,
    height: 76,
    strokeWidth: 4
  }));
  X.add(new lib_default.Path({
    data: "M 15 15 L 65 65 M 15 65 L 65 15",
    strokeWidth: 10
  }));
  function setStrokeX(x, stroke) {
    for (const c2 of x.getChildren()) c2.stroke(stroke);
  }
  var callback;
  function destroyCallback(fn) {
    callback = fn;
  }
  function moveToTop(e) {
    e.target.moveToTop();
  }
  function destroyParent(e) {
    let button = e.target.findAncestor("Group");
    let me2 = e.target.findAncestor(".infobox");
    if (me2.callback) {
      if (me2.keys) removeKeys(me2.keys);
      me2.callback(button.name());
    } else if (callback) {
      if (callback(me2, button)) return;
    }
    me2.destroy();
  }
  function info2(obj = {}) {
    let conf2 = {
      x: 400,
      y: 300,
      text: "",
      label: "Info",
      fontSize: 18,
      fontFamily: "sans-serif",
      fill: "black",
      stroke: "gold",
      lineHeight: 1.2,
      align: "left",
      textColour: "white",
      destroyable: true
    };
    for (const prop in obj) conf2[prop] = obj[prop];
    let textObj = new lib_default.Text({
      x: 25,
      y: 45,
      fontSize: conf2.fontSize,
      fontFamily: conf2.fontFamily,
      lineHeight: conf2.lineHeight,
      fill: conf2.textColour,
      text: conf2.text,
      align: conf2.align,
      name: "text"
    });
    if (obj.width) textObj.width(obj.width - 50);
    const width3 = obj.width ? obj.width : textObj.width() + 50;
    const height3 = obj.height ? obj.height : textObj.height() + 60;
    let box = new lib_default.Group({
      draggable: true,
      x: conf2.x,
      y: conf2.y,
      name: "infobox"
    });
    if (conf2.callback) box.callback = conf2.callback;
    box.on("dragstart", moveToTop);
    box.add(new lib_default.Rect({
      x: 0,
      y: 0,
      width: width3,
      height: height3,
      fill: conf2.fill,
      stroke: conf2.stroke,
      strokeWidth: 4,
      cornerRadius: 20,
      name: "rect"
    }));
    if (conf2.destroyable) {
      const close2 = X.clone({
        x: width3 - 40,
        y: 15,
        name: "X"
      });
      setStrokeX(close2, conf2.stroke);
      box.add(close2);
      close2.on("click", destroyParent);
    }
    box.add(new lib_default.Text({
      x: 25,
      y: 15,
      fontSize: 20,
      fontFamily: "sans-serif",
      fill: conf2.stroke,
      text: conf2.label,
      name: "label"
    }));
    box.add(textObj);
    return box;
  }
  function update(box, txt, label) {
    let obj = box.findOne(".text");
    if (obj) obj.text(txt);
    if (label) {
      obj = box.findOne(".label");
      if (obj) obj.text(label);
    }
  }
  function choice2(obj = {}) {
    obj.destroyable = false;
    const infobox = info2(obj);
    const conf2 = {
      fill: "white",
      choices: ["OK"],
      text: "Hello, world"
    };
    for (const prop in obj) conf2[prop] = obj[prop];
    const buttons = choiceButtons(conf2.choices, conf2.fill);
    const bheight = buttons[0].findOne(".rect").height();
    const bwidth = buttons[0].findOne(".rect").width();
    const r = infobox.findOne(".rect");
    const iheight = r.height();
    r.height(iheight + bheight + 16);
    const rowwidth = (bwidth + 10) * buttons.length - 10;
    if (r.width() < rowwidth) r.width(rowwidth);
    let x = (r.width() - rowwidth) / 2 + 4;
    const y = iheight + 4;
    for (const b of buttons) {
      b.x(x);
      b.y(y);
      infobox.add(b);
      x += bwidth + 10;
    }
    return infobox;
  }
  function choiceButtons(labels, fill) {
    if (labels.length == 0) return [];
    const klabels = [];
    for (const l of labels) {
      klabels.push(new lib_default.Text({
        text: l,
        fontFamily: "sans-serif",
        fontSize: 20,
        align: "center",
        verticalAlign: "middle",
        fill
      }));
    }
    const buttons = [];
    let height3 = klabels[0].height() + 8;
    let width3 = 0;
    for (const kl of klabels)
      if (kl.width() > width3) width3 = kl.width();
    width3 += 16;
    for (const kl of klabels) {
      const b = new lib_default.Group({
        name: kl.text()
      });
      b.add(new lib_default.Rect({
        x: 0,
        y: 0,
        height: height3,
        width: width3,
        name: "rect",
        stroke: fill,
        cornerRadius: 6
      }));
      kl.height(height3);
      kl.width(width3);
      b.add(kl);
      b.on("click", destroyParent);
      buttons.push(b);
    }
    return buttons;
  }
  async function choiceBox(obj, layer, _center) {
    const cbox = choice2(obj);
    if (_center) cbox.position(center(cbox, obj.mid));
    layer.add(cbox);
    cbox.callback = function(value) {
      cbox.resolve(value);
    };
    if (obj.keys) {
      cbox.choices = obj.choices;
      for (const [i2, k2] of obj.keys.entries()) {
        const cb = function() {
          cbox.callback(cbox.choices[i2]);
          cbox.destroy();
        };
        setKeys([{ key: k2, fn: cb }]);
      }
    }
    return new Promise(function(resolve) {
      cbox.resolve = resolve;
    });
  }

  // node_modules/@uablrek/hex-games/lib/server.js
  var server_exports = {};
  __export(server_exports, {
    close: () => close,
    dieroll: () => dieroll,
    getUrl: () => getUrl,
    handleServerMessage: () => handleServerMessage,
    isValidWsUrl: () => isValidWsUrl,
    join: () => join,
    send: () => send,
    sseq: () => sseq
  });
  var log = console.log;
  var dbg = function() {
  };
  var wss = /* @__PURE__ */ new Map();
  var version = 1;
  async function join(client2, info3) {
    client2.id = 0;
    const url = client2.url ? client2.url : getUrl();
    dbg("Connect to", url);
    if (!URL.canParse(url)) return -1;
    const ws = new WebSocket(url);
    client2.ws = ws;
    wss.set(ws, client2);
    ws.onclose = cbClose;
    ws.onmessage = cbMessage;
    const rc = await new Promise(function(resolve) {
      client2.resolve = resolve;
    });
    if (rc != 0) return rc;
    return call(client2, {
      type: "server",
      info: info3
    });
  }
  function close(client2) {
    if (!client2.ws) return -1;
    client2.ws.close();
    client2.ws = null;
  }
  function send(client2, msg) {
    client2.ws.send(JSON.stringify(msg));
  }
  async function dieroll(client2, die) {
    if (!die) die = "1d6";
    const reply = await call(client2, {
      type: "server",
      request: true,
      dieroll: die
    });
    return reply.dieroll;
  }
  function cbClose(e) {
    const client2 = wss.get(this);
    dbg("server.cbClose", client2.id);
    wss.delete(client2.ws);
    if (client2.resolve)
      client2.resolve(-1);
    else if (client2.cbClose)
      client2.cbClose();
  }
  function cbMessage(e) {
    const client2 = wss.get(this);
    const msg = JSON.parse(e.data);
    dbg("server.cbMessage", client2.id, msg);
    if (msg.type == "server") {
      if (msg.version) {
        if (msg.version != version) {
          client2.err = `Version: expected ${version}, got ${msg.version}`;
          client2.resolve(-1);
        } else {
          client2.id = msg.client;
          client2.resolve(0);
        }
        client2.resolve = null;
        return;
      }
      if (msg.join) {
        client2.resolve(0);
        client2.resolve = null;
        return;
      }
    }
    if (!asyncReturn(client2, msg, msg)) client2.cbMessage(msg);
  }
  function asyncReturn(client2, msg, rc) {
    if (client2.resolve && msg.request) {
      client2.resolve(rc);
      delete client2.resolve;
      delete msg.request;
      return true;
    }
    return false;
  }
  function getUrl(g2) {
    let url = "";
    const myUrl = new URL(location.href);
    if (myUrl.protocol != "file:") {
      url = "ws://" + myUrl.host + "/ws";
    }
    let param;
    param = myUrl.searchParams.get("server");
    g2.server = param ? param : url;
    if (!isValidWsUrl(g2.server)) g2.server = "";
    param = myUrl.searchParams.get("mode");
    if (!param && g2.server)
      g2.mode = "pvp";
    else
      g2.mode = param == "ai" || param == "pvp" ? param : "solitarie";
    if (!g2.server && g2.mode == "pvp") g2.mode = "solitarie";
    param = myUrl.searchParams.get("side");
    if (param) g2.side = param;
    param = myUrl.searchParams.get("slot");
    g2.slot = param ? param : "0";
    param = myUrl.searchParams.get("scenario");
    if (param) g2.scenario = param;
  }
  async function call(client2, msg) {
    msg.request = true;
    client2.ws.send(JSON.stringify(msg));
    return new Promise(function(resolve) {
      client2.resolve = resolve;
    });
  }
  function isValidWsUrl(string) {
    try {
      const newUrl = new URL(string);
      return newUrl.protocol == "ws:" || newUrl.protocol == "wss:";
    } catch (err) {
      return false;
    }
  }
  function handleServerMessage(client2, msg, g2) {
    if (msg.version) {
      return;
    }
    if (msg.connected) {
      if (g2.mode != "pvp") return;
      if (g2.me && g2.me != "None") {
        g2.me = "None";
        client2.ws.close();
        wss.delete(client2.ws);
        client2.ws = null;
        client2.id = 0;
        sequence_exports.jump({}, "connection-failed");
        return;
      }
      if (msg.connected.length < 2) return;
      msg.connected.sort(function(a, b) {
        return a - b;
      });
      if (client2.id == msg.connected[0]) {
        g2.me = g2.sides[0];
      } else if (client2.id == msg.connected[1]) {
        g2.me = g2.sides[1];
      }
      sequence_exports.nextStep();
      return;
    }
  }
  var sseq = new sequence_exports.Sequence({
    updateInfo: function(key) {
    },
    g: {},
    client: {},
    updateInfo: function() {
    },
    name: "server.seq",
    steps: [
      {
        start: function(seq) {
          if (!seq.g.server) {
            sequence_exports.back(seq);
            return;
          }
          seq.nextStep();
        }
      },
      {
        name: "Connect to Server",
        start: function(seq) {
          seq.client.url = seq.g.server;
          seq.updateInfo(this.name);
          join(seq.client, {}).then(sequence_exports.nextStep);
        }
      },
      {
        //name: "Connect Result",
        start: function(seq) {
          if (!seq.client.id) {
            connectRetry(seq, 5);
            return;
          }
          log("Connected as client:", seq.client.id);
          seq.nextStep();
        }
      },
      {
        name: "Waiting for other player",
        start: function(seq) {
          if (seq.g.mode != "pvp") {
            sequence_exports.back(seq);
            return;
          }
          seq.g.me = "None";
          seq.updateInfo(this.name);
        }
      },
      { start: sequence_exports.back }
    ]
  });
  function connectRetry(seq, delay) {
    if (delay) {
      ui_exports.env.set("DELAY", `${delay}`);
      seq.updateInfo("Connection Failed");
      setTimeout(connectRetry, 1e3, seq, delay - 1);
    } else {
      seq.gotoStep("Connect to Server");
    }
  }

  // scenario-1939.json
  var scenario_1939_default = {
    version: 6,
    type: "scenario",
    scenario: "1939/Campaign",
    turn: { year: 1939, season: "fall" },
    orderOfDeployment: ["po", "it", "fr", "uk", "su", "ge"],
    al: {
      active: ["po", "fr", "uk"],
      neutral: ["su", "us"]
    },
    ax: {
      active: ["ge"],
      neutral: ["it"]
    },
    status: {
      ge: {
        brp: 150,
        controls: ["ge"]
      },
      it: {
        brp: 75,
        controls: ["it", "li"]
      },
      uk: {
        brp: 125,
        controls: ["uk", "cy", "iq", "pa", "tr", "eg", "ml", "gi"]
      },
      fr: {
        brp: 85,
        controls: ["fr", "mo", "al", "ts", "le"]
      },
      su: {
        brp: 90,
        controls: ["su"]
      },
      us: {
        brp: 270,
        controls: ["us"]
      }
    },
    deployment: { units: [{ u: "fr,inf,2-3,,Alp", hex: { x: 17, y: 32 } }, { u: "fr,inf,2-3,,Col", hex: { x: 37, y: 33 } }, { u: "fr,inf,2-3,,6", hex: { x: 10, y: 29 } }, { u: "fr,inf,2-3,,7", hex: { x: 15, y: 13 } }, { u: "fr,inf,2-3,,8", hex: { x: 16, y: 22 } }, { u: "fr,inf,2-3,,10", hex: { x: 16, y: 20 } }, { u: "fr,inf,2-3,,11", hex: { x: 15, y: 21 } }, { u: "fr,inf,2-3,,13", hex: { x: 16, y: 14 } }, { u: "fr,inf,2-3,,17", hex: { x: 16, y: 15 } }, { u: "fr,inf,2-3,,16", hex: { x: 17, y: 17 } }, { u: "fr,inf,2-3,,18", hex: { x: 17, y: 16 } }, { u: "fr,inf,2-3,,24", hex: { x: 18, y: 16 } }, { u: "fr,pz,3-5,,1", hex: { x: 14, y: 15 } }, { u: "fr,air,5-4,,", hex: { x: 14, y: 18 } }, { u: "fr,air,5-4,,", hex: { x: 13, y: 14 } }, { u: "fr,ab,,,", hex: { x: 14, y: 16 } }, { u: "fr,res,1,,", hex: { x: 16, y: 17 } }, { u: "fr,res,1,,", hex: { x: 15, y: 12 } }, { u: "fr,nav,9,,", hex: { x: 11, y: 14 } }, { u: "fr,nav,9,,", hex: { x: 15, y: 22 } }, { u: "fr,nav,9,,", hex: { x: 15, y: 22 } }, { u: "su,inf,2-3,,3", hex: { x: 30, y: 15 } }, { u: "su,inf,2-3,,4", hex: { x: 30, y: 11 } }, { u: "su,inf,2-3,,5", hex: { x: 29, y: 15 } }, { u: "su,inf,2-3,,6", hex: { x: 30, y: 9 } }, { u: "su,inf,2-3,,7", hex: { x: 31, y: 4 } }, { u: "su,inf,1-3,,13", hex: { x: 30, y: 14 } }, { u: "su,inf,1-3,,14", hex: { x: 30, y: 12 } }, { u: "su,inf,1-3,,16", hex: { x: 29, y: 13 } }, { u: "su,inf,1-3,,18", hex: { x: 31, y: 10 } }, { u: "su,inf,1-3,,19", hex: { x: 31, y: 8 } }, { u: "su,inf,1-3,,20", hex: { x: 31, y: 18 } }, { u: "su,inf,1-3,,21", hex: { x: 29, y: 16 } }, { u: "su,inf,1-3,,22", hex: { x: 29, y: 17 } }, { u: "su,inf,1-3,,23", hex: { x: 30, y: 6 } }, { u: "su,inf,1-3,,24", hex: { x: 43, y: 21 } }, { u: "su,inf,1-3,,26", hex: { x: 35, y: 15 } }, { u: "su,inf,1-3,,27", hex: { x: 32, y: 20 } }, { u: "su,pz,3-5,,3 Me", hex: { x: 31, y: 13 } }, { u: "su,pz,3-5,,11 Tk", hex: { x: 30, y: 17 } }, { u: "su,pz,3-5,,13 Me", hex: { x: 36, y: 8 } }, { u: "su,air,5-4,,", hex: { x: 31, y: 9 } }, { u: "su,air,5-4,,", hex: { x: 30, y: 11 } }, { u: "su,nav,9,,", hex: { x: 34, y: 22 } }, { u: "su,nav,9,,", hex: { x: 31, y: 4 } }, { u: "su,nav,9,,", hex: { x: 34, y: 22 } }, { u: "tu,inf,2-3,,1", hex: { x: 32, y: 31 } }, { u: "tu,inf,2-3,,2", hex: { x: 33, y: 31 } }, { u: "tu,inf,2-3,,3", hex: { x: 30, y: 30 } }, { u: "tu,inf,2-3,,4", hex: { x: 30, y: 28 } }, { u: "tu,inf,2-3,,5", hex: { x: 32, y: 26 } }, { u: "tu,inf,2-3,,6", hex: { x: 31, y: 26 } }, { u: "tu,inf,2-3,,7", hex: { x: 29, y: 27 } }, { u: "tu,pz,2-5,,1", hex: { x: 35, y: 30 } }, { u: "tu,pz,2-5,,2", hex: { x: 34, y: 27 } }, { u: "tu,air,2-4,,Turk", hex: { x: 31, y: 27 } }, { u: "tu,air,2-4,,Turk", hex: { x: 31, y: 27 } }, { u: "tu,nav,2,,", hex: { x: 30, y: 29 } }, { u: "tu,nav,2,,", hex: { x: 30, y: 29 } }, { u: "tu,nav,2,,", hex: { x: 30, y: 29 } }, { u: "sp,inf,2-3,,Galicia", hex: { x: 8, y: 22 } }, { u: "sp,inf,2-3,,Castilla", hex: { x: 8, y: 22 } }, { u: "sp,inf,2-3,,Aragon", hex: { x: 5, y: 25 } }, { u: "sp,inf,2-3,,Navarr", hex: { x: 10, y: 24 } }, { u: "sp,inf,2-3,,Granad", hex: { x: 11, y: 23 } }, { u: "sp,inf,2-3,,Cordob", hex: { x: 6, y: 26 } }, { u: "sp,inf,2-3,,Andalu", hex: { x: 6, y: 26 } }, { u: "sp,air,2-4,,Sp", hex: { x: 7, y: 26 } }, { u: "sp,air,2-4,,Sp", hex: { x: 8, y: 22 } }, { u: "sp,air,2-4,,Sp", hex: { x: 8, y: 22 } }, { u: "sp,nav,2,,", hex: { x: 9, y: 26 } }, { u: "sp,nav,2,,", hex: { x: 9, y: 26 } }, { u: "sp,nav,2,,", hex: { x: 9, y: 26 } }, { u: "sp,nav,2,,", hex: { x: 9, y: 26 } }, { u: "sp,pz,2-5,,Madrid", hex: { x: 6, y: 25 } }, { u: "nu,inf,1-3,,", hex: { x: 21, y: 3 } }, { u: "nu,inf,1-3,,", hex: { x: 22, y: 4 } }, { u: "nu,inf,1-3,,", hex: { x: 17, y: 14 } }, { u: "nu,inf,1-3,,", hex: { x: 17, y: 13 } }, { u: "nu,inf,1-3,,", hex: { x: 16, y: 12 } }, { u: "nu,inf,1-3,,", hex: { x: 21, y: 9 } }, { u: "nu,inf,1-3,,", hex: { x: 27, y: 15 } }, { u: "nu,inf,1-3,,", hex: { x: 27, y: 14 } }, { u: "nu,inf,1-3,,", hex: { x: 26, y: 14 } }, { u: "nu,inf,1-3,,", hex: { x: 25, y: 13 } }, { u: "nu,inf,1-3,,", hex: { x: 26, y: 12 } }, { u: "nu,inf,1-3,,", hex: { x: 27, y: 12 } }, { u: "nu,inf,1-3,,", hex: { x: 27, y: 13 } }, { u: "nu,inf,1-3,,", hex: { x: 24, y: 4 } }, { u: "nu,inf,1-3,,", hex: { x: 23, y: 5 } }, { u: "nu,inf,2-3,,", hex: { x: 16, y: 11 } }, { u: "nu,inf,2-3,,", hex: { x: 16, y: 13 } }, { u: "nu,inf,2-3,,", hex: { x: 27, y: 14 } }, { u: "nu,inf,2-3,,", hex: { x: 26, y: 13 } }, { u: "nu,inf,2-3,,", hex: { x: 26, y: 13 } }, { u: "nu,inf,2-3,,", hex: { x: 25, y: 23 } }, { u: "nu,inf,2-3,,", hex: { x: 24, y: 23 } }, { u: "nu,inf,2-3,,", hex: { x: 25, y: 22 } }, { u: "nu,inf,2-3,,", hex: { x: 24, y: 22 } }, { u: "nu,inf,2-3,,", hex: { x: 25, y: 22 } }, { u: "nu,inf,2-3,,", hex: { x: 24, y: 6 } }, { u: "nu,inf,2-3,,", hex: { x: 23, y: 8 } }, { u: "nu,inf,2-3,,", hex: { x: 24, y: 5 } }, { u: "nu,inf,2-3,,", hex: { x: 25, y: 4 } }, { u: "nu,inf,2-3,,", hex: { x: 24, y: 5 } }, { u: "nu,inf,2-3,,", hex: { x: 25, y: 4 } }, { u: "nu,inf,2-3,,", hex: { x: 25, y: 5 } }, { u: "nu,inf,2-3,,", hex: { x: 25, y: 5 } }, { u: "nu,inf,2-3,,", hex: { x: 24, y: 6 } }, { u: "nu,inf,2-3,,", hex: { x: 23, y: 8 } }, { u: "nu,inf,2-3,,", hex: { x: 27, y: 30 } }, { u: "nu,inf,2-3,,", hex: { x: 28, y: 30 } }, { u: "nu,inf,2-3,,", hex: { x: 27, y: 30 } }, { u: "nu,inf,2-3,,", hex: { x: 28, y: 30 } }, { u: "nu,air,1-4,,", hex: { x: 16, y: 11 } }, { u: "nu,air,1-4,,", hex: { x: 16, y: 13 } }, { u: "nu,air,1-4,,", hex: { x: 21, y: 9 } }, { u: "nu,air,1-4,,", hex: { x: 26, y: 13 } }, { u: "nu,air,1-4,,", hex: { x: 26, y: 13 } }, { u: "nu,air,1-4,,", hex: { x: 25, y: 22 } }, { u: "nu,air,1-4,,", hex: { x: 25, y: 22 } }, { u: "nu,air,1-4,,", hex: { x: 25, y: 5 } }, { u: "nu,air,1-4,,", hex: { x: 25, y: 5 } }, { u: "nu,air,1-4,,", hex: { x: 25, y: 5 } }, { u: "nu,air,1-4,,", hex: { x: 28, y: 30 } }, { u: "nu,nav,2,,", hex: { x: 25, y: 5 } }, { u: "nu,nav,2,,", hex: { x: 25, y: 5 } }, { u: "bu,inf,1-3,,Bulg", hex: { x: 30, y: 24 } }, { u: "bu,inf,1-3,,Bulg", hex: { x: 29, y: 26 } }, { u: "bu,inf,1-3,,Bulg", hex: { x: 27, y: 25 } }, { u: "bu,inf,1-3,,Bulg", hex: { x: 31, y: 24 } }, { u: "bu,air,1-4,,Bulg", hex: { x: 27, y: 25 } }, { u: "ru,inf,2-3,,Rum", hex: { x: 31, y: 22 } }, { u: "ru,inf,2-3,,Rum", hex: { x: 29, y: 19 } }, { u: "ru,inf,1-3,,Rum", hex: { x: 29, y: 22 } }, { u: "ru,inf,1-3,,Rum", hex: { x: 28, y: 19 } }, { u: "ru,inf,1-3,,Rum", hex: { x: 30, y: 22 } }, { u: "ru,inf,1-3,,Rum", hex: { x: 30, y: 23 } }, { u: "ru,inf,1-3,,Rum", hex: { x: 30, y: 20 } }, { u: "ru,inf,1-3,,Rum", hex: { x: 30, y: 21 } }, { u: "ru,air,1-4,,Rum", hex: { x: 29, y: 23 } }, { u: "hu,inf,2-3,,Hun", hex: { x: 24, y: 19 } }, { u: "hu,inf,1-3,,Hun", hex: { x: 25, y: 19 } }, { u: "hu,inf,1-3,,Hun", hex: { x: 26, y: 19 } }, { u: "hu,inf,1-3,,Hun", hex: { x: 27, y: 18 } }, { u: "hu,inf,1-3,,Hun", hex: { x: 26, y: 19 } }, { u: "hu,inf,1-3,,Hun", hex: { x: 26, y: 20 } }, { u: "hu,inf,1-3,,Hun", hex: { x: 27, y: 18 } }, { u: "hu,air,1-4,,Hun", hex: { x: 24, y: 19 } }, { u: "fi,air,1-4,,Finn", hex: { x: 28, y: 4 } }, { u: "fi,inf,2-3,,Finn", hex: { x: 30, y: 4 } }, { u: "fi,inf,2-3,,Finn", hex: { x: 31, y: 2 } }, { u: "fi,inf,2-3,,Finn", hex: { x: 31, y: 1 } }, { u: "fi,inf,2-3,,Finn", hex: { x: 30, y: 3 } }, { u: "fi,inf,2-3,,Finn", hex: { x: 30, y: 3 } }, { u: "it,inf,3-3,,Celere", hex: { x: 17, y: 21 } }, { u: "it,inf,1-3,,Libya", hex: { x: 19, y: 35 } }, { u: "it,inf,1-3,,14", hex: { x: 21, y: 27 } }, { u: "it,inf,1-3,,16", hex: { x: 27, y: 37 } }, { u: "it,inf,1-3,,17", hex: { x: 24, y: 27 } }, { u: "it,inf,1-3,,20", hex: { x: 21, y: 31 } }, { u: "it,inf,1-3,,35", hex: { x: 20, y: 23 } }, { u: "it,inf,3-3,,Alpini", hex: { x: 17, y: 20 } }, { u: "it,pz,2-5,,1", hex: { x: 20, y: 24 } }, { u: "it,air,5-4,,", hex: { x: 19, y: 25 } }, { u: "it,air,5-4,,", hex: { x: 18, y: 23 } }, { u: "it,nav,9,,", hex: { x: 21, y: 26 } }, { u: "it,nav,9,,", hex: { x: 21, y: 26 } }, { u: "it,nav,9,,", hex: { x: 22, y: 27 } }, { u: "it,nav,9,,", hex: { x: 22, y: 27 } }, { u: "uk,inf,3-4,,1 BEF", hex: { x: 31, y: 39 } }, { u: "uk,inf,3-4,,2 BEF", hex: { x: 13, y: 11 } }, { u: "uk,inf,3-4,,5", hex: { x: 13, y: 12 } }, { u: "uk,inf,1-3,,Egypt", hex: { x: 31, y: 38 } }, { u: "uk,inf,1-3,,Palest", hex: { x: 36, y: 37 } }, { u: "uk,inf,1-3,,Malta", hex: { x: 20, y: 33 } }, { u: "uk,pz,4-5,,13", hex: { x: 13, y: 12 } }, { u: "uk,pz,2-5,,WDF", hex: { x: 32, y: 38 } }, { u: "uk,air,5-4,,", hex: { x: 11, y: 11 } }, { u: "uk,air,5-4,,", hex: { x: 14, y: 11 } }, { u: "uk,air,1-4,,", hex: { x: 33, y: 38 } }, { u: "uk,air,1-4,,", hex: { x: 33, y: 38 } }, { u: "uk,air,1-4,,", hex: { x: 5, y: 27 } }, { u: "uk,air,1-4,,", hex: { x: 20, y: 33 } }, { u: "uk,nav,9,,", hex: { x: 14, y: 6 } }, { u: "uk,nav,9,,", hex: { x: 13, y: 12 } }, { u: "uk,nav,9,,", hex: { x: 13, y: 12 } }, { u: "uk,nav,9,,", hex: { x: 35, y: 38 } }, { u: "uk,nav,9,,", hex: { x: 5, y: 27 } }, { u: "uk,nav,9,,", hex: { x: 5, y: 27 } }, { u: "ge,inf,3-3,,1", hex: { x: 19, y: 16 } }, { u: "ge,inf,3-3,,2", hex: { x: 29, y: 4 } }, { u: "ge,inf,3-3,,3", hex: { x: 18, y: 17 } }, { u: "ge,inf,3-3,,4", hex: { x: 25, y: 11 } }, { u: "ge,inf,3-3,,6", hex: { x: 25, y: 11 } }, { u: "ge,inf,3-3,,7", hex: { x: 26, y: 17 } }, { u: "ge,inf,3-3,,8", hex: { x: 26, y: 17 } }, { u: "ge,inf,3-3,,9", hex: { x: 20, y: 10 } }, { u: "ge,pz,4-6,,57", hex: { x: 26, y: 11 } }, { u: "ge,pz,4-6,,2 SS", hex: { x: 26, y: 11 } }, { u: "ge,pz,4-6,,14", hex: { x: 25, y: 17 } }, { u: "ge,pz,4-6,,19", hex: { x: 25, y: 17 } }, { u: "ge,air,5-4,,", hex: { x: 22, y: 12 } }, { u: "ge,air,5-4,,", hex: { x: 24, y: 15 } }, { u: "ge,air,5-4,,", hex: { x: 23, y: 11 } }, { u: "ge,air,5-4,,", hex: { x: 26, y: 10 } }, { u: "ge,ab,,,", hex: { x: 20, y: 11 } }, { u: "ge,ab,,,", hex: { x: 23, y: 13 } }, { u: "ge,nav,9,,", hex: { x: 26, y: 10 } }, { u: "ge,nav,9,,", hex: { x: 19, y: 11 } }] },
    initialDeployment: [
      { cnt: 8, type: "ge,inf,3-3" },
      { cnt: 4, type: "ge,pz,4-6" },
      { cnt: 4, type: "ge,air,5-4" },
      { cnt: 2, type: "ge,nav,9" },
      { cnt: 3, type: "uk,inf,3-4" },
      { cnt: 3, type: "uk,inf,1-3" },
      { cnt: 1, type: "uk,pz,4-5" },
      { cnt: 1, type: "uk,pz,2-5" },
      { cnt: 2, type: "uk,air,5-4" },
      { cnt: 4, type: "uk,air,1-4" },
      { cnt: 6, type: "uk,nav,9" },
      { cnt: 12, type: "fr,inf,2-3" },
      { cnt: 1, type: "fr,pz,3-5" },
      { cnt: 2, type: "fr,res,1" },
      { cnt: 2, type: "fr,air,5-4" },
      { cnt: 3, type: "fr,nav,9" },
      { cnt: 12, type: "su,inf,1-3" },
      { cnt: 5, type: "su,inf,2-3" },
      { cnt: 3, type: "su,pz,3-5" },
      { cnt: 3, type: "su,nav,9" },
      { cnt: 2, type: "su,air,5-4" },
      { cnt: 2, type: "it,inf,3-3" },
      { cnt: 6, type: "it,inf,1-3" },
      { cnt: 1, type: "it,pz,2-5" },
      { cnt: 4, type: "it,nav,9" },
      { cnt: 2, type: "it,air,5-4" }
    ],
    allowableBuilds: [
      {
        units: [
          { cnt: 20, type: "ge,inf,3-3" },
          { cnt: 8, type: "ge,pz,4-6" },
          { cnt: 2, type: "ge,nav,9" },
          { cnt: 2, type: "ge,air,5-4" },
          { cnt: 1, type: "ge,par,3-3" },
          { cnt: 8, type: "ge,res,1" },
          { cnt: 3, type: "uk,inf,3-4" },
          { cnt: 2, type: "uk,pz,4-5" },
          { cnt: 6, type: "uk,res,1" },
          { cnt: 3, type: "uk,nav,9" },
          { cnt: 1, type: "uk,air,5-4" },
          { cnt: 4, type: "fr,inf,2-3" },
          { cnt: 2, type: "fr,pz,3-5" },
          { cnt: 2, type: "fr,res,1" },
          { cnt: 5, type: "su,inf,3-3" },
          { cnt: 5, type: "su,inf,2-3" },
          { cnt: 3, type: "su,inf,1-3" },
          { cnt: 3, type: "su,pz,3-5" },
          { cnt: 1, type: "su,air,5-4" },
          { cnt: 4, type: "it,inf,2-3" },
          { cnt: 1, type: "it,pz,2-5" },
          { cnt: 1, type: "it,nav,9" },
          { cnt: 6, type: "it,res,1" }
        ]
      },
      {
        turn: { year: 1942, season: "spring" },
        units: [
          { cnt: 1, type: "it,par" },
          { cnt: 1, type: "it,nav,9" },
          { cnt: 15, type: "su,inf,3-3" },
          { cnt: 4, type: "su,pz,4-5" },
          { cnt: 2, type: "su,par" },
          { cnt: 10, type: "us,inf,3-4" },
          { cnt: 1, type: "us,pz,5-6" },
          { cnt: 4, type: "us,nav,9" },
          { cnt: 2, type: "us,air,5-4" }
        ]
      },
      {
        turn: { year: 1942, season: "summer" },
        units: [
          { cnt: 1, type: "uk,inf,3-4" },
          { cnt: 1, type: "uk,pz,4-5" },
          { cnt: 1, type: "uk,par,3-3" },
          { cnt: 1, type: "uk,nav,9" },
          { cnt: 5, type: "us,inf,3-4" },
          { cnt: 4, type: "us,pz,5-6" },
          { cnt: 3, type: "us,nav,9" },
          { cnt: 3, type: "us,air,5-4" },
          { cnt: 1, type: "us,par,3-3" },
          { cnt: 7, type: "us,res,1" }
        ]
      },
      {
        turn: { year: 1943, season: "spring" },
        units: [
          { cnt: 2, type: "ge,pz,5-6" }
        ]
      },
      {
        turn: { year: 1944, season: "spring" },
        units: [
          { cnt: 1, type: "ge,pz,4-6" },
          { cnt: 3, type: "ge,inf,3-3" },
          { cnt: 6, type: "ge,inf,1-3" }
        ]
      }
    ]
  };

  // help.txt
  var help_default = `|Welcome|

This is a browser version of the board game "Rise and Decline of the
Third Reich" from 1975, by Avalon Hill.
^
^Enter - Proceed
^Space - Rotate stack
^i - Toggle the Info Box
^arrows - scroll map (or drag it)
^
^Version:

|Waiting for other player|

You are playing in PvP mode. The other player must connect before we
can proceed.
^
^As the first player, you will play as Axis

|deployment-po-1939|

Deploy Polish units.
^
^'l' - Deploy automatically (you may dragunits afterwards)
^
^3 x 2-3
^7 x 1-3
^2 x 1-4 air

|deployment-it-1939|
Deploy Italian units.
^
^'l' - Deploy automatically (you may drag units afterwards)
^
^At least:
^1 x 1-3 in Albania
^2 x 1-3 in Libya
^All fleets in the Mediterranian

|deployment-fr-1939|
Deploy French units. Hit 'l' to deploy automatically (you may drag
units afterwards)
^
^At least:
^1 x 2-3 in Lebanon-Syria
^1 x 2-3 in Morocco, Tunisia or Algeria 

|deployment-uk-1939|
Deploy British units. Hit 'l' to deploy automatically (you may drag
units afterwards)
^
^At least:
^1x1-3 in Palestine
^1x1-3, 1x1-4 air in Malta
^1x1-3, 1x2-5 pz, 2x1-4 air, 1xNav in Egypt
^1x1-4 air, 2xNav in Gibraltar

|deployment-su-1939|
Deploy USSR units. Hit 'l' to deploy automatically (you may drag
units afterwards)
^
^At least:
^1x2-3 in Leningrad
^1x3-5 pz in Moscow
^1x1-3 in Odessa
^1x1-3 in Kharkov
^1x1-3 in Grozny

|deployment-ge-1939|
Deploy German units. Hit 'l' to deploy automatically (you may drag
units afterwards)
^
^At least:
^20 air/ground cf on the east front
^
^As most:
^20 air/ground cf in minor allies (max 5 in Finland)

|Order of Play|

The side with the highest combined BRP goes first. Germany and Italy
is always combined, even when Italy i neutral. US is included spring
1942, and USSR when war is declared.
^
^You must select the first player manually. In PvP games, the
Axis player makes the choice

|Declaration of War (DoW)|

Click on a land to declare war. The other player will deploy minor
country forces.
^
^The game doesn't know about DoW, so this is only about
deployment. Major countries, and their controlled minor countries,
are ignored, as well as neutral countries without forces.
^
^The Axis player always deploys the minor allies. So, to activate a
minor ally, the Axis player may "declare war" on it in this phase.

|Movement|

Drag any unit
^
^The game will not check if the move is legal (but your opponent in
PvP will)

|Unit Construction|

Drag units from the UnitBox to the map
^
^No bookkeeping is made by the game. You must keep track of
BRP yourself outside the game

|Strategic Redeployment (SR)|

Drag any units
^
^Limits:
^Germany - 9
^Italy - 5
^Britain - 7
^France - 5
^USSR -6
^USA - 10

|Remove units|

'd' - Toggle delete mode. The pointer will change shape
^
^In delete mode, click on units to remove them
^
^Unsupplied, and overstacked units are removed here (after Unit
Construction)
^
^Units owned by the non-active player may be deleted as result of
conquest of a country.
^
If France is conquered, remove half of the factors in main France
rounded up. These become Vichy forces in the next step.

|Control|

The active player may take control over countries (including colonies)
by clicking on them.

|Attrition resolution|

On all fronts where Attrition was selected. The non-active player may
remove any unit.
^
'd' - Toggle delete mode. The pointer will change shape
^
^In delete mode, click on units to remove them

|Offensive Option|
's' - Skip the Offensive sequence
^'x' - Bring up combine/split box for the clicked unit
^'d' - Toggle delete mode. The pointer changes shape
^
^Both players may delete any unit during the offensive sequence.
The active player, which is the defender during defensive missions,
may drag any friendly unit.
^
^The Combat Result Table (CRT) will be shown during the offensive sequence

|Attacker naval+air|

The active player announces naval missions, and performs counter air
missions.
^
^Counter air:
^
^Both sides roll a die. The side with more factors adds the difference.
National modifications:
^
^0 - Germany, Britain, US
^-1 - Russia, France, Italy
^-2 - All others
^
^The side with lower (modified) die roll removes the difference

|Defender inteception+DAS|

The defender allocates Defensive Air Support to ground units.
^
^The defender may intecept any naval missions with air o fleets

|Sea Transport Missions|

Succesful sea transport missions are concluded, and fleets returns to
their base.

|Airborne drops|

Drop airborne units

|Combat|

Resolve ground attacks. Exploiting units are moved to breakthrough
hexes

|Exploitation|

Exploiting units move and attack. Unused air and airborne units may be
used, but no naval units.

|YSS|

Year Start Sequence
^
^The game does no bookkeeping, so this is informative.
^
^In PvP mode, the Axis is the active player, but YSS is performed by both 

|SW resolution|

Strategic Warfare Resolution

|BRP calculation|

^Growth rate:
^Germany - 50%
^Italy - 20%
^Britain - 40%
^France - 30%
^USSR - 30%
^US - 60%

|Game Ended|

The game has ended. Welcome back

`;

  // rdtr-map.json
  var rdtr_map_default = [{ hex: { x: 20, y: 10 }, nat: "ge", prop: "pps", edges: "x..xx." }, { hex: { x: 21, y: 10 }, nat: "ge", prop: "s", edges: "xxx..x" }, { hex: { x: 19, y: 10 }, nat: "ge", prop: "s", edges: "xx..xx" }, { hex: { x: 18, y: 11 }, nat: "ge", prop: "ps" }, { hex: { x: 19, y: 11 }, nat: "ge", prop: "pBs", edges: "x....." }, { hex: { x: 20, y: 11 }, nat: "ge", prop: "B" }, { hex: { x: 21, y: 11 }, nat: "ge", edges: ".....x" }, { hex: { x: 22, y: 10 }, nat: "ge", prop: "ps", edges: "xx..xx" }, { hex: { x: 22, y: 11 }, nat: "ge", prop: "ps", edges: "xxr..." }, { hex: { x: 23, y: 11 }, nat: "ge", prop: "cs", edges: "x...xx" }, { hex: { x: 24, y: 12 }, nat: "ge" }, { hex: { x: 23, y: 12 }, nat: "ge", edges: "...rrr" }, { hex: { x: 22, y: 12 }, nat: "ge", prop: "CO", edges: ".r...." }, { hex: { x: 21, y: 12 }, nat: "ge" }, { hex: { x: 20, y: 12 }, nat: "ge" }, { hex: { x: 19, y: 12 }, nat: "ge" }, { hex: { x: 18, y: 13 }, nat: "ge", prop: "Occf", edges: "....r." }, { hex: { x: 18, y: 14 }, nat: "ge", prop: "Ocf", edges: "...rrr" }, { hex: { x: 19, y: 14 }, nat: "ge" }, { hex: { x: 19, y: 13 }, nat: "ge" }, { hex: { x: 20, y: 13 }, nat: "ge" }, { hex: { x: 21, y: 13 }, nat: "ge" }, { hex: { x: 22, y: 13 }, nat: "ge", edges: "rr...." }, { hex: { x: 23, y: 13 }, nat: "ge", edges: "...rr." }, { hex: { x: 24, y: 14 }, nat: "ge", edges: "...rr." }, { hex: { x: 23, y: 14 }, nat: "ge", edges: "rr...." }, { hex: { x: 22, y: 14 }, nat: "ge", prop: "c" }, { hex: { x: 21, y: 14 }, nat: "ge", prop: "Oc" }, { hex: { x: 20, y: 14 }, nat: "ge" }, { hex: { x: 18, y: 15 }, nat: "ge", prop: "cf", edges: "...rr." }, { hex: { x: 19, y: 15 }, nat: "ge" }, { hex: { x: 20, y: 15 }, nat: "ge" }, { hex: { x: 21, y: 15 }, nat: "ge" }, { hex: { x: 22, y: 15 }, nat: "ge" }, { hex: { x: 23, y: 15 }, nat: "ge", edges: "rr...." }, { hex: { x: 24, y: 15 }, nat: "ge", prop: "Oc", edges: "....r." }, { hex: { x: 24, y: 16 }, nat: "ge" }, { hex: { x: 23, y: 16 }, nat: "ge" }, { hex: { x: 22, y: 16 }, nat: "ge", prop: "c" }, { hex: { x: 21, y: 16 }, nat: "ge" }, { hex: { x: 20, y: 16 }, nat: "ge", prop: "c" }, { hex: { x: 19, y: 16 }, nat: "ge", prop: "cf", edges: "....r." }, { hex: { x: 18, y: 17 }, nat: "ge", edges: "...xrr" }, { hex: { x: 19, y: 17 }, nat: "ge" }, { hex: { x: 20, y: 17 }, nat: "ge", prop: "c" }, { hex: { x: 21, y: 17 }, nat: "ge" }, { hex: { x: 22, y: 17 }, nat: "ge" }, { hex: { x: 23, y: 17 }, nat: "ge" }, { hex: { x: 24, y: 17 }, nat: "ge" }, { hex: { x: 25, y: 17 }, nat: "ge", prop: "M" }, { hex: { x: 26, y: 17 }, nat: "ge", prop: "M" }, { hex: { x: 24, y: 18 }, nat: "ge" }, { hex: { x: 23, y: 18 }, nat: "ge", prop: "c" }, { hex: { x: 22, y: 18 }, nat: "ge" }, { hex: { x: 21, y: 18 }, nat: "ge", prop: "M" }, { hex: { x: 20, y: 18 }, nat: "ge", prop: "M" }, { hex: { x: 19, y: 18 }, nat: "ge", prop: "M" }, { hex: { x: 20, y: 19 }, nat: "ge" }, { hex: { x: 21, y: 19 }, nat: "ge" }, { hex: { x: 22, y: 19 }, nat: "ge", prop: "c" }, { hex: { x: 26, y: 10 }, nat: "ge", prop: "pBse", edges: "x....x" }, { hex: { x: 25, y: 11 }, nat: "ge", edges: "...rr.", prop: "e" }, { hex: { x: 26, y: 11 }, nat: "ge", prop: "e" }, { hex: { x: 27, y: 10 }, nat: "ge", prop: "e" }, { hex: { x: 15, y: 12 }, nat: "fr", prop: "pBs", edges: "x...xx" }, { hex: { x: 14, y: 13 }, nat: "fr", prop: "Bcs", edges: "...xxx" }, { hex: { x: 15, y: 13 }, nat: "fr" }, { hex: { x: 16, y: 14 }, nat: "fr" }, { hex: { x: 15, y: 14 }, nat: "fr", edges: "...rr." }, { hex: { x: 14, y: 14 }, nat: "fr", prop: "s", edges: "xr...x" }, { hex: { x: 13, y: 14 }, nat: "fr", prop: "Bcs" }, { hex: { x: 12, y: 13 }, nat: "fr", prop: "pBs", edges: "xx..xx" }, { hex: { x: 12, y: 14 }, nat: "fr", prop: "Bcs" }, { hex: { x: 11, y: 14 }, nat: "fr", prop: "pBs" }, { hex: { x: 10, y: 13 }, nat: "fr", prop: "s" }, { hex: { x: 10, y: 14 }, nat: "fr", prop: "ps" }, { hex: { x: 11, y: 15 }, nat: "fr", prop: "ps", edges: "..rxx." }, { hex: { x: 12, y: 15 }, nat: "fr", edges: "..rr.." }, { hex: { x: 13, y: 15 }, nat: "fr", edges: "..rr.." }, { hex: { x: 14, y: 15 }, nat: "fr", prop: "CO", edges: "rr.r.." }, { hex: { x: 15, y: 15 }, nat: "fr", edges: "...rr." }, { hex: { x: 16, y: 15 }, nat: "fr", prop: "c" }, { hex: { x: 17, y: 16 }, nat: "fr", prop: "cf" }, { hex: { x: 18, y: 16 }, nat: "fr", edges: "rrr...", prop: "f" }, { hex: { x: 17, y: 17 }, nat: "fr", prop: "cf", edges: ".rxx.." }, { hex: { x: 16, y: 17 }, nat: "fr" }, { hex: { x: 15, y: 17 }, nat: "fr" }, { hex: { x: 16, y: 16 }, nat: "fr" }, { hex: { x: 15, y: 16 }, nat: "fr", edges: "r..rr." }, { hex: { x: 14, y: 16 }, nat: "fr", edges: "rr...r" }, { hex: { x: 13, y: 16 }, nat: "fr", edges: "r....r" }, { hex: { x: 12, y: 16 }, nat: "fr", edges: "r....r" }, { hex: { x: 11, y: 16 }, nat: "fr", prop: "s", edges: "x..xxx" }, { hex: { x: 11, y: 17 }, nat: "fr", prop: "ps", edges: "...xx." }, { hex: { x: 12, y: 17 }, nat: "fr" }, { hex: { x: 13, y: 17 }, nat: "fr" }, { hex: { x: 14, y: 17 }, nat: "fr", edges: "r....." }, { hex: { x: 16, y: 18 }, nat: "fr" }, { hex: { x: 15, y: 18 }, nat: "fr", edges: "...rr." }, { hex: { x: 14, y: 18 }, nat: "fr", prop: "Cv", edges: ".r...." }, { hex: { x: 13, y: 18 }, nat: "fr", prop: "v" }, { hex: { x: 12, y: 18 }, nat: "fr", prop: "c", edges: "...rx." }, { hex: { x: 11, y: 18 }, nat: "fr", prop: "Bs", edges: "xx.xxx" }, { hex: { x: 11, y: 19 }, nat: "fr", edges: "rr...." }, { hex: { x: 10, y: 19 }, nat: "fr", prop: "s", edges: "x..xxx" }, { hex: { x: 11, y: 20 }, nat: "fr", prop: "s" }, { hex: { x: 12, y: 20 }, nat: "fr", prop: "cv", edges: "r....." }, { hex: { x: 12, y: 19 }, nat: "fr", edges: "...rr.", prop: "v" }, { hex: { x: 13, y: 19 }, nat: "fr", prop: "v" }, { hex: { x: 13, y: 20 }, nat: "fr", prop: "v" }, { hex: { x: 12, y: 21 }, nat: "fr", prop: "v" }, { hex: { x: 13, y: 21 }, nat: "fr", prop: "v" }, { hex: { x: 14, y: 20 }, nat: "fr", edges: ".r....", prop: "v" }, { hex: { x: 14, y: 19 }, nat: "fr", edges: "rrr...", prop: "v" }, { hex: { x: 15, y: 19 }, nat: "fr", edges: ".x..r.", prop: "vcO" }, { hex: { x: 16, y: 20 }, nat: "fr", prop: "Mv" }, { hex: { x: 15, y: 21 }, nat: "fr", prop: "Mv", edges: "....r." }, { hex: { x: 15, y: 20 }, nat: "fr", edges: "...rrr", prop: "v" }, { hex: { x: 14, y: 21 }, nat: "fr", prop: "sv", edges: "rrrx.." }, { hex: { x: 15, y: 22 }, nat: "fr", prop: "psv", edges: "..xxxr" }, { hex: { x: 16, y: 22 }, nat: "fr", prop: "sv" }, { hex: { x: 17, y: 24 }, nat: "fr", prop: "pBs4", edges: ".xxxxx" }, { hex: { x: 17, y: 23 }, nat: "fr", prop: "s4", edges: "xxx.xx" }, { hex: { x: 18, y: 19 }, nat: "it", prop: "M" }, { hex: { x: 19, y: 19 }, nat: "it", prop: "M" }, { hex: { x: 17, y: 20 }, nat: "it", prop: "c" }, { hex: { x: 18, y: 20 }, nat: "it", prop: "Oc" }, { hex: { x: 19, y: 20 }, nat: "it", edges: "..rr.." }, { hex: { x: 20, y: 20 }, nat: "it", edges: "..rr.." }, { hex: { x: 21, y: 20 }, nat: "it", edges: "...r.." }, { hex: { x: 21, y: 21 }, nat: "it", prop: "ps", edges: "...xx." }, { hex: { x: 20, y: 21 }, nat: "it", prop: "ps", edges: "rxx..r" }, { hex: { x: 19, y: 21 }, nat: "it", edges: "r....r" }, { hex: { x: 18, y: 21 }, nat: "it", edges: "r....." }, { hex: { x: 17, y: 21 }, nat: "it", prop: "Ops", edges: "..xx.." }, { hex: { x: 16, y: 21 }, nat: "it", prop: "s" }, { hex: { x: 18, y: 22 }, nat: "it", prop: "ps", edges: "...xxx" }, { hex: { x: 19, y: 22 }, nat: "it", prop: "c" }, { hex: { x: 20, y: 22 }, nat: "it", prop: "s" }, { hex: { x: 20, y: 23 }, nat: "it", prop: "Bs" }, { hex: { x: 19, y: 23 }, nat: "it", prop: "M" }, { hex: { x: 18, y: 23 }, nat: "it", prop: "ps", edges: "...xx." }, { hex: { x: 19, y: 24 }, nat: "it", prop: "s" }, { hex: { x: 20, y: 24 }, nat: "it", prop: "M" }, { hex: { x: 21, y: 24 }, nat: "it", prop: "s" }, { hex: { x: 19, y: 25 }, nat: "it", prop: "COs" }, { hex: { x: 20, y: 25 }, nat: "it", prop: "Mc" }, { hex: { x: 21, y: 25 }, nat: "it", prop: "s" }, { hex: { x: 22, y: 25 }, nat: "it", prop: "s", edges: "xxx..x" }, { hex: { x: 22, y: 26 }, nat: "it", prop: "4" }, { hex: { x: 21, y: 26 }, nat: "it", prop: "ps4" }, { hex: { x: 21, y: 27 }, nat: "it", prop: "Bs4" }, { hex: { x: 22, y: 27 }, nat: "it", prop: "pBs4", edges: "..x..." }, { hex: { x: 23, y: 26 }, nat: "it", prop: "s4", edges: "xx...x" }, { hex: { x: 23, y: 27 }, nat: "it", prop: "ps4", edges: "xx.x.." }, { hex: { x: 24, y: 28 }, nat: "it", prop: "s4", edges: "xxxxx." }, { hex: { x: 23, y: 28 }, nat: "it", prop: "s4", edges: "xxx..x" }, { hex: { x: 22, y: 28 }, nat: "it", prop: "s4" }, { hex: { x: 22, y: 29 }, nat: "it", prop: "s4" }, { hex: { x: 22, y: 30 }, nat: "it", prop: "s4", edges: ".xxxcx" }, { hex: { x: 21, y: 30 }, nat: "it", prop: "ps4", edges: "xc...x" }, { hex: { x: 20, y: 30 }, nat: "it", prop: "s4" }, { hex: { x: 19, y: 30 }, nat: "it", prop: "s4" }, { hex: { x: 19, y: 31 }, nat: "it", prop: "s4" }, { hex: { x: 20, y: 31 }, nat: "it", prop: "s4" }, { hex: { x: 21, y: 31 }, nat: "it", prop: "Bcs4", edges: "xxxx.." }, { hex: { x: 16, y: 27 }, nat: "it", prop: "Bs4" }, { hex: { x: 17, y: 27 }, nat: "it", prop: "ps4" }, { hex: { x: 17, y: 26 }, nat: "it", prop: "4" }, { hex: { x: 17, y: 25 }, nat: "it", prop: "s4", edges: "xxx..x" }, { hex: { x: 16, y: 25 }, nat: "it", prop: "s4", edges: "x...xx" }, { hex: { x: 16, y: 26 }, nat: "it", prop: "s4" }, { hex: { x: 31, y: 32 }, nat: "it", prop: "s", edges: "xxxxxx" }, { hex: { x: 25, y: 10 }, nat: "po", prop: "ps", edges: "x..rxx" }, { hex: { x: 24, y: 11 }, nat: "po", prop: "s", edges: "rr...x" }, { hex: { x: 25, y: 12 }, nat: "po", edges: "rr...." }, { hex: { x: 26, y: 12 }, nat: "po", edges: "..rrr." }, { hex: { x: 27, y: 12 }, nat: "po", edges: "...r.." }, { hex: { x: 27, y: 11 }, nat: "po" }, { hex: { x: 28, y: 11 }, nat: "po", prop: "E" }, { hex: { x: 29, y: 10 }, nat: "po", prop: "cE" }, { hex: { x: 30, y: 10 }, nat: "po", prop: "E" }, { hex: { x: 29, y: 11 }, nat: "po", prop: "E" }, { hex: { x: 29, y: 12 }, nat: "po", prop: "E" }, { hex: { x: 28, y: 12 }, nat: "po" }, { hex: { x: 28, y: 13 }, nat: "po", prop: "mE" }, { hex: { x: 27, y: 13 }, nat: "po", edges: "...rr." }, { hex: { x: 26, y: 13 }, nat: "po", prop: "CO", edges: "rr.rrr" }, { hex: { x: 25, y: 13 }, nat: "po", edges: "rr...." }, { hex: { x: 24, y: 13 }, nat: "po", prop: "c" }, { hex: { x: 25, y: 14 }, nat: "po", prop: "c" }, { hex: { x: 26, y: 14 }, nat: "po", edges: "rrr..." }, { hex: { x: 27, y: 14 }, nat: "po", edges: "r..rr." }, { hex: { x: 28, y: 14 }, nat: "po", prop: "cE" }, { hex: { x: 29, y: 14 }, nat: "po", prop: "mE" }, { hex: { x: 28, y: 15 }, nat: "po", prop: "E" }, { hex: { x: 28, y: 16 }, nat: "po", prop: "OcE" }, { hex: { x: 27, y: 15 }, nat: "po", edges: "...rr." }, { hex: { x: 26, y: 15 }, nat: "po", edges: "rr..rr" }, { hex: { x: 25, y: 15 }, nat: "po", edges: ".r...." }, { hex: { x: 25, y: 16 }, nat: "po" }, { hex: { x: 26, y: 16 }, nat: "po", prop: "Oc" }, { hex: { x: 27, y: 16 }, nat: "po", edges: "r....." }, { hex: { x: 28, y: 17 }, nat: "po", prop: "ME" }, { hex: { x: 27, y: 17 }, nat: "po", prop: "M" }, { hex: { x: 28, y: 18 }, nat: "po" }, { hex: { x: 15, y: 2 }, nat: "uk", prop: "ps", edges: "xxxcxx" }, { hex: { x: 14, y: 3 }, nat: "uk", prop: "s", edges: "cxxx.x" }, { hex: { x: 13, y: 3 }, nat: "uk", prop: "Ms", edges: "x.r.xx" }, { hex: { x: 13, y: 4 }, nat: "uk", prop: "Ms", edges: ".rxxxx" }, { hex: { x: 14, y: 4 }, nat: "uk", prop: "M" }, { hex: { x: 15, y: 4 }, nat: "uk", prop: "s", edges: "xxx..x" }, { hex: { x: 14, y: 5 }, nat: "uk", prop: "s", edges: ".xxx.." }, { hex: { x: 13, y: 5 }, nat: "uk", prop: "M" }, { hex: { x: 12, y: 5 }, nat: "uk", prop: "Ms", edges: "x.xxxx" }, { hex: { x: 11, y: 5 }, nat: "uk", prop: "s", edges: "xx..xx" }, { hex: { x: 12, y: 6 }, nat: "uk", prop: "ps", edges: "xxx..." }, { hex: { x: 13, y: 6 }, nat: "uk", prop: "cs", edges: "..xxxx" }, { hex: { x: 14, y: 6 }, nat: "uk", prop: "ps", edges: "xx...." }, { hex: { x: 14, y: 7 }, nat: "uk", prop: "s", edges: "xxx..." }, { hex: { x: 13, y: 7 }, nat: "uk", prop: "s", edges: "....xx" }, { hex: { x: 14, y: 8 }, nat: "uk" }, { hex: { x: 15, y: 8 }, nat: "uk", prop: "s", edges: "xxx..x" }, { hex: { x: 13, y: 8 }, nat: "uk", prop: "cs" }, { hex: { x: 12, y: 8 }, nat: "uk", prop: "s", edges: "x..xxx" }, { hex: { x: 12, y: 9 }, nat: "uk", prop: "Ms" }, { hex: { x: 13, y: 9 }, nat: "uk", prop: "Occ" }, { hex: { x: 14, y: 9 }, nat: "uk", prop: "s", edges: ".xx..." }, { hex: { x: 14, y: 10 }, nat: "uk", prop: "c" }, { hex: { x: 15, y: 10 }, nat: "uk", prop: "Bs", edges: "xx...x" }, { hex: { x: 15, y: 11 }, nat: "uk", prop: "ps", edges: "xxxxx." }, { hex: { x: 14, y: 11 }, nat: "uk", prop: "ps", edges: ".xxx.." }, { hex: { x: 13, y: 11 }, nat: "uk", prop: "CO", edges: "..rrr." }, { hex: { x: 13, y: 10 }, nat: "uk", prop: "Oc" }, { hex: { x: 12, y: 10 }, nat: "uk", prop: "s" }, { hex: { x: 11, y: 9 }, nat: "uk", prop: "s", edges: "xx.xxx" }, { hex: { x: 11, y: 11 }, nat: "uk", prop: "ps" }, { hex: { x: 12, y: 11 }, nat: "uk", edges: ".r...." }, { hex: { x: 10, y: 11 }, nat: "uk", prop: "s" }, { hex: { x: 12, y: 12 }, nat: "uk", prop: "Bs", edges: "..xxx." }, { hex: { x: 13, y: 12 }, nat: "uk", prop: "ppBs", edges: "r.xx.." }, { hex: { x: 14, y: 12 }, nat: "uk", prop: "Bs", edges: "xxxx.r" }, { hex: { x: 22, y: 1 }, nat: "sw" }, { hex: { x: 23, y: 1 }, nat: "sw" }, { hex: { x: 24, y: 1 }, nat: "sw" }, { hex: { x: 25, y: 1 }, nat: "sw", prop: "s", edges: "xxx..x" }, { hex: { x: 25, y: 2 }, nat: "sw", prop: "s" }, { hex: { x: 24, y: 2 }, nat: "sw" }, { hex: { x: 23, y: 2 }, nat: "sw" }, { hex: { x: 23, y: 3 }, nat: "sw" }, { hex: { x: 24, y: 3 }, nat: "sw", prop: "s" }, { hex: { x: 25, y: 4 }, nat: "sw", prop: "s", edges: "xx.x.." }, { hex: { x: 25, y: 5 }, nat: "sw", prop: "COps" }, { hex: { x: 24, y: 5 }, nat: "sw", prop: "s", edges: "x.x..." }, { hex: { x: 24, y: 4 }, nat: "sw" }, { hex: { x: 23, y: 4 }, nat: "sw" }, { hex: { x: 22, y: 5 }, nat: "sw", edges: ".xx..." }, { hex: { x: 21, y: 5 }, nat: "sw", prop: "s", edges: "x..xxx" }, { hex: { x: 22, y: 6 }, nat: "sw", prop: "s", edges: "....x." }, { hex: { x: 23, y: 6 }, nat: "sw", edges: ".x...x" }, { hex: { x: 23, y: 5 }, nat: "sw", edges: "....x." }, { hex: { x: 24, y: 6 }, nat: "sw", prop: "Bs", edges: ".x..x." }, { hex: { x: 24, y: 7 }, nat: "sw", prop: "s", edges: "xxx..." }, { hex: { x: 23, y: 7 }, nat: "sw" }, { hex: { x: 22, y: 7 }, nat: "sw" }, { hex: { x: 21, y: 7 }, nat: "sw", prop: "s", edges: "...xxx" }, { hex: { x: 22, y: 8 }, nat: "sw", prop: "s", edges: "...xx." }, { hex: { x: 23, y: 8 }, nat: "sw", prop: "Bs" }, { hex: { x: 24, y: 8 }, nat: "sw", prop: "s", edges: ".xx..." }, { hex: { x: 25, y: 8 }, nat: "sw", prop: "s", edges: "xxxxxx" }, { hex: { x: 22, y: 9 }, nat: "sw", prop: "s", edges: ".xxxx." }, { hex: { x: 32, y: 1 }, nat: "su", edges: "xx...x", prop: "2" }, { hex: { x: 32, y: 2 }, nat: "su", prop: "2" }, { hex: { x: 33, y: 2 }, nat: "su", edges: "xx...." }, { hex: { x: 34, y: 2 }, nat: "su", edges: "....x." }, { hex: { x: 33, y: 1 }, nat: "su", edges: "x..xxx" }, { hex: { x: 34, y: 1 }, nat: "su" }, { hex: { x: 35, y: 1 }, nat: "su" }, { hex: { x: 36, y: 1 }, nat: "su" }, { hex: { x: 37, y: 1 }, nat: "su" }, { hex: { x: 38, y: 1 }, nat: "su" }, { hex: { x: 39, y: 1 }, nat: "su" }, { hex: { x: 40, y: 1 }, nat: "su" }, { hex: { x: 41, y: 1 }, nat: "su" }, { hex: { x: 42, y: 1 }, nat: "su" }, { hex: { x: 43, y: 1 }, nat: "su" }, { hex: { x: 44, y: 1 }, nat: "su" }, { hex: { x: 45, y: 1 }, nat: "su" }, { hex: { x: 46, y: 1 }, nat: "su" }, { hex: { x: 32, y: 3 }, nat: "su" }, { hex: { x: 32, y: 4 }, nat: "su", prop: "2" }, { hex: { x: 31, y: 4 }, nat: "su", prop: "Opsf", edges: "x...x." }, { hex: { x: 30, y: 5 }, nat: "su", prop: "s24", edges: ".....x" }, { hex: { x: 30, y: 6 }, nat: "su", edges: "...x..", prop: "24" }, { hex: { x: 30, y: 7 }, nat: "su", edges: "...xx.", prop: "24" }, { hex: { x: 31, y: 8 }, nat: "su", edges: "...r..", prop: "24" }, { hex: { x: 30, y: 9 }, nat: "su", edges: "rr...r", prop: "24" }, { hex: { x: 31, y: 10 }, nat: "su", edges: "r.....", prop: "42" }, { hex: { x: 30, y: 11 }, nat: "su", prop: "c24" }, { hex: { x: 30, y: 12 }, nat: "su", prop: "24" }, { hex: { x: 29, y: 13 }, nat: "su", prop: "m24" }, { hex: { x: 30, y: 14 }, nat: "su", prop: "m24" }, { hex: { x: 29, y: 15 }, nat: "su", prop: "m24" }, { hex: { x: 29, y: 16 }, nat: "su", prop: "24" }, { hex: { x: 29, y: 17 }, nat: "su", prop: "24" }, { hex: { x: 30, y: 17 }, nat: "su", prop: "24" }, { hex: { x: 31, y: 18 }, nat: "su", prop: "24" }, { hex: { x: 31, y: 19 }, nat: "su", prop: "24" }, { hex: { x: 32, y: 20 }, nat: "su", prop: "ps24" }, { hex: { x: 33, y: 21 }, nat: "su", prop: "s2", edges: "..xxxx" }, { hex: { x: 34, y: 22 }, nat: "su", prop: "psf", edges: "..xxxx" }, { hex: { x: 34, y: 21 }, nat: "su", prop: "s2", edges: "x....." }, { hex: { x: 35, y: 22 }, nat: "su", prop: "s2" }, { hex: { x: 35, y: 21 }, nat: "su", prop: "Bs2", edges: "xcxx.x" }, { hex: { x: 36, y: 21 }, nat: "su", prop: "Bs", edges: "..xxcx" }, { hex: { x: 34, y: 20 }, nat: "su", prop: "s2", edges: ".x..xr" }, { hex: { x: 34, y: 19 }, nat: "su", edges: "....rr", prop: "2" }, { hex: { x: 35, y: 18 }, nat: "su", edges: "....rr", prop: "2" }, { hex: { x: 35, y: 19 }, nat: "su", prop: "s2" }, { hex: { x: 35, y: 20 }, nat: "su", prop: "s2", edges: ".xxxx." }, { hex: { x: 33, y: 19 }, nat: "su", prop: "s24", edges: ".rrx.." }, { hex: { x: 32, y: 19 }, nat: "su", prop: "s24" }, { hex: { x: 32, y: 18 }, nat: "su", prop: "24" }, { hex: { x: 31, y: 17 }, nat: "su", prop: "24" }, { hex: { x: 31, y: 16 }, nat: "su", prop: "24" }, { hex: { x: 30, y: 15 }, nat: "su", prop: "m24" }, { hex: { x: 30, y: 16 }, nat: "su", prop: "24" }, { hex: { x: 33, y: 18 }, nat: "su", prop: "24" }, { hex: { x: 32, y: 17 }, nat: "su", edges: "r.....", prop: "24" }, { hex: { x: 32, y: 16 }, nat: "su", edges: "rr....", prop: "24" }, { hex: { x: 31, y: 15 }, nat: "su", prop: "c24", edges: "rr...." }, { hex: { x: 31, y: 14 }, nat: "su", edges: "rr....", prop: "m24" }, { hex: { x: 30, y: 13 }, nat: "su", edges: ".r....", prop: "m24" }, { hex: { x: 34, y: 18 }, nat: "su", edges: ".rr...", prop: "24" }, { hex: { x: 36, y: 18 }, nat: "su", prop: "2" }, { hex: { x: 36, y: 19 }, nat: "su", prop: "s2", edges: ".xxx.." }, { hex: { x: 37, y: 18 }, nat: "su", prop: "s2", edges: "..x..." }, { hex: { x: 38, y: 18 }, nat: "su", prop: "c", edges: ".rrr.." }, { hex: { x: 38, y: 19 }, nat: "su", edges: ".....r" }, { hex: { x: 37, y: 19 }, nat: "su", prop: "s", edges: "r...xx" }, { hex: { x: 37, y: 20 }, nat: "su", prop: "s" }, { hex: { x: 38, y: 20 }, nat: "su" }, { hex: { x: 37, y: 21 }, nat: "su", prop: "s" }, { hex: { x: 38, y: 21 }, nat: "su", prop: "Oc" }, { hex: { x: 38, y: 22 }, nat: "su", prop: "s" }, { hex: { x: 39, y: 22 }, nat: "su", prop: "s" }, { hex: { x: 39, y: 23 }, nat: "su", prop: "Bs" }, { hex: { x: 40, y: 24 }, nat: "su", prop: "ps" }, { hex: { x: 41, y: 24 }, nat: "su" }, { hex: { x: 42, y: 24 }, nat: "su" }, { hex: { x: 42, y: 25 }, nat: "su" }, { hex: { x: 43, y: 24 }, nat: "su", prop: "M" }, { hex: { x: 43, y: 25 }, nat: "su" }, { hex: { x: 44, y: 24 }, nat: "su", prop: "M" }, { hex: { x: 45, y: 24 }, nat: "su", prop: "M" }, { hex: { x: 44, y: 25 }, nat: "su" }, { hex: { x: 44, y: 26 }, nat: "su", prop: "M" }, { hex: { x: 43, y: 26 }, nat: "su", prop: "M" }, { hex: { x: 44, y: 27 }, nat: "su", prop: "M" }, { hex: { x: 45, y: 26 }, nat: "su" }, { hex: { x: 46, y: 26 }, nat: "su" }, { hex: { x: 45, y: 25 }, nat: "su" }, { hex: { x: 46, y: 24 }, nat: "su" }, { hex: { x: 50, y: 27 }, nat: "su" }, { hex: { x: 51, y: 26 }, nat: "su" }, { hex: { x: 50, y: 26 }, nat: "su" }, { hex: { x: 50, y: 25 }, nat: "su" }, { hex: { x: 51, y: 25 }, nat: "su" }, { hex: { x: 51, y: 24 }, nat: "su" }, { hex: { x: 51, y: 23 }, nat: "su" }, { hex: { x: 51, y: 22 }, nat: "su" }, { hex: { x: 50, y: 23 }, nat: "su" }, { hex: { x: 50, y: 24 }, nat: "su" }, { hex: { x: 49, y: 25 }, nat: "su" }, { hex: { x: 49, y: 24 }, nat: "su", prop: "c", edges: "...xx." }, { hex: { x: 48, y: 23 }, nat: "su", edges: "xx.xxx" }, { hex: { x: 48, y: 22 }, nat: "su", edges: "..xxxx" }, { hex: { x: 49, y: 22 }, nat: "su", edges: "...x.." }, { hex: { x: 49, y: 23 }, nat: "su", edges: "....x." }, { hex: { x: 50, y: 22 }, nat: "su" }, { hex: { x: 50, y: 21 }, nat: "su" }, { hex: { x: 49, y: 21 }, nat: "su" }, { hex: { x: 48, y: 21 }, nat: "su" }, { hex: { x: 47, y: 21 }, nat: "su", edges: "..xxx." }, { hex: { x: 33, y: 3 }, nat: "su" }, { hex: { x: 33, y: 4 }, nat: "su" }, { hex: { x: 32, y: 5 }, nat: "su", prop: "2" }, { hex: { x: 31, y: 5 }, nat: "su", prop: "2" }, { hex: { x: 31, y: 6 }, nat: "su", prop: "24" }, { hex: { x: 32, y: 6 }, nat: "su", prop: "2" }, { hex: { x: 31, y: 7 }, nat: "su", prop: "24" }, { hex: { x: 32, y: 7 }, nat: "su", prop: "2" }, { hex: { x: 32, y: 8 }, nat: "su", edges: "..r...", prop: "2" }, { hex: { x: 31, y: 9 }, nat: "su", prop: "c2", edges: ".rrrr." }, { hex: { x: 32, y: 10 }, nat: "su", edges: "..r..r", prop: "2" }, { hex: { x: 32, y: 11 }, nat: "su", edges: "r...rr", prop: "2" }, { hex: { x: 32, y: 12 }, nat: "su", edges: "....rr", prop: "2" }, { hex: { x: 31, y: 13 }, nat: "su", edges: "...rrr", prop: "2" }, { hex: { x: 32, y: 14 }, nat: "su", edges: "...rr.", prop: "2" }, { hex: { x: 32, y: 15 }, nat: "su", edges: "...rr.", prop: "2" }, { hex: { x: 33, y: 16 }, nat: "su", edges: "..rrr.", prop: "2" }, { hex: { x: 34, y: 16 }, nat: "su", edges: "..rr..", prop: "2" }, { hex: { x: 35, y: 16 }, nat: "su", edges: "r..r..", prop: "2" }, { hex: { x: 35, y: 17 }, nat: "su", edges: "....r.", prop: "2" }, { hex: { x: 36, y: 17 }, nat: "su", prop: "c2" }, { hex: { x: 36, y: 16 }, nat: "su", edges: "r....r", prop: "2" }, { hex: { x: 37, y: 16 }, nat: "su", edges: "rr...r", prop: "2" }, { hex: { x: 36, y: 8 }, nat: "su", prop: "CO" }, { hex: { x: 35, y: 13 }, nat: "su", prop: "c2" }, { hex: { x: 35, y: 12 }, nat: "su", prop: "c2" }, { hex: { x: 34, y: 12 }, nat: "su", prop: "c2" }, { hex: { x: 33, y: 11 }, nat: "su", edges: "r....r", prop: "2" }, { hex: { x: 33, y: 12 }, nat: "su", prop: "2" }, { hex: { x: 32, y: 13 }, nat: "su", prop: "2" }, { hex: { x: 33, y: 13 }, nat: "su", prop: "2" }, { hex: { x: 34, y: 13 }, nat: "su", prop: "2" }, { hex: { x: 35, y: 14 }, nat: "su", prop: "2" }, { hex: { x: 35, y: 15 }, nat: "su", prop: "Oc2", edges: "..rrr." }, { hex: { x: 36, y: 15 }, nat: "su", edges: "..rr..", prop: "2" }, { hex: { x: 36, y: 14 }, nat: "su", prop: "2" }, { hex: { x: 34, y: 14 }, nat: "su", prop: "2" }, { hex: { x: 33, y: 14 }, nat: "su", prop: "2" }, { hex: { x: 33, y: 15 }, nat: "su", prop: "2" }, { hex: { x: 34, y: 15 }, nat: "su", edges: ".r....", prop: "2" }, { hex: { x: 33, y: 10 }, nat: "su", prop: "c2", edges: "..rr.." }, { hex: { x: 32, y: 9 }, nat: "su", edges: "....rr", prop: "2" }, { hex: { x: 33, y: 8 }, nat: "su", prop: "2" }, { hex: { x: 33, y: 9 }, nat: "su", prop: "2" }, { hex: { x: 34, y: 10 }, nat: "su", edges: "...r..", prop: "2" }, { hex: { x: 34, y: 11 }, nat: "su", prop: "2" }, { hex: { x: 33, y: 6 }, nat: "su" }, { hex: { x: 33, y: 7 }, nat: "su" }, { hex: { x: 34, y: 8 }, nat: "su", prop: "2" }, { hex: { x: 34, y: 9 }, nat: "su" }, { hex: { x: 35, y: 10 }, nat: "su" }, { hex: { x: 35, y: 11 }, nat: "su" }, { hex: { x: 36, y: 12 }, nat: "su", edges: ".r...." }, { hex: { x: 36, y: 13 }, nat: "su", edges: "rr...." }, { hex: { x: 37, y: 14 }, nat: "su", edges: "r....." }, { hex: { x: 37, y: 15 }, nat: "su", edges: "...r.." }, { hex: { x: 38, y: 16 }, nat: "su", edges: "..rrr." }, { hex: { x: 37, y: 17 }, nat: "su", edges: "r....." }, { hex: { x: 38, y: 17 }, nat: "su", edges: "rrr..r" }, { hex: { x: 39, y: 18 }, nat: "su", edges: "....rr" }, { hex: { x: 39, y: 19 }, nat: "su" }, { hex: { x: 39, y: 20 }, nat: "su" }, { hex: { x: 40, y: 20 }, nat: "su" }, { hex: { x: 40, y: 21 }, nat: "su" }, { hex: { x: 39, y: 21 }, nat: "su", prop: "M" }, { hex: { x: 40, y: 22 }, nat: "su", prop: "M" }, { hex: { x: 41, y: 22 }, nat: "su", prop: "M" }, { hex: { x: 40, y: 23 }, nat: "su", prop: "M" }, { hex: { x: 41, y: 23 }, nat: "su", prop: "M" }, { hex: { x: 42, y: 23 }, nat: "su", prop: "M" }, { hex: { x: 43, y: 23 }, nat: "su", prop: "M" }, { hex: { x: 44, y: 23 }, nat: "su" }, { hex: { x: 45, y: 23 }, nat: "su" }, { hex: { x: 44, y: 22 }, nat: "su" }, { hex: { x: 44, y: 21 }, nat: "su" }, { hex: { x: 44, y: 20 }, nat: "su", edges: "xx...x" }, { hex: { x: 43, y: 21 }, nat: "su", prop: "Oc" }, { hex: { x: 42, y: 21 }, nat: "su" }, { hex: { x: 43, y: 20 }, nat: "su" }, { hex: { x: 42, y: 20 }, nat: "su" }, { hex: { x: 41, y: 21 }, nat: "su" }, { hex: { x: 41, y: 20 }, nat: "su" }, { hex: { x: 33, y: 5 }, nat: "su" }, { hex: { x: 34, y: 4 }, nat: "su" }, { hex: { x: 34, y: 3 }, nat: "su" }, { hex: { x: 35, y: 2 }, nat: "su" }, { hex: { x: 36, y: 2 }, nat: "su" }, { hex: { x: 35, y: 3 }, nat: "su" }, { hex: { x: 35, y: 4 }, nat: "su" }, { hex: { x: 34, y: 5 }, nat: "su" }, { hex: { x: 34, y: 6 }, nat: "su" }, { hex: { x: 34, y: 7 }, nat: "su", prop: "c" }, { hex: { x: 35, y: 6 }, nat: "su" }, { hex: { x: 35, y: 5 }, nat: "su" }, { hex: { x: 36, y: 4 }, nat: "su", prop: "c" }, { hex: { x: 36, y: 3 }, nat: "su" }, { hex: { x: 37, y: 2 }, nat: "su" }, { hex: { x: 35, y: 8 }, nat: "su" }, { hex: { x: 35, y: 9 }, nat: "su" }, { hex: { x: 36, y: 11 }, nat: "su" }, { hex: { x: 36, y: 10 }, nat: "su", prop: "c" }, { hex: { x: 37, y: 12 }, nat: "su", edges: "...rr." }, { hex: { x: 37, y: 13 }, nat: "su", edges: "rrrrr." }, { hex: { x: 38, y: 14 }, nat: "su", edges: "r....r" }, { hex: { x: 38, y: 15 }, nat: "su" }, { hex: { x: 39, y: 16 }, nat: "su", edges: ".rrr.." }, { hex: { x: 39, y: 17 }, nat: "su", edges: "....rr" }, { hex: { x: 40, y: 17 }, nat: "su", prop: "c" }, { hex: { x: 40, y: 18 }, nat: "su" }, { hex: { x: 40, y: 19 }, nat: "su" }, { hex: { x: 41, y: 19 }, nat: "su" }, { hex: { x: 42, y: 19 }, nat: "su" }, { hex: { x: 43, y: 19 }, nat: "su", edges: "xxx..." }, { hex: { x: 44, y: 18 }, nat: "su", prop: "Oc", edges: ".xxxr." }, { hex: { x: 43, y: 18 }, nat: "su", edges: "rr...." }, { hex: { x: 42, y: 18 }, nat: "su" }, { hex: { x: 41, y: 18 }, nat: "su" }, { hex: { x: 41, y: 17 }, nat: "su" }, { hex: { x: 42, y: 17 }, nat: "su", edges: "rr...." }, { hex: { x: 43, y: 17 }, nat: "su", edges: "...xx." }, { hex: { x: 44, y: 17 }, nat: "su" }, { hex: { x: 45, y: 17 }, nat: "su" }, { hex: { x: 46, y: 16 }, nat: "su" }, { hex: { x: 45, y: 16 }, nat: "su" }, { hex: { x: 44, y: 16 }, nat: "su" }, { hex: { x: 43, y: 16 }, nat: "su", edges: "...xx." }, { hex: { x: 42, y: 16 }, nat: "su", edges: "rr...." }, { hex: { x: 41, y: 16 }, nat: "su" }, { hex: { x: 40, y: 16 }, nat: "su", edges: "....rr" }, { hex: { x: 39, y: 15 }, nat: "su", edges: ".rr..." }, { hex: { x: 40, y: 15 }, nat: "su", edges: "....rr" }, { hex: { x: 41, y: 15 }, nat: "su", edges: "rr...." }, { hex: { x: 41, y: 14 }, nat: "su", prop: "Oc", edges: ".r..r." }, { hex: { x: 43, y: 8 }, nat: "su", prop: "c", edges: "rrr..r" }, { hex: { x: 41, y: 5 }, nat: "su", prop: "c", edges: ".rrr.." }, { hex: { x: 38, y: 6 }, nat: "su", prop: "c", edges: ".rr..." }, { hex: { x: 36, y: 6 }, nat: "su", prop: "c" }, { hex: { x: 48, y: 4 }, nat: "su", prop: "c" }, { hex: { x: 46, y: 12 }, nat: "su", prop: "c" }, { hex: { x: 49, y: 12 }, nat: "su", prop: "c" }, { hex: { x: 49, y: 1 }, nat: "su", prop: "M" }, { hex: { x: 49, y: 2 }, nat: "su", prop: "M" }, { hex: { x: 49, y: 3 }, nat: "su", prop: "M" }, { hex: { x: 49, y: 4 }, nat: "su", prop: "M" }, { hex: { x: 49, y: 5 }, nat: "su", prop: "M" }, { hex: { x: 50, y: 6 }, nat: "su", prop: "M" }, { hex: { x: 49, y: 7 }, nat: "su", prop: "M" }, { hex: { x: 50, y: 8 }, nat: "su", prop: "M" }, { hex: { x: 49, y: 8 }, nat: "su", prop: "M" }, { hex: { x: 49, y: 9 }, nat: "su", prop: "M" }, { hex: { x: 49, y: 10 }, nat: "su", prop: "M" }, { hex: { x: 49, y: 11 }, nat: "su", prop: "M" }, { hex: { x: 48, y: 11 }, nat: "su", prop: "M" }, { hex: { x: 50, y: 1 }, nat: "su" }, { hex: { x: 51, y: 1 }, nat: "su" }, { hex: { x: 50, y: 2 }, nat: "su" }, { hex: { x: 51, y: 2 }, nat: "su" }, { hex: { x: 50, y: 3 }, nat: "su" }, { hex: { x: 51, y: 3 }, nat: "su" }, { hex: { x: 50, y: 4 }, nat: "su" }, { hex: { x: 51, y: 4 }, nat: "su" }, { hex: { x: 50, y: 5 }, nat: "su", prop: "c" }, { hex: { x: 51, y: 5 }, nat: "su" }, { hex: { x: 51, y: 6 }, nat: "su" }, { hex: { x: 51, y: 7 }, nat: "su", prop: "c" }, { hex: { x: 50, y: 7 }, nat: "su" }, { hex: { x: 51, y: 8 }, nat: "su" }, { hex: { x: 51, y: 9 }, nat: "su" }, { hex: { x: 50, y: 9 }, nat: "su", prop: "c" }, { hex: { x: 51, y: 10 }, nat: "su" }, { hex: { x: 50, y: 10 }, nat: "su" }, { hex: { x: 50, y: 11 }, nat: "su" }, { hex: { x: 51, y: 11 }, nat: "su" }, { hex: { x: 50, y: 12 }, nat: "su" }, { hex: { x: 51, y: 12 }, nat: "su" }, { hex: { x: 19, y: 1 }, nat: "no", prop: "s", edges: "x.xxxx" }, { hex: { x: 20, y: 1 }, nat: "no", prop: "M" }, { hex: { x: 21, y: 1 }, nat: "no", prop: "M" }, { hex: { x: 22, y: 2 }, nat: "no", prop: "M" }, { hex: { x: 22, y: 3 }, nat: "no" }, { hex: { x: 22, y: 4 }, nat: "no", prop: "Bs", edges: "...xx." }, { hex: { x: 21, y: 3 }, nat: "no", prop: "C" }, { hex: { x: 21, y: 4 }, nat: "no", prop: "s", edges: ".xx..." }, { hex: { x: 20, y: 4 }, nat: "no", prop: "M" }, { hex: { x: 19, y: 5 }, nat: "no", prop: "s" }, { hex: { x: 20, y: 5 }, nat: "no", prop: "s", edges: ".xxx.." }, { hex: { x: 19, y: 4 }, nat: "no", prop: "s" }, { hex: { x: 19, y: 3 }, nat: "no", prop: "pBs", edges: "....xx" }, { hex: { x: 20, y: 2 }, nat: "no", prop: "s", edges: ".....x" }, { hex: { x: 20, y: 3 }, nat: "no", prop: "M" }, { hex: { x: 21, y: 2 }, nat: "no", prop: "M" }, { hex: { x: 19, y: 9 }, nat: "dk", prop: "s", edges: ".c.xxx" }, { hex: { x: 20, y: 9 }, nat: "dk", prop: "s", edges: "xcxxcx" }, { hex: { x: 21, y: 9 }, nat: "dk", prop: "Cs", edges: "xxxxcx" }, { hex: { x: 20, y: 8 }, nat: "dk", prop: "s", edges: "..x.xx" }, { hex: { x: 21, y: 8 }, nat: "dk", prop: "s", edges: "xxxx.." }, { hex: { x: 19, y: 7 }, nat: "dk" }, { hex: { x: 20, y: 7 }, nat: "dk", prop: "s", edges: ".x..xx" }, { hex: { x: 21, y: 6 }, nat: "dk", prop: "s", edges: "xxx.xx" }, { hex: { x: 16, y: 11 }, nat: "nl", prop: "Cs", edges: "x.rxxx" }, { hex: { x: 17, y: 11 }, nat: "nl", prop: "s", edges: "x..r.x" }, { hex: { x: 18, y: 12 }, nat: "nl", edges: "...rr." }, { hex: { x: 17, y: 12 }, nat: "nl", edges: "rr...r" }, { hex: { x: 16, y: 12 }, nat: "be", prop: "ps", edges: "x....x" }, { hex: { x: 16, y: 13 }, nat: "be", prop: "C" }, { hex: { x: 17, y: 13 }, nat: "be", edges: "rrr..." }, { hex: { x: 17, y: 14 }, nat: "be", edges: ".r...." }, { hex: { x: 17, y: 15 }, nat: "lx", edges: "rr...." }, { hex: { x: 11, y: 6 }, nat: "ir", prop: "s" }, { hex: { x: 11, y: 7 }, nat: "ir", prop: "s", edges: ".xx..." }, { hex: { x: 11, y: 8 }, nat: "ir", prop: "Cs", edges: ".xx..." }, { hex: { x: 10, y: 6 }, nat: "ir", prop: "s" }, { hex: { x: 10, y: 7 }, nat: "ir" }, { hex: { x: 9, y: 7 }, nat: "ir", prop: "s", edges: "...xxx" }, { hex: { x: 10, y: 8 }, nat: "ir" }, { hex: { x: 9, y: 8 }, nat: "ir", prop: "s", edges: "x..xxx" }, { hex: { x: 9, y: 9 }, nat: "ir", prop: "Bs", edges: ".xxxx." }, { hex: { x: 10, y: 9 }, nat: "ir", prop: "s", edges: ".xxxx." }, { hex: { x: 6, y: 18 }, nat: "sp", prop: "ps" }, { hex: { x: 7, y: 18 }, nat: "sp", prop: "s" }, { hex: { x: 8, y: 18 }, nat: "sp", prop: "s" }, { hex: { x: 8, y: 19 }, nat: "sp", prop: "cs" }, { hex: { x: 9, y: 19 }, nat: "sp", prop: "cs", edges: "xx...x" }, { hex: { x: 10, y: 20 }, nat: "sp", prop: "Ms" }, { hex: { x: 10, y: 21 }, nat: "sp", prop: "M", edges: "...r.." }, { hex: { x: 11, y: 21 }, nat: "sp", prop: "M" }, { hex: { x: 12, y: 22 }, nat: "sp", prop: "M" }, { hex: { x: 13, y: 22 }, nat: "sp", prop: "s" }, { hex: { x: 13, y: 23 }, nat: "sp", prop: "s" }, { hex: { x: 12, y: 25 }, nat: "sp", prop: "ps", edges: "xxxxxx" }, { hex: { x: 13, y: 25 }, nat: "sp", prop: "s", edges: "xxxxxx" }, { hex: { x: 12, y: 23 }, nat: "sp", prop: "cs" }, { hex: { x: 11, y: 23 }, nat: "sp", prop: "Bs", edges: "..xrr." }, { hex: { x: 11, y: 24 }, nat: "sp", prop: "s", edges: "rxxx.." }, { hex: { x: 10, y: 24 }, nat: "sp", prop: "ps" }, { hex: { x: 9, y: 25 }, nat: "sp", prop: "s" }, { hex: { x: 10, y: 26 }, nat: "sp", prop: "s" }, { hex: { x: 5, y: 28 }, nat: "sp", prop: "cs", edges: "x...xx" }, { hex: { x: 6, y: 28 }, nat: "sp", prop: "s", edges: "x....x" }, { hex: { x: 7, y: 28 }, nat: "sp", prop: "s", edges: "xx...x" }, { hex: { x: 9, y: 26 }, nat: "sp", prop: "Bsp" }, { hex: { x: 8, y: 27 }, nat: "sp", prop: "s" }, { hex: { x: 7, y: 27 }, nat: "sp", prop: "s", edges: "..xxx." }, { hex: { x: 7, y: 26 }, nat: "sp", prop: "cs" }, { hex: { x: 6, y: 26 }, nat: "sp", prop: "s" }, { hex: { x: 5, y: 26 }, nat: "sp", prop: "ps", edges: "..xxxx" }, { hex: { x: 5, y: 25 }, nat: "sp", prop: "cs" }, { hex: { x: 6, y: 25 }, nat: "sp", prop: "c" }, { hex: { x: 7, y: 25 }, nat: "sp" }, { hex: { x: 8, y: 26 }, nat: "sp" }, { hex: { x: 8, y: 25 }, nat: "sp" }, { hex: { x: 9, y: 24 }, nat: "sp" }, { hex: { x: 8, y: 24 }, nat: "sp" }, { hex: { x: 7, y: 24 }, nat: "sp" }, { hex: { x: 6, y: 24 }, nat: "sp" }, { hex: { x: 5, y: 24 }, nat: "sp" }, { hex: { x: 4, y: 25 }, nat: "sp", prop: "s" }, { hex: { x: 5, y: 23 }, nat: "sp" }, { hex: { x: 6, y: 22 }, nat: "sp" }, { hex: { x: 6, y: 23 }, nat: "sp" }, { hex: { x: 7, y: 23 }, nat: "sp" }, { hex: { x: 8, y: 22 }, nat: "sp", prop: "CO" }, { hex: { x: 8, y: 23 }, nat: "sp" }, { hex: { x: 9, y: 23 }, nat: "sp" }, { hex: { x: 10, y: 23 }, nat: "sp", edges: "rr...." }, { hex: { x: 11, y: 22 }, nat: "sp", edges: "...rr." }, { hex: { x: 10, y: 22 }, nat: "sp", prop: "c", edges: "rr...r" }, { hex: { x: 9, y: 22 }, nat: "sp" }, { hex: { x: 7, y: 22 }, nat: "sp" }, { hex: { x: 6, y: 21 }, nat: "sp" }, { hex: { x: 7, y: 21 }, nat: "sp" }, { hex: { x: 8, y: 21 }, nat: "sp" }, { hex: { x: 9, y: 21 }, nat: "sp", edges: "..r..." }, { hex: { x: 9, y: 20 }, nat: "sp" }, { hex: { x: 8, y: 20 }, nat: "sp" }, { hex: { x: 7, y: 20 }, nat: "sp" }, { hex: { x: 7, y: 19 }, nat: "sp" }, { hex: { x: 6, y: 19 }, nat: "sp" }, { hex: { x: 5, y: 19 }, nat: "sp", prop: "sp" }, { hex: { x: 26, y: 1 }, nat: "fi", prop: "s", edges: "x..xxx" }, { hex: { x: 27, y: 1 }, nat: "fi" }, { hex: { x: 28, y: 1 }, nat: "fi" }, { hex: { x: 29, y: 1 }, nat: "fi" }, { hex: { x: 30, y: 1 }, nat: "fi", edges: "x.xx.x" }, { hex: { x: 31, y: 1 }, nat: "fi" }, { hex: { x: 31, y: 2 }, nat: "fi", edges: "..x..x" }, { hex: { x: 30, y: 2 }, nat: "fi", edges: "x.x..." }, { hex: { x: 29, y: 2 }, nat: "fi" }, { hex: { x: 28, y: 2 }, nat: "fi", edges: "..x..." }, { hex: { x: 27, y: 2 }, nat: "fi", prop: "s" }, { hex: { x: 26, y: 3 }, nat: "fi", prop: "s" }, { hex: { x: 27, y: 3 }, nat: "fi", edges: ".x...." }, { hex: { x: 28, y: 3 }, nat: "fi", edges: ".x..xx" }, { hex: { x: 29, y: 3 }, nat: "fi", edges: ".x..x." }, { hex: { x: 30, y: 3 }, nat: "fi", edges: ".x..xx" }, { hex: { x: 30, y: 4 }, nat: "fi", prop: "s", edges: ".xxx.." }, { hex: { x: 29, y: 4 }, nat: "fi", prop: "s", edges: "..xx.." }, { hex: { x: 28, y: 4 }, nat: "fi", prop: "Cs", edges: "..xx.." }, { hex: { x: 27, y: 4 }, nat: "fi", prop: "s", edges: "..xxx." }, { hex: { x: 26, y: 9 }, nat: "bl", prop: "sE", edges: "...xx." }, { hex: { x: 27, y: 9 }, nat: "bl", prop: "E" }, { hex: { x: 28, y: 10 }, nat: "bl", prop: "E" }, { hex: { x: 28, y: 9 }, nat: "bl", edges: "r.....", prop: "E" }, { hex: { x: 29, y: 9 }, nat: "bl", edges: "r....r", prop: "E" }, { hex: { x: 30, y: 8 }, nat: "bl", edges: "x.rr..", prop: "E" }, { hex: { x: 29, y: 8 }, nat: "bl", edges: "..rrr.", prop: "E" }, { hex: { x: 28, y: 8 }, nat: "bl", prop: "OcsE", edges: "rr...x" }, { hex: { x: 27, y: 8 }, nat: "bl", prop: "sE" }, { hex: { x: 26, y: 8 }, nat: "bl", prop: "sE", edges: "x..xxx" }, { hex: { x: 26, y: 7 }, nat: "bl", prop: "sE", edges: "x..xxx" }, { hex: { x: 27, y: 7 }, nat: "bl", prop: "sE", edges: "xxx..x" }, { hex: { x: 28, y: 6 }, nat: "bl", prop: "pBsE", edges: "...xx." }, { hex: { x: 28, y: 5 }, nat: "bl", prop: "csE", edges: "x....x" }, { hex: { x: 27, y: 5 }, nat: "bl", prop: "sE", edges: "x..xxx" }, { hex: { x: 29, y: 5 }, nat: "bl", prop: "sE", edges: "x....x" }, { hex: { x: 29, y: 6 }, nat: "bl", edges: "......", prop: "E" }, { hex: { x: 28, y: 7 }, nat: "bl", prop: "sE", edges: "...rx." }, { hex: { x: 29, y: 7 }, nat: "bl", edges: "xx....", prop: "E" }, { hex: { x: 27, y: 6 }, nat: "bl", prop: "sE", edges: "xxxxxx" }, { hex: { x: 25, y: 18 }, nat: "hu" }, { hex: { x: 26, y: 18 }, nat: "hu" }, { hex: { x: 27, y: 18 }, nat: "hu" }, { hex: { x: 26, y: 19 }, nat: "hu" }, { hex: { x: 25, y: 19 }, nat: "hu" }, { hex: { x: 24, y: 19 }, nat: "hu", prop: "CO" }, { hex: { x: 23, y: 19 }, nat: "hu" }, { hex: { x: 24, y: 20 }, nat: "hu", edges: "...r.." }, { hex: { x: 25, y: 20 }, nat: "hu" }, { hex: { x: 26, y: 20 }, nat: "hu" }, { hex: { x: 29, y: 18 }, nat: "ru", prop: "MEe" }, { hex: { x: 30, y: 18 }, nat: "ru", prop: "cEe" }, { hex: { x: 30, y: 19 }, nat: "ru", prop: "Ee" }, { hex: { x: 31, y: 20 }, nat: "ru", prop: "cEe" }, { hex: { x: 31, y: 21 }, nat: "ru", prop: "sEe", edges: ".xxr.." }, { hex: { x: 31, y: 22 }, nat: "ru", prop: "Bs", edges: "rx..rr" }, { hex: { x: 30, y: 21 }, nat: "ru", edges: "..r..." }, { hex: { x: 30, y: 20 }, nat: "ru", prop: "M" }, { hex: { x: 29, y: 19 }, nat: "ru", prop: "M" }, { hex: { x: 28, y: 19 }, nat: "ru", prop: "M" }, { hex: { x: 27, y: 19 }, nat: "ru" }, { hex: { x: 27, y: 20 }, nat: "ru" }, { hex: { x: 28, y: 20 }, nat: "ru", prop: "c" }, { hex: { x: 29, y: 20 }, nat: "ru", prop: "M" }, { hex: { x: 29, y: 21 }, nat: "ru", prop: "M" }, { hex: { x: 30, y: 22 }, nat: "ru", edges: ".rr..." }, { hex: { x: 30, y: 23 }, nat: "ru", edges: "....rr" }, { hex: { x: 31, y: 23 }, nat: "ru", prop: "ps" }, { hex: { x: 29, y: 23 }, nat: "ru", prop: "C", edges: ".rrr.." }, { hex: { x: 28, y: 23 }, nat: "ru", edges: "..rr.." }, { hex: { x: 27, y: 23 }, nat: "ru", edges: "..rrr." }, { hex: { x: 27, y: 22 }, nat: "ru", edges: "...r.." }, { hex: { x: 28, y: 22 }, nat: "ru" }, { hex: { x: 29, y: 22 }, nat: "ru", prop: "Oc" }, { hex: { x: 28, y: 21 }, nat: "ru", prop: "M" }, { hex: { x: 27, y: 21 }, nat: "ru", prop: "M" }, { hex: { x: 26, y: 21 }, nat: "ru" }, { hex: { x: 29, y: 27 }, nat: "tu", prop: "Bs", edges: ".xcx.." }, { hex: { x: 30, y: 26 }, nat: "tu", prop: "s", edges: "..x..." }, { hex: { x: 31, y: 26 }, nat: "tu", prop: "Ops", edges: "xcxx.." }, { hex: { x: 32, y: 26 }, nat: "tu", prop: "s", edges: "x..xcx" }, { hex: { x: 32, y: 27 }, nat: "tu" }, { hex: { x: 33, y: 26 }, nat: "tu", prop: "s" }, { hex: { x: 31, y: 27 }, nat: "tu", prop: "ps", edges: "x....x" }, { hex: { x: 30, y: 27 }, nat: "tu", prop: "s", edges: "x...xx" }, { hex: { x: 30, y: 28 }, nat: "tu", prop: "s", edges: "...xxc" }, { hex: { x: 30, y: 29 }, nat: "tu", prop: "ps", edges: "....x." }, { hex: { x: 30, y: 30 }, nat: "tu", prop: "Bs", edges: "...xxx" }, { hex: { x: 30, y: 31 }, nat: "tu", prop: "s", edges: "..xxx." }, { hex: { x: 31, y: 30 }, nat: "tu" }, { hex: { x: 31, y: 31 }, nat: "tu", prop: "s", edges: "...x.." }, { hex: { x: 32, y: 32 }, nat: "tu", prop: "s", edges: "..xxx." }, { hex: { x: 33, y: 32 }, nat: "tu", prop: "s", edges: "xxxx.." }, { hex: { x: 32, y: 31 }, nat: "tu", prop: "Bs" }, { hex: { x: 33, y: 31 }, nat: "tu", prop: "Bs", edges: "...x.." }, { hex: { x: 32, y: 30 }, nat: "tu" }, { hex: { x: 31, y: 29 }, nat: "tu" }, { hex: { x: 31, y: 28 }, nat: "tu" }, { hex: { x: 32, y: 28 }, nat: "tu" }, { hex: { x: 33, y: 28 }, nat: "tu" }, { hex: { x: 32, y: 29 }, nat: "tu" }, { hex: { x: 33, y: 30 }, nat: "tu" }, { hex: { x: 34, y: 30 }, nat: "tu" }, { hex: { x: 34, y: 31 }, nat: "tu", prop: "s" }, { hex: { x: 34, y: 32 }, nat: "tu", edges: "..xxx." }, { hex: { x: 35, y: 32 }, nat: "tu", prop: "s", edges: ".xxx.." }, { hex: { x: 35, y: 31 }, nat: "tu", prop: "s", edges: "..x..." }, { hex: { x: 35, y: 30 }, nat: "tu", prop: "c" }, { hex: { x: 34, y: 29 }, nat: "tu" }, { hex: { x: 34, y: 28 }, nat: "tu" }, { hex: { x: 33, y: 27 }, nat: "tu" }, { hex: { x: 34, y: 26 }, nat: "tu", prop: "s" }, { hex: { x: 34, y: 25 }, nat: "tu", prop: "s" }, { hex: { x: 35, y: 25 }, nat: "tu", prop: "Bcs" }, { hex: { x: 36, y: 25 }, nat: "tu", prop: "Bs" }, { hex: { x: 36, y: 26 }, nat: "tu" }, { hex: { x: 35, y: 26 }, nat: "tu" }, { hex: { x: 35, y: 27 }, nat: "tu" }, { hex: { x: 35, y: 28 }, nat: "tu" }, { hex: { x: 34, y: 27 }, nat: "tu", prop: "C" }, { hex: { x: 35, y: 29 }, nat: "tu" }, { hex: { x: 36, y: 30 }, nat: "tu", prop: "M" }, { hex: { x: 36, y: 31 }, nat: "tu", prop: "s", edges: "..xx.." }, { hex: { x: 37, y: 31 }, nat: "tu", prop: "ps" }, { hex: { x: 38, y: 30 }, nat: "tu" }, { hex: { x: 39, y: 30 }, nat: "tu" }, { hex: { x: 40, y: 30 }, nat: "tu" }, { hex: { x: 37, y: 30 }, nat: "tu" }, { hex: { x: 36, y: 29 }, nat: "tu", prop: "M" }, { hex: { x: 37, y: 29 }, nat: "tu", prop: "M" }, { hex: { x: 38, y: 29 }, nat: "tu" }, { hex: { x: 39, y: 29 }, nat: "tu" }, { hex: { x: 40, y: 29 }, nat: "tu" }, { hex: { x: 41, y: 29 }, nat: "tu" }, { hex: { x: 42, y: 29 }, nat: "tu", prop: "M" }, { hex: { x: 42, y: 28 }, nat: "tu", edges: "....x." }, { hex: { x: 42, y: 27 }, nat: "tu", prop: "M" }, { hex: { x: 42, y: 26 }, nat: "tu", prop: "M" }, { hex: { x: 41, y: 25 }, nat: "tu", prop: "M" }, { hex: { x: 40, y: 25 }, nat: "tu", prop: "M" }, { hex: { x: 41, y: 26 }, nat: "tu", prop: "Mc" }, { hex: { x: 40, y: 26 }, nat: "tu", prop: "M" }, { hex: { x: 41, y: 27 }, nat: "tu" }, { hex: { x: 41, y: 28 }, nat: "tu", edges: ".x...." }, { hex: { x: 40, y: 28 }, nat: "tu", prop: "M" }, { hex: { x: 39, y: 28 }, nat: "tu", prop: "M" }, { hex: { x: 38, y: 28 }, nat: "tu", prop: "M" }, { hex: { x: 38, y: 27 }, nat: "tu", prop: "M" }, { hex: { x: 39, y: 27 }, nat: "tu", prop: "M" }, { hex: { x: 40, y: 27 }, nat: "tu", prop: "M" }, { hex: { x: 39, y: 26 }, nat: "tu", prop: "s" }, { hex: { x: 39, y: 25 }, nat: "tu", prop: "s" }, { hex: { x: 38, y: 26 }, nat: "tu", prop: "s" }, { hex: { x: 37, y: 26 }, nat: "tu", prop: "s" }, { hex: { x: 37, y: 27 }, nat: "tu" }, { hex: { x: 36, y: 27 }, nat: "tu" }, { hex: { x: 37, y: 28 }, nat: "tu" }, { hex: { x: 36, y: 28 }, nat: "tu" }, { hex: { x: 28, y: 27 }, nat: "gr", prop: "s" }, { hex: { x: 27, y: 27 }, nat: "gr", prop: "Bcs", edges: "..xx.." }, { hex: { x: 26, y: 27 }, nat: "gr" }, { hex: { x: 26, y: 28 }, nat: "gr", prop: "M" }, { hex: { x: 25, y: 29 }, nat: "gr", prop: "Bs", edges: "..xxx." }, { hex: { x: 26, y: 29 }, nat: "gr", edges: "...x.." }, { hex: { x: 27, y: 29 }, nat: "gr", prop: "s" }, { hex: { x: 27, y: 28 }, nat: "gr", prop: "s", edges: "xx...." }, { hex: { x: 27, y: 30 }, nat: "gr" }, { hex: { x: 26, y: 30 }, nat: "gr", prop: "s", edges: "x..xxx" }, { hex: { x: 28, y: 30 }, nat: "gr", prop: "COps", edges: "xxxx.x" }, { hex: { x: 27, y: 31 }, nat: "gr", prop: "s", edges: "xxxxx." }, { hex: { x: 26, y: 31 }, nat: "gr", prop: "s", edges: ".xxxx." }, { hex: { x: 27, y: 33 }, nat: "gr", prop: "s" }, { hex: { x: 28, y: 33 }, nat: "gr", prop: "s" }, { hex: { x: 29, y: 33 }, nat: "gr", prop: "Bs" }, { hex: { x: 29, y: 30 }, nat: "gr", prop: "s", edges: "xxxxxx" }, { hex: { x: 29, y: 29 }, nat: "gr", prop: "s", edges: "xxxxxx" }, { hex: { x: 25, y: 26 }, nat: "it", prop: "Msc" }, { hex: { x: 25, y: 27 }, nat: "it", prop: "M" }, { hex: { x: 24, y: 27 }, nat: "it", prop: "ps", edges: "...xxx" }, { hex: { x: 25, y: 28 }, nat: "it", prop: "s", edges: "...xx." }, { hex: { x: 22, y: 20 }, nat: "yu" }, { hex: { x: 23, y: 20 }, nat: "yu", edges: "..rr.." }, { hex: { x: 22, y: 21 }, nat: "yu", edges: "r.....", prop: "c" }, { hex: { x: 22, y: 22 }, nat: "yu", prop: "s" }, { hex: { x: 23, y: 21 }, nat: "yu", edges: "rr...r" }, { hex: { x: 24, y: 21 }, nat: "yu", edges: "..rrr." }, { hex: { x: 25, y: 21 }, nat: "yu", edges: "...r.." }, { hex: { x: 26, y: 22 }, nat: "yu", edges: "..rrr." }, { hex: { x: 26, y: 23 }, nat: "yu", edges: "rr...r" }, { hex: { x: 27, y: 24 }, nat: "yu", edges: "r....." }, { hex: { x: 26, y: 25 }, nat: "yu", prop: "M" }, { hex: { x: 27, y: 26 }, nat: "yu" }, { hex: { x: 26, y: 26 }, nat: "yu" }, { hex: { x: 25, y: 25 }, nat: "yu", prop: "M" }, { hex: { x: 24, y: 25 }, nat: "yu", prop: "Ms" }, { hex: { x: 24, y: 24 }, nat: "yu", prop: "Msc" }, { hex: { x: 25, y: 24 }, nat: "yu", prop: "M" }, { hex: { x: 26, y: 24 }, nat: "yu", prop: "M" }, { hex: { x: 25, y: 23 }, nat: "yu", edges: "r....." }, { hex: { x: 24, y: 23 }, nat: "yu", prop: "c" }, { hex: { x: 23, y: 23 }, nat: "yu", prop: "M" }, { hex: { x: 23, y: 24 }, nat: "yu", prop: "s", edges: "..xxx." }, { hex: { x: 22, y: 23 }, nat: "yu", prop: "Bs" }, { hex: { x: 23, y: 22 }, nat: "yu", prop: "M" }, { hex: { x: 24, y: 22 }, nat: "yu", edges: "r....." }, { hex: { x: 25, y: 22 }, nat: "yu", prop: "CO", edges: "rr...r" }, { hex: { x: 28, y: 24 }, nat: "bu", edges: "r....r" }, { hex: { x: 29, y: 24 }, nat: "bu", edges: "r....r" }, { hex: { x: 30, y: 24 }, nat: "bu", edges: ".....r" }, { hex: { x: 31, y: 24 }, nat: "bu", prop: "s" }, { hex: { x: 30, y: 25 }, nat: "bu", prop: "s" }, { hex: { x: 29, y: 25 }, nat: "bu", prop: "M" }, { hex: { x: 28, y: 25 }, nat: "bu", prop: "Mc" }, { hex: { x: 27, y: 25 }, nat: "bu", prop: "CM" }, { hex: { x: 28, y: 26 }, nat: "bu", prop: "M" }, { hex: { x: 29, y: 26 }, nat: "bu" }, { hex: { x: 5, y: 27 }, nat: "gi", prop: "OpFs", edges: ".xxxxx" }, { hex: { x: 20, y: 33 }, nat: "ml", prop: "OpFs" }, { hex: { x: 4, y: 29 }, nat: "mo", prop: "s" }, { hex: { x: 5, y: 29 }, nat: "mo" }, { hex: { x: 6, y: 29 }, nat: "mo" }, { hex: { x: 7, y: 30 }, nat: "mo" }, { hex: { x: 6, y: 30 }, nat: "mo" }, { hex: { x: 5, y: 30 }, nat: "mo" }, { hex: { x: 4, y: 30 }, nat: "mo" }, { hex: { x: 3, y: 29 }, nat: "mo", prop: "s" }, { hex: { x: 3, y: 30 }, nat: "mo", prop: "Bcs" }, { hex: { x: 2, y: 30 }, nat: "mo", prop: "s" }, { hex: { x: 1, y: 31 }, nat: "mo", prop: "s" }, { hex: { x: 2, y: 31 }, nat: "mo" }, { hex: { x: 3, y: 31 }, nat: "mo" }, { hex: { x: 4, y: 31 }, nat: "mo" }, { hex: { x: 5, y: 31 }, nat: "mo" }, { hex: { x: 6, y: 31 }, nat: "mo" }, { hex: { x: 6, y: 32 }, nat: "mo" }, { hex: { x: 5, y: 32 }, nat: "mo" }, { hex: { x: 4, y: 32 }, nat: "mo" }, { hex: { x: 3, y: 32 }, nat: "mo" }, { hex: { x: 2, y: 32 }, nat: "mo" }, { hex: { x: 7, y: 29 }, nat: "al", prop: "s" }, { hex: { x: 8, y: 29 }, nat: "al", prop: "pBs" }, { hex: { x: 9, y: 29 }, nat: "al", prop: "s" }, { hex: { x: 10, y: 29 }, nat: "al", prop: "Bs" }, { hex: { x: 10, y: 28 }, nat: "al", prop: "s" }, { hex: { x: 11, y: 29 }, nat: "al", prop: "ps" }, { hex: { x: 12, y: 29 }, nat: "al", prop: "s" }, { hex: { x: 13, y: 29 }, nat: "al", prop: "s" }, { hex: { x: 14, y: 29 }, nat: "al", prop: "s" }, { hex: { x: 15, y: 30 }, nat: "al", prop: "s" }, { hex: { x: 14, y: 30 }, nat: "al", prop: "c" }, { hex: { x: 13, y: 30 }, nat: "al" }, { hex: { x: 12, y: 30 }, nat: "al" }, { hex: { x: 8, y: 30 }, nat: "al" }, { hex: { x: 9, y: 30 }, nat: "al" }, { hex: { x: 10, y: 30 }, nat: "al" }, { hex: { x: 11, y: 30 }, nat: "al" }, { hex: { x: 13, y: 31 }, nat: "al" }, { hex: { x: 14, y: 31 }, nat: "al" }, { hex: { x: 14, y: 32 }, nat: "al" }, { hex: { x: 13, y: 33 }, nat: "al" }, { hex: { x: 14, y: 34 }, nat: "al" }, { hex: { x: 14, y: 35 }, nat: "al" }, { hex: { x: 15, y: 36 }, nat: "al" }, { hex: { x: 15, y: 37 }, nat: "al" }, { hex: { x: 15, y: 38 }, nat: "al" }, { hex: { x: 14, y: 37 }, nat: "al" }, { hex: { x: 14, y: 36 }, nat: "al" }, { hex: { x: 13, y: 35 }, nat: "al" }, { hex: { x: 13, y: 37 }, nat: "al" }, { hex: { x: 14, y: 38 }, nat: "al" }, { hex: { x: 14, y: 39 }, nat: "al" }, { hex: { x: 15, y: 40 }, nat: "al" }, { hex: { x: 14, y: 40 }, nat: "al" }, { hex: { x: 13, y: 39 }, nat: "al" }, { hex: { x: 16, y: 30 }, nat: "ts", prop: "s" }, { hex: { x: 17, y: 30 }, nat: "ts", prop: "pcs" }, { hex: { x: 17, y: 31 }, nat: "ts", prop: "s" }, { hex: { x: 17, y: 32 }, nat: "ts", prop: "Bs" }, { hex: { x: 16, y: 31 }, nat: "ts" }, { hex: { x: 15, y: 31 }, nat: "ts" }, { hex: { x: 15, y: 32 }, nat: "ts" }, { hex: { x: 16, y: 32 }, nat: "ts" }, { hex: { x: 14, y: 33 }, nat: "ts" }, { hex: { x: 15, y: 33 }, nat: "ts" }, { hex: { x: 16, y: 33 }, nat: "ts", prop: "s" }, { hex: { x: 17, y: 34 }, nat: "ts", prop: "s" }, { hex: { x: 16, y: 34 }, nat: "ts" }, { hex: { x: 15, y: 34 }, nat: "ts" }, { hex: { x: 15, y: 35 }, nat: "ts" }, { hex: { x: 16, y: 35 }, nat: "ts" }, { hex: { x: 16, y: 36 }, nat: "ts" }, { hex: { x: 37, y: 32 }, nat: "le", prop: "s", edges: "...xxx" }, { hex: { x: 38, y: 32 }, nat: "le" }, { hex: { x: 38, y: 31 }, nat: "le", prop: "c", edges: ".r...." }, { hex: { x: 39, y: 31 }, nat: "le", edges: "...rr." }, { hex: { x: 40, y: 31 }, nat: "le" }, { hex: { x: 41, y: 30 }, nat: "le" }, { hex: { x: 41, y: 32 }, nat: "le", edges: "...r.." }, { hex: { x: 40, y: 32 }, nat: "le", edges: "..rrr." }, { hex: { x: 39, y: 32 }, nat: "le", edges: "rr...." }, { hex: { x: 38, y: 33 }, nat: "le" }, { hex: { x: 39, y: 33 }, nat: "le", edges: "r....." }, { hex: { x: 40, y: 33 }, nat: "le", edges: "rr...r" }, { hex: { x: 39, y: 34 }, nat: "le" }, { hex: { x: 38, y: 34 }, nat: "le", prop: "C" }, { hex: { x: 37, y: 33 }, nat: "le", prop: "Bs" }, { hex: { x: 37, y: 34 }, nat: "le", prop: "ps" }, { hex: { x: 37, y: 35 }, nat: "le" }, { hex: { x: 36, y: 35 }, nat: "le", prop: "s" }, { hex: { x: 38, y: 35 }, nat: "le" }, { hex: { x: 43, y: 27 }, nat: "pe", prop: "M" }, { hex: { x: 44, y: 28 }, nat: "pe" }, { hex: { x: 45, y: 28 }, nat: "pe", prop: "M" }, { hex: { x: 45, y: 27 }, nat: "pe" }, { hex: { x: 46, y: 28 }, nat: "pe" }, { hex: { x: 46, y: 29 }, nat: "pe" }, { hex: { x: 47, y: 28 }, nat: "pe" }, { hex: { x: 46, y: 30 }, nat: "pe", prop: "M" }, { hex: { x: 46, y: 31 }, nat: "pe", prop: "M" }, { hex: { x: 45, y: 31 }, nat: "pe", prop: "M" }, { hex: { x: 46, y: 32 }, nat: "pe" }, { hex: { x: 46, y: 33 }, nat: "pe" }, { hex: { x: 45, y: 32 }, nat: "pe" }, { hex: { x: 44, y: 31 }, nat: "pe" }, { hex: { x: 45, y: 30 }, nat: "pe" }, { hex: { x: 44, y: 29 }, nat: "pe", prop: "c", edges: "....x." }, { hex: { x: 43, y: 29 }, nat: "pe", edges: ".x...." }, { hex: { x: 43, y: 28 }, nat: "pe", prop: "M" }, { hex: { x: 44, y: 30 }, nat: "pe", prop: "M" }, { hex: { x: 42, y: 30 }, nat: "iq", edges: "...r.." }, { hex: { x: 43, y: 30 }, nat: "iq", prop: "M" }, { hex: { x: 43, y: 31 }, nat: "iq", edges: "...r.." }, { hex: { x: 44, y: 32 }, nat: "iq", edges: "...rr." }, { hex: { x: 44, y: 33 }, nat: "iq", edges: "..xxr." }, { hex: { x: 45, y: 33 }, nat: "iq" }, { hex: { x: 43, y: 33 }, nat: "iq", edges: "rrxx.." }, { hex: { x: 43, y: 32 }, nat: "iq", edges: "rr...r" }, { hex: { x: 42, y: 31 }, nat: "iq", prop: "Oc", edges: "..rrr." }, { hex: { x: 41, y: 31 }, nat: "iq", edges: "rr...." }, { hex: { x: 42, y: 32 }, nat: "iq", edges: "r....." }, { hex: { x: 42, y: 33 }, nat: "iq", edges: "..xr.." }, { hex: { x: 41, y: 33 }, nat: "iq", edges: "..rrr." }, { hex: { x: 41, y: 34 }, nat: "iq", prop: "c", edges: "r....." }, { hex: { x: 42, y: 34 }, nat: "iq", edges: "rxx..r" }, { hex: { x: 41, y: 35 }, nat: "iq" }, { hex: { x: 40, y: 35 }, nat: "iq" }, { hex: { x: 40, y: 36 }, nat: "iq" }, { hex: { x: 41, y: 36 }, nat: "iq" }, { hex: { x: 42, y: 36 }, nat: "iq" }, { hex: { x: 36, y: 38 }, nat: "eg", prop: "s" }, { hex: { x: 36, y: 39 }, nat: "eg" }, { hex: { x: 37, y: 40 }, nat: "eg" }, { hex: { x: 36, y: 40 }, nat: "eg", edges: "..xxx." }, { hex: { x: 35, y: 39 }, nat: "eg", edges: "...xr." }, { hex: { x: 35, y: 38 }, nat: "eg", prop: "pBs", edges: "x..rrx" }, { hex: { x: 34, y: 38 }, nat: "eg", prop: "s", edges: "xr.rrx" }, { hex: { x: 34, y: 39 }, nat: "eg", prop: "Op", edges: "rr..r." }, { hex: { x: 35, y: 40 }, nat: "eg", edges: "xxxx.." }, { hex: { x: 34, y: 40 }, nat: "eg", edges: "..xxrr" }, { hex: { x: 33, y: 39 }, nat: "eg", prop: "C", edges: "rrr..." }, { hex: { x: 33, y: 38 }, nat: "eg", prop: "Ops", edges: "xr...x" }, { hex: { x: 32, y: 38 }, nat: "eg", prop: "s" }, { hex: { x: 31, y: 38 }, nat: "eg", prop: "s" }, { hex: { x: 30, y: 38 }, nat: "eg", prop: "s" }, { hex: { x: 29, y: 38 }, nat: "eg", prop: "s", edges: "x....x" }, { hex: { x: 29, y: 39 }, nat: "eg" }, { hex: { x: 30, y: 39 }, nat: "eg" }, { hex: { x: 31, y: 39 }, nat: "eg" }, { hex: { x: 32, y: 39 }, nat: "eg" }, { hex: { x: 33, y: 40 }, nat: "eg", edges: ".rxx.." }, { hex: { x: 32, y: 40 }, nat: "eg" }, { hex: { x: 31, y: 40 }, nat: "eg", prop: "q" }, { hex: { x: 30, y: 40 }, nat: "eg" }, { hex: { x: 29, y: 40 }, nat: "eg" }, { hex: { x: 33, y: 29 }, nat: "tu" }, { hex: { x: 34, y: 33 }, nat: "cy", prop: "s", edges: "x..xxx" }, { hex: { x: 35, y: 33 }, nat: "cy", prop: "Bs", edges: ".xx..x" }, { hex: { x: 36, y: 32 }, nat: "cy", prop: "s", edges: "xxx.xx" }, { hex: { x: 35, y: 34 }, nat: "cy", prop: "s" }, { hex: { x: 17, y: 35 }, nat: "li", prop: "s" }, { hex: { x: 18, y: 35 }, nat: "li", prop: "s" }, { hex: { x: 19, y: 35 }, nat: "li", prop: "Ops" }, { hex: { x: 21, y: 36 }, nat: "li", prop: "s" }, { hex: { x: 20, y: 36 }, nat: "li", prop: "s" }, { hex: { x: 19, y: 36 }, nat: "li" }, { hex: { x: 18, y: 36 }, nat: "li" }, { hex: { x: 17, y: 36 }, nat: "li" }, { hex: { x: 16, y: 37 }, nat: "li" }, { hex: { x: 17, y: 37 }, nat: "li" }, { hex: { x: 18, y: 37 }, nat: "li" }, { hex: { x: 19, y: 37 }, nat: "li" }, { hex: { x: 20, y: 37 }, nat: "li", prop: "s" }, { hex: { x: 21, y: 37 }, nat: "li", prop: "cs" }, { hex: { x: 16, y: 38 }, nat: "li" }, { hex: { x: 17, y: 38 }, nat: "li" }, { hex: { x: 18, y: 38 }, nat: "li" }, { hex: { x: 19, y: 38 }, nat: "li" }, { hex: { x: 20, y: 38 }, nat: "li" }, { hex: { x: 21, y: 38 }, nat: "li" }, { hex: { x: 22, y: 38 }, nat: "li", prop: "Bs" }, { hex: { x: 23, y: 38 }, nat: "li", prop: "Bs", edges: "xx...x" }, { hex: { x: 15, y: 39 }, nat: "li" }, { hex: { x: 16, y: 39 }, nat: "li" }, { hex: { x: 17, y: 39 }, nat: "li" }, { hex: { x: 18, y: 39 }, nat: "li" }, { hex: { x: 19, y: 39 }, nat: "li" }, { hex: { x: 20, y: 39 }, nat: "li" }, { hex: { x: 21, y: 39 }, nat: "li" }, { hex: { x: 22, y: 39 }, nat: "li" }, { hex: { x: 23, y: 39 }, nat: "li", prop: "Bs", edges: "x....." }, { hex: { x: 24, y: 39 }, nat: "li", prop: "s", edges: ".....x" }, { hex: { x: 25, y: 39 }, nat: "li" }, { hex: { x: 26, y: 39 }, nat: "li" }, { hex: { x: 27, y: 39 }, nat: "li", prop: "2" }, { hex: { x: 28, y: 39 }, nat: "li", prop: "2" }, { hex: { x: 28, y: 40 }, nat: "li", prop: "2" }, { hex: { x: 27, y: 40 }, nat: "li" }, { hex: { x: 26, y: 40 }, nat: "li" }, { hex: { x: 25, y: 40 }, nat: "li" }, { hex: { x: 24, y: 40 }, nat: "li" }, { hex: { x: 23, y: 40 }, nat: "li" }, { hex: { x: 22, y: 40 }, nat: "li" }, { hex: { x: 21, y: 40 }, nat: "li" }, { hex: { x: 20, y: 40 }, nat: "li" }, { hex: { x: 19, y: 40 }, nat: "li" }, { hex: { x: 18, y: 40 }, nat: "li" }, { hex: { x: 17, y: 40 }, nat: "li" }, { hex: { x: 16, y: 40 }, nat: "li" }, { hex: { x: 28, y: 38 }, nat: "li", prop: "2" }, { hex: { x: 27, y: 38 }, nat: "li" }, { hex: { x: 26, y: 38 }, nat: "li" }, { hex: { x: 25, y: 38 }, nat: "li" }, { hex: { x: 24, y: 38 }, nat: "li", prop: "s", edges: "..xxxx" }, { hex: { x: 24, y: 37 }, nat: "li", prop: "cs" }, { hex: { x: 25, y: 37 }, nat: "li" }, { hex: { x: 26, y: 37 }, nat: "li" }, { hex: { x: 27, y: 37 }, nat: "li", prop: "ps2", edges: "x....x" }, { hex: { x: 28, y: 37 }, nat: "li", prop: "s2", edges: "xxx..x" }, { hex: { x: 27, y: 36 }, nat: "li", prop: "s", edges: "xxx..x" }, { hex: { x: 26, y: 36 }, nat: "li", prop: "s" }, { hex: { x: 25, y: 36 }, nat: "li", prop: "s" }, { hex: { x: 39, y: 37 }, nat: "ar", prop: "c" }, { hex: { x: 40, y: 37 }, nat: "ar" }, { hex: { x: 41, y: 37 }, nat: "ar" }, { hex: { x: 42, y: 38 }, nat: "ar" }, { hex: { x: 41, y: 38 }, nat: "ar" }, { hex: { x: 40, y: 38 }, nat: "ar" }, { hex: { x: 40, y: 39 }, nat: "ar" }, { hex: { x: 41, y: 39 }, nat: "ar" }, { hex: { x: 42, y: 40 }, nat: "ar" }, { hex: { x: 41, y: 40 }, nat: "ar" }, { hex: { x: 40, y: 40 }, nat: "ar" }, { hex: { x: 39, y: 40 }, nat: "ar" }, { hex: { x: 38, y: 40 }, nat: "ar" }, { hex: { x: 37, y: 36 }, nat: "pa", prop: "ps", edges: ".x..x." }, { hex: { x: 37, y: 37 }, nat: "pa", prop: "C" }, { hex: { x: 36, y: 37 }, nat: "pa", prop: "Bs" }, { hex: { x: 37, y: 38 }, nat: "pa", edges: ".x...." }, { hex: { x: 37, y: 39 }, nat: "pa" }, { hex: { x: 38, y: 36 }, nat: "tr", edges: "....x." }, { hex: { x: 39, y: 36 }, nat: "tr" }, { hex: { x: 39, y: 35 }, nat: "tr" }, { hex: { x: 40, y: 34 }, nat: "tr" }, { hex: { x: 38, y: 37 }, nat: "tr", prop: "C" }, { hex: { x: 38, y: 38 }, nat: "tr", edges: "....x." }, { hex: { x: 39, y: 38 }, nat: "tr" }, { hex: { x: 39, y: 39 }, nat: "tr" }, { hex: { x: 38, y: 39 }, nat: "tr" }, { hex: { x: 39, y: 14 }, nat: "su", edges: "r....r" }, { hex: { x: 40, y: 14 }, nat: "su", edges: "rrr..r" }, { hex: { x: 38, y: 13 }, nat: "su", edges: "..rrr." }, { hex: { x: 39, y: 13 }, nat: "su", edges: "..rr.." }, { hex: { x: 40, y: 13 }, nat: "su", edges: "...r.." }, { hex: { x: 41, y: 13 }, nat: "su", edges: "rrr..." }, { hex: { x: 42, y: 14 }, nat: "su", edges: "...rrr" }, { hex: { x: 42, y: 15 }, nat: "su", edges: "...xx." }, { hex: { x: 43, y: 15 }, nat: "su" }, { hex: { x: 44, y: 15 }, nat: "su" }, { hex: { x: 45, y: 15 }, nat: "su" }, { hex: { x: 46, y: 15 }, nat: "su" }, { hex: { x: 47, y: 16 }, nat: "su" }, { hex: { x: 48, y: 16 }, nat: "su" }, { hex: { x: 49, y: 16 }, nat: "su" }, { hex: { x: 50, y: 16 }, nat: "su" }, { hex: { x: 51, y: 16 }, nat: "su" }, { hex: { x: 51, y: 17 }, nat: "su" }, { hex: { x: 50, y: 17 }, nat: "su" }, { hex: { x: 49, y: 17 }, nat: "su" }, { hex: { x: 48, y: 17 }, nat: "su" }, { hex: { x: 48, y: 18 }, nat: "su", edges: "...xxx" }, { hex: { x: 49, y: 18 }, nat: "su" }, { hex: { x: 50, y: 18 }, nat: "su" }, { hex: { x: 51, y: 18 }, nat: "su" }, { hex: { x: 51, y: 19 }, nat: "su" }, { hex: { x: 50, y: 19 }, nat: "su" }, { hex: { x: 49, y: 19 }, nat: "su" }, { hex: { x: 48, y: 19 }, nat: "su" }, { hex: { x: 47, y: 19 }, nat: "su", edges: "x...xx" }, { hex: { x: 47, y: 20 }, nat: "su" }, { hex: { x: 48, y: 20 }, nat: "su" }, { hex: { x: 49, y: 20 }, nat: "su" }, { hex: { x: 50, y: 20 }, nat: "su" }, { hex: { x: 51, y: 20 }, nat: "su" }, { hex: { x: 47, y: 15 }, nat: "su" }, { hex: { x: 48, y: 15 }, nat: "su" }, { hex: { x: 49, y: 15 }, nat: "su" }, { hex: { x: 50, y: 15 }, nat: "su" }, { hex: { x: 51, y: 15 }, nat: "su" }, { hex: { x: 35, y: 7 }, nat: "su" }, { hex: { x: 36, y: 7 }, nat: "su" }, { hex: { x: 36, y: 9 }, nat: "su" }, { hex: { x: 37, y: 10 }, nat: "su" }, { hex: { x: 37, y: 11 }, nat: "su" }, { hex: { x: 38, y: 12 }, nat: "su", edges: "...r.." }, { hex: { x: 39, y: 12 }, nat: "su" }, { hex: { x: 38, y: 11 }, nat: "su" }, { hex: { x: 38, y: 10 }, nat: "su" }, { hex: { x: 37, y: 9 }, nat: "su" }, { hex: { x: 37, y: 8 }, nat: "su" }, { hex: { x: 36, y: 5 }, nat: "su" }, { hex: { x: 37, y: 6 }, nat: "su" }, { hex: { x: 37, y: 7 }, nat: "su", edges: ".r...." }, { hex: { x: 38, y: 8 }, nat: "su" }, { hex: { x: 38, y: 9 }, nat: "su" }, { hex: { x: 39, y: 10 }, nat: "su" }, { hex: { x: 39, y: 11 }, nat: "su" }, { hex: { x: 40, y: 12 }, nat: "su" }, { hex: { x: 41, y: 12 }, nat: "su", edges: ".r...." }, { hex: { x: 40, y: 11 }, nat: "su" }, { hex: { x: 40, y: 10 }, nat: "su" }, { hex: { x: 39, y: 9 }, nat: "su" }, { hex: { x: 39, y: 8 }, nat: "su" }, { hex: { x: 38, y: 7 }, nat: "su", edges: "....rr" }, { hex: { x: 37, y: 5 }, nat: "su" }, { hex: { x: 37, y: 4 }, nat: "su" }, { hex: { x: 37, y: 3 }, nat: "su" }, { hex: { x: 38, y: 2 }, nat: "su" }, { hex: { x: 39, y: 2 }, nat: "su" }, { hex: { x: 40, y: 2 }, nat: "su", prop: "c" }, { hex: { x: 41, y: 2 }, nat: "su" }, { hex: { x: 42, y: 2 }, nat: "su" }, { hex: { x: 43, y: 2 }, nat: "su" }, { hex: { x: 44, y: 2 }, nat: "su" }, { hex: { x: 45, y: 2 }, nat: "su" }, { hex: { x: 46, y: 2 }, nat: "su" }, { hex: { x: 47, y: 2 }, nat: "su" }, { hex: { x: 48, y: 2 }, nat: "su" }, { hex: { x: 48, y: 3 }, nat: "su" }, { hex: { x: 47, y: 3 }, nat: "su" }, { hex: { x: 46, y: 3 }, nat: "su" }, { hex: { x: 45, y: 3 }, nat: "su" }, { hex: { x: 44, y: 3 }, nat: "su" }, { hex: { x: 43, y: 3 }, nat: "su" }, { hex: { x: 42, y: 3 }, nat: "su" }, { hex: { x: 41, y: 3 }, nat: "su" }, { hex: { x: 40, y: 3 }, nat: "su" }, { hex: { x: 39, y: 3 }, nat: "su" }, { hex: { x: 38, y: 3 }, nat: "su" }, { hex: { x: 38, y: 4 }, nat: "su" }, { hex: { x: 39, y: 4 }, nat: "su" }, { hex: { x: 40, y: 4 }, nat: "su" }, { hex: { x: 41, y: 4 }, nat: "su" }, { hex: { x: 42, y: 4 }, nat: "su", edges: ".rr..." }, { hex: { x: 43, y: 4 }, nat: "su", edges: "....r." }, { hex: { x: 44, y: 4 }, nat: "su" }, { hex: { x: 45, y: 4 }, nat: "su" }, { hex: { x: 46, y: 4 }, nat: "su" }, { hex: { x: 47, y: 4 }, nat: "su" }, { hex: { x: 48, y: 5 }, nat: "su" }, { hex: { x: 47, y: 5 }, nat: "su" }, { hex: { x: 46, y: 5 }, nat: "su" }, { hex: { x: 45, y: 5 }, nat: "su" }, { hex: { x: 44, y: 5 }, nat: "su" }, { hex: { x: 43, y: 5 }, nat: "su" }, { hex: { x: 42, y: 5 }, nat: "su", edges: "....rr" }, { hex: { x: 40, y: 5 }, nat: "su", edges: "..rr.." }, { hex: { x: 39, y: 5 }, nat: "su", edges: "..rr.." }, { hex: { x: 38, y: 5 }, nat: "su", edges: "..r..." }, { hex: { x: 39, y: 6 }, nat: "su", edges: "r...rr" }, { hex: { x: 39, y: 7 }, nat: "su" }, { hex: { x: 40, y: 8 }, nat: "su" }, { hex: { x: 40, y: 9 }, nat: "su" }, { hex: { x: 41, y: 10 }, nat: "su" }, { hex: { x: 41, y: 11 }, nat: "su", edges: ".rr..." }, { hex: { x: 42, y: 12 }, nat: "su", edges: "...rrr" }, { hex: { x: 42, y: 13 }, nat: "su", edges: "....r." }, { hex: { x: 43, y: 14 }, nat: "su" }, { hex: { x: 44, y: 14 }, nat: "su" }, { hex: { x: 43, y: 13 }, nat: "su" }, { hex: { x: 43, y: 12 }, nat: "su" }, { hex: { x: 42, y: 11 }, nat: "su", edges: "....rr" }, { hex: { x: 41, y: 9 }, nat: "su" }, { hex: { x: 42, y: 10 }, nat: "su", edges: ".rr..." }, { hex: { x: 41, y: 8 }, nat: "su", edges: "r....." }, { hex: { x: 40, y: 7 }, nat: "su", edges: ".r...." }, { hex: { x: 40, y: 6 }, nat: "su", edges: "r....r" }, { hex: { x: 41, y: 6 }, nat: "su", edges: "rrr..r" }, { hex: { x: 42, y: 6 }, nat: "su", edges: "....rr" }, { hex: { x: 43, y: 6 }, nat: "su" }, { hex: { x: 44, y: 6 }, nat: "su" }, { hex: { x: 45, y: 6 }, nat: "su" }, { hex: { x: 46, y: 6 }, nat: "su" }, { hex: { x: 47, y: 6 }, nat: "su" }, { hex: { x: 48, y: 6 }, nat: "su" }, { hex: { x: 49, y: 6 }, nat: "su" }, { hex: { x: 48, y: 7 }, nat: "su" }, { hex: { x: 47, y: 7 }, nat: "su" }, { hex: { x: 46, y: 7 }, nat: "su", prop: "c" }, { hex: { x: 45, y: 7 }, nat: "su" }, { hex: { x: 44, y: 7 }, nat: "su" }, { hex: { x: 43, y: 7 }, nat: "su", edges: "...r.." }, { hex: { x: 42, y: 7 }, nat: "su", edges: "..rr.." }, { hex: { x: 41, y: 7 }, nat: "su", edges: "..rrrr" }, { hex: { x: 42, y: 8 }, nat: "su", edges: "r....r" }, { hex: { x: 44, y: 8 }, nat: "su", edges: "....r." }, { hex: { x: 45, y: 8 }, nat: "su" }, { hex: { x: 46, y: 8 }, nat: "su" }, { hex: { x: 47, y: 8 }, nat: "su" }, { hex: { x: 48, y: 8 }, nat: "su" }, { hex: { x: 48, y: 9 }, nat: "su" }, { hex: { x: 47, y: 9 }, nat: "su" }, { hex: { x: 46, y: 9 }, nat: "su" }, { hex: { x: 45, y: 9 }, nat: "su" }, { hex: { x: 44, y: 9 }, nat: "su" }, { hex: { x: 43, y: 9 }, nat: "su", edges: "....rr" }, { hex: { x: 42, y: 9 }, nat: "su", edges: ".rr..." }, { hex: { x: 43, y: 10 }, nat: "su", edges: "....rr" }, { hex: { x: 43, y: 11 }, nat: "su" }, { hex: { x: 44, y: 12 }, nat: "su" }, { hex: { x: 44, y: 13 }, nat: "su" }, { hex: { x: 45, y: 14 }, nat: "su" }, { hex: { x: 46, y: 14 }, nat: "su" }, { hex: { x: 45, y: 13 }, nat: "su" }, { hex: { x: 45, y: 12 }, nat: "su" }, { hex: { x: 44, y: 11 }, nat: "su" }, { hex: { x: 44, y: 10 }, nat: "su" }, { hex: { x: 45, y: 10 }, nat: "su" }, { hex: { x: 46, y: 10 }, nat: "su" }, { hex: { x: 47, y: 10 }, nat: "su" }, { hex: { x: 48, y: 10 }, nat: "su" }, { hex: { x: 47, y: 11 }, nat: "su" }, { hex: { x: 46, y: 11 }, nat: "su" }, { hex: { x: 45, y: 11 }, nat: "su" }, { hex: { x: 47, y: 12 }, nat: "su" }, { hex: { x: 48, y: 12 }, nat: "su" }, { hex: { x: 47, y: 13 }, nat: "su" }, { hex: { x: 46, y: 13 }, nat: "su" }, { hex: { x: 47, y: 14 }, nat: "su" }, { hex: { x: 48, y: 14 }, nat: "su" }, { hex: { x: 49, y: 14 }, nat: "su" }, { hex: { x: 50, y: 14 }, nat: "su" }, { hex: { x: 51, y: 14 }, nat: "su" }, { hex: { x: 51, y: 13 }, nat: "su" }, { hex: { x: 50, y: 13 }, nat: "su" }, { hex: { x: 49, y: 13 }, nat: "su" }, { hex: { x: 48, y: 13 }, nat: "su" }, { hex: { x: 5, y: 20 }, nat: "pl", prop: "sB" }, { hex: { x: 6, y: 20 }, nat: "pl" }, { hex: { x: 5, y: 21 }, nat: "pl" }, { hex: { x: 4, y: 21 }, nat: "pl", prop: "s" }, { hex: { x: 4, y: 22 }, nat: "pl", prop: "Cs" }, { hex: { x: 5, y: 22 }, nat: "pl" }, { hex: { x: 4, y: 23 }, nat: "pl", prop: "s" }, { hex: { x: 4, y: 24 }, nat: "pl", prop: "s" }, { hex: { x: 17, y: 18 }, nat: "sz" }, { hex: { x: 18, y: 18 }, nat: "sz" }, { hex: { x: 17, y: 19 }, nat: "sz" }, { hex: { x: 16, y: 19 }, nat: "sz" }, { hex: { x: 42, y: 22 }, prop: "M", nat: "su" }, { hex: { x: 43, y: 22 }, prop: "M", nat: "su" }, { hex: { x: 45, y: 29 }, prop: "Mc", nat: "pe" }, { hex: { x: 34, y: 17 }, prop: "O24", edges: "rrr..r", nat: "pe" }, { hex: { x: 23, y: 9 }, prop: "s", edges: ".xxxx.", nat: "sw" }, { hex: { x: 19, y: 2 }, prop: "s", edges: "x.xxxx", nat: "no" }, { hex: { x: 28, y: 31 }, prop: "s", edges: "xxxxxx", nat: "gr" }, { hex: { x: 31, y: 11 }, edges: ".rr...", nat: "pe", prop: "24" }, { hex: { x: 31, y: 12 }, edges: ".rr...", nat: "pe", prop: "24" }, { hex: { x: 33, y: 17 }, edges: "r....r", nat: "pe", prop: "24" }, { hex: { x: 47, y: 1 }, nat: "su" }, { hex: { x: 48, y: 1 }, nat: "su" }];

  // map.js
  var view;
  var width2 = 52;
  var height2 = 41;
  async function init4() {
    grid_exports.configure(58.7, 0.988, { x: 57, y: 23 });
    map_exports.init({
      width: width2,
      height: height2,
      mapProperties: rdtr_map_default
    });
    ui_exports.board.add(await ui_exports.mapImage("rdtr-map.png"));
    view = grid_exports.pixelToHex({ x: ui_exports.board.width(), y: ui_exports.board.height() });
  }
  function center3(chex, clamp = true) {
    const ul = { x: chex.x - view.x / 2, y: chex.y - view.y / 2 };
    if (clamp) {
      const min = { x: 1, y: 0 };
      if (ul.x < min.x) ul.x = min.x;
      if (ul.y < min.y) ul.y = min.y;
      const max = { x: width2 - view.x + 1, y: height2 - view.y };
      if (ul.x > max.x) ul.x = max.x;
      if (ul.y > max.y) ul.y = max.y;
    }
    const pos = grid_exports.hexToPixel(ul);
    new Konva.Tween({
      node: ui_exports.board,
      x: -pos.x,
      y: -pos.y,
      duration: 0.5,
      easing: Konva.Easings.EaseInOut
    }).play();
  }
  function isVisible(hex) {
    const ul = grid_exports.pixelToHex({ x: -ui_exports.board.x(), y: -ui_exports.board.y() });
    const lr = { x: ul.x + view.x, y: ul.y + view.y };
    if (hex.x <= ul.x) return false;
    if (hex.y <= ul.y) return false;
    if (hex.x >= lr.x) return false;
    if (hex.y >= lr.y) return false;
    return true;
  }
  function scroll2(e) {
    const ul = grid_exports.pixelToHex({ x: -ui_exports.board.x(), y: -ui_exports.board.y() });
    switch (e.key) {
      case "ArrowUp":
        ul.y -= view.y - 3;
        break;
      case "ArrowDown":
        ul.y += view.y - 3;
        break;
      case "ArrowLeft":
        ul.x -= view.x - 3;
        break;
      case "ArrowRight":
        ul.x += view.x - 3;
        break;
    }
    const chex = { x: ul.x + view.x / 2, y: ul.y + view.y / 2 };
    center3(chex);
  }

  // server.js
  var dbg2 = function() {
  };
  var log2 = console.log;
  sequence_exports.add(new sequence_exports.Sequence({
    name: "server",
    steps: [
      {
        start: function(seq) {
          server_exports.getUrl(g);
          if (g.mode == "ai") g.mode = "solitarie";
          if (!g.server) {
            sequence_exports.back(seq);
            return;
          }
          seq.nextStep();
        }
      },
      {
        name: "Connect to Server",
        start: function(seq) {
          client.url = g.server;
          updateInfo(`

Server URL: ${client.url}`);
          server_exports.join(client, {}).then(sequence_exports.nextStep);
        }
      },
      {
        name: "Connect Result",
        start: function(seq) {
          if (!client.id) {
            connectRetry2(seq, 5);
            return;
          }
          dbg2("Connected as client:", client.id);
          seq.nextStep();
        }
      },
      {
        name: "Waiting for other player",
        start: function(seq) {
          if (g.mode != "pvp") {
            sequence_exports.back(seq);
            return;
          }
          g.me = "None";
          updateInfo();
        }
      },
      { start: sequence_exports.back }
    ]
  }));
  function connectRetry2(seq, delay) {
    if (delay) {
      let txt = `

Failed connect to ${client.url}

Retry in ${delay} seconds...`;
      updateInfo(txt);
      setTimeout(connectRetry2, 1e3, seq, delay - 1);
    } else {
      seq.gotoStep("Connect to Server");
    }
  }
  var client = {
    cbMessage: cbMessage2,
    cbClose: cbClose2
  };
  function cbClose2() {
    me = "";
    sequence_exports.jump({}, "connection-failed");
  }
  function cbMessage2(msg) {
    dbg2("cbMessage", msg);
    if (msg.type == "server")
      handleServerMessage2(msg);
    else
      handlePeerMessage(msg);
  }
  function handleServerMessage2(msg) {
    if (msg.version) {
      return;
    }
    if (msg.connected) {
      if (g.me && g.me != "None") {
        g.me = "None";
        sequence_exports.jump({}, "connection-failed");
        return;
      }
      if (msg.connected.length < 2) return;
      msg.connected.sort(function(a, b) {
        return a - b;
      });
      if (client.id == msg.connected[0]) {
        g.me = "Axis";
      } else if (client.id == msg.connected[1]) {
        g.me = "Allies";
      }
      sequence_exports.nextStep();
      return;
    }
  }
  function handlePeerMessage(msg) {
    let u;
    switch (msg.type) {
      case "nextstep":
        sequence_exports.nextStep();
        break;
      case "deployment":
        for (const uh of msg.units)
          unit_exports.place(unit_exports.units[uh.i], uh.hex);
        break;
      case "move":
        u = unit_exports.units[msg.i];
        if (!isVisible(msg.hex)) {
          center3(msg.hex);
          setTimeout(unit_exports.moveTo, 300, u, msg.hex, true, false);
          return;
        }
        unit_exports.moveTo(u, msg.hex, true, false);
        break;
      case "removeunit":
        u = unit_exports.units[msg.i];
        if (!isVisible(u.hex)) center3(u.hex);
        unit_exports.remove(u);
        break;
      case "choice":
        setChoice(msg.value);
        break;
      case "skipsequence":
        sequence_exports.back(sequence_exports.currentSequence());
        break;
      case "control":
        g.Axis = new Set(msg.Axis);
        g.Allies = new Set(msg.Allies);
        if (msg.deploy) {
          sequence_exports.currentSequence().deploy = msg.deploy;
          sequence_exports.nextStep();
        }
    }
  }
  function sendNextStep() {
    log2("sendNextStep");
    sendMsg({ type: "nextstep" });
  }
  function sendMsg(msg) {
    if (g.mode == "pvp") server_exports.send(client, msg);
  }

  // unit-nav.js
  function ugenNav(conf2, u, side2) {
    const pathNav = "m 570.04688,237.1875 -10.53907,1.4082 -7.37109,4.41797 1.93945,15.24414 -23,2.67774 -4.8125,11.34179 -5.05664,3.82227 -6.52539,18.60742 -10.47656,7.39453 -11.8457,20.74024 -11.69727,-1.03125 -2.82422,-10.99024 h -50.25195 l -1.05469,3.44727 -36.47461,-12.89258 -3.54883,10.04102 36.90821,13.04492 -1.9629,6.41992 -7.45117,21.47266 -13.26953,-26.0254 h -45.72851 l -9.26172,5.34766 -0.61328,2.29297 -37.84571,-13.37695 -3.54882,10.04101 38.6289,13.65235 -1.8418,6.875 -168.08007,-3.04883 -10.51953,-6.97266 -15.04493,-1.5 -3.05078,-5.96875 H 123.6875 v 15.06836 l 36.76953,32.66797 h 701.43164 l 5.79492,-5.79492 v -14.89258 l -2.70507,-0.0488 -6.60157,-11.14648 -21.37304,0.43945 -5.07422,10.10742 -39.43164,-0.71484 -5.0625,-12.14063 h -25.03321 l -9.84961,-13.875 h -20.56054 l -6.62696,-11.10742 -8.91406,2.38867 -3.73633,7.57227 -3.32031,0.0352 -9.15234,-5.60352 v -32.77148 h -13.84766 l -11.73047,43.77929 h -19.98437 l 3.27539,-12.22656 7.27148,-7.26953 -13.67578,-15.37695 -22.10351,8.10156 -21.35743,24.01562 -10.01172,-2.68359 v -25.29297 h -16.67773 l -13.17578,-7.68945 V 260.6114 l 4.90234,-10.625 6.68946,-5.97656 z";
    const nscale = 0.06;
    u.add(new lib_default.Path({
      x: -2,
      y: 2,
      data: pathNav,
      fill: conf2.stroke,
      scale: { x: nscale, y: nscale }
    }));
    unit_exports.addTxt(conf2, u);
    return true;
  }
  function init5() {
    unit_exports.addUnitGenerator("nav", ugenNav);
  }

  // units.js
  async function init6() {
    for (const u of units3) {
      if ("s" in u)
        u.stat = u.m ? `${u.s}-${u.m}` : `${u.s}`;
    }
    init5();
    unit_exports.addUnitGenerator("ab", ugenAb);
    unit_exports.addUnitGenerator("bh", ugenBh);
    await unit_exports.init(units3, nations2, 0.88);
    for (const au of sc.initialDeployment) {
      for (let i2 = 0; i2 < au.cnt; i2++) {
        const u = fromStr(au.type, (u2) => u2.selected);
        u.initial = true;
        u.allowable = true;
      }
    }
    for (const au of sc.allowableBuilds[0].units) {
      for (let i2 = 0; i2 < au.cnt; i2++) {
        const u = fromStr(au.type, (u2) => u2.selected);
        u.allowable = true;
      }
    }
    for (const u of units3)
      if (u.type == "ab") u.initial = u.allowable = true;
    unselectAll();
  }
  function ugenAb(conf2, u, side2) {
    u.add(new lib_default.Circle({
      stroke: conf2.stroke,
      radius: side2 * 0.33,
      strokeWidth: 3,
      x: side2 / 2,
      y: side2 / 2
    }));
    u.add(new lib_default.Path({
      stroke: conf2.stroke,
      data: unit_exports.pathAirRaw,
      x: side2 * 0.23,
      y: side2 * 0.3
    }));
    return true;
  }
  function ugenBh(conf2, u, side2) {
    u.add(new lib_default.Circle({
      stroke: conf2.stroke,
      radius: side2 * 0.33,
      strokeWidth: 3,
      x: side2 / 2,
      y: side2 / 2
    }));
    u.add(new lib_default.Text({
      fill: conf2.stroke,
      text: "BH",
      fontStyle: "bold",
      fontFamily: "sans-serif",
      fontSize: side2 / 3,
      x: side2 * 0.26,
      y: side2 * 0.32
    }));
    return true;
  }
  function unselectAll() {
    for (const u of units3) u.selected = false;
  }
  function fromStr(str, filterOut) {
    let unit2;
    v = str.split(",");
    let len = v.length;
    for (let i2 = v.length; i2 < 5; i2++) v.push("");
    nat = v[0];
    type = v[1];
    for (const u of units3) {
      const def = {
        nat: "earth",
        type: "res",
        stat: "",
        sz: "",
        lbl: ""
      };
      for (const prop in u) if (prop in def) def[prop] = u[prop];
      if (filterOut(u)) continue;
      if (v[0] != def.nat) continue;
      if (v[1] != def.type) continue;
      if (v[2] && v[2] != def.stat) continue;
      if (v[3] && v[3] != def.sz) continue;
      if (v[4] && v[4] != def.lbl) continue;
      unit2 = u;
      break;
    }
    if (unit2) unit2.selected = true;
    return unit2;
  }
  function placeUh(uh) {
    const u = fromStr(uh.u, (u2) => u2.selected);
    unit_exports.place(u, uh.hex);
  }
  function deploy(nat2, filterOut, hex) {
    const unitbox = new unit_exports.UnitBox(unitBoxConf[nat2].conf);
    if (!filterOut) filterOut = (u) => false;
    for (const u of units3) {
      if (u.hex) continue;
      if (u.nat != nat2) continue;
      if (filterOut(u)) continue;
      unitbox.addUnit(u);
    }
    if (!hex) hex = unitBoxConf[nat2].hex;
    unitbox.box.position(grid_exports.hexToPixel(hex));
    ui_exports.board.add(unitbox.box);
    center3(hex);
    return unitbox;
  }
  function isMinorAlly(nat2) {
    return ["fi", "ru", "hu", "bu"].includes(nat2);
  }
  function isMajor(nat2) {
    return ["ge", "it", "uk", "fr", "su", "us"].includes(nat2);
  }
  var splitBox;
  function openSplitBox() {
    const u = this.u;
    if (splitBox) return;
    if (!u) return;
    if (u.type != "air" && u.type != "nav") return;
    if (!isMajor(u.nat)) return;
    splitBox = new unit_exports.UnitBox(splitBoxConf[u.type]);
    const pos = grid_exports.hexToPixel(u.hex);
    splitBox.box.position({ x: pos.x - 50, y: pos.y - 200 });
    splitBox.destroyCallback = function() {
      splitBox = null;
    };
    ui_exports.board.add(splitBox.box);
  }
  function enableSplitBox() {
    selected2.fn = openSplitBox.bind(selected2);
  }
  function disableSplitbox() {
    selected2.fn = null;
    if (splitBox) splitBox.destroy();
    splitBox = null;
  }
  var units3 = [
    { type: "inf", nat: "fr", m: 3, s: 2, lbl: "Alp" },
    { type: "inf", nat: "fr", m: 3, s: 2, lbl: "Col" },
    { type: "inf", nat: "fr", m: 3, s: 2, lbl: "6" },
    { type: "inf", nat: "fr", m: 3, s: 2, lbl: "7" },
    { type: "inf", nat: "fr", m: 3, s: 2, lbl: "8" },
    { type: "inf", nat: "fr", m: 3, s: 2, lbl: "10" },
    { type: "inf", nat: "fr", m: 3, s: 2, lbl: "11" },
    { type: "inf", nat: "fr", m: 3, s: 2, lbl: "13" },
    { type: "inf", nat: "fr", m: 3, s: 2, lbl: "17" },
    { type: "inf", nat: "fr", m: 3, s: 2, lbl: "16" },
    { type: "inf", nat: "fr", m: 3, s: 2, lbl: "18" },
    { type: "inf", nat: "fr", m: 3, s: 2, lbl: "24" },
    { type: "inf", nat: "fr", m: 3, s: 2, lbl: "25" },
    { type: "inf", nat: "fr", m: 3, s: 2, lbl: "42" },
    { type: "inf", nat: "fr", m: 3, s: 2, lbl: "44" },
    { type: "inf", nat: "fr", m: 3, s: 2, lbl: "45" },
    { type: "pz", nat: "fr", m: 5, s: 3, lbl: "1" },
    { type: "pz", nat: "fr", m: 5, s: 3, lbl: "2GCM" },
    { type: "pz", nat: "fr", m: 5, s: 3, lbl: "5GCM" },
    { type: "air", nat: "fr", m: 4, s: 5 },
    { type: "air", nat: "fr", m: 4, s: 5 },
    { type: "air", nat: "fr", m: 4, s: 5 },
    { type: "air", nat: "fr", s: 3, m: 4 },
    { type: "air", nat: "fr", s: 3, m: 4 },
    { type: "air", nat: "fr", s: 2, m: 4 },
    { type: "air", nat: "fr", s: 1, m: 4 },
    { type: "air", nat: "fr", s: 1, m: 4 },
    { type: "ab", nat: "fr" },
    { type: "ab", nat: "fr" },
    { type: "ab", nat: "fr" },
    { type: "res", nat: "fr", s: 1 },
    { type: "res", nat: "fr", s: 1 },
    { type: "res", nat: "fr", s: 1 },
    { type: "res", nat: "fr", s: 1 },
    { type: "nav", nat: "fr", s: 9 },
    { type: "nav", nat: "fr", s: 9 },
    { type: "nav", nat: "fr", s: 9 },
    { type: "nav", nat: "fr", s: 8 },
    { type: "nav", nat: "fr", s: 8 },
    { type: "nav", nat: "fr", s: 6 },
    { type: "nav", nat: "fr", s: 6 },
    { type: "nav", nat: "fr", s: 4 },
    { type: "nav", nat: "fr", s: 4 },
    { type: "nav", nat: "fr", s: 2 },
    { type: "nav", nat: "fr", s: 2 },
    { type: "nav", nat: "fr", s: 1 },
    { type: "nav", nat: "fr", s: 1 },
    { type: "inf", nat: "fr", s: 1, m: 3, lbl: "1 Alg" },
    { type: "inf", nat: "fr", s: 1, m: 3, lbl: "2 Alg" },
    { type: "inf", nat: "fr", s: 1, m: 3, lbl: "3 Alg" },
    { type: "inf", nat: "fr", s: 1, m: 3, lbl: "1 Mor" },
    { type: "inf", nat: "fr", s: 1, m: 3, lbl: "2 Mor" },
    { type: "inf", nat: "fr", s: 1, m: 3, lbl: "1 Tun" },
    { type: "pz", nat: "fr", s: 3, m: 5, lbl: "1 GCM" },
    { type: "pz", nat: "fr", s: 3, m: 5, lbl: "3 GCM" },
    { type: "pz", nat: "fr", s: 3, m: 5, lbl: "4 GCM" },
    { type: "inf", nat: "us", s: 3, m: 4, lbl: "2" },
    { type: "inf", nat: "us", s: 3, m: 4, lbl: "3" },
    { type: "inf", nat: "us", s: 3, m: 4, lbl: "4" },
    { type: "inf", nat: "us", s: 3, m: 4, lbl: "5" },
    { type: "inf", nat: "us", s: 3, m: 4, lbl: "6" },
    { type: "inf", nat: "us", s: 3, m: 4, lbl: "8" },
    { type: "inf", nat: "us", s: 3, m: 4, lbl: "10" },
    { type: "inf", nat: "us", s: 3, m: 4, lbl: "12" },
    { type: "inf", nat: "us", s: 3, m: 4, lbl: "19" },
    { type: "inf", nat: "us", s: 3, m: 4, lbl: "21" },
    { type: "inf", nat: "us", s: 3, m: 4, lbl: "22" },
    { type: "inf", nat: "us", s: 3, m: 4, lbl: "23" },
    { type: "inf", nat: "us", s: 3, m: 4, lbl: "25b" },
    { type: "inf", nat: "us", s: 3, m: 4, lbl: "26b" },
    { type: "inf", nat: "us", s: 3, m: 4, lbl: "27b" },
    { type: "par", nat: "us", s: 3, m: 3, lbl: "18AB" },
    { type: "pz", nat: "us", s: 5, m: 6, lbl: "1" },
    { type: "pz", nat: "us", s: 5, m: 6, lbl: "7" },
    { type: "pz", nat: "us", s: 5, m: 6, lbl: "13" },
    { type: "pz", nat: "us", s: 5, m: 6, lbl: "16" },
    { type: "pz", nat: "us", s: 5, m: 6, lbl: "20" },
    { type: "res", nat: "us", s: 1 },
    { type: "res", nat: "us", s: 1 },
    { type: "res", nat: "us", s: 1 },
    { type: "res", nat: "us", s: 1 },
    { type: "res", nat: "us", s: 1 },
    { type: "res", nat: "us", s: 1 },
    { type: "res", nat: "us", s: 1 },
    { type: "air", nat: "us", s: 5, m: 4 },
    { type: "air", nat: "us", s: 5, m: 4 },
    { type: "air", nat: "us", s: 5, m: 4 },
    { type: "air", nat: "us", s: 5, m: 4 },
    { type: "air", nat: "us", s: 5, m: 4 },
    { type: "air", nat: "us", s: 3, m: 4 },
    { type: "air", nat: "us", s: 3, m: 4 },
    { type: "air", nat: "us", s: 2, m: 4 },
    { type: "air", nat: "us", s: 2, m: 4 },
    { type: "air", nat: "us", s: 1, m: 4 },
    { type: "air", nat: "us", s: 1, m: 4 },
    { type: "air", nat: "us", s: 1, m: 4 },
    { type: "ab", nat: "us" },
    { type: "ab", nat: "us" },
    { type: "ab", nat: "us" },
    { type: "nav", nat: "us", s: 9 },
    { type: "nav", nat: "us", s: 9 },
    { type: "nav", nat: "us", s: 9 },
    { type: "nav", nat: "us", s: 9 },
    { type: "nav", nat: "us", s: 9 },
    { type: "nav", nat: "us", s: 9 },
    { type: "nav", nat: "us", s: 9 },
    { type: "nav", nat: "us", s: 9 },
    { type: "nav", nat: "us", s: 9 },
    { type: "nav", nat: "us", s: 9 },
    { type: "nav", nat: "us", s: 9 },
    { type: "nav", nat: "us", s: 8 },
    { type: "nav", nat: "us", s: 8 },
    { type: "nav", nat: "us", s: 6 },
    { type: "nav", nat: "us", s: 6 },
    { type: "nav", nat: "us", s: 4 },
    { type: "nav", nat: "us", s: 4 },
    { type: "nav", nat: "us", s: 2 },
    { type: "nav", nat: "us", s: 2 },
    { type: "nav", nat: "us", s: 1 },
    { type: "nav", nat: "us", s: 1 },
    { type: "inf", nat: "su", s: 3, m: 3, lbl: "2 Gds" },
    { type: "inf", nat: "su", s: 3, m: 3, lbl: "3 Gds" },
    { type: "inf", nat: "su", s: 3, m: 3, lbl: "5 Gds" },
    { type: "inf", nat: "su", s: 3, m: 3, lbl: "6 Gds" },
    { type: "inf", nat: "su", s: 3, m: 3, lbl: "7 Gds" },
    { type: "inf", nat: "su", s: 3, m: 3, lbl: "8 Gds" },
    { type: "inf", nat: "su", s: 3, m: 3, lbl: "11 Gds" },
    { type: "inf", nat: "su", s: 3, m: 3, lbl: "1 Shk" },
    { type: "inf", nat: "su", s: 3, m: 3, lbl: "2 Shk" },
    { type: "inf", nat: "su", s: 3, m: 3, lbl: "3 Shk" },
    { type: "inf", nat: "su", s: 3, m: 3, lbl: "5 Shk" },
    { type: "inf", nat: "su", s: 3, m: 3, lbl: "Nav" },
    { type: "inf", nat: "su", s: 3, m: 3, lbl: "53" },
    { type: "inf", nat: "su", s: 3, m: 3, lbl: "57" },
    { type: "inf", nat: "su", s: 3, m: 3, lbl: "60" },
    { type: "inf", nat: "su", s: 3, m: 3, lbl: "61" },
    { type: "inf", nat: "su", s: 3, m: 3, lbl: "62" },
    { type: "inf", nat: "su", s: 3, m: 3, lbl: "63" },
    { type: "inf", nat: "su", s: 3, m: 3, lbl: "64" },
    { type: "inf", nat: "su", s: 3, m: 3, lbl: "70" },
    { type: "par", nat: "su", s: 2, m: 3, lbl: "1 Pr" },
    { type: "par", nat: "su", s: 2, m: 3, lbl: "2 Pr" },
    { type: "inf", nat: "su", s: 2, m: 3, lbl: "3" },
    { type: "inf", nat: "su", s: 2, m: 3, lbl: "4" },
    { type: "inf", nat: "su", s: 2, m: 3, lbl: "5" },
    { type: "inf", nat: "su", s: 2, m: 3, lbl: "6" },
    { type: "inf", nat: "su", s: 2, m: 3, lbl: "7" },
    { type: "inf", nat: "su", s: 2, m: 3, lbl: "8" },
    { type: "inf", nat: "su", s: 2, m: 3, lbl: "9" },
    { type: "inf", nat: "su", s: 2, m: 3, lbl: "10" },
    { type: "inf", nat: "su", s: 2, m: 3, lbl: "11" },
    { type: "inf", nat: "su", s: 2, m: 3, lbl: "12" },
    { type: "inf", nat: "su", s: 1, m: 3, lbl: "13" },
    { type: "inf", nat: "su", s: 1, m: 3, lbl: "14" },
    { type: "inf", nat: "su", s: 1, m: 3, lbl: "16" },
    { type: "inf", nat: "su", s: 1, m: 3, lbl: "18" },
    { type: "inf", nat: "su", s: 1, m: 3, lbl: "19" },
    { type: "inf", nat: "su", s: 1, m: 3, lbl: "20" },
    { type: "inf", nat: "su", s: 1, m: 3, lbl: "21" },
    { type: "inf", nat: "su", s: 1, m: 3, lbl: "22" },
    { type: "inf", nat: "su", s: 1, m: 3, lbl: "23" },
    { type: "inf", nat: "su", s: 1, m: 3, lbl: "24" },
    { type: "inf", nat: "su", s: 1, m: 3, lbl: "26" },
    { type: "inf", nat: "su", s: 1, m: 3, lbl: "27" },
    { type: "inf", nat: "su", s: 1, m: 3, lbl: "28" },
    { type: "inf", nat: "su", s: 1, m: 3, lbl: "29" },
    { type: "inf", nat: "su", s: 1, m: 3, lbl: "30" },
    { type: "pz", nat: "su", s: 3, m: 5, lbl: "3 Me" },
    { type: "pz", nat: "su", s: 3, m: 5, lbl: "11 Tk" },
    { type: "pz", nat: "su", s: 3, m: 5, lbl: "13 Me" },
    { type: "pz", nat: "su", s: 3, m: 5, lbl: "15 Me" },
    { type: "pz", nat: "su", s: 3, m: 5, lbl: "19 Me" },
    { type: "pz", nat: "su", s: 3, m: 5, lbl: "22 Me" },
    { type: "pz", nat: "su", s: 4, m: 5, lbl: "1 Tk" },
    { type: "pz", nat: "su", s: 4, m: 5, lbl: "2 Tk" },
    { type: "pz", nat: "su", s: 4, m: 5, lbl: "3 Tk" },
    { type: "pz", nat: "su", s: 4, m: 5, lbl: "5 Tk" },
    { type: "air", nat: "su", s: 5, m: 4 },
    { type: "air", nat: "su", s: 5, m: 4 },
    { type: "air", nat: "su", s: 5, m: 4 },
    { type: "air", nat: "su", s: 3, m: 4 },
    { type: "air", nat: "su", s: 3, m: 4 },
    { type: "air", nat: "su", s: 2, m: 4 },
    { type: "air", nat: "su", s: 2, m: 4 },
    { type: "air", nat: "su", s: 1, m: 4 },
    { type: "air", nat: "su", s: 1, m: 4 },
    { type: "ab", nat: "su" },
    { type: "ab", nat: "su" },
    { type: "ab", nat: "su" },
    { type: "nav", nat: "su", s: 9 },
    { type: "nav", nat: "su", s: 9 },
    { type: "nav", nat: "su", s: 9 },
    { type: "nav", nat: "su", s: 8 },
    { type: "nav", nat: "su", s: 8 },
    { type: "nav", nat: "su", s: 6 },
    { type: "nav", nat: "su", s: 6 },
    { type: "nav", nat: "su", s: 4 },
    { type: "nav", nat: "su", s: 2 },
    { type: "nav", nat: "su", s: 2 },
    { type: "nav", nat: "su", s: 1 },
    { type: "nav", nat: "su", s: 1 },
    { type: "mec", nat: "su", s: 2, m: 5, lbl: "3" },
    { type: "mec", nat: "su", s: 2, m: 5, lbl: "4" },
    { type: "mec", nat: "su", s: 2, m: 5, lbl: "5" },
    { type: "mec", nat: "su", s: 2, m: 5, lbl: "6" },
    { type: "mec", nat: "su", s: 2, m: 5, lbl: "7" },
    { type: "inf", nat: "su", s: 2, m: 4, lbl: "13" },
    { type: "inf", nat: "su", s: 2, m: 4, lbl: "14" },
    { type: "inf", nat: "su", s: 2, m: 4, lbl: "16" },
    { type: "inf", nat: "su", s: 2, m: 4, lbl: "18" },
    { type: "inf", nat: "su", s: 2, m: 4, lbl: "19" },
    { type: "inf", nat: "su", s: 2, m: 4, lbl: "20" },
    { type: "inf", nat: "su", s: 2, m: 4, lbl: "21" },
    { type: "inf", nat: "su", s: 2, m: 4, lbl: "22" },
    { type: "inf", nat: "su", s: 2, m: 4, lbl: "23" },
    { type: "inf", nat: "su", s: 2, m: 4, lbl: "24" },
    { type: "inf", nat: "su", s: 2, m: 4, lbl: "26" },
    { type: "inf", nat: "su", s: 2, m: 4, lbl: "27" },
    { type: "inf", nat: "su", s: 2, m: 4, lbl: "28" },
    { type: "inf", nat: "su", s: 2, m: 4, lbl: "29" },
    { type: "inf", nat: "su", s: 2, m: 4, lbl: "30" },
    { type: "pz", nat: "su", s: 4, m: 6, lbl: "1 Tk" },
    { type: "pz", nat: "su", s: 4, m: 6, lbl: "2 Tk" },
    { type: "pz", nat: "su", s: 4, m: 6, lbl: "3 Tk" },
    { type: "pz", nat: "su", s: 4, m: 6, lbl: "5 Tk" },
    { type: "inf", nat: "tu", s: 2, m: 3, lbl: "1" },
    { type: "inf", nat: "tu", s: 2, m: 3, lbl: "2" },
    { type: "inf", nat: "tu", s: 2, m: 3, lbl: "3" },
    { type: "inf", nat: "tu", s: 2, m: 3, lbl: "4" },
    { type: "inf", nat: "tu", s: 2, m: 3, lbl: "5" },
    { type: "inf", nat: "tu", s: 2, m: 3, lbl: "6" },
    { type: "inf", nat: "tu", s: 2, m: 3, lbl: "7" },
    { type: "pz", nat: "tu", s: 2, m: 5, lbl: "1" },
    { type: "pz", nat: "tu", s: 2, m: 5, lbl: "2" },
    { type: "air", nat: "tu", s: 2, m: 4, lbl: "Turk" },
    { type: "air", nat: "tu", s: 2, m: 4, lbl: "Turk" },
    { type: "nav", nat: "tu", s: 2 },
    { type: "nav", nat: "tu", s: 2 },
    { type: "nav", nat: "tu", s: 2 },
    { type: "inf", nat: "sp", s: 2, m: 3, lbl: "Galicia" },
    { type: "inf", nat: "sp", s: 2, m: 3, lbl: "Castilla" },
    { type: "inf", nat: "sp", s: 2, m: 3, lbl: "Aragon" },
    { type: "inf", nat: "sp", s: 2, m: 3, lbl: "Navarr" },
    { type: "inf", nat: "sp", s: 2, m: 3, lbl: "Granad" },
    { type: "inf", nat: "sp", s: 2, m: 3, lbl: "Cordob" },
    { type: "inf", nat: "sp", s: 2, m: 3, lbl: "Andalu" },
    { type: "air", nat: "sp", s: 2, m: 4, lbl: "Sp" },
    { type: "air", nat: "sp", s: 2, m: 4, lbl: "Sp" },
    { type: "air", nat: "sp", s: 2, m: 4, lbl: "Sp" },
    { type: "nav", nat: "sp", s: 2 },
    { type: "nav", nat: "sp", s: 2 },
    { type: "nav", nat: "sp", s: 2 },
    { type: "nav", nat: "sp", s: 2 },
    { type: "pz", nat: "sp", s: 2, m: 5, lbl: "Madrid" },
    { type: "inf", nat: "nu", s: 1, m: 3 },
    // 15 x 1-3
    { type: "inf", nat: "nu", s: 1, m: 3 },
    { type: "inf", nat: "nu", s: 1, m: 3 },
    { type: "inf", nat: "nu", s: 1, m: 3 },
    { type: "inf", nat: "nu", s: 1, m: 3 },
    { type: "inf", nat: "nu", s: 1, m: 3 },
    { type: "inf", nat: "nu", s: 1, m: 3 },
    { type: "inf", nat: "nu", s: 1, m: 3 },
    { type: "inf", nat: "nu", s: 1, m: 3 },
    { type: "inf", nat: "nu", s: 1, m: 3 },
    { type: "inf", nat: "nu", s: 1, m: 3 },
    { type: "inf", nat: "nu", s: 1, m: 3 },
    { type: "inf", nat: "nu", s: 1, m: 3 },
    { type: "inf", nat: "nu", s: 1, m: 3 },
    { type: "inf", nat: "nu", s: 1, m: 3 },
    { type: "inf", nat: "nu", s: 2, m: 3 },
    // 24 x 2-3
    { type: "inf", nat: "nu", s: 2, m: 3 },
    { type: "inf", nat: "nu", s: 2, m: 3 },
    { type: "inf", nat: "nu", s: 2, m: 3 },
    { type: "inf", nat: "nu", s: 2, m: 3 },
    { type: "inf", nat: "nu", s: 2, m: 3 },
    { type: "inf", nat: "nu", s: 2, m: 3 },
    { type: "inf", nat: "nu", s: 2, m: 3 },
    { type: "inf", nat: "nu", s: 2, m: 3 },
    { type: "inf", nat: "nu", s: 2, m: 3 },
    { type: "inf", nat: "nu", s: 2, m: 3 },
    { type: "inf", nat: "nu", s: 2, m: 3 },
    { type: "inf", nat: "nu", s: 2, m: 3 },
    { type: "inf", nat: "nu", s: 2, m: 3 },
    { type: "inf", nat: "nu", s: 2, m: 3 },
    { type: "inf", nat: "nu", s: 2, m: 3 },
    { type: "inf", nat: "nu", s: 2, m: 3 },
    { type: "inf", nat: "nu", s: 2, m: 3 },
    { type: "inf", nat: "nu", s: 2, m: 3 },
    { type: "inf", nat: "nu", s: 2, m: 3 },
    { type: "inf", nat: "nu", s: 2, m: 3 },
    { type: "inf", nat: "nu", s: 2, m: 3 },
    { type: "inf", nat: "nu", s: 2, m: 3 },
    { type: "inf", nat: "nu", s: 2, m: 3 },
    { type: "air", nat: "nu", s: 1, m: 4 },
    // 12 x 1-4
    { type: "air", nat: "nu", s: 1, m: 4 },
    { type: "air", nat: "nu", s: 1, m: 4 },
    { type: "air", nat: "nu", s: 1, m: 4 },
    { type: "air", nat: "nu", s: 1, m: 4 },
    { type: "air", nat: "nu", s: 1, m: 4 },
    { type: "air", nat: "nu", s: 1, m: 4 },
    { type: "air", nat: "nu", s: 1, m: 4 },
    { type: "air", nat: "nu", s: 1, m: 4 },
    { type: "air", nat: "nu", s: 1, m: 4 },
    { type: "air", nat: "nu", s: 1, m: 4 },
    { type: "air", nat: "nu", s: 1, m: 4 },
    { type: "nav", nat: "nu", s: 2 },
    { type: "nav", nat: "nu", s: 2 },
    { type: "bh", nat: "al", color: "white", stroke: "black" },
    { type: "bh", nat: "al", color: "white", stroke: "black" },
    { type: "bh", nat: "al", color: "white", stroke: "black" },
    { type: "bh", nat: "al", color: "white", stroke: "black" },
    { type: "bh", nat: "al", color: "white", stroke: "black" },
    { type: "inf", nat: "iq", s: 1, m: 3, lbl: "1 Iraq" },
    { type: "inf", nat: "iq", s: 1, m: 3, lbl: "2 Iraq" },
    { type: "inf", nat: "iq", s: 1, m: 3, lbl: "3 Iraq" },
    { type: "inf", nat: "iq", s: 1, m: 3, lbl: "4 Iraq" },
    { type: "inf", nat: "iq", s: 1, m: 3, lbl: "5 Iraq" },
    { type: "air", nat: "iq", s: 2, m: 4, lbl: "5 Iraq" },
    { type: "inf", nat: "bu", s: 1, m: 3, lbl: "Bulg" },
    { type: "inf", nat: "bu", s: 1, m: 3, lbl: "Bulg" },
    { type: "inf", nat: "bu", s: 1, m: 3, lbl: "Bulg" },
    { type: "inf", nat: "bu", s: 1, m: 3, lbl: "Bulg" },
    { type: "air", nat: "bu", s: 1, m: 4, lbl: "Bulg" },
    { type: "inf", nat: "ru", s: 2, m: 3, lbl: "Rum" },
    { type: "inf", nat: "ru", s: 2, m: 3, lbl: "Rum" },
    { type: "inf", nat: "ru", s: 1, m: 3, lbl: "Rum" },
    { type: "inf", nat: "ru", s: 1, m: 3, lbl: "Rum" },
    { type: "inf", nat: "ru", s: 1, m: 3, lbl: "Rum" },
    { type: "inf", nat: "ru", s: 1, m: 3, lbl: "Rum" },
    { type: "inf", nat: "ru", s: 1, m: 3, lbl: "Rum" },
    { type: "inf", nat: "ru", s: 1, m: 3, lbl: "Rum" },
    { type: "air", nat: "ru", s: 1, m: 4, lbl: "Rum" },
    { type: "inf", nat: "hu", s: 2, m: 3, lbl: "Hun" },
    { type: "inf", nat: "hu", s: 1, m: 3, lbl: "Hun" },
    { type: "inf", nat: "hu", s: 1, m: 3, lbl: "Hun" },
    { type: "inf", nat: "hu", s: 1, m: 3, lbl: "Hun" },
    { type: "inf", nat: "hu", s: 1, m: 3, lbl: "Hun" },
    { type: "inf", nat: "hu", s: 1, m: 3, lbl: "Hun" },
    { type: "inf", nat: "hu", s: 1, m: 3, lbl: "Hun" },
    { type: "air", nat: "hu", s: 1, m: 4, lbl: "Hun" },
    { type: "air", nat: "fi", s: 1, m: 4, lbl: "Finn" },
    { type: "inf", nat: "fi", s: 2, m: 3, lbl: "Finn" },
    { type: "inf", nat: "fi", s: 2, m: 3, lbl: "Finn" },
    { type: "inf", nat: "fi", s: 2, m: 3, lbl: "Finn" },
    { type: "inf", nat: "fi", s: 2, m: 3, lbl: "Finn" },
    { type: "inf", nat: "fi", s: 2, m: 3, lbl: "Finn" },
    { type: "inf", nat: "it", s: 2, m: 3, lbl: "5" },
    { type: "inf", nat: "it", s: 2, m: 3, lbl: "8" },
    { type: "inf", nat: "it", s: 2, m: 3, lbl: "10" },
    { type: "inf", nat: "it", s: 2, m: 3, lbl: "12" },
    { type: "inf", nat: "it", s: 2, m: 3, lbl: "11" },
    { type: "inf", nat: "it", s: 2, m: 3, lbl: "CN" },
    { type: "inf", nat: "it", s: 3, m: 3, lbl: "Celere" },
    { type: "inf", nat: "it", s: 1, m: 3, lbl: "Libya" },
    { type: "inf", nat: "it", s: 1, m: 3, lbl: "14" },
    { type: "inf", nat: "it", s: 1, m: 3, lbl: "16" },
    { type: "inf", nat: "it", s: 1, m: 3, lbl: "17" },
    { type: "inf", nat: "it", s: 1, m: 3, lbl: "20" },
    { type: "inf", nat: "it", s: 1, m: 3, lbl: "35" },
    { type: "inf", nat: "it", s: 3, m: 3, lbl: "Alpini" },
    { type: "par", nat: "it", s: 2, m: 3, lbl: "Fologre" },
    { type: "res", nat: "it", s: 1 },
    { type: "res", nat: "it", s: 1 },
    { type: "res", nat: "it", s: 1 },
    { type: "res", nat: "it", s: 1 },
    { type: "res", nat: "it", s: 1 },
    { type: "res", nat: "it", s: 1 },
    { type: "pz", nat: "it", s: 2, m: 5, lbl: "1" },
    { type: "pz", nat: "it", s: 2, m: 5, lbl: "2" },
    { type: "pz", nat: "it", s: 2, m: 5, lbl: "21" },
    { type: "pz", nat: "it", s: 2, m: 5, lbl: "Celere" },
    { type: "air", nat: "it", s: 5, m: 4 },
    { type: "air", nat: "it", s: 5, m: 4 },
    { type: "air", nat: "it", s: 5, m: 4 },
    { type: "air", nat: "it", s: 3, m: 4 },
    { type: "air", nat: "it", s: 3, m: 4 },
    { type: "air", nat: "it", s: 2, m: 4 },
    { type: "air", nat: "it", s: 2, m: 4 },
    { type: "air", nat: "it", s: 1, m: 4 },
    { type: "ab", nat: "it" },
    { type: "ab", nat: "it" },
    { type: "ab", nat: "it" },
    { type: "nav", nat: "it", s: 9 },
    { type: "nav", nat: "it", s: 9 },
    { type: "nav", nat: "it", s: 9 },
    { type: "nav", nat: "it", s: 9 },
    { type: "nav", nat: "it", s: 9 },
    { type: "nav", nat: "it", s: 9 },
    { type: "nav", nat: "it", s: 8 },
    { type: "nav", nat: "it", s: 8 },
    { type: "nav", nat: "it", s: 6 },
    { type: "nav", nat: "it", s: 6 },
    { type: "nav", nat: "it", s: 4 },
    { type: "nav", nat: "it", s: 4 },
    { type: "nav", nat: "it", s: 2 },
    { type: "nav", nat: "it", s: 2 },
    { type: "nav", nat: "it", s: 1 },
    { type: "nav", nat: "it", s: 1 },
    { type: "pz", nat: "it", s: 2, m: 5, lbl: "Maletti" },
    { type: "inf", nat: "it", s: 3, m: 3, lbl: "Centauro" },
    { type: "inf", nat: "it", s: 3, m: 3, lbl: "Freccia" },
    { type: "inf", nat: "uk", s: 3, m: 4, lbl: "1 BEF" },
    { type: "inf", nat: "uk", s: 3, m: 4, lbl: "2 BEF" },
    { type: "inf", nat: "uk", s: 3, m: 4, lbl: "5" },
    { type: "inf", nat: "uk", s: 3, m: 4, lbl: "8" },
    { type: "inf", nat: "uk", s: 3, m: 4, lbl: "9" },
    { type: "inf", nat: "uk", s: 3, m: 4, lbl: "12" },
    { type: "inf", nat: "uk", s: 3, m: 4, lbl: "2 Can" },
    { type: "inf", nat: "uk", s: 1, m: 3, lbl: "Egypt" },
    { type: "inf", nat: "uk", s: 1, m: 3, lbl: "Palest" },
    { type: "inf", nat: "uk", s: 1, m: 3, lbl: "Malta" },
    { type: "pz", nat: "uk", s: 4, m: 5, lbl: "13" },
    { type: "pz", nat: "uk", s: 4, m: 5, lbl: "30" },
    { type: "pz", nat: "uk", s: 4, m: 5, lbl: "1 Can" },
    { type: "pz", nat: "uk", s: 4, m: 5, lbl: "Polish" },
    { type: "res", nat: "uk", s: 1 },
    { type: "res", nat: "uk", s: 1 },
    { type: "res", nat: "uk", s: 1 },
    { type: "res", nat: "uk", s: 1 },
    { type: "res", nat: "uk", s: 1 },
    { type: "res", nat: "uk", s: 1 },
    { type: "par", nat: "uk", s: 3, m: 3, lbl: "1 AB" },
    { type: "pz", nat: "uk", s: 2, m: 5, lbl: "WDF" },
    { type: "air", nat: "uk", s: 5, m: 4 },
    { type: "air", nat: "uk", s: 5, m: 4 },
    { type: "air", nat: "uk", s: 5, m: 4 },
    { type: "air", nat: "uk", s: 5, m: 4 },
    { type: "air", nat: "uk", s: 3, m: 4 },
    { type: "air", nat: "uk", s: 3, m: 4 },
    { type: "air", nat: "uk", s: 3, m: 4 },
    { type: "air", nat: "uk", s: 2, m: 4 },
    { type: "air", nat: "uk", s: 2, m: 4 },
    { type: "air", nat: "uk", s: 2, m: 4 },
    { type: "air", nat: "uk", s: 1, m: 4 },
    { type: "air", nat: "uk", s: 1, m: 4 },
    { type: "air", nat: "uk", s: 1, m: 4 },
    { type: "air", nat: "uk", s: 1, m: 4 },
    { type: "ab", nat: "uk" },
    { type: "ab", nat: "uk" },
    { type: "ab", nat: "uk" },
    { type: "nav", nat: "uk", s: 9 },
    { type: "nav", nat: "uk", s: 9 },
    { type: "nav", nat: "uk", s: 9 },
    { type: "nav", nat: "uk", s: 9 },
    { type: "nav", nat: "uk", s: 9 },
    { type: "nav", nat: "uk", s: 9 },
    { type: "nav", nat: "uk", s: 9 },
    { type: "nav", nat: "uk", s: 9 },
    { type: "nav", nat: "uk", s: 9 },
    { type: "nav", nat: "uk", s: 9 },
    { type: "nav", nat: "uk", s: 8 },
    { type: "nav", nat: "uk", s: 8 },
    { type: "nav", nat: "uk", s: 8 },
    { type: "nav", nat: "uk", s: 8 },
    { type: "nav", nat: "uk", s: 6 },
    { type: "nav", nat: "uk", s: 6 },
    { type: "nav", nat: "uk", s: 6 },
    { type: "nav", nat: "uk", s: 4 },
    { type: "nav", nat: "uk", s: 4 },
    { type: "nav", nat: "uk", s: 4 },
    { type: "nav", nat: "uk", s: 2 },
    { type: "nav", nat: "uk", s: 2 },
    { type: "nav", nat: "uk", s: 2 },
    { type: "nav", nat: "uk", s: 1 },
    { type: "nav", nat: "uk", s: 1 },
    { type: "nav", nat: "uk", s: 1 },
    { type: "nav", nat: "uk", s: 1 },
    { type: "mec", nat: "uk", s: 2, m: 5, lbl: "Egypt" },
    { type: "mec", nat: "uk", s: 2, m: 5, lbl: "Palest" },
    { type: "mec", nat: "uk", s: 2, m: 5, lbl: "Malta" },
    { type: "inf", nat: "uk", s: 2, m: 3, lbl: "Egypt" },
    { type: "inf", nat: "uk", s: 2, m: 3, lbl: "Palest" },
    { type: "inf", nat: "uk", s: 2, m: 3, lbl: "Malta" },
    { type: "inf", nat: "ge", s: 3, m: 3, lbl: "1" },
    { type: "inf", nat: "ge", s: 3, m: 3, lbl: "2" },
    { type: "inf", nat: "ge", s: 3, m: 3, lbl: "3" },
    { type: "inf", nat: "ge", s: 3, m: 3, lbl: "4" },
    { type: "inf", nat: "ge", s: 3, m: 3, lbl: "6" },
    { type: "inf", nat: "ge", s: 3, m: 3, lbl: "7" },
    { type: "inf", nat: "ge", s: 3, m: 3, lbl: "8" },
    { type: "inf", nat: "ge", s: 3, m: 3, lbl: "9" },
    { type: "inf", nat: "ge", s: 3, m: 3, lbl: "10" },
    { type: "inf", nat: "ge", s: 3, m: 3, lbl: "5 SS" },
    { type: "inf", nat: "ge", s: 3, m: 3, lbl: "13 SS" },
    { type: "inf", nat: "ge", s: 3, m: 3, lbl: "15" },
    { type: "inf", nat: "ge", s: 3, m: 3, lbl: "18" },
    { type: "inf", nat: "ge", s: 3, m: 3, lbl: "20" },
    { type: "inf", nat: "ge", s: 3, m: 3, lbl: "23" },
    { type: "inf", nat: "ge", s: 3, m: 3, lbl: "25" },
    { type: "inf", nat: "ge", s: 3, m: 3, lbl: "27" },
    { type: "inf", nat: "ge", s: 3, m: 3, lbl: "30" },
    { type: "inf", nat: "ge", s: 3, m: 3, lbl: "36" },
    { type: "inf", nat: "ge", s: 3, m: 3, lbl: "39" },
    { type: "inf", nat: "ge", s: 3, m: 3, lbl: "40" },
    { type: "inf", nat: "ge", s: 3, m: 3, lbl: "44" },
    { type: "inf", nat: "ge", s: 3, m: 3, lbl: "51" },
    { type: "inf", nat: "ge", s: 3, m: 3, lbl: "67" },
    { type: "inf", nat: "ge", s: 3, m: 3, lbl: "74" },
    { type: "inf", nat: "ge", s: 3, m: 3, lbl: "76" },
    { type: "inf", nat: "ge", s: 3, m: 3, lbl: "84" },
    { type: "inf", nat: "ge", s: 3, m: 3, lbl: "11" },
    { type: "inf", nat: "ge", s: 3, m: 3, lbl: "17" },
    { type: "inf", nat: "ge", s: 3, m: 3, lbl: "29" },
    { type: "inf", nat: "ge", s: 3, m: 3, lbl: "2 Fsjr" },
    { type: "inf", nat: "ge", s: 1, m: 3, lbl: "49" },
    { type: "inf", nat: "ge", s: 1, m: 3, lbl: "50" },
    { type: "inf", nat: "ge", s: 1, m: 3, lbl: "56" },
    { type: "inf", nat: "ge", s: 1, m: 3, lbl: "66" },
    { type: "inf", nat: "ge", s: 1, m: 3, lbl: "79" },
    { type: "inf", nat: "ge", s: 1, m: 3, lbl: "81" },
    { type: "par", nat: "ge", s: 3, m: 3, lbl: "1 Fsjr" },
    { type: "res", nat: "ge", s: 1 },
    { type: "res", nat: "ge", s: 1 },
    { type: "res", nat: "ge", s: 1 },
    { type: "res", nat: "ge", s: 1 },
    { type: "res", nat: "ge", s: 1 },
    { type: "res", nat: "ge", s: 1 },
    { type: "res", nat: "ge", s: 1 },
    { type: "res", nat: "ge", s: 1 },
    { type: "pz", nat: "ge", s: 5, m: 6, lbl: "1 SS" },
    { type: "pz", nat: "ge", s: 5, m: 6, lbl: "GDS" },
    { type: "pz", nat: "ge", s: 4, m: 6, lbl: "57" },
    { type: "pz", nat: "ge", s: 4, m: 6, lbl: "2 SS" },
    { type: "pz", nat: "ge", s: 4, m: 6, lbl: "14" },
    { type: "pz", nat: "ge", s: 4, m: 6, lbl: "19" },
    { type: "pz", nat: "ge", s: 4, m: 6, lbl: "24" },
    { type: "pz", nat: "ge", s: 4, m: 6, lbl: "41" },
    { type: "pz", nat: "ge", s: 4, m: 6, lbl: "46" },
    { type: "pz", nat: "ge", s: 4, m: 6, lbl: "47" },
    { type: "pz", nat: "ge", s: 4, m: 6, lbl: "48" },
    { type: "pz", nat: "ge", s: 4, m: 6, lbl: "56" },
    { type: "pz", nat: "ge", s: 4, m: 6, lbl: "39" },
    { type: "pz", nat: "ge", s: 4, m: 6, lbl: "DAK" },
    { type: "pz", nat: "ge", s: 4, m: 6, lbl: "9" },
    { type: "air", nat: "ge", s: 5, m: 4 },
    { type: "air", nat: "ge", s: 5, m: 4 },
    { type: "air", nat: "ge", s: 5, m: 4 },
    { type: "air", nat: "ge", s: 5, m: 4 },
    { type: "air", nat: "ge", s: 5, m: 4 },
    { type: "air", nat: "ge", s: 5, m: 4 },
    { type: "air", nat: "ge", s: 3, m: 4 },
    { type: "air", nat: "ge", s: 3, m: 4 },
    { type: "air", nat: "ge", s: 3, m: 4 },
    { type: "air", nat: "ge", s: 3, m: 4 },
    { type: "air", nat: "ge", s: 2, m: 4 },
    { type: "air", nat: "ge", s: 2, m: 4 },
    { type: "air", nat: "ge", s: 2, m: 4 },
    { type: "air", nat: "ge", s: 1, m: 4 },
    { type: "air", nat: "ge", s: 1, m: 4 },
    { type: "air", nat: "ge", s: 1, m: 4 },
    { type: "air", nat: "ge", s: 1, m: 4 },
    { type: "ab", nat: "ge" },
    { type: "ab", nat: "ge" },
    { type: "ab", nat: "ge" },
    { type: "nav", nat: "ge", s: 9 },
    { type: "nav", nat: "ge", s: 9 },
    { type: "nav", nat: "ge", s: 9 },
    { type: "nav", nat: "ge", s: 9 },
    { type: "nav", nat: "ge", s: 9 },
    { type: "nav", nat: "ge", s: 9 },
    { type: "nav", nat: "ge", s: 9 },
    { type: "nav", nat: "ge", s: 8 },
    { type: "nav", nat: "ge", s: 6 },
    { type: "nav", nat: "ge", s: 6 },
    { type: "nav", nat: "ge", s: 4 },
    { type: "nav", nat: "ge", s: 4 },
    { type: "nav", nat: "ge", s: 2 },
    { type: "nav", nat: "ge", s: 2 },
    { type: "nav", nat: "ge", s: 1 },
    { type: "nav", nat: "ge", s: 1 },
    { type: "mec", nat: "ge", s: 2, m: 6, lbl: "49" },
    { type: "mec", nat: "ge", s: 2, m: 6, lbl: "50" },
    { type: "mec", nat: "ge", s: 2, m: 6, lbl: "56" },
    { type: "mec", nat: "ge", s: 2, m: 6, lbl: "66" },
    { type: "mec", nat: "ge", s: 2, m: 6, lbl: "79" },
    { type: "mec", nat: "ge", s: 2, m: 6, lbl: "81" },
    { type: "par", nat: "ge", s: 3, m: 3, lbl: "2 Fsjr" },
    { type: "inf", nat: "ge", s: 3, m: 3, lbl: "Sp SS" },
    { type: "inf", nat: "ge", s: 3, m: 3, lbl: "Tu SS" },
    { type: "inf", nat: "ge", s: 1, m: 3, lbl: "1 Fr SS" },
    { type: "inf", nat: "ge", s: 1, m: 3, lbl: "2 Fr SS" },
    { type: "inf", nat: "ge", s: 1, m: 3, lbl: "Croat SS" },
    { type: "bh", nat: "ge" },
    { type: "bh", nat: "ge" },
    { type: "bh", nat: "ge" }
  ];
  var nations2 = {
    ge: { color: "black", stroke: "white" },
    uk: { color: "#FAD449", stroke: "black" },
    it: { color: "#C1C7B1", stroke: "black" },
    fr: { color: "#76BFCB", stroke: "black" },
    us: { color: "#9F8E29", stroke: "black" },
    su: { color: "#AE8C29", stroke: "black" },
    iq: { color: "#327844", stroke: "white" },
    sp: { color: "#AF8D54", stroke: "white" },
    tu: { color: "#D5C085", stroke: "white" },
    nu: { color: "#996E2B", stroke: "white" },
    fi: { color: "#CBCBCB", stroke: "black" },
    hu: { color: "#CBCBCB", stroke: "black" },
    ru: { color: "#CBCBCB", stroke: "black" },
    bu: { color: "#CBCBCB", stroke: "black" }
  };
  var natName = {
    nu: "Neutrals",
    it: "Italy",
    fr: "France",
    uk: "Britain",
    su: "U.S.S.R",
    ge: "Germany",
    us: "United States",
    al: "Allies",
    ax: "Axis",
    po: "Poland",
    dk: "Denmark",
    sw: "Sweden",
    no: "Norway",
    be: "Belgium",
    nl: "Netherlands",
    fi: "Finland",
    bu: "Bulgaria",
    ru: "Rumania",
    hu: "Hungary",
    tu: "Turkey",
    sp: "Spain",
    pl: "Portugal",
    lx: "Luxenbourg",
    yu: "Yugoslavia",
    gr: "Greece",
    iq: "Iraq",
    pe: "Persia"
  };
  var unitBoxConf = {
    nu: {
      hex: { x: 13, y: 8 },
      conf: {
        text: "Neutrals",
        unitTypes: [
          { type: "inf", stat: "2-3" },
          { type: "inf", stat: "1-3" },
          { type: "air", stat: "1-4" },
          { type: "nav", stat: "2" }
        ],
        destroyable: false
      }
    },
    it: {
      hex: { x: 22, y: 31 },
      conf: {
        text: "Italy",
        unitTypes: [
          { type: "inf", stat: "3-3" },
          { type: "inf", stat: "2-3" },
          { type: "inf", stat: "1-3" },
          { type: "pz", stat: "2-5" },
          { type: "par", stat: "2-3" },
          { type: "res", stat: "1" },
          { type: "air", stat: "5-4" },
          { type: "nav", stat: "9" },
          { type: "ab" }
        ],
        destroyable: false
      }
    },
    fr: {
      hex: { x: 8, y: 9 },
      conf: {
        text: "France",
        unitTypes: [
          { type: "inf", stat: "2-3" },
          { type: "pz", stat: "3-5" },
          { type: "air", stat: "5-4" },
          { type: "res", stat: "1" },
          { type: "nav", stat: "9" },
          { type: "ab" }
        ],
        destroyable: false
      }
    },
    uk: {
      hex: { x: 15, y: 7 },
      conf: {
        text: "Britain",
        unitTypes: [
          { type: "inf", stat: "3-4" },
          { type: "inf", stat: "1-3" },
          { type: "pz", stat: "4-5" },
          { type: "pz", stat: "2-5" },
          { type: "par", stat: "3-3" },
          { type: "res", stat: "1" },
          { type: "air", stat: "5-4" },
          { type: "air", stat: "1-4" },
          { type: "nav", stat: "9" },
          { type: "ab" }
        ],
        destroyable: false
      }
    },
    su: {
      hex: { x: 37, y: 5 },
      conf: {
        text: "U.S.S.R",
        unitTypes: [
          { type: "inf", stat: "1-3" },
          { type: "inf", stat: "2-3" },
          { type: "inf", stat: "3-3" },
          { type: "pz", stat: "3-5" },
          { type: "pz", stat: "4-5" },
          { type: "par", stat: "2-3" },
          { type: "air", stat: "5-4" },
          { type: "nav", stat: "9" },
          { type: "ab" }
        ],
        destroyable: false
      }
    },
    ge: {
      hex: { x: 22, y: 6 },
      conf: {
        text: "Germany",
        unitTypes: [
          { type: "inf", stat: "3-3" },
          { type: "inf", stat: "1-3" },
          { type: "pz", stat: "4-6" },
          { type: "pz", stat: "5-6" },
          { type: "res", stat: "1" },
          { type: "par", stat: "3-3" },
          { type: "air", stat: "5-4" },
          { type: "nav", stat: "9" },
          { type: "ab" }
        ],
        destroyable: false
      }
    },
    us: {
      hex: { x: 5, y: 7 },
      conf: {
        text: "United States",
        unitTypes: [
          { type: "inf", stat: "3-4" },
          { type: "pz", stat: "5-6" },
          { type: "par", stat: "3-3" },
          { type: "res", stat: "1" },
          { type: "air", stat: "5-4" },
          { type: "nav", stat: "9" },
          { type: "ab" }
        ],
        destroyable: false
      }
    },
    sp: {
      hex: { x: 5, y: 16 },
      conf: {
        text: "Spain",
        unitTypes: [
          { type: "inf", stat: "2-3" },
          { type: "pz", stat: "2-5" },
          { type: "air", stat: "2-4" },
          { type: "nav", stat: "2" }
        ],
        destroyable: false
      }
    },
    tu: {
      hex: { x: 30, y: 22 },
      conf: {
        text: "Turkey",
        unitTypes: [
          { type: "inf", stat: "2-3" },
          { type: "pz", stat: "2-5" },
          { type: "air", stat: "2-4" },
          { type: "nav", stat: "2" }
        ],
        destroyable: false
      }
    },
    fi: {
      hex: { x: 24, y: 2 },
      conf: {
        text: "Finland",
        unitTypes: [
          { type: "inf", stat: "2-3" },
          { type: "air", stat: "1-4" }
        ],
        destroyable: false
      }
    },
    bu: {
      hex: { x: 32, y: 22 },
      conf: {
        text: "Bulgaria",
        unitTypes: [
          { type: "inf", stat: "1-3" },
          { type: "air", stat: "1-4" }
        ],
        destroyable: false
      }
    },
    hu: {
      hex: { x: 28, y: 18 },
      conf: {
        text: "Hungary",
        unitTypes: [
          { type: "inf", stat: "1-3" },
          { type: "inf", stat: "2-3" },
          { type: "air", stat: "1-4" }
        ],
        destroyable: false
      }
    },
    ru: {
      hex: { x: 32, y: 22 },
      conf: {
        text: "Rumania",
        unitTypes: [
          { type: "inf", stat: "1-3" },
          { type: "inf", stat: "2-3" },
          { type: "air", stat: "1-4" }
        ],
        destroyable: false
      }
    }
  };
  var splitBoxConf = {
    air: {
      text: "Split/Combine",
      unitTypes: [
        { type: "air", stat: "5-4" },
        { type: "air", stat: "3-4" },
        { type: "air", stat: "2-4" },
        { type: "air", stat: "1-4" }
      ],
      destroyable: true
    },
    nav: {
      text: "Split/Combine",
      unitTypes: [
        { type: "nav", stat: "9" },
        { type: "nav", stat: "8" },
        { type: "nav", stat: "7" },
        { type: "nav", stat: "6" },
        { type: "nav", stat: "5" },
        { type: "nav", stat: "4" },
        { type: "nav", stat: "3" },
        { type: "nav", stat: "2" },
        { type: "nav", stat: "1" }
      ],
      destroyable: true
    }
  };

  // game.js
  var log3 = console.log;
  var g;
  function updatePhase(seq, env2) {
    let txt = `Turn: ${g.turn.year}, ${g.turn.season}
`;
    if (g.active) txt += `Active Player: ${g.active}
`;
    if (g.me) txt += `You play as: ${g.me}
`;
    txt += "\n";
    const label = seq.currentStep.name;
    const help2 = ui_exports.getHelp(label, env2);
    box_exports.update(infoBox, txt + help2, label);
  }
  function sendNextStep2() {
    deleteModeOff();
    if (isActive() && g.mode == "pvp") sendMsg({ type: "nextstep" });
  }
  sequence_exports.add(new sequence_exports.Sequence({
    name: "turn",
    steps: [
      {
        start: function(seq) {
          for (const u of unit_exports.units)
            if (u.hex) {
              u.img.draggable(false);
              u.deletable = false;
            }
          seq.nextStep();
        }
      },
      {
        //name: "Check for YSS",
        start: function(seq) {
          g.active = "";
          g.player = "";
          if (g.turn.season == "spring") {
            g.active = "Axis";
            sequence_exports.jump(seq, "yss");
            return;
          }
          seq.nextStep();
        }
      },
      {
        name: "Order of Play",
        start: function(seq) {
          updatePhase(seq);
          if (turnEq(g.turn, { year: 1939, season: "fall" })) {
            g.active = "Axis";
            seq.nextStep();
            return;
          }
          g.active = "Axis";
          if (isActive()) {
            const pos = ui_exports.center();
            box_exports.choiceBox({
              text: "Who goes first?",
              choices: ["Axis", "Allies"],
              x: pos.x,
              y: pos.y
            }, ui_exports.info, true).then(function(value) {
              sendMsg({ type: "choice", value });
              g.active = value;
              seq.nextStep();
            });
          }
          g.blockUI = true;
        }
      },
      {
        start: function(seq) {
          g.blockUI = false;
          g.player = g.active == "Axis" ? "ax" : "al";
          sequence_exports.jump(seq, "player");
        }
      },
      {
        start: function(seq) {
          g.player = g.player == "ax" ? "al" : "ax";
          g.active = g.player == "ax" ? "Axis" : "Allies";
          sequence_exports.jump(seq, "player");
        }
      },
      { start: sequence_exports.back }
    ]
  }));
  sequence_exports.add(new sequence_exports.Sequence({
    name: "player",
    steps: [
      {
        start: function(seq) {
          if (g.mode == "solitarie") {
            const s = snapshot2();
            localStorage.setItem("rdtr", JSON.stringify(s));
          }
          seq.nextStep();
        }
      },
      {
        //name: "Prepare",
        start: function(seq) {
          seq.deploy = /* @__PURE__ */ new Set();
          seq.nextStep();
        }
      },
      {
        name: "Declaration of War (DoW)",
        start: function(seq) {
          updatePhase(seq);
          selected2.fn = dow.bind(selected2, seq);
        },
        end: function(seq) {
          selected2.fn = null;
          if (seq.deploy.size > 0) {
            const msg = {
              type: "control",
              Axis: Array.from(g.Axis),
              Allies: Array.from(g.Allies),
              deploy: Array.from(seq.deploy)
            };
            sendMsg(msg);
          } else
            sendNextStep2();
        }
      },
      {
        // Deploy minor countlies after DoW
        start: function(seq) {
          if (seq.deploy.size == 0) {
            seq.nextStep();
            return;
          }
          sequence_exports.jump(
            seq,
            "deployment",
            { deploy: Array.from(seq.deploy) }
          );
        }
      },
      {
        name: "Movement",
        start: function(seq) {
          for (const u of unit_exports.units) {
            if (!u.hex) continue;
            u.img.draggable(true);
            u.deletable = true;
          }
          enableDelete();
          enableSplitBox();
          updatePhase(seq);
        },
        end: function(seq) {
          disableSplitbox();
          sendNextStep2();
        }
      },
      {
        start: function(seq) {
          sequence_exports.jump(seq, "attrition");
        }
      },
      {
        start: function(seq) {
          sequence_exports.jump(seq, "offensive");
        }
      },
      {
        name: "Unit Construction",
        start: function(seq) {
          updatePhase(seq);
          const deploy2 = [];
          for (const nat2 of g[g.active])
            if (isMajor(nat2)) deploy2.push(nat2);
          sequence_exports.jump(seq, "unit-construction", { deploy: deploy2 });
        },
        end: sendNextStep2
      },
      {
        name: "Strategic Redeployment (SR)",
        start: updatePhase,
        end: sendNextStep2
      },
      {
        name: "Remove units",
        start: updatePhase,
        end: sendNextStep2
      },
      { start: sequence_exports.back }
    ]
  }));
  sequence_exports.add(new sequence_exports.Sequence({
    name: "yss",
    steps: [
      {
        name: "YSS",
        start: updatePhase,
        end: sendNextStep2
      },
      {
        name: "SW resolution",
        start: updatePhase,
        end: sendNextStep2
      },
      {
        name: "BRP calculation",
        start: updatePhase,
        end: sendNextStep2
      },
      {
        name: "SW construction",
        start: updatePhase,
        end: sendNextStep2
      },
      { start: sequence_exports.back }
    ]
  }));
  sequence_exports.add(new sequence_exports.Sequence({
    name: "offensive",
    steps: [
      {
        name: "Offensive Option",
        start: function(seq) {
          updatePhase(seq);
          if (isActive()) {
            ui_exports.setKeys([
              { key: "s", fn: skipSequence.bind(seq) }
            ]);
          }
        },
        end: function(seq) {
          ui_exports.removeKeys("s");
          sendNextStep2();
        }
      },
      {
        name: "Attacker naval+air",
        start: updatePhase,
        end: sendNextStep2
      },
      {
        name: "Defender inteception+DAS",
        start: updatePhase,
        end: sendNextStep2
      },
      {
        name: "Sea Transport Missions",
        start: updatePhase,
        end: sendNextStep2
      },
      {
        name: "Airborne drops",
        start: updatePhase,
        end: sendNextStep2
      },
      {
        name: "Combat",
        start: updatePhase,
        end: sendNextStep2
      },
      {
        name: "Exploitation",
        start: updatePhase,
        end: sendNextStep2
      },
      { start: sequence_exports.back }
    ]
  }));
  sequence_exports.add(new sequence_exports.Sequence({
    name: "attrition",
    steps: [
      {
        name: "Attrition resolution",
        start: function(seq) {
          g.active = otherFaction(g.active);
          updatePhase(seq);
        },
        end: function(seq) {
          sendNextStep2();
          g.active = otherFaction(g.active);
        }
      },
      { start: sequence_exports.back }
    ]
  }));
  var deleteMode = false;
  function enableDelete() {
    ui_exports.setKeys([{ key: "d", fn: toggleDeleteMode }]);
    selected2.oldFn = selected2.fn;
    selected2.fn = null;
  }
  function toggleDeleteMode() {
    if (deleteMode) {
      deleteMode = false;
      selected2.fn = null;
      document.body.style.cursor = "default";
    } else {
      deleteMode = true;
      document.body.style.cursor = "not-allowed";
      selected2.fn = deleteSelected;
    }
  }
  function deleteModeOff() {
    if (deleteMode) toggleDeleteMode();
  }
  function deleteSelected() {
    if (!selected2.u || !selected2.u.deletable) return;
    unit_exports.remove(selected2.u);
    sendMsg({ type: "removeunit", i: selected2.u.i });
    selected2.u = null;
  }
  function skipSequence(e) {
    ui_exports.removeKeys("s");
    sendMsg({ type: "skipsequence" });
    sequence_exports.back(this);
  }
  function dow(seq) {
    const nat2 = this.h.nat;
    if (!nat2) return;
    if (["po", "bl", "ir", "pl", "sz", "pe", "ar", "lx"].includes(nat2)) return;
    if (g.Axis.has(nat2) || g.Allies.has(nat2) || seq.deploy.has(nat2)) return;
    g.blockUI = true;
    let natname = nat2 in natName ? natName[nat2] : nat2;
    const pos = grid_exports.hexToPixel(this.h.hex);
    box_exports.choiceBox({
      text: `Declare war on ${natname}?`,
      choices: ["Yes", "No"],
      x: pos.x,
      y: pos.y
    }, ui_exports.board).then(function(value) {
      if (value == "Yes") {
        seq.deploy.add(nat2);
        if (isMinorAlly(nat2))
          g.Axis.add(nat2);
        else
          g[otherFaction(g.active)].add(nat2);
      }
      g.blockUI = false;
    });
  }
  function otherFaction(p) {
    return p == "Axis" ? "Allies" : "Axis";
  }
  function stepTurn() {
    switch (g.turn.season) {
      case "spring":
        g.turn.season = "summer";
        break;
      case "summer":
        g.turn.season = "fall";
        break;
      case "fall":
        g.turn.season = "winter";
        break;
      case "winter":
        g.turn.season = "spring";
        g.turn.year = g.turn.year + 1;
        break;
    }
    for (let i2 = 1; i2 < sc.allowableBuilds.length; i2++) {
      if (turnEq(g.turn, sc.allowableBuilds[i2].turn)) {
        addAllowables(sc.allowableBuilds[i2].units);
        return true;
      }
    }
    return false;
  }
  function turnEq(t1, t2) {
    if (t1.year != t2.year) return false;
    if (t1.season != t2.season) return false;
    return true;
  }
  function addAllowables(allowable) {
    unselectAll();
    let filterOut = function(u) {
      if (u.allowable || u.selected) return true;
      return false;
    };
    for (const uh of allowable) {
      for (let i2 = 0; i2 < uh.cnt; i2++) {
        const u = fromStr(uh.type, filterOut);
        if (!u)
          console.log(`Unit not found ${d.type}`);
        else
          u.allowable = true;
      }
    }
  }
  function setChoice(c2) {
    choice = c2;
    sequence_exports.nextStep();
  }
  var saveVersion = 1;
  var saveFields = ["turn", "mode", "scenario", "active", "player", "brp"];
  function snapshot2() {
    const s = { version: saveVersion };
    for (const f of saveFields) s[f] = g[f];
    s.allowable = [];
    for (const u of unit_exports.units)
      if (u.allowable) s.allowable.push(u.i);
    s.deployment = [];
    for (const u of unit_exports.units)
      if (u.hex) s.deployment.push({ i: u.i, hex: u.hex, nat: u.nat });
    s.Axis = Array.from(g.Axis);
    s.Allies = Array.from(g.Allies);
    s.seq = sequence_exports.snapshot();
    return s;
  }
  function restore2(s) {
    if (s.version != saveVersion) return false;
    for (const f of saveFields) g[f] = s[f];
    log3("restore", s.turn);
    for (let i2 of s.allowable) unit_exports.units[i2].allowable = true;
    for (const ih of s.deployment) {
      const u = unit_exports.units[ih.i];
      if (u.nat == "nu") u.nat = ih.nat;
      unit_exports.place(u, ih.hex);
    }
    g.Axis = new Set(s.Axis);
    g.Allies = new Set(s.Allies);
    sequence_exports.restore(s.seq);
    sequence_exports.nextStep();
    return true;
  }
  function init7() {
    g = sc;
    const s = sc.status;
    let a = [].concat(s.ge.controls, s.it.controls);
    g.Axis = new Set(a);
    a = [].concat(s.uk.controls, s.fr.controls, s.su.controls);
    g.Allies = new Set(a);
    if (g.turn.year == 1939) g.Allies.add("po");
    if (g.turn.year >= 1942) g.Allies.add("us");
    g.brp = {};
    for (const nat2 of ["ge", "it", "uk", "fr", "su", "us"])
      g.brp[nat2] = s[nat2].brp;
    sc.status = null;
  }

  // deployment.js
  function stepInit(seq, info3 = "") {
    let txt = ui_exports.getHelp(`deployment-${seq.nat}-${sc.turn.year}`);
    if (!txt) txt = `Deploy unit in ${natName[seq.nat]}`;
    if (g.me)
      txt += `

You play as: ${g.me}`;
    updateInfo(txt + info3);
  }
  sequence_exports.add(new sequence_exports.Sequence({
    name: "deployment",
    ni: 0,
    deploy: [],
    steps: [
      {
        start: function(seq) {
          if (!seq.deploy) {
            sequence_exports.back(seq);
            return;
          }
          ui_exports.setKeys([{ key: "l", fn: autoDeploy }]);
          unselectAll();
          seq.ni = 0;
          seq.nextStep();
        }
      },
      {
        name: "Deployment",
        start: function(seq) {
          seq.nat = seq.deploy[seq.ni];
          g.active = g.Axis.has(seq.nat) ? "Axis" : "Allies";
          if (!isActive()) {
            stepInit(seq, "\n\nWaiting for other player...");
            return;
          }
          stepInit(seq);
          if (usesNu(seq.nat)) {
            seq.unitbox = deploy(
              "nu",
              (u) => u.selected || u.hex,
              ubHex[seq.nat]
            );
            return;
          }
          if (isMajor(seq.nat))
            seq.unitbox = deploy(seq.nat, (u) => !u.initial);
          else
            seq.unitbox = deploy(seq.nat, (u) => u.selected);
        },
        end: function(seq) {
          natToNu();
          if (seq.unitbox) seq.unitbox.destroy();
          if (g.mode == "pvp" && isActive())
            sendDeployment(seq.nat);
        }
      },
      {
        //name: "Next Deployment",
        start: function(seq) {
          seq.ni++;
          if (seq.ni >= seq.deploy.length) {
            ui_exports.removeKeys("l");
            g.active = g.player == "ax" ? "Axis" : "Allies";
            for (const u of unit_exports.units)
              if (u.hex && !u.dragend) {
                u.dragend = true;
                u.img.on("dragend.sndmsg", dragEnd);
              }
            sequence_exports.back(seq);
            return;
          }
          seq.gotoStep("Deployment");
        }
      }
    ]
  }));
  sequence_exports.add(new sequence_exports.Sequence({
    name: "unit-construction",
    ni: 0,
    deploy: [],
    steps: [
      {
        start: function(seq) {
          if (!seq.deploy) {
            sequence_exports.back(seq);
            return;
          }
          seq.ni = 0;
          seq.nextStep();
        }
      },
      {
        name: "Buy Units",
        start: function(seq) {
          seq.nat = seq.deploy[seq.ni];
          const filterOut = function(u) {
            return u.hex || !u.allowable;
          };
          seq.unitbox = deploy(seq.nat, filterOut);
        },
        end: function(seq) {
          if (seq.unitbox) seq.unitbox.destroy();
          if (g.mode == "pvp" && isActive())
            sendDeployment(seq.nat);
        }
      },
      {
        //name: "Next Deployment",
        start: function(seq) {
          seq.ni++;
          if (seq.ni >= seq.deploy.length) {
            sequence_exports.back(seq);
            for (const u of unit_exports.units)
              if (u.hex && !u.dragend) {
                u.dragend = true;
                u.img.on("dragend.sndmsg", dragEnd);
              }
            return;
          }
          seq.gotoStep("Buy Units");
        }
      }
    ]
  }));
  function autoDeploy(e) {
    if (!isActive()) return;
    const seq = sequence_exports.currentSequence();
    if (!seq.unitbox) return;
    seq.unitbox.destroy();
    seq.unitbox = null;
    const dep = sc.deployment.units;
    if (usesNu(seq.nat)) {
      for (const u of unit_exports.units)
        if (u.hex && u.nat == "nu") unit_exports.remove(u);
      for (const uh of dep) {
        const h = map_exports.getHex(uh.hex);
        if (h.nat == seq.nat) placeUh(uh);
      }
    } else {
      for (const uh of dep) {
        const nat2 = uh.u.split(",")[0];
        if (nat2 == seq.nat) placeUh(uh);
      }
    }
  }
  function usesNu(nat2) {
    return ["be", "dk", "nl", "gr", "no", "po", "sw", "yu"].includes(nat2);
  }
  function natToNu() {
    for (const u of unit_exports.units) {
      if (!u.hex) continue;
      if (u.nat != "nu") continue;
      const h = map_exports.getHex(u.hex);
      u.nat = h.nat;
    }
  }
  function sendDeployment(nat2) {
    let msg = { type: "deployment", units: [] };
    for (const u of unit_exports.units) {
      if (!u.hex) continue;
      if (u.nat != nat2) continue;
      msg.units.push({ i: u.i, hex: u.hex });
    }
    sendMsg(msg);
    sendNextStep();
  }
  function dragEnd(e) {
    let u = unit_exports.fromImg(e.target);
    sendMsg({
      type: "move",
      i: u.i,
      hex: u.hex
    });
  }
  var ubHex = {
    po: { x: 23, y: 6 },
    dk: { x: 15, y: 6 },
    sw: { x: 15, y: 6 },
    be: { x: 15, y: 6 },
    nl: { x: 15, y: 6 },
    gr: { x: 13, y: 20 },
    no: { x: 15, y: 6 },
    yu: { x: 20, y: 20 }
  };

  // main.js
  var log4 = console.log;
  var release = { version: "5.0.0", date: "2026-12-12" };
  var sc;
  ui_exports.setKeys([
    { key: "Enter", fn: nextStep2 },
    { key: " ", fn: rotateStack2 },
    { key: "i", fn: toggleInfo },
    { key: "ArrowUp", fn: scroll2 },
    { key: "ArrowDown", fn: scroll2 },
    { key: "ArrowLeft", fn: scroll2 },
    { key: "ArrowRight", fn: scroll2 }
  ]);
  function nextStep2() {
    if (!isActive()) return;
    sequence_exports.nextStep();
  }
  function rotateStack2(e) {
    let pos = ui_exports.board.getRelativePointerPosition();
    let hex = grid_exports.pixelToHex(pos);
    unit_exports.rotateStack(hex);
  }
  function toggleInfo(e) {
    if (infoBox.isVisible())
      infoBox.hide();
    else
      infoBox.show();
  }
  var selected2 = {
    u: null,
    h: null,
    fn: null
  };
  function setClicks2() {
    ui_exports.board.on("click", boardClick2);
    for (const u of unit_exports.units) u.img.on("click", unitClick2);
    g.blockUI = false;
    initializingBox.destroy();
    console.timeEnd("toImages");
  }
  function unitClick2(e) {
    selected2.u = unit_exports.fromImg(e.target);
    selected2.h = map_exports.getHex(selected2.u.hex);
    e.cancelBubble = true;
    if (selected2.fn) selected2.fn();
  }
  function boardClick2(e) {
    const pos = ui_exports.board.getRelativePointerPosition();
    const hex = grid_exports.pixelToHex(pos);
    selected2.h = map_exports.getHex(hex);
    selected2.u = null;
    if (selected2.fn) selected2.fn();
  }
  var infoBox;
  function createInfoBox() {
    infoBox = box_exports.info({
      x: window.innerWidth - 310,
      y: 30,
      width: 300,
      height: 600,
      destroyable: false
    });
    ui_exports.info.add(infoBox);
  }
  function updateInfo(txt = "", env2) {
    const step = sequence_exports.currentSequence().currentStep;
    const help2 = step.name ? ui_exports.getHelp(step.name, env2) : "";
    if (step.name) g.phase = step.name;
    const label = step.name ? step.name : "Info";
    box_exports.update(infoBox, help2 + txt, label);
  }
  function isActive() {
    if (g.blockUI) return false;
    if (!g.me) return true;
    return g.me == g.active;
  }
  var initializingBox;
  function initializing() {
    initializingBox = box_exports.info({
      label: "Initializing...",
      width: 240,
      height: 50,
      destroyable: false
    });
    initializingBox.position(ui_exports.center(initializingBox));
    ui_exports.info.add(initializingBox);
  }
  function initInput() {
    const brp = document.getElementById("brp");
    brp.addEventListener("change", checkInput);
    const nats = document.getElementsByName("nat");
    for (const nat2 of nats) nat2.addEventListener("click", checkInput);
    checkInput({ target: {} });
  }
  function checkInput(e) {
    let nat2 = "none";
    const radios = document.getElementsByName("nat");
    for (const b of radios) {
      if (b.checked) {
        nat2 = b.value;
        break;
      }
    }
    let brp = document.getElementById("brp");
    if (e.target.id == "brp")
      g.brp[nat2] = brp.value;
    else
      brp.value = g.brp[nat2];
  }
  sequence_exports.add(new sequence_exports.Sequence({
    name: "top",
    steps: [
      {
        name: "Welcome",
        start: function(seq) {
          updateInfo(`
${release.version}, ${release.date}`);
        }
      },
      {
        start: function(seq) {
          sequence_exports.jump(seq, "server");
        }
      },
      {
        start: function(seq) {
          const s = localStorage.getItem("rdtr");
          if (g.mode == "solitarie" && s) {
            box_exports.choiceBox({
              text: "A snapshot was found. Use it?",
              choices: ["Yes", "Discard"],
              keys: ["y", "d"]
            }, ui_exports.info, true).then(function(value) {
              if (value == "Yes") {
                if (restore2(JSON.parse(s))) {
                  checkInput({ target: {} });
                  return;
                }
                log4("Discarding obsolete save", s.version);
              }
              localStorage.removeItem("rdtr");
              sequence_exports.nextStep();
            });
          } else seq.nextStep();
        }
      },
      {
        start: function(seq) {
          const ood = { deploy: sc.orderOfDeployment };
          sequence_exports.jump(seq, "deployment", ood);
        }
      },
      {
        name: "Next Turn",
        start: function(seq) {
          sequence_exports.jump(seq, "turn");
        }
      },
      {
        start: function(seq) {
          stepTurn();
          seq.gotoStep("Next Turn");
        }
      },
      {
        name: "Game Ended",
        start: function(seq) {
          updateInfo();
        }
      }
    ]
  }), true);
  (async () => {
    console.time("startup");
    sc = scenario_1939_default;
    const input = document.getElementById("input");
    ui_exports.init({
      container: "container",
      width: window.innerWidth,
      height: window.innerHeight - input.offsetHeight
    });
    await init4();
    initializing();
    ui_exports.parseHelp(help_default);
    init7();
    init6();
    createInfoBox();
    initInput();
    setTimeout(function() {
      g.blockUI = true;
      console.time("toImages");
      unit_exports.toImages().then(setClicks2);
    });
    console.timeEnd("startup");
    sequence_exports.nextStep();
  })();
})();
/*! Bundled license information:

konva/lib/Global.js:
  (*
   * Konva JavaScript Framework v10.9.0
   * http://konvajs.org/
   * Licensed under the MIT
   * Date: @@date
   *
   * Original work Copyright (C) 2011 - 2013 by Eric Rowell (KineticJS)
   * Modified work Copyright (C) 2014 - present by Anton Lavrenov (Konva)
   *
   * @license
   *)

konva/lib/filters/Blur.js:
  (*
  
       StackBlur - a fast almost Gaussian Blur For Canvas
  
       Version:   0.5
       Author:    Mario Klingemann
       Contact:   mario@quasimondo.com
       Website:   http://www.quasimondo.com/StackBlurForCanvas
       Twitter:   @quasimondo
  
       In case you find this class useful - especially in commercial projects -
       I am not totally unhappy for a small donation to my PayPal account
       mario@quasimondo.de
  
       Or support me on flattr:
       https://flattr.com/thing/72791/StackBlur-a-fast-almost-Gaussian-Blur-Effect-for-CanvasJavascript
  
       Copyright (c) 2010 Mario Klingemann
  
       Permission is hereby granted, free of charge, to any person
       obtaining a copy of this software and associated documentation
       files (the "Software"), to deal in the Software without
       restriction, including without limitation the rights to use,
       copy, modify, merge, publish, distribute, sublicense, and/or sell
       copies of the Software, and to permit persons to whom the
       Software is furnished to do so, subject to the following
       conditions:
  
       The above copyright notice and this permission notice shall be
       included in all copies or substantial portions of the Software.
  
       THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
       EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES
       OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
       NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT
       HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
       WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
       FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR
       OTHER DEALINGS IN THE SOFTWARE.
       * @license MIT
       *)
*/
