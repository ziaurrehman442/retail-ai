function el(i, e) {
  return e.forEach(function(t) {
    t && typeof t != "string" && !Array.isArray(t) && Object.keys(t).forEach(function(n) {
      if (n !== "default" && !(n in i)) {
        var r = Object.getOwnPropertyDescriptor(t, n);
        Object.defineProperty(i, n, r.get ? r : { enumerable: !0, get: function() {
          return t[n];
        } });
      }
    });
  }), Object.freeze(i);
}
var tl = Object.defineProperty, nl = (i, e, t) => e in i ? tl(i, e, {
  enumerable: !0,
  configurable: !0,
  writable: !0,
  value: t
}) : i[e] = t, Xs = (i, e, t) => nl(i, typeof e != "symbol" ? e + "" : e, t);
class pe {
  constructor() {
    Xs(this, "_locking"), Xs(this, "_locks"), this._locking = Promise.resolve(), this._locks = 0;
  }
  isLocked() {
    return this._locks > 0;
  }
  lock() {
    this._locks += 1;
    let e;
    const t = new Promise((r) => e = () => {
      this._locks -= 1, r();
    }), n = this._locking.then(() => e);
    return this._locking = this._locking.then(() => t), n;
  }
}
function ie(i, e) {
  if (!i)
    throw new Error(e);
}
const il = 34028234663852886e22, rl = -34028234663852886e22, sl = 4294967295, al = 2147483647, ol = -2147483648;
function ni(i) {
  if (typeof i != "number") throw new Error("invalid int 32: " + typeof i);
  if (!Number.isInteger(i) || i > al || i < ol) throw new Error("invalid int 32: " + i);
}
function Ir(i) {
  if (typeof i != "number") throw new Error("invalid uint 32: " + typeof i);
  if (!Number.isInteger(i) || i > sl || i < 0) throw new Error("invalid uint 32: " + i);
}
function Io(i) {
  if (typeof i != "number") throw new Error("invalid float 32: " + typeof i);
  if (Number.isFinite(i) && (i > il || i < rl))
    throw new Error("invalid float 32: " + i);
}
const Mo = Symbol("@bufbuild/protobuf/enum-type");
function cl(i) {
  const e = i[Mo];
  return ie(e, "missing enum type on enum object"), e;
}
function Ao(i, e, t, n) {
  i[Mo] = Do(e, t.map((r) => ({
    no: r.no,
    name: r.name,
    localName: i[r.no]
  })));
}
function Do(i, e, t) {
  const n = /* @__PURE__ */ Object.create(null), r = /* @__PURE__ */ Object.create(null), s = [];
  for (const a of e) {
    const o = Oo(a);
    s.push(o), n[a.name] = o, r[a.no] = o;
  }
  return {
    typeName: i,
    values: s,
    // We do not surface options at this time
    // options: opt?.options ?? Object.create(null),
    findName(a) {
      return n[a];
    },
    findNumber(a) {
      return r[a];
    }
  };
}
function dl(i, e, t) {
  const n = {};
  for (const r of e) {
    const s = Oo(r);
    n[s.localName] = s.no, n[s.no] = s.localName;
  }
  return Ao(n, i, e), n;
}
function Oo(i) {
  return "localName" in i ? i : Object.assign(Object.assign({}, i), {
    localName: i.name
  });
}
class us {
  /**
   * Compare with a message of the same type.
   * Note that this function disregards extensions and unknown fields.
   */
  equals(e) {
    return this.getType().runtime.util.equals(this.getType(), this, e);
  }
  /**
   * Create a deep copy.
   */
  clone() {
    return this.getType().runtime.util.clone(this);
  }
  /**
   * Parse from binary data, merging fields.
   *
   * Repeated fields are appended. Map entries are added, overwriting
   * existing keys.
   *
   * If a message field is already present, it will be merged with the
   * new data.
   */
  fromBinary(e, t) {
    const n = this.getType(), r = n.runtime.bin, s = r.makeReadOptions(t);
    return r.readMessage(this, s.readerFactory(e), e.byteLength, s), this;
  }
  /**
   * Parse a message from a JSON value.
   */
  fromJson(e, t) {
    const n = this.getType(), r = n.runtime.json, s = r.makeReadOptions(t);
    return r.readMessage(n, e, s, this), this;
  }
  /**
   * Parse a message from a JSON string.
   */
  fromJsonString(e, t) {
    let n;
    try {
      n = JSON.parse(e);
    } catch (r) {
      throw new Error("cannot decode ".concat(this.getType().typeName, " from JSON: ").concat(r instanceof Error ? r.message : String(r)));
    }
    return this.fromJson(n, t);
  }
  /**
   * Serialize the message to binary data.
   */
  toBinary(e) {
    const t = this.getType(), n = t.runtime.bin, r = n.makeWriteOptions(e), s = r.writerFactory();
    return n.writeMessage(this, s, r), s.finish();
  }
  /**
   * Serialize the message to a JSON value, a JavaScript value that can be
   * passed to JSON.stringify().
   */
  toJson(e) {
    const t = this.getType(), n = t.runtime.json, r = n.makeWriteOptions(e);
    return n.writeMessage(this, r);
  }
  /**
   * Serialize the message to a JSON string.
   */
  toJsonString(e) {
    var t;
    const n = this.toJson(e);
    return JSON.stringify(n, null, (t = e == null ? void 0 : e.prettySpaces) !== null && t !== void 0 ? t : 0);
  }
  /**
   * Override for serialization behavior. This will be invoked when calling
   * JSON.stringify on this message (i.e. JSON.stringify(msg)).
   *
   * Note that this will not serialize google.protobuf.Any with a packed
   * message because the protobuf JSON format specifies that it needs to be
   * unpacked, and this is only possible with a type registry to look up the
   * message type.  As a result, attempting to serialize a message with this
   * type will throw an Error.
   *
   * This method is protected because you should not need to invoke it
   * directly -- instead use JSON.stringify or toJsonString for
   * stringified JSON.  Alternatively, if actual JSON is desired, you should
   * use toJson.
   */
  toJSON() {
    return this.toJson({
      emitDefaultValues: !0
    });
  }
  /**
   * Retrieve the MessageType of this message - a singleton that represents
   * the protobuf message declaration and provides metadata for reflection-
   * based operations.
   */
  getType() {
    return Object.getPrototypeOf(this).constructor;
  }
}
function ll(i, e, t, n) {
  var r;
  const s = (r = n == null ? void 0 : n.localName) !== null && r !== void 0 ? r : e.substring(e.lastIndexOf(".") + 1), a = {
    [s]: function(o) {
      i.util.initFields(this), i.util.initPartial(o, this);
    }
  }[s];
  return Object.setPrototypeOf(a.prototype, new us()), Object.assign(a, {
    runtime: i,
    typeName: e,
    fields: i.util.newFieldList(t),
    fromBinary(o, c) {
      return new a().fromBinary(o, c);
    },
    fromJson(o, c) {
      return new a().fromJson(o, c);
    },
    fromJsonString(o, c) {
      return new a().fromJsonString(o, c);
    },
    equals(o, c) {
      return i.util.equals(a, o, c);
    }
  }), a;
}
function ul() {
  let i = 0, e = 0;
  for (let n = 0; n < 28; n += 7) {
    let r = this.buf[this.pos++];
    if (i |= (r & 127) << n, (r & 128) == 0)
      return this.assertBounds(), [i, e];
  }
  let t = this.buf[this.pos++];
  if (i |= (t & 15) << 28, e = (t & 112) >> 4, (t & 128) == 0)
    return this.assertBounds(), [i, e];
  for (let n = 3; n <= 31; n += 7) {
    let r = this.buf[this.pos++];
    if (e |= (r & 127) << n, (r & 128) == 0)
      return this.assertBounds(), [i, e];
  }
  throw new Error("invalid varint");
}
function Xi(i, e, t) {
  for (let s = 0; s < 28; s = s + 7) {
    const a = i >>> s, o = !(!(a >>> 7) && e == 0), c = (o ? a | 128 : a) & 255;
    if (t.push(c), !o)
      return;
  }
  const n = i >>> 28 & 15 | (e & 7) << 4, r = e >> 3 != 0;
  if (t.push((r ? n | 128 : n) & 255), !!r) {
    for (let s = 3; s < 31; s = s + 7) {
      const a = e >>> s, o = !!(a >>> 7), c = (o ? a | 128 : a) & 255;
      if (t.push(c), !o)
        return;
    }
    t.push(e >>> 31 & 1);
  }
}
const ii = 4294967296;
function Zs(i) {
  const e = i[0] === "-";
  e && (i = i.slice(1));
  const t = 1e6;
  let n = 0, r = 0;
  function s(a, o) {
    const c = Number(i.slice(a, o));
    r *= t, n = n * t + c, n >= ii && (r = r + (n / ii | 0), n = n % ii);
  }
  return s(-24, -18), s(-18, -12), s(-12, -6), s(-6), e ? xo(n, r) : hs(n, r);
}
function hl(i, e) {
  let t = hs(i, e);
  const n = t.hi & 2147483648;
  n && (t = xo(t.lo, t.hi));
  const r = Lo(t.lo, t.hi);
  return n ? "-" + r : r;
}
function Lo(i, e) {
  var t = fl(i, e);
  if (i = t.lo, e = t.hi, e <= 2097151)
    return String(ii * e + i);
  const n = i & 16777215, r = (i >>> 24 | e << 8) & 16777215, s = e >> 16 & 65535;
  let a = n + r * 6777216 + s * 6710656, o = r + s * 8147497, c = s * 2;
  const d = 1e7;
  return a >= d && (o += Math.floor(a / d), a %= d), o >= d && (c += Math.floor(o / d), o %= d), c.toString() + ea(o) + ea(a);
}
function fl(i, e) {
  return {
    lo: i >>> 0,
    hi: e >>> 0
  };
}
function hs(i, e) {
  return {
    lo: i | 0,
    hi: e | 0
  };
}
function xo(i, e) {
  return e = ~e, i ? i = ~i + 1 : e += 1, hs(i, e);
}
const ea = (i) => {
  const e = String(i);
  return "0000000".slice(e.length) + e;
};
function ta(i, e) {
  if (i >= 0) {
    for (; i > 127; )
      e.push(i & 127 | 128), i = i >>> 7;
    e.push(i);
  } else {
    for (let t = 0; t < 9; t++)
      e.push(i & 127 | 128), i = i >> 7;
    e.push(1);
  }
}
function pl() {
  let i = this.buf[this.pos++], e = i & 127;
  if ((i & 128) == 0)
    return this.assertBounds(), e;
  if (i = this.buf[this.pos++], e |= (i & 127) << 7, (i & 128) == 0)
    return this.assertBounds(), e;
  if (i = this.buf[this.pos++], e |= (i & 127) << 14, (i & 128) == 0)
    return this.assertBounds(), e;
  if (i = this.buf[this.pos++], e |= (i & 127) << 21, (i & 128) == 0)
    return this.assertBounds(), e;
  i = this.buf[this.pos++], e |= (i & 15) << 28;
  for (let t = 5; (i & 128) !== 0 && t < 10; t++) i = this.buf[this.pos++];
  if ((i & 128) != 0) throw new Error("invalid varint");
  return this.assertBounds(), e >>> 0;
}
function ml() {
  const i = new DataView(new ArrayBuffer(8));
  if (typeof BigInt == "function" && typeof i.getBigInt64 == "function" && typeof i.getBigUint64 == "function" && typeof i.setBigInt64 == "function" && typeof i.setBigUint64 == "function" && (typeof process != "object" || typeof process.env != "object" || process.env.BUF_BIGINT_DISABLE !== "1")) {
    const r = BigInt("-9223372036854775808"), s = BigInt("9223372036854775807"), a = BigInt("0"), o = BigInt("18446744073709551615");
    return {
      zero: BigInt(0),
      supported: !0,
      parse(c) {
        const d = typeof c == "bigint" ? c : BigInt(c);
        if (d > s || d < r)
          throw new Error("int64 invalid: ".concat(c));
        return d;
      },
      uParse(c) {
        const d = typeof c == "bigint" ? c : BigInt(c);
        if (d > o || d < a)
          throw new Error("uint64 invalid: ".concat(c));
        return d;
      },
      enc(c) {
        return i.setBigInt64(0, this.parse(c), !0), {
          lo: i.getInt32(0, !0),
          hi: i.getInt32(4, !0)
        };
      },
      uEnc(c) {
        return i.setBigInt64(0, this.uParse(c), !0), {
          lo: i.getInt32(0, !0),
          hi: i.getInt32(4, !0)
        };
      },
      dec(c, d) {
        return i.setInt32(0, c, !0), i.setInt32(4, d, !0), i.getBigInt64(0, !0);
      },
      uDec(c, d) {
        return i.setInt32(0, c, !0), i.setInt32(4, d, !0), i.getBigUint64(0, !0);
      }
    };
  }
  const t = (r) => ie(/^-?[0-9]+$/.test(r), "int64 invalid: ".concat(r)), n = (r) => ie(/^[0-9]+$/.test(r), "uint64 invalid: ".concat(r));
  return {
    zero: "0",
    supported: !1,
    parse(r) {
      return typeof r != "string" && (r = r.toString()), t(r), r;
    },
    uParse(r) {
      return typeof r != "string" && (r = r.toString()), n(r), r;
    },
    enc(r) {
      return typeof r != "string" && (r = r.toString()), t(r), Zs(r);
    },
    uEnc(r) {
      return typeof r != "string" && (r = r.toString()), n(r), Zs(r);
    },
    dec(r, s) {
      return hl(r, s);
    },
    uDec(r, s) {
      return Lo(r, s);
    }
  };
}
const ee = ml();
var E;
(function(i) {
  i[i.DOUBLE = 1] = "DOUBLE", i[i.FLOAT = 2] = "FLOAT", i[i.INT64 = 3] = "INT64", i[i.UINT64 = 4] = "UINT64", i[i.INT32 = 5] = "INT32", i[i.FIXED64 = 6] = "FIXED64", i[i.FIXED32 = 7] = "FIXED32", i[i.BOOL = 8] = "BOOL", i[i.STRING = 9] = "STRING", i[i.BYTES = 12] = "BYTES", i[i.UINT32 = 13] = "UINT32", i[i.SFIXED32 = 15] = "SFIXED32", i[i.SFIXED64 = 16] = "SFIXED64", i[i.SINT32 = 17] = "SINT32", i[i.SINT64 = 18] = "SINT64";
})(E || (E = {}));
var wt;
(function(i) {
  i[i.BIGINT = 0] = "BIGINT", i[i.STRING = 1] = "STRING";
})(wt || (wt = {}));
function mt(i, e, t) {
  if (e === t)
    return !0;
  if (i == E.BYTES) {
    if (!(e instanceof Uint8Array) || !(t instanceof Uint8Array) || e.length !== t.length)
      return !1;
    for (let n = 0; n < e.length; n++)
      if (e[n] !== t[n])
        return !1;
    return !0;
  }
  switch (i) {
    case E.UINT64:
    case E.FIXED64:
    case E.INT64:
    case E.SFIXED64:
    case E.SINT64:
      return e == t;
  }
  return !1;
}
function dn(i, e) {
  switch (i) {
    case E.BOOL:
      return !1;
    case E.UINT64:
    case E.FIXED64:
    case E.INT64:
    case E.SFIXED64:
    case E.SINT64:
      return e == 0 ? ee.zero : "0";
    case E.DOUBLE:
    case E.FLOAT:
      return 0;
    case E.BYTES:
      return new Uint8Array(0);
    case E.STRING:
      return "";
    default:
      return 0;
  }
}
function No(i, e) {
  switch (i) {
    case E.BOOL:
      return e === !1;
    case E.STRING:
      return e === "";
    case E.BYTES:
      return e instanceof Uint8Array && !e.byteLength;
    default:
      return e == 0;
  }
}
function gl(i, e) {
  this.v = i, this.k = e;
}
function Mr(i, e) {
  (e == null || e > i.length) && (e = i.length);
  for (var t = 0, n = Array(e); t < e; t++) n[t] = i[t];
  return n;
}
function Uo(i) {
  if (Array.isArray(i)) return i;
}
function N(i, e, t) {
  return (e = wl(e)) in i ? Object.defineProperty(i, e, {
    value: t,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : i[e] = t, i;
}
function vl(i) {
  if (typeof Symbol < "u" && i[Symbol.iterator] != null || i["@@iterator"] != null) return Array.from(i);
}
function bl(i, e) {
  var t = i == null ? null : typeof Symbol < "u" && i[Symbol.iterator] || i["@@iterator"];
  if (t != null) {
    var n, r, s, a, o = [], c = !0, d = !1;
    try {
      if (s = (t = t.call(i)).next, e === 0) {
        if (Object(t) !== t) return;
        c = !1;
      } else for (; !(c = (n = s.call(t)).done) && (o.push(n.value), o.length !== e); c = !0) ;
    } catch (l) {
      d = !0, r = l;
    } finally {
      try {
        if (!c && t.return != null && (a = t.return(), Object(a) !== a)) return;
      } finally {
        if (d) throw r;
      }
    }
    return o;
  }
}
function Fo() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function na(i, e) {
  var t = Object.keys(i);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(i);
    e && (n = n.filter(function(r) {
      return Object.getOwnPropertyDescriptor(i, r).enumerable;
    })), t.push.apply(t, n);
  }
  return t;
}
function yl(i) {
  for (var e = 1; e < arguments.length; e++) {
    var t = arguments[e] != null ? arguments[e] : {};
    e % 2 ? na(Object(t), !0).forEach(function(n) {
      N(i, n, t[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(t)) : na(Object(t)).forEach(function(n) {
      Object.defineProperty(i, n, Object.getOwnPropertyDescriptor(t, n));
    });
  }
  return i;
}
function kl(i, e) {
  if (i == null) return {};
  var t, n, r = Tl(i, e);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(i);
    for (n = 0; n < s.length; n++) t = s[n], e.indexOf(t) === -1 && {}.propertyIsEnumerable.call(i, t) && (r[t] = i[t]);
  }
  return r;
}
function Tl(i, e) {
  if (i == null) return {};
  var t = {};
  for (var n in i) if ({}.hasOwnProperty.call(i, n)) {
    if (e.indexOf(n) !== -1) continue;
    t[n] = i[n];
  }
  return t;
}
function x(i, e) {
  return Uo(i) || bl(i, e) || Bo(i, e) || Fo();
}
function Sl(i) {
  return Uo(i) || vl(i) || Bo(i) || Fo();
}
function Cl(i, e) {
  if (typeof i != "object" || !i) return i;
  var t = i[Symbol.toPrimitive];
  if (t !== void 0) {
    var n = t.call(i, e);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(i);
}
function wl(i) {
  var e = Cl(i, "string");
  return typeof e == "symbol" ? e : e + "";
}
function Bo(i, e) {
  if (i) {
    if (typeof i == "string") return Mr(i, e);
    var t = {}.toString.call(i).slice(8, -1);
    return t === "Object" && i.constructor && (t = i.constructor.name), t === "Map" || t === "Set" ? Array.from(i) : t === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? Mr(i, e) : void 0;
  }
}
function El(i) {
  return function() {
    return new Cn(i.apply(this, arguments));
  };
}
function Cn(i) {
  var e, t;
  function n(s, a) {
    try {
      var o = i[s](a), c = o.value, d = c instanceof gl;
      Promise.resolve(d ? c.v : c).then(function(l) {
        if (d) {
          var u = s === "return" && c.k ? s : "next";
          if (!c.k || l.done) return n(u, l);
          l = i[u](l).value;
        }
        r(!!o.done, l);
      }, function(l) {
        n("throw", l);
      });
    } catch (l) {
      r(2, l);
    }
  }
  function r(s, a) {
    s === 2 ? e.reject(a) : e.resolve({
      value: a,
      done: s
    }), (e = e.next) ? n(e.key, e.arg) : t = null;
  }
  this._invoke = function(s, a) {
    return new Promise(function(o, c) {
      var d = {
        key: s,
        arg: a,
        resolve: o,
        reject: c,
        next: null
      };
      t ? t = t.next = d : (e = t = d, n(s, a));
    });
  }, typeof i.return != "function" && (this.return = void 0);
}
Cn.prototype[typeof Symbol == "function" && Symbol.asyncIterator || "@@asyncIterator"] = function() {
  return this;
}, Cn.prototype.next = function(i) {
  return this._invoke("next", i);
}, Cn.prototype.throw = function(i) {
  return this._invoke("throw", i);
}, Cn.prototype.return = function(i) {
  return this._invoke("return", i);
};
var se;
(function(i) {
  i[i.Varint = 0] = "Varint", i[i.Bit64 = 1] = "Bit64", i[i.LengthDelimited = 2] = "LengthDelimited", i[i.StartGroup = 3] = "StartGroup", i[i.EndGroup = 4] = "EndGroup", i[i.Bit32 = 5] = "Bit32";
})(se || (se = {}));
class _l {
  constructor(e) {
    this.stack = [], this.textEncoder = e ?? new TextEncoder(), this.chunks = [], this.buf = [];
  }
  /**
   * Return all bytes written and reset this writer.
   */
  finish() {
    this.chunks.push(new Uint8Array(this.buf));
    let e = 0;
    for (let r = 0; r < this.chunks.length; r++) e += this.chunks[r].length;
    let t = new Uint8Array(e), n = 0;
    for (let r = 0; r < this.chunks.length; r++)
      t.set(this.chunks[r], n), n += this.chunks[r].length;
    return this.chunks = [], t;
  }
  /**
   * Start a new fork for length-delimited data like a message
   * or a packed repeated field.
   *
   * Must be joined later with `join()`.
   */
  fork() {
    return this.stack.push({
      chunks: this.chunks,
      buf: this.buf
    }), this.chunks = [], this.buf = [], this;
  }
  /**
   * Join the last fork. Write its length and bytes, then
   * return to the previous state.
   */
  join() {
    let e = this.finish(), t = this.stack.pop();
    if (!t) throw new Error("invalid state, fork stack empty");
    return this.chunks = t.chunks, this.buf = t.buf, this.uint32(e.byteLength), this.raw(e);
  }
  /**
   * Writes a tag (field number and wire type).
   *
   * Equivalent to `uint32( (fieldNo << 3 | type) >>> 0 )`.
   *
   * Generated code should compute the tag ahead of time and call `uint32()`.
   */
  tag(e, t) {
    return this.uint32((e << 3 | t) >>> 0);
  }
  /**
   * Write a chunk of raw bytes.
   */
  raw(e) {
    return this.buf.length && (this.chunks.push(new Uint8Array(this.buf)), this.buf = []), this.chunks.push(e), this;
  }
  /**
   * Write a `uint32` value, an unsigned 32 bit varint.
   */
  uint32(e) {
    for (Ir(e); e > 127; )
      this.buf.push(e & 127 | 128), e = e >>> 7;
    return this.buf.push(e), this;
  }
  /**
   * Write a `int32` value, a signed 32 bit varint.
   */
  int32(e) {
    return ni(e), ta(e, this.buf), this;
  }
  /**
   * Write a `bool` value, a variant.
   */
  bool(e) {
    return this.buf.push(e ? 1 : 0), this;
  }
  /**
   * Write a `bytes` value, length-delimited arbitrary data.
   */
  bytes(e) {
    return this.uint32(e.byteLength), this.raw(e);
  }
  /**
   * Write a `string` value, length-delimited data converted to UTF-8 text.
   */
  string(e) {
    let t = this.textEncoder.encode(e);
    return this.uint32(t.byteLength), this.raw(t);
  }
  /**
   * Write a `float` value, 32-bit floating point number.
   */
  float(e) {
    Io(e);
    let t = new Uint8Array(4);
    return new DataView(t.buffer).setFloat32(0, e, !0), this.raw(t);
  }
  /**
   * Write a `double` value, a 64-bit floating point number.
   */
  double(e) {
    let t = new Uint8Array(8);
    return new DataView(t.buffer).setFloat64(0, e, !0), this.raw(t);
  }
  /**
   * Write a `fixed32` value, an unsigned, fixed-length 32-bit integer.
   */
  fixed32(e) {
    Ir(e);
    let t = new Uint8Array(4);
    return new DataView(t.buffer).setUint32(0, e, !0), this.raw(t);
  }
  /**
   * Write a `sfixed32` value, a signed, fixed-length 32-bit integer.
   */
  sfixed32(e) {
    ni(e);
    let t = new Uint8Array(4);
    return new DataView(t.buffer).setInt32(0, e, !0), this.raw(t);
  }
  /**
   * Write a `sint32` value, a signed, zigzag-encoded 32-bit varint.
   */
  sint32(e) {
    return ni(e), e = (e << 1 ^ e >> 31) >>> 0, ta(e, this.buf), this;
  }
  /**
   * Write a `fixed64` value, a signed, fixed-length 64-bit integer.
   */
  sfixed64(e) {
    let t = new Uint8Array(8), n = new DataView(t.buffer), r = ee.enc(e);
    return n.setInt32(0, r.lo, !0), n.setInt32(4, r.hi, !0), this.raw(t);
  }
  /**
   * Write a `fixed64` value, an unsigned, fixed-length 64 bit integer.
   */
  fixed64(e) {
    let t = new Uint8Array(8), n = new DataView(t.buffer), r = ee.uEnc(e);
    return n.setInt32(0, r.lo, !0), n.setInt32(4, r.hi, !0), this.raw(t);
  }
  /**
   * Write a `int64` value, a signed 64-bit varint.
   */
  int64(e) {
    let t = ee.enc(e);
    return Xi(t.lo, t.hi, this.buf), this;
  }
  /**
   * Write a `sint64` value, a signed, zig-zag-encoded 64-bit varint.
   */
  sint64(e) {
    let t = ee.enc(e), n = t.hi >> 31, r = t.lo << 1 ^ n, s = (t.hi << 1 | t.lo >>> 31) ^ n;
    return Xi(r, s, this.buf), this;
  }
  /**
   * Write a `uint64` value, an unsigned 64-bit varint.
   */
  uint64(e) {
    let t = ee.uEnc(e);
    return Xi(t.lo, t.hi, this.buf), this;
  }
}
class Pl {
  constructor(e, t) {
    this.varint64 = ul, this.uint32 = pl, this.buf = e, this.len = e.length, this.pos = 0, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength), this.textDecoder = t ?? new TextDecoder();
  }
  /**
   * Reads a tag - field number and wire type.
   */
  tag() {
    let e = this.uint32(), t = e >>> 3, n = e & 7;
    if (t <= 0 || n < 0 || n > 5) throw new Error("illegal tag: field no " + t + " wire type " + n);
    return [t, n];
  }
  /**
   * Skip one element and return the skipped data.
   *
   * When skipping StartGroup, provide the tags field number to check for
   * matching field number in the EndGroup tag.
   */
  skip(e, t) {
    let n = this.pos;
    switch (e) {
      case se.Varint:
        for (; this.buf[this.pos++] & 128; )
          ;
        break;
      // eslint-disable-next-line
      // @ts-ignore TS7029: Fallthrough case in switch
      case se.Bit64:
        this.pos += 4;
      // eslint-disable-next-line
      // @ts-ignore TS7029: Fallthrough case in switch
      case se.Bit32:
        this.pos += 4;
        break;
      case se.LengthDelimited:
        let r = this.uint32();
        this.pos += r;
        break;
      case se.StartGroup:
        for (; ; ) {
          const s = this.tag(), a = x(s, 2), o = a[0], c = a[1];
          if (c === se.EndGroup) {
            if (t !== void 0 && o !== t)
              throw new Error("invalid end group tag");
            break;
          }
          this.skip(c, o);
        }
        break;
      default:
        throw new Error("cant skip wire type " + e);
    }
    return this.assertBounds(), this.buf.subarray(n, this.pos);
  }
  /**
   * Throws error if position in byte array is out of range.
   */
  assertBounds() {
    if (this.pos > this.len) throw new RangeError("premature EOF");
  }
  /**
   * Read a `int32` field, a signed 32 bit varint.
   */
  int32() {
    return this.uint32() | 0;
  }
  /**
   * Read a `sint32` field, a signed, zigzag-encoded 32-bit varint.
   */
  sint32() {
    let e = this.uint32();
    return e >>> 1 ^ -(e & 1);
  }
  /**
   * Read a `int64` field, a signed 64-bit varint.
   */
  int64() {
    return ee.dec(...this.varint64());
  }
  /**
   * Read a `uint64` field, an unsigned 64-bit varint.
   */
  uint64() {
    return ee.uDec(...this.varint64());
  }
  /**
   * Read a `sint64` field, a signed, zig-zag-encoded 64-bit varint.
   */
  sint64() {
    let e = this.varint64(), t = x(e, 2), n = t[0], r = t[1], s = -(n & 1);
    return n = (n >>> 1 | (r & 1) << 31) ^ s, r = r >>> 1 ^ s, ee.dec(n, r);
  }
  /**
   * Read a `bool` field, a variant.
   */
  bool() {
    let e = this.varint64(), t = x(e, 2), n = t[0], r = t[1];
    return n !== 0 || r !== 0;
  }
  /**
   * Read a `fixed32` field, an unsigned, fixed-length 32-bit integer.
   */
  fixed32() {
    return this.view.getUint32((this.pos += 4) - 4, !0);
  }
  /**
   * Read a `sfixed32` field, a signed, fixed-length 32-bit integer.
   */
  sfixed32() {
    return this.view.getInt32((this.pos += 4) - 4, !0);
  }
  /**
   * Read a `fixed64` field, an unsigned, fixed-length 64 bit integer.
   */
  fixed64() {
    return ee.uDec(this.sfixed32(), this.sfixed32());
  }
  /**
   * Read a `fixed64` field, a signed, fixed-length 64-bit integer.
   */
  sfixed64() {
    return ee.dec(this.sfixed32(), this.sfixed32());
  }
  /**
   * Read a `float` field, 32-bit floating point number.
   */
  float() {
    return this.view.getFloat32((this.pos += 4) - 4, !0);
  }
  /**
   * Read a `double` field, a 64-bit floating point number.
   */
  double() {
    return this.view.getFloat64((this.pos += 8) - 8, !0);
  }
  /**
   * Read a `bytes` field, length-delimited arbitrary data.
   */
  bytes() {
    let e = this.uint32(), t = this.pos;
    return this.pos += e, this.assertBounds(), this.buf.subarray(t, t + e);
  }
  /**
   * Read a `string` field, length-delimited data converted to UTF-8 text.
   */
  string() {
    return this.textDecoder.decode(this.bytes());
  }
}
function Rl(i, e, t, n) {
  let r;
  return {
    typeName: e,
    extendee: t,
    get field() {
      if (!r) {
        const s = typeof n == "function" ? n() : n;
        s.name = e.split(".").pop(), s.jsonName = "[".concat(e, "]"), r = i.util.newFieldList([s]).list()[0];
      }
      return r;
    },
    runtime: i
  };
}
function qo(i) {
  const e = i.field.localName, t = /* @__PURE__ */ Object.create(null);
  return t[e] = Il(i), [t, () => t[e]];
}
function Il(i) {
  const e = i.field;
  if (e.repeated)
    return [];
  if (e.default !== void 0)
    return e.default;
  switch (e.kind) {
    case "enum":
      return e.T.values[0].no;
    case "scalar":
      return dn(e.T, e.L);
    case "message":
      const t = e.T, n = new t();
      return t.fieldWrapper ? t.fieldWrapper.unwrapField(n) : n;
    case "map":
      throw "map fields are not allowed to be extensions";
  }
}
function Ml(i, e) {
  if (!e.repeated && (e.kind == "enum" || e.kind == "scalar")) {
    for (let t = i.length - 1; t >= 0; --t)
      if (i[t].no == e.no)
        return [i[t]];
    return [];
  }
  return i.filter((t) => t.no === e.no);
}
let ot = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".split(""), Ai = [];
for (let i = 0; i < ot.length; i++) Ai[ot[i].charCodeAt(0)] = i;
Ai[45] = ot.indexOf("+");
Ai[95] = ot.indexOf("/");
const jo = {
  /**
   * Decodes a base64 string to a byte array.
   *
   * - ignores white-space, including line breaks and tabs
   * - allows inner padding (can decode concatenated base64 strings)
   * - does not require padding
   * - understands base64url encoding:
   *   "-" instead of "+",
   *   "_" instead of "/",
   *   no padding
   */
  dec(i) {
    let e = i.length * 3 / 4;
    i[i.length - 2] == "=" ? e -= 2 : i[i.length - 1] == "=" && (e -= 1);
    let t = new Uint8Array(e), n = 0, r = 0, s, a = 0;
    for (let o = 0; o < i.length; o++) {
      if (s = Ai[i.charCodeAt(o)], s === void 0)
        switch (i[o]) {
          // @ts-ignore TS7029: Fallthrough case in switch
          case "=":
            r = 0;
          // reset state when padding found
          // @ts-ignore TS7029: Fallthrough case in switch
          case `
`:
          case "\r":
          case "	":
          case " ":
            continue;
          // skip white-space, and padding
          default:
            throw Error("invalid base64 string.");
        }
      switch (r) {
        case 0:
          a = s, r = 1;
          break;
        case 1:
          t[n++] = a << 2 | (s & 48) >> 4, a = s, r = 2;
          break;
        case 2:
          t[n++] = (a & 15) << 4 | (s & 60) >> 2, a = s, r = 3;
          break;
        case 3:
          t[n++] = (a & 3) << 6 | s, r = 0;
          break;
      }
    }
    if (r == 1) throw Error("invalid base64 string.");
    return t.subarray(0, n);
  },
  /**
   * Encode a byte array to a base64 string.
   */
  enc(i) {
    let e = "", t = 0, n, r = 0;
    for (let s = 0; s < i.length; s++)
      switch (n = i[s], t) {
        case 0:
          e += ot[n >> 2], r = (n & 3) << 4, t = 1;
          break;
        case 1:
          e += ot[r | n >> 4], r = (n & 15) << 2, t = 2;
          break;
        case 2:
          e += ot[r | n >> 6], e += ot[n & 63], t = 0;
          break;
      }
    return t && (e += ot[r], e += "=", t == 1 && (e += "=")), e;
  }
};
function Al(i, e, t) {
  Wo(e, i);
  const n = e.runtime.bin.makeReadOptions(t), r = Ml(i.getType().runtime.bin.listUnknownFields(i), e.field), s = qo(e), a = x(s, 2), o = a[0], c = a[1];
  for (const d of r)
    e.runtime.bin.readField(o, n.readerFactory(d.data), e.field, d.wireType, n);
  return c();
}
function Dl(i, e, t, n) {
  Wo(e, i);
  const r = e.runtime.bin.makeReadOptions(n), s = e.runtime.bin.makeWriteOptions(n);
  if (Vo(i, e)) {
    const d = i.getType().runtime.bin.listUnknownFields(i).filter((l) => l.no != e.field.no);
    i.getType().runtime.bin.discardUnknownFields(i);
    for (const l of d)
      i.getType().runtime.bin.onUnknownField(i, l.no, l.wireType, l.data);
  }
  const a = s.writerFactory();
  let o = e.field;
  !o.opt && !o.repeated && (o.kind == "enum" || o.kind == "scalar") && (o = Object.assign(Object.assign({}, e.field), {
    opt: !0
  })), e.runtime.bin.writeField(o, t, a, s);
  const c = r.readerFactory(a.finish());
  for (; c.pos < c.len; ) {
    const d = c.tag(), l = x(d, 2), u = l[0], h = l[1], f = c.skip(h, u);
    i.getType().runtime.bin.onUnknownField(i, u, h, f);
  }
}
function Vo(i, e) {
  const t = i.getType();
  return e.extendee.typeName === t.typeName && !!t.runtime.bin.listUnknownFields(i).find((n) => n.no == e.field.no);
}
function Wo(i, e) {
  ie(i.extendee.typeName == e.getType().typeName, "extension ".concat(i.typeName, " can only be applied to message ").concat(i.extendee.typeName));
}
function Ho(i, e) {
  const t = i.localName;
  if (i.repeated)
    return e[t].length > 0;
  if (i.oneof)
    return e[i.oneof.localName].case === t;
  switch (i.kind) {
    case "enum":
    case "scalar":
      return i.opt || i.req ? e[t] !== void 0 : i.kind == "enum" ? e[t] !== i.T.values[0].no : !No(i.T, e[t]);
    case "message":
      return e[t] !== void 0;
    case "map":
      return Object.keys(e[t]).length > 0;
  }
}
function ia(i, e) {
  const t = i.localName, n = !i.opt && !i.req;
  if (i.repeated)
    e[t] = [];
  else if (i.oneof)
    e[i.oneof.localName] = {
      case: void 0
    };
  else
    switch (i.kind) {
      case "map":
        e[t] = {};
        break;
      case "enum":
        e[t] = n ? i.T.values[0].no : void 0;
        break;
      case "scalar":
        e[t] = n ? dn(i.T, i.L) : void 0;
        break;
      case "message":
        e[t] = void 0;
        break;
    }
}
function ct(i, e) {
  if (i === null || typeof i != "object" || !Object.getOwnPropertyNames(us.prototype).every((n) => n in i && typeof i[n] == "function"))
    return !1;
  const t = i.getType();
  return t === null || typeof t != "function" || !("typeName" in t) || typeof t.typeName != "string" ? !1 : e === void 0 ? !0 : t.typeName == e.typeName;
}
function Ko(i, e) {
  return ct(e) || !i.fieldWrapper ? e : i.fieldWrapper.wrapField(e);
}
E.DOUBLE, E.FLOAT, E.INT64, E.UINT64, E.INT32, E.UINT32, E.BOOL, E.STRING, E.BYTES;
const ra = {
  ignoreUnknownFields: !1
}, sa = {
  emitDefaultValues: !1,
  enumAsInteger: !1,
  useProtoFieldName: !1,
  prettySpaces: 0
};
function Ol(i) {
  return i ? Object.assign(Object.assign({}, ra), i) : ra;
}
function Ll(i) {
  return i ? Object.assign(Object.assign({}, sa), i) : sa;
}
const gi = Symbol(), ri = Symbol();
function xl() {
  return {
    makeReadOptions: Ol,
    makeWriteOptions: Ll,
    readMessage(i, e, t, n) {
      if (e == null || Array.isArray(e) || typeof e != "object")
        throw new Error("cannot decode message ".concat(i.typeName, " from JSON: ").concat(Xe(e)));
      n = n ?? new i();
      const r = /* @__PURE__ */ new Map(), s = t.typeRegistry;
      for (const o of Object.entries(e)) {
        var a = x(o, 2);
        const c = a[0], d = a[1], l = i.fields.findJsonName(c);
        if (l) {
          if (l.oneof) {
            if (d === null && l.kind == "scalar")
              continue;
            const u = r.get(l.oneof);
            if (u !== void 0)
              throw new Error("cannot decode message ".concat(i.typeName, ' from JSON: multiple keys for oneof "').concat(l.oneof.name, '" present: "').concat(u, '", "').concat(c, '"'));
            r.set(l.oneof, c);
          }
          aa(n, d, l, t, i);
        } else {
          let u = !1;
          if (s != null && s.findExtension && c.startsWith("[") && c.endsWith("]")) {
            const h = s.findExtension(c.substring(1, c.length - 1));
            if (h && h.extendee.typeName == i.typeName) {
              u = !0;
              const f = qo(h), g = x(f, 2), m = g[0], y = g[1];
              aa(m, d, h.field, t, h), Dl(n, h, y(), t);
            }
          }
          if (!u && !t.ignoreUnknownFields)
            throw new Error("cannot decode message ".concat(i.typeName, ' from JSON: key "').concat(c, '" is unknown'));
        }
      }
      return n;
    },
    writeMessage(i, e) {
      const t = i.getType(), n = {};
      let r;
      try {
        for (r of t.fields.byNumber()) {
          if (!Ho(r, i)) {
            if (r.req)
              throw "required field not set";
            if (!e.emitDefaultValues || !Ul(r))
              continue;
          }
          const a = r.oneof ? i[r.oneof.localName].value : i[r.localName], o = oa(r, a, e);
          o !== void 0 && (n[e.useProtoFieldName ? r.name : r.jsonName] = o);
        }
        const s = e.typeRegistry;
        if (s != null && s.findExtensionFor)
          for (const a of t.runtime.bin.listUnknownFields(i)) {
            const o = s.findExtensionFor(t.typeName, a.no);
            if (o && Vo(i, o)) {
              const c = Al(i, o, e), d = oa(o.field, c, e);
              d !== void 0 && (n[o.field.jsonName] = d);
            }
          }
      } catch (s) {
        const a = r ? "cannot encode field ".concat(t.typeName, ".").concat(r.name, " to JSON") : "cannot encode message ".concat(t.typeName, " to JSON"), o = s instanceof Error ? s.message : String(s);
        throw new Error(a + (o.length > 0 ? ": ".concat(o) : ""));
      }
      return n;
    },
    readScalar(i, e, t) {
      return En(i, e, t ?? wt.BIGINT, !0);
    },
    writeScalar(i, e, t) {
      if (e !== void 0 && (t || No(i, e)))
        return si(i, e);
    },
    debug: Xe
  };
}
function Xe(i) {
  if (i === null)
    return "null";
  switch (typeof i) {
    case "object":
      return Array.isArray(i) ? "array" : "object";
    case "string":
      return i.length > 100 ? "string" : '"'.concat(i.split('"').join('\\"'), '"');
    default:
      return String(i);
  }
}
function aa(i, e, t, n, r) {
  let s = t.localName;
  if (t.repeated) {
    if (ie(t.kind != "map"), e === null)
      return;
    if (!Array.isArray(e))
      throw new Error("cannot decode field ".concat(r.typeName, ".").concat(t.name, " from JSON: ").concat(Xe(e)));
    const o = i[s];
    for (const c of e) {
      if (c === null)
        throw new Error("cannot decode field ".concat(r.typeName, ".").concat(t.name, " from JSON: ").concat(Xe(c)));
      switch (t.kind) {
        case "message":
          o.push(t.T.fromJson(c, n));
          break;
        case "enum":
          const d = Zi(t.T, c, n.ignoreUnknownFields, !0);
          d !== ri && o.push(d);
          break;
        case "scalar":
          try {
            o.push(En(t.T, c, t.L, !0));
          } catch (l) {
            let u = "cannot decode field ".concat(r.typeName, ".").concat(t.name, " from JSON: ").concat(Xe(c));
            throw l instanceof Error && l.message.length > 0 && (u += ": ".concat(l.message)), new Error(u);
          }
          break;
      }
    }
  } else if (t.kind == "map") {
    if (e === null)
      return;
    if (typeof e != "object" || Array.isArray(e))
      throw new Error("cannot decode field ".concat(r.typeName, ".").concat(t.name, " from JSON: ").concat(Xe(e)));
    const o = i[s];
    for (const c of Object.entries(e)) {
      var a = x(c, 2);
      const d = a[0], l = a[1];
      if (l === null)
        throw new Error("cannot decode field ".concat(r.typeName, ".").concat(t.name, " from JSON: map value null"));
      let u;
      try {
        u = Nl(t.K, d);
      } catch (h) {
        let f = "cannot decode map key for field ".concat(r.typeName, ".").concat(t.name, " from JSON: ").concat(Xe(e));
        throw h instanceof Error && h.message.length > 0 && (f += ": ".concat(h.message)), new Error(f);
      }
      switch (t.V.kind) {
        case "message":
          o[u] = t.V.T.fromJson(l, n);
          break;
        case "enum":
          const h = Zi(t.V.T, l, n.ignoreUnknownFields, !0);
          h !== ri && (o[u] = h);
          break;
        case "scalar":
          try {
            o[u] = En(t.V.T, l, wt.BIGINT, !0);
          } catch (f) {
            let g = "cannot decode map value for field ".concat(r.typeName, ".").concat(t.name, " from JSON: ").concat(Xe(e));
            throw f instanceof Error && f.message.length > 0 && (g += ": ".concat(f.message)), new Error(g);
          }
          break;
      }
    }
  } else
    switch (t.oneof && (i = i[t.oneof.localName] = {
      case: s
    }, s = "value"), t.kind) {
      case "message":
        const o = t.T;
        if (e === null && o.typeName != "google.protobuf.Value")
          return;
        let c = i[s];
        ct(c) ? c.fromJson(e, n) : (i[s] = c = o.fromJson(e, n), o.fieldWrapper && !t.oneof && (i[s] = o.fieldWrapper.unwrapField(c)));
        break;
      case "enum":
        const d = Zi(t.T, e, n.ignoreUnknownFields, !1);
        switch (d) {
          case gi:
            ia(t, i);
            break;
          case ri:
            break;
          default:
            i[s] = d;
            break;
        }
        break;
      case "scalar":
        try {
          const l = En(t.T, e, t.L, !1);
          switch (l) {
            case gi:
              ia(t, i);
              break;
            default:
              i[s] = l;
              break;
          }
        } catch (l) {
          let u = "cannot decode field ".concat(r.typeName, ".").concat(t.name, " from JSON: ").concat(Xe(e));
          throw l instanceof Error && l.message.length > 0 && (u += ": ".concat(l.message)), new Error(u);
        }
        break;
    }
}
function Nl(i, e) {
  if (i === E.BOOL)
    switch (e) {
      case "true":
        e = !0;
        break;
      case "false":
        e = !1;
        break;
    }
  return En(i, e, wt.BIGINT, !0).toString();
}
function En(i, e, t, n) {
  if (e === null)
    return n ? dn(i, t) : gi;
  switch (i) {
    // float, double: JSON value will be a number or one of the special string values "NaN", "Infinity", and "-Infinity".
    // Either numbers or strings are accepted. Exponent notation is also accepted.
    case E.DOUBLE:
    case E.FLOAT:
      if (e === "NaN") return Number.NaN;
      if (e === "Infinity") return Number.POSITIVE_INFINITY;
      if (e === "-Infinity") return Number.NEGATIVE_INFINITY;
      if (e === "" || typeof e == "string" && e.trim().length !== e.length || typeof e != "string" && typeof e != "number")
        break;
      const r = Number(e);
      if (Number.isNaN(r) || !Number.isFinite(r))
        break;
      return i == E.FLOAT && Io(r), r;
    // int32, fixed32, uint32: JSON value will be a decimal number. Either numbers or strings are accepted.
    case E.INT32:
    case E.FIXED32:
    case E.SFIXED32:
    case E.SINT32:
    case E.UINT32:
      let s;
      if (typeof e == "number" ? s = e : typeof e == "string" && e.length > 0 && e.trim().length === e.length && (s = Number(e)), s === void 0) break;
      return i == E.UINT32 || i == E.FIXED32 ? Ir(s) : ni(s), s;
    // int64, fixed64, uint64: JSON value will be a decimal string. Either numbers or strings are accepted.
    case E.INT64:
    case E.SFIXED64:
    case E.SINT64:
      if (typeof e != "number" && typeof e != "string") break;
      const a = ee.parse(e);
      return t ? a.toString() : a;
    case E.FIXED64:
    case E.UINT64:
      if (typeof e != "number" && typeof e != "string") break;
      const o = ee.uParse(e);
      return t ? o.toString() : o;
    // bool:
    case E.BOOL:
      if (typeof e != "boolean") break;
      return e;
    // string:
    case E.STRING:
      if (typeof e != "string")
        break;
      try {
        encodeURIComponent(e);
      } catch {
        throw new Error("invalid UTF8");
      }
      return e;
    // bytes: JSON value will be the data encoded as a string using standard base64 encoding with paddings.
    // Either standard or URL-safe base64 encoding with/without paddings are accepted.
    case E.BYTES:
      if (e === "") return new Uint8Array(0);
      if (typeof e != "string") break;
      return jo.dec(e);
  }
  throw new Error();
}
function Zi(i, e, t, n) {
  if (e === null)
    return i.typeName == "google.protobuf.NullValue" ? 0 : n ? i.values[0].no : gi;
  switch (typeof e) {
    case "number":
      if (Number.isInteger(e))
        return e;
      break;
    case "string":
      const r = i.findName(e);
      if (r !== void 0)
        return r.no;
      if (t)
        return ri;
      break;
  }
  throw new Error("cannot decode enum ".concat(i.typeName, " from JSON: ").concat(Xe(e)));
}
function Ul(i) {
  return i.repeated || i.kind == "map" ? !0 : !(i.oneof || i.kind == "message" || i.opt || i.req);
}
function oa(i, e, t) {
  if (i.kind == "map") {
    ie(typeof e == "object" && e != null);
    const a = {}, o = Object.entries(e);
    switch (i.V.kind) {
      case "scalar":
        for (const d of o) {
          var n = x(d, 2);
          const l = n[0], u = n[1];
          a[l.toString()] = si(i.V.T, u);
        }
        break;
      case "message":
        for (const d of o) {
          var r = x(d, 2);
          const l = r[0], u = r[1];
          a[l.toString()] = u.toJson(t);
        }
        break;
      case "enum":
        const c = i.V.T;
        for (const d of o) {
          var s = x(d, 2);
          const l = s[0], u = s[1];
          a[l.toString()] = er(c, u, t.enumAsInteger);
        }
        break;
    }
    return t.emitDefaultValues || o.length > 0 ? a : void 0;
  }
  if (i.repeated) {
    ie(Array.isArray(e));
    const a = [];
    switch (i.kind) {
      case "scalar":
        for (let o = 0; o < e.length; o++)
          a.push(si(i.T, e[o]));
        break;
      case "enum":
        for (let o = 0; o < e.length; o++)
          a.push(er(i.T, e[o], t.enumAsInteger));
        break;
      case "message":
        for (let o = 0; o < e.length; o++)
          a.push(e[o].toJson(t));
        break;
    }
    return t.emitDefaultValues || a.length > 0 ? a : void 0;
  }
  switch (i.kind) {
    case "scalar":
      return si(i.T, e);
    case "enum":
      return er(i.T, e, t.enumAsInteger);
    case "message":
      return Ko(i.T, e).toJson(t);
  }
}
function er(i, e, t) {
  var n;
  if (ie(typeof e == "number"), i.typeName == "google.protobuf.NullValue")
    return null;
  if (t)
    return e;
  const r = i.findNumber(e);
  return (n = r == null ? void 0 : r.name) !== null && n !== void 0 ? n : e;
}
function si(i, e) {
  switch (i) {
    // int32, fixed32, uint32: JSON value will be a decimal number. Either numbers or strings are accepted.
    case E.INT32:
    case E.SFIXED32:
    case E.SINT32:
    case E.FIXED32:
    case E.UINT32:
      return ie(typeof e == "number"), e;
    // float, double: JSON value will be a number or one of the special string values "NaN", "Infinity", and "-Infinity".
    // Either numbers or strings are accepted. Exponent notation is also accepted.
    case E.FLOAT:
    // assertFloat32(value);
    case E.DOUBLE:
      return ie(typeof e == "number"), Number.isNaN(e) ? "NaN" : e === Number.POSITIVE_INFINITY ? "Infinity" : e === Number.NEGATIVE_INFINITY ? "-Infinity" : e;
    // string:
    case E.STRING:
      return ie(typeof e == "string"), e;
    // bool:
    case E.BOOL:
      return ie(typeof e == "boolean"), e;
    // JSON value will be a decimal string. Either numbers or strings are accepted.
    case E.UINT64:
    case E.FIXED64:
    case E.INT64:
    case E.SFIXED64:
    case E.SINT64:
      return ie(typeof e == "bigint" || typeof e == "string" || typeof e == "number"), e.toString();
    // bytes: JSON value will be the data encoded as a string using standard base64 encoding with paddings.
    // Either standard or URL-safe base64 encoding with/without paddings are accepted.
    case E.BYTES:
      return ie(e instanceof Uint8Array), jo.enc(e);
  }
}
const Wt = Symbol("@bufbuild/protobuf/unknown-fields"), ca = {
  readUnknownFields: !0,
  readerFactory: (i) => new Pl(i)
}, da = {
  writeUnknownFields: !0,
  writerFactory: () => new _l()
};
function Fl(i) {
  return i ? Object.assign(Object.assign({}, ca), i) : ca;
}
function Bl(i) {
  return i ? Object.assign(Object.assign({}, da), i) : da;
}
function ql() {
  return {
    makeReadOptions: Fl,
    makeWriteOptions: Bl,
    listUnknownFields(i) {
      var e;
      return (e = i[Wt]) !== null && e !== void 0 ? e : [];
    },
    discardUnknownFields(i) {
      delete i[Wt];
    },
    writeUnknownFields(i, e) {
      const n = i[Wt];
      if (n)
        for (const r of n)
          e.tag(r.no, r.wireType).raw(r.data);
    },
    onUnknownField(i, e, t, n) {
      const r = i;
      Array.isArray(r[Wt]) || (r[Wt] = []), r[Wt].push({
        no: e,
        wireType: t,
        data: n
      });
    },
    readMessage(i, e, t, n, r) {
      const s = i.getType(), a = r ? e.len : e.pos + t;
      let o, c;
      for (; e.pos < a; ) {
        var d = e.tag(), l = x(d, 2);
        if (o = l[0], c = l[1], r === !0 && c == se.EndGroup)
          break;
        const u = s.fields.find(o);
        if (!u) {
          const h = e.skip(c, o);
          n.readUnknownFields && this.onUnknownField(i, o, c, h);
          continue;
        }
        la(i, e, u, c, n);
      }
      if (r && // eslint-disable-line @typescript-eslint/strict-boolean-expressions
      (c != se.EndGroup || o !== t))
        throw new Error("invalid end group tag");
    },
    readField: la,
    writeMessage(i, e, t) {
      const n = i.getType();
      for (const r of n.fields.byNumber()) {
        if (!Ho(r, i)) {
          if (r.req)
            throw new Error("cannot encode field ".concat(n.typeName, ".").concat(r.name, " to binary: required field not set"));
          continue;
        }
        const s = r.oneof ? i[r.oneof.localName].value : i[r.localName];
        ua(r, s, e, t);
      }
      return t.writeUnknownFields && this.writeUnknownFields(i, e), e;
    },
    writeField(i, e, t, n) {
      e !== void 0 && ua(i, e, t, n);
    }
  };
}
function la(i, e, t, n, r) {
  let s = t.repeated, a = t.localName;
  switch (t.oneof && (i = i[t.oneof.localName], i.case != a && delete i.value, i.case = a, a = "value"), t.kind) {
    case "scalar":
    case "enum":
      const o = t.kind == "enum" ? E.INT32 : t.T;
      let c = vi;
      if (t.kind == "scalar" && t.L > 0 && (c = Vl), s) {
        let g = i[a];
        if (n == se.LengthDelimited && o != E.STRING && o != E.BYTES) {
          let y = e.uint32() + e.pos;
          for (; e.pos < y; )
            g.push(c(e, o));
        } else
          g.push(c(e, o));
      } else
        i[a] = c(e, o);
      break;
    case "message":
      const d = t.T;
      s ? i[a].push(ai(e, new d(), r, t)) : ct(i[a]) ? ai(e, i[a], r, t) : (i[a] = ai(e, new d(), r, t), d.fieldWrapper && !t.oneof && !t.repeated && (i[a] = d.fieldWrapper.unwrapField(i[a])));
      break;
    case "map":
      let l = jl(t, e, r), u = x(l, 2), h = u[0], f = u[1];
      i[a][h] = f;
      break;
  }
}
function ai(i, e, t, n) {
  const r = e.getType().runtime.bin, s = n == null ? void 0 : n.delimited;
  return r.readMessage(
    e,
    i,
    s ? n.no : i.uint32(),
    // eslint-disable-line @typescript-eslint/strict-boolean-expressions
    t,
    s
  ), e;
}
function jl(i, e, t) {
  const n = e.uint32(), r = e.pos + n;
  let s, a;
  for (; e.pos < r; ) {
    const o = e.tag();
    switch (x(o, 1)[0]) {
      case 1:
        s = vi(e, i.K);
        break;
      case 2:
        switch (i.V.kind) {
          case "scalar":
            a = vi(e, i.V.T);
            break;
          case "enum":
            a = e.int32();
            break;
          case "message":
            a = ai(e, new i.V.T(), t, void 0);
            break;
        }
        break;
    }
  }
  if (s === void 0 && (s = dn(i.K, wt.BIGINT)), typeof s != "string" && typeof s != "number" && (s = s.toString()), a === void 0)
    switch (i.V.kind) {
      case "scalar":
        a = dn(i.V.T, wt.BIGINT);
        break;
      case "enum":
        a = i.V.T.values[0].no;
        break;
      case "message":
        a = new i.V.T();
        break;
    }
  return [s, a];
}
function Vl(i, e) {
  const t = vi(i, e);
  return typeof t == "bigint" ? t.toString() : t;
}
function vi(i, e) {
  switch (e) {
    case E.STRING:
      return i.string();
    case E.BOOL:
      return i.bool();
    case E.DOUBLE:
      return i.double();
    case E.FLOAT:
      return i.float();
    case E.INT32:
      return i.int32();
    case E.INT64:
      return i.int64();
    case E.UINT64:
      return i.uint64();
    case E.FIXED64:
      return i.fixed64();
    case E.BYTES:
      return i.bytes();
    case E.FIXED32:
      return i.fixed32();
    case E.SFIXED32:
      return i.sfixed32();
    case E.SFIXED64:
      return i.sfixed64();
    case E.SINT64:
      return i.sint64();
    case E.UINT32:
      return i.uint32();
    case E.SINT32:
      return i.sint32();
  }
}
function ua(i, e, t, n) {
  ie(e !== void 0);
  const r = i.repeated;
  switch (i.kind) {
    case "scalar":
    case "enum":
      let a = i.kind == "enum" ? E.INT32 : i.T;
      if (r)
        if (ie(Array.isArray(e)), i.packed)
          Hl(t, a, i.no, e);
        else
          for (const o of e)
            _n(t, a, i.no, o);
      else
        _n(t, a, i.no, e);
      break;
    case "message":
      if (r) {
        ie(Array.isArray(e));
        for (const o of e)
          ha(t, n, i, o);
      } else
        ha(t, n, i, e);
      break;
    case "map":
      ie(typeof e == "object" && e != null);
      for (const o of Object.entries(e)) {
        var s = x(o, 2);
        const c = s[0], d = s[1];
        Wl(t, n, i, c, d);
      }
      break;
  }
}
function Wl(i, e, t, n, r) {
  i.tag(t.no, se.LengthDelimited), i.fork();
  let s = n;
  switch (t.K) {
    case E.INT32:
    case E.FIXED32:
    case E.UINT32:
    case E.SFIXED32:
    case E.SINT32:
      s = Number.parseInt(n);
      break;
    case E.BOOL:
      ie(n == "true" || n == "false"), s = n == "true";
      break;
  }
  switch (_n(i, t.K, 1, s), t.V.kind) {
    case "scalar":
      _n(i, t.V.T, 2, r);
      break;
    case "enum":
      _n(i, E.INT32, 2, r);
      break;
    case "message":
      ie(r !== void 0), i.tag(2, se.LengthDelimited).bytes(r.toBinary(e));
      break;
  }
  i.join();
}
function ha(i, e, t, n) {
  const r = Ko(t.T, n);
  t.delimited ? i.tag(t.no, se.StartGroup).raw(r.toBinary(e)).tag(t.no, se.EndGroup) : i.tag(t.no, se.LengthDelimited).bytes(r.toBinary(e));
}
function _n(i, e, t, n) {
  ie(n !== void 0);
  let r = Go(e), s = x(r, 2), a = s[0], o = s[1];
  i.tag(t, a)[o](n);
}
function Hl(i, e, t, n) {
  if (!n.length)
    return;
  i.tag(t, se.LengthDelimited).fork();
  let r = Go(e), s = x(r, 2), a = s[1];
  for (let o = 0; o < n.length; o++)
    i[a](n[o]);
  i.join();
}
function Go(i) {
  let e = se.Varint;
  switch (i) {
    case E.BYTES:
    case E.STRING:
      e = se.LengthDelimited;
      break;
    case E.DOUBLE:
    case E.FIXED64:
    case E.SFIXED64:
      e = se.Bit64;
      break;
    case E.FIXED32:
    case E.SFIXED32:
    case E.FLOAT:
      e = se.Bit32;
      break;
  }
  const t = E[i].toLowerCase();
  return [e, t];
}
function Kl() {
  return {
    setEnumType: Ao,
    initPartial(i, e) {
      if (i === void 0)
        return;
      const t = e.getType();
      for (const r of t.fields.byMember()) {
        const s = r.localName, a = e, o = i;
        if (o[s] != null)
          switch (r.kind) {
            case "oneof":
              const c = o[s].case;
              if (c === void 0)
                continue;
              const d = r.findField(c);
              let l = o[s].value;
              d && d.kind == "message" && !ct(l, d.T) ? l = new d.T(l) : d && d.kind === "scalar" && d.T === E.BYTES && (l = bn(l)), a[s] = {
                case: c,
                value: l
              };
              break;
            case "scalar":
            case "enum":
              let u = o[s];
              r.T === E.BYTES && (u = r.repeated ? u.map(bn) : bn(u)), a[s] = u;
              break;
            case "map":
              switch (r.V.kind) {
                case "scalar":
                case "enum":
                  if (r.V.T === E.BYTES)
                    for (const g of Object.entries(o[s])) {
                      var n = x(g, 2);
                      const m = n[0], y = n[1];
                      a[s][m] = bn(y);
                    }
                  else
                    Object.assign(a[s], o[s]);
                  break;
                case "message":
                  const f = r.V.T;
                  for (const g of Object.keys(o[s])) {
                    let m = o[s][g];
                    f.fieldWrapper || (m = new f(m)), a[s][g] = m;
                  }
                  break;
              }
              break;
            case "message":
              const h = r.T;
              if (r.repeated)
                a[s] = o[s].map((f) => ct(f, h) ? f : new h(f));
              else {
                const f = o[s];
                h.fieldWrapper ? /* We can't use BytesValue.typeName as that will create a circular import */ h.typeName === "google.protobuf.BytesValue" ? a[s] = bn(f) : a[s] = f : a[s] = ct(f, h) ? f : new h(f);
              }
              break;
          }
      }
    },
    // TODO use isFieldSet() here to support future field presence
    equals(i, e, t) {
      return e === t ? !0 : !e || !t ? !1 : i.fields.byMember().every((n) => {
        const r = e[n.localName], s = t[n.localName];
        if (n.repeated) {
          if (r.length !== s.length)
            return !1;
          switch (n.kind) {
            case "message":
              return r.every((a, o) => n.T.equals(a, s[o]));
            case "scalar":
              return r.every((a, o) => mt(n.T, a, s[o]));
            case "enum":
              return r.every((a, o) => mt(E.INT32, a, s[o]));
          }
          throw new Error("repeated cannot contain ".concat(n.kind));
        }
        switch (n.kind) {
          case "message":
            let a = r, o = s;
            return n.T.fieldWrapper && (a !== void 0 && !ct(a) && (a = n.T.fieldWrapper.wrapField(a)), o !== void 0 && !ct(o) && (o = n.T.fieldWrapper.wrapField(o))), n.T.equals(a, o);
          case "enum":
            return mt(E.INT32, r, s);
          case "scalar":
            return mt(n.T, r, s);
          case "oneof":
            if (r.case !== s.case)
              return !1;
            const c = n.findField(r.case);
            if (c === void 0)
              return !0;
            switch (c.kind) {
              case "message":
                return c.T.equals(r.value, s.value);
              case "enum":
                return mt(E.INT32, r.value, s.value);
              case "scalar":
                return mt(c.T, r.value, s.value);
            }
            throw new Error("oneof cannot contain ".concat(c.kind));
          case "map":
            const d = Object.keys(r).concat(Object.keys(s));
            switch (n.V.kind) {
              case "message":
                const l = n.V.T;
                return d.every((h) => l.equals(r[h], s[h]));
              case "enum":
                return d.every((h) => mt(E.INT32, r[h], s[h]));
              case "scalar":
                const u = n.V.T;
                return d.every((h) => mt(u, r[h], s[h]));
            }
            break;
        }
      });
    },
    // TODO use isFieldSet() here to support future field presence
    clone(i) {
      const e = i.getType(), t = new e(), n = t;
      for (const s of e.fields.byMember()) {
        const a = i[s.localName];
        let o;
        if (s.repeated)
          o = a.map(zn);
        else if (s.kind == "map") {
          o = n[s.localName];
          for (const c of Object.entries(a)) {
            var r = x(c, 2);
            const d = r[0], l = r[1];
            o[d] = zn(l);
          }
        } else s.kind == "oneof" ? o = s.findField(a.case) ? {
          case: a.case,
          value: zn(a.value)
        } : {
          case: void 0
        } : o = zn(a);
        n[s.localName] = o;
      }
      for (const s of e.runtime.bin.listUnknownFields(i))
        e.runtime.bin.onUnknownField(n, s.no, s.wireType, s.data);
      return t;
    }
  };
}
function zn(i) {
  if (i === void 0)
    return i;
  if (ct(i))
    return i.clone();
  if (i instanceof Uint8Array) {
    const e = new Uint8Array(i.byteLength);
    return e.set(i), e;
  }
  return i;
}
function bn(i) {
  return i instanceof Uint8Array ? i : new Uint8Array(i);
}
function Gl(i, e, t) {
  return {
    syntax: i,
    json: xl(),
    bin: ql(),
    util: Object.assign(Object.assign({}, Kl()), {
      newFieldList: e,
      initFields: t
    }),
    makeMessageType(n, r, s) {
      return ll(this, n, r, s);
    },
    makeEnum: dl,
    makeEnumType: Do,
    getEnumType: cl,
    makeExtension(n, r, s) {
      return Rl(this, n, r, s);
    }
  };
}
class zl {
  constructor(e, t) {
    this._fields = e, this._normalizer = t;
  }
  findJsonName(e) {
    if (!this.jsonNames) {
      const t = {};
      for (const n of this.list())
        t[n.jsonName] = t[n.name] = n;
      this.jsonNames = t;
    }
    return this.jsonNames[e];
  }
  find(e) {
    if (!this.numbers) {
      const t = {};
      for (const n of this.list())
        t[n.no] = n;
      this.numbers = t;
    }
    return this.numbers[e];
  }
  list() {
    return this.all || (this.all = this._normalizer(this._fields)), this.all;
  }
  byNumber() {
    return this.numbersAsc || (this.numbersAsc = this.list().concat().sort((e, t) => e.no - t.no)), this.numbersAsc;
  }
  byMember() {
    if (!this.members) {
      this.members = [];
      const e = this.members;
      let t;
      for (const n of this.list())
        n.oneof ? n.oneof !== t && (t = n.oneof, e.push(t)) : e.push(n);
    }
    return this.members;
  }
}
function zo(i, e) {
  const t = Jo(i);
  return e ? t : Zl(Xl(t));
}
function Jl(i) {
  return zo(i, !1);
}
const Ql = Jo;
function Jo(i) {
  let e = !1;
  const t = [];
  for (let n = 0; n < i.length; n++) {
    let r = i.charAt(n);
    switch (r) {
      case "_":
        e = !0;
        break;
      case "0":
      case "1":
      case "2":
      case "3":
      case "4":
      case "5":
      case "6":
      case "7":
      case "8":
      case "9":
        t.push(r), e = !1;
        break;
      default:
        e && (e = !1, r = r.toUpperCase()), t.push(r);
        break;
    }
  }
  return t.join("");
}
const Yl = /* @__PURE__ */ new Set([
  // names reserved by JavaScript
  "constructor",
  "toString",
  "toJSON",
  "valueOf"
]), $l = /* @__PURE__ */ new Set([
  // names reserved by the runtime
  "getType",
  "clone",
  "equals",
  "fromBinary",
  "fromJson",
  "fromJsonString",
  "toBinary",
  "toJson",
  "toJsonString",
  // names reserved by the runtime for the future
  "toObject"
]), Qo = (i) => "".concat(i, "$"), Xl = (i) => $l.has(i) ? Qo(i) : i, Zl = (i) => Yl.has(i) ? Qo(i) : i;
class eu {
  constructor(e) {
    this.kind = "oneof", this.repeated = !1, this.packed = !1, this.opt = !1, this.req = !1, this.default = void 0, this.fields = [], this.name = e, this.localName = Jl(e);
  }
  addField(e) {
    ie(e.oneof === this, "field ".concat(e.name, " not one of ").concat(this.name)), this.fields.push(e);
  }
  findField(e) {
    if (!this._lookup) {
      this._lookup = /* @__PURE__ */ Object.create(null);
      for (let t = 0; t < this.fields.length; t++)
        this._lookup[this.fields[t].localName] = this.fields[t];
    }
    return this._lookup[e];
  }
}
function tu(i, e) {
  var t, n, r, s, a, o;
  const c = [];
  let d;
  for (const l of typeof i == "function" ? i() : i) {
    const u = l;
    if (u.localName = zo(l.name, l.oneof !== void 0), u.jsonName = (t = l.jsonName) !== null && t !== void 0 ? t : Ql(l.name), u.repeated = (n = l.repeated) !== null && n !== void 0 ? n : !1, l.kind == "scalar" && (u.L = (r = l.L) !== null && r !== void 0 ? r : wt.BIGINT), u.delimited = (s = l.delimited) !== null && s !== void 0 ? s : !1, u.req = (a = l.req) !== null && a !== void 0 ? a : !1, u.opt = (o = l.opt) !== null && o !== void 0 ? o : !1, l.packed === void 0 && (u.packed = l.kind == "enum" || l.kind == "scalar" && l.T != E.BYTES && l.T != E.STRING), l.oneof !== void 0) {
      const h = typeof l.oneof == "string" ? l.oneof : l.oneof.name;
      (!d || d.name != h) && (d = new eu(h)), u.oneof = d, d.addField(u);
    }
    c.push(u);
  }
  return c;
}
const v = Gl(
  "proto3",
  (i) => new zl(i, (e) => tu(e)),
  // TODO merge with proto2 and initExtensionField, also see initPartial, equals, clone
  (i) => {
    for (const e of i.getType().fields.byMember()) {
      if (e.opt)
        continue;
      const t = e.localName, n = i;
      if (e.repeated) {
        n[t] = [];
        continue;
      }
      switch (e.kind) {
        case "oneof":
          n[t] = {
            case: void 0
          };
          break;
        case "enum":
          n[t] = 0;
          break;
        case "map":
          n[t] = {};
          break;
        case "scalar":
          n[t] = dn(e.T, e.L);
          break;
      }
    }
  }
);
class Ie extends us {
  constructor(e) {
    super(), this.seconds = ee.zero, this.nanos = 0, v.util.initPartial(e, this);
  }
  fromJson(e, t) {
    if (typeof e != "string")
      throw new Error("cannot decode google.protobuf.Timestamp from JSON: ".concat(v.json.debug(e)));
    const n = e.match(/^([0-9]{4})-([0-9]{2})-([0-9]{2})T([0-9]{2}):([0-9]{2}):([0-9]{2})(?:Z|\.([0-9]{3,9})Z|([+-][0-9][0-9]:[0-9][0-9]))$/);
    if (!n)
      throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
    const r = Date.parse(n[1] + "-" + n[2] + "-" + n[3] + "T" + n[4] + ":" + n[5] + ":" + n[6] + (n[8] ? n[8] : "Z"));
    if (Number.isNaN(r))
      throw new Error("cannot decode google.protobuf.Timestamp from JSON: invalid RFC 3339 string");
    if (r < Date.parse("0001-01-01T00:00:00Z") || r > Date.parse("9999-12-31T23:59:59Z"))
      throw new Error("cannot decode message google.protobuf.Timestamp from JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
    return this.seconds = ee.parse(r / 1e3), this.nanos = 0, n[7] && (this.nanos = parseInt("1" + n[7] + "0".repeat(9 - n[7].length)) - 1e9), this;
  }
  toJson(e) {
    const t = Number(this.seconds) * 1e3;
    if (t < Date.parse("0001-01-01T00:00:00Z") || t > Date.parse("9999-12-31T23:59:59Z"))
      throw new Error("cannot encode google.protobuf.Timestamp to JSON: must be from 0001-01-01T00:00:00Z to 9999-12-31T23:59:59Z inclusive");
    if (this.nanos < 0)
      throw new Error("cannot encode google.protobuf.Timestamp to JSON: nanos must not be negative");
    let n = "Z";
    if (this.nanos > 0) {
      const r = (this.nanos + 1e9).toString().substring(1);
      r.substring(3) === "000000" ? n = "." + r.substring(0, 3) + "Z" : r.substring(6) === "000" ? n = "." + r.substring(0, 6) + "Z" : n = "." + r + "Z";
    }
    return new Date(t).toISOString().replace(".000Z", n);
  }
  toDate() {
    return new Date(Number(this.seconds) * 1e3 + Math.ceil(this.nanos / 1e6));
  }
  static now() {
    return Ie.fromDate(/* @__PURE__ */ new Date());
  }
  static fromDate(e) {
    const t = e.getTime();
    return new Ie({
      seconds: ee.parse(Math.floor(t / 1e3)),
      nanos: t % 1e3 * 1e6
    });
  }
  static fromBinary(e, t) {
    return new Ie().fromBinary(e, t);
  }
  static fromJson(e, t) {
    return new Ie().fromJson(e, t);
  }
  static fromJsonString(e, t) {
    return new Ie().fromJsonString(e, t);
  }
  static equals(e, t) {
    return v.util.equals(Ie, e, t);
  }
}
Ie.runtime = v;
Ie.typeName = "google.protobuf.Timestamp";
Ie.fields = v.util.newFieldList(() => [{
  no: 1,
  name: "seconds",
  kind: "scalar",
  T: 3
  /* ScalarType.INT64 */
}, {
  no: 2,
  name: "nanos",
  kind: "scalar",
  T: 5
  /* ScalarType.INT32 */
}]);
const nu = /* @__PURE__ */ v.makeMessageType("livekit.MetricsBatch", () => [{
  no: 1,
  name: "timestamp_ms",
  kind: "scalar",
  T: 3
  /* ScalarType.INT64 */
}, {
  no: 2,
  name: "normalized_timestamp",
  kind: "message",
  T: Ie
}, {
  no: 3,
  name: "str_data",
  kind: "scalar",
  T: 9,
  repeated: !0
}, {
  no: 4,
  name: "time_series",
  kind: "message",
  T: iu,
  repeated: !0
}, {
  no: 5,
  name: "events",
  kind: "message",
  T: su,
  repeated: !0
}]), iu = /* @__PURE__ */ v.makeMessageType("livekit.TimeSeriesMetric", () => [{
  no: 1,
  name: "label",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 2,
  name: "participant_identity",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 3,
  name: "track_sid",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 4,
  name: "samples",
  kind: "message",
  T: ru,
  repeated: !0
}, {
  no: 5,
  name: "rid",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}]), ru = /* @__PURE__ */ v.makeMessageType("livekit.MetricSample", () => [{
  no: 1,
  name: "timestamp_ms",
  kind: "scalar",
  T: 3
  /* ScalarType.INT64 */
}, {
  no: 2,
  name: "normalized_timestamp",
  kind: "message",
  T: Ie
}, {
  no: 3,
  name: "value",
  kind: "scalar",
  T: 2
  /* ScalarType.FLOAT */
}]), su = /* @__PURE__ */ v.makeMessageType("livekit.EventMetric", () => [{
  no: 1,
  name: "label",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 2,
  name: "participant_identity",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 3,
  name: "track_sid",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 4,
  name: "start_timestamp_ms",
  kind: "scalar",
  T: 3
  /* ScalarType.INT64 */
}, {
  no: 5,
  name: "end_timestamp_ms",
  kind: "scalar",
  T: 3,
  opt: !0
}, {
  no: 6,
  name: "normalized_start_timestamp",
  kind: "message",
  T: Ie
}, {
  no: 7,
  name: "normalized_end_timestamp",
  kind: "message",
  T: Ie,
  opt: !0
}, {
  no: 8,
  name: "metadata",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 9,
  name: "rid",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}]), Yo = /* @__PURE__ */ v.makeEnum("livekit.BackupCodecPolicy", [{
  no: 0,
  name: "PREFER_REGRESSION"
}, {
  no: 1,
  name: "SIMULCAST"
}, {
  no: 2,
  name: "REGRESSION"
}]), We = /* @__PURE__ */ v.makeEnum("livekit.TrackType", [{
  no: 0,
  name: "AUDIO"
}, {
  no: 1,
  name: "VIDEO"
}, {
  no: 2,
  name: "DATA"
}]), de = /* @__PURE__ */ v.makeEnum("livekit.TrackSource", [{
  no: 0,
  name: "UNKNOWN"
}, {
  no: 1,
  name: "CAMERA"
}, {
  no: 2,
  name: "MICROPHONE"
}, {
  no: 3,
  name: "SCREEN_SHARE"
}, {
  no: 4,
  name: "SCREEN_SHARE_AUDIO"
}]), fs = /* @__PURE__ */ v.makeEnum("livekit.VideoQuality", [{
  no: 0,
  name: "LOW"
}, {
  no: 1,
  name: "MEDIUM"
}, {
  no: 2,
  name: "HIGH"
}, {
  no: 3,
  name: "OFF"
}]), Gt = /* @__PURE__ */ v.makeEnum("livekit.ConnectionQuality", [{
  no: 0,
  name: "POOR"
}, {
  no: 1,
  name: "GOOD"
}, {
  no: 2,
  name: "EXCELLENT"
}, {
  no: 3,
  name: "LOST"
}]), Ln = /* @__PURE__ */ v.makeEnum("livekit.ClientConfigSetting", [{
  no: 0,
  name: "UNSET"
}, {
  no: 1,
  name: "DISABLED"
}, {
  no: 2,
  name: "ENABLED"
}]), De = /* @__PURE__ */ v.makeEnum("livekit.DisconnectReason", [{
  no: 0,
  name: "UNKNOWN_REASON"
}, {
  no: 1,
  name: "CLIENT_INITIATED"
}, {
  no: 2,
  name: "DUPLICATE_IDENTITY"
}, {
  no: 3,
  name: "SERVER_SHUTDOWN"
}, {
  no: 4,
  name: "PARTICIPANT_REMOVED"
}, {
  no: 5,
  name: "ROOM_DELETED"
}, {
  no: 6,
  name: "STATE_MISMATCH"
}, {
  no: 7,
  name: "JOIN_FAILURE"
}, {
  no: 8,
  name: "MIGRATION"
}, {
  no: 9,
  name: "SIGNAL_CLOSE"
}, {
  no: 10,
  name: "ROOM_CLOSED"
}, {
  no: 11,
  name: "USER_UNAVAILABLE"
}, {
  no: 12,
  name: "USER_REJECTED"
}, {
  no: 13,
  name: "SIP_TRUNK_FAILURE"
}, {
  no: 14,
  name: "CONNECTION_TIMEOUT"
}, {
  no: 15,
  name: "MEDIA_FAILURE"
}, {
  no: 16,
  name: "AGENT_ERROR"
}]), rt = /* @__PURE__ */ v.makeEnum("livekit.ReconnectReason", [{
  no: 0,
  name: "RR_UNKNOWN"
}, {
  no: 1,
  name: "RR_SIGNAL_DISCONNECTED"
}, {
  no: 2,
  name: "RR_PUBLISHER_FAILED"
}, {
  no: 3,
  name: "RR_SUBSCRIBER_FAILED"
}, {
  no: 4,
  name: "RR_SWITCH_CANDIDATE"
}]), au = /* @__PURE__ */ v.makeEnum("livekit.SubscriptionError", [{
  no: 0,
  name: "SE_UNKNOWN"
}, {
  no: 1,
  name: "SE_CODEC_UNSUPPORTED"
}, {
  no: 2,
  name: "SE_TRACK_NOTFOUND"
}]), ge = /* @__PURE__ */ v.makeEnum("livekit.AudioTrackFeature", [{
  no: 0,
  name: "TF_STEREO"
}, {
  no: 1,
  name: "TF_NO_DTX"
}, {
  no: 2,
  name: "TF_AUTO_GAIN_CONTROL"
}, {
  no: 3,
  name: "TF_ECHO_CANCELLATION"
}, {
  no: 4,
  name: "TF_NOISE_SUPPRESSION"
}, {
  no: 5,
  name: "TF_ENHANCED_NOISE_CANCELLATION"
}, {
  no: 6,
  name: "TF_PRECONNECT_BUFFER"
}]), ln = /* @__PURE__ */ v.makeEnum("livekit.PacketTrailerFeature", [{
  no: 0,
  name: "PTF_USER_TIMESTAMP"
}, {
  no: 1,
  name: "PTF_FRAME_ID"
}, {
  no: 2,
  name: "PTF_USER_DATA"
}]), Di = /* @__PURE__ */ v.makeMessageType("livekit.Room", () => [{
  no: 1,
  name: "sid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "name",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 3,
  name: "empty_timeout",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 14,
  name: "departure_timeout",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 4,
  name: "max_participants",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 5,
  name: "creation_time",
  kind: "scalar",
  T: 3
  /* ScalarType.INT64 */
}, {
  no: 15,
  name: "creation_time_ms",
  kind: "scalar",
  T: 3
  /* ScalarType.INT64 */
}, {
  no: 6,
  name: "turn_password",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 7,
  name: "enabled_codecs",
  kind: "message",
  T: bi,
  repeated: !0
}, {
  no: 8,
  name: "metadata",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 9,
  name: "num_participants",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 11,
  name: "num_publishers",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 10,
  name: "active_recording",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}, {
  no: 13,
  name: "version",
  kind: "message",
  T: lc
}]), bi = /* @__PURE__ */ v.makeMessageType("livekit.Codec", () => [{
  no: 1,
  name: "mime",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "fmtp_line",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}]), ou = /* @__PURE__ */ v.makeMessageType("livekit.ParticipantPermission", () => [{
  no: 1,
  name: "can_subscribe",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}, {
  no: 2,
  name: "can_publish",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}, {
  no: 3,
  name: "can_publish_data",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}, {
  no: 9,
  name: "can_publish_sources",
  kind: "enum",
  T: v.getEnumType(de),
  repeated: !0
}, {
  no: 7,
  name: "hidden",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}, {
  no: 8,
  name: "recorder",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}, {
  no: 10,
  name: "can_update_metadata",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}, {
  no: 11,
  name: "agent",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}, {
  no: 12,
  name: "can_subscribe_metrics",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}, {
  no: 13,
  name: "can_manage_agent_session",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}]), Ft = /* @__PURE__ */ v.makeMessageType("livekit.ParticipantInfo", () => [{
  no: 1,
  name: "sid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "identity",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 3,
  name: "state",
  kind: "enum",
  T: v.getEnumType(Qt)
}, {
  no: 4,
  name: "tracks",
  kind: "message",
  T: zt,
  repeated: !0
}, {
  no: 5,
  name: "metadata",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 6,
  name: "joined_at",
  kind: "scalar",
  T: 3
  /* ScalarType.INT64 */
}, {
  no: 17,
  name: "joined_at_ms",
  kind: "scalar",
  T: 3
  /* ScalarType.INT64 */
}, {
  no: 9,
  name: "name",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 10,
  name: "version",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 11,
  name: "permission",
  kind: "message",
  T: ou
}, {
  no: 12,
  name: "region",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 13,
  name: "is_publisher",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}, {
  no: 14,
  name: "kind",
  kind: "enum",
  T: v.getEnumType(xn)
}, {
  no: 15,
  name: "attributes",
  kind: "map",
  K: 9,
  V: {
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
}, {
  no: 16,
  name: "disconnect_reason",
  kind: "enum",
  T: v.getEnumType(De)
}, {
  no: 18,
  name: "kind_details",
  kind: "enum",
  T: v.getEnumType(cu),
  repeated: !0
}, {
  no: 19,
  name: "data_tracks",
  kind: "message",
  T: Oi,
  repeated: !0
}, {
  no: 20,
  name: "client_protocol",
  kind: "scalar",
  T: 5
  /* ScalarType.INT32 */
}, {
  no: 21,
  name: "capabilities",
  kind: "enum",
  T: v.getEnumType(Nn),
  repeated: !0
}]), Qt = /* @__PURE__ */ v.makeEnum("livekit.ParticipantInfo.State", [{
  no: 0,
  name: "JOINING"
}, {
  no: 1,
  name: "JOINED"
}, {
  no: 2,
  name: "ACTIVE"
}, {
  no: 3,
  name: "DISCONNECTED"
}]), xn = /* @__PURE__ */ v.makeEnum("livekit.ParticipantInfo.Kind", [{
  no: 0,
  name: "STANDARD"
}, {
  no: 1,
  name: "INGRESS"
}, {
  no: 2,
  name: "EGRESS"
}, {
  no: 3,
  name: "SIP"
}, {
  no: 4,
  name: "AGENT"
}, {
  no: 7,
  name: "CONNECTOR"
}, {
  no: 8,
  name: "BRIDGE"
}]), cu = /* @__PURE__ */ v.makeEnum("livekit.ParticipantInfo.KindDetail", [{
  no: 0,
  name: "CLOUD_AGENT"
}, {
  no: 1,
  name: "FORWARDED"
}, {
  no: 2,
  name: "CONNECTOR_WHATSAPP"
}, {
  no: 3,
  name: "CONNECTOR_TWILIO"
}, {
  no: 4,
  name: "BRIDGE_RTSP"
}, {
  no: 5,
  name: "SIMULATION"
}]), G = /* @__PURE__ */ v.makeEnum("livekit.Encryption.Type", [{
  no: 0,
  name: "NONE"
}, {
  no: 1,
  name: "GCM"
}, {
  no: 2,
  name: "CUSTOM"
}]), du = /* @__PURE__ */ v.makeMessageType("livekit.SimulcastCodecInfo", () => [{
  no: 1,
  name: "mime_type",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "mid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 3,
  name: "cid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 4,
  name: "layers",
  kind: "message",
  T: kt,
  repeated: !0
}, {
  no: 5,
  name: "video_layer_mode",
  kind: "enum",
  T: v.getEnumType(gs)
}, {
  no: 6,
  name: "sdp_cid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}]), zt = /* @__PURE__ */ v.makeMessageType("livekit.TrackInfo", () => [{
  no: 1,
  name: "sid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "type",
  kind: "enum",
  T: v.getEnumType(We)
}, {
  no: 3,
  name: "name",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 4,
  name: "muted",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}, {
  no: 5,
  name: "width",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 6,
  name: "height",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 7,
  name: "simulcast",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}, {
  no: 8,
  name: "disable_dtx",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}, {
  no: 9,
  name: "source",
  kind: "enum",
  T: v.getEnumType(de)
}, {
  no: 10,
  name: "layers",
  kind: "message",
  T: kt,
  repeated: !0
}, {
  no: 11,
  name: "mime_type",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 12,
  name: "mid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 13,
  name: "codecs",
  kind: "message",
  T: du,
  repeated: !0
}, {
  no: 14,
  name: "stereo",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}, {
  no: 15,
  name: "disable_red",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}, {
  no: 16,
  name: "encryption",
  kind: "enum",
  T: v.getEnumType(G)
}, {
  no: 17,
  name: "stream",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 18,
  name: "version",
  kind: "message",
  T: lc
}, {
  no: 19,
  name: "audio_features",
  kind: "enum",
  T: v.getEnumType(ge),
  repeated: !0
}, {
  no: 20,
  name: "backup_codec_policy",
  kind: "enum",
  T: v.getEnumType(Yo)
}, {
  no: 21,
  name: "packet_trailer_features",
  kind: "enum",
  T: v.getEnumType(ln),
  repeated: !0
}]), Oi = /* @__PURE__ */ v.makeMessageType("livekit.DataTrackInfo", () => [{
  no: 1,
  name: "pub_handle",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 2,
  name: "sid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 3,
  name: "name",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 4,
  name: "encryption",
  kind: "enum",
  T: v.getEnumType(G)
}, {
  no: 5,
  name: "frame_encoding",
  kind: "message",
  T: $o,
  opt: !0
}, {
  no: 6,
  name: "schema",
  kind: "message",
  T: ps,
  opt: !0
}]), $o = /* @__PURE__ */ v.makeMessageType("livekit.DataTrackFrameEncoding", () => [{
  no: 1,
  name: "well_known",
  kind: "enum",
  T: v.getEnumType(lu),
  oneof: "value"
}, {
  no: 2,
  name: "custom",
  kind: "scalar",
  T: 9,
  oneof: "value"
}]), lu = /* @__PURE__ */ v.makeEnum("livekit.DataTrackFrameEncoding.WellKnownFrameEncoding", [{
  no: 0,
  name: "WELL_KNOWN_FRAME_ENCODING_UNSPECIFIED",
  localName: "UNSPECIFIED"
}, {
  no: 1,
  name: "WELL_KNOWN_FRAME_ENCODING_ROS1",
  localName: "ROS1"
}, {
  no: 2,
  name: "WELL_KNOWN_FRAME_ENCODING_CDR",
  localName: "CDR"
}, {
  no: 3,
  name: "WELL_KNOWN_FRAME_ENCODING_PROTOBUF",
  localName: "PROTOBUF"
}, {
  no: 4,
  name: "WELL_KNOWN_FRAME_ENCODING_FLATBUFFER",
  localName: "FLATBUFFER"
}, {
  no: 5,
  name: "WELL_KNOWN_FRAME_ENCODING_CBOR",
  localName: "CBOR"
}, {
  no: 6,
  name: "WELL_KNOWN_FRAME_ENCODING_MSGPACK",
  localName: "MSGPACK"
}, {
  no: 7,
  name: "WELL_KNOWN_FRAME_ENCODING_JSON",
  localName: "JSON"
}]), uu = /* @__PURE__ */ v.makeMessageType("livekit.DataTrackSchemaEncoding", () => [{
  no: 1,
  name: "well_known",
  kind: "enum",
  T: v.getEnumType(hu),
  oneof: "value"
}, {
  no: 2,
  name: "custom",
  kind: "scalar",
  T: 9,
  oneof: "value"
}]), hu = /* @__PURE__ */ v.makeEnum("livekit.DataTrackSchemaEncoding.WellKnownSchemaEncoding", [{
  no: 0,
  name: "WELL_KNOWN_SCHEMA_ENCODING_UNSPECIFIED",
  localName: "UNSPECIFIED"
}, {
  no: 1,
  name: "WELL_KNOWN_SCHEMA_ENCODING_PROTOBUF",
  localName: "PROTOBUF"
}, {
  no: 2,
  name: "WELL_KNOWN_SCHEMA_ENCODING_FLATBUFFER",
  localName: "FLATBUFFER"
}, {
  no: 3,
  name: "WELL_KNOWN_SCHEMA_ENCODING_ROS1_MSG",
  localName: "ROS1_MSG"
}, {
  no: 4,
  name: "WELL_KNOWN_SCHEMA_ENCODING_ROS2_MSG",
  localName: "ROS2_MSG"
}, {
  no: 5,
  name: "WELL_KNOWN_SCHEMA_ENCODING_ROS2_IDL",
  localName: "ROS2_IDL"
}, {
  no: 6,
  name: "WELL_KNOWN_SCHEMA_ENCODING_OMG_IDL",
  localName: "OMG_IDL"
}, {
  no: 7,
  name: "WELL_KNOWN_SCHEMA_ENCODING_JSON_SCHEMA",
  localName: "JSON_SCHEMA"
}]), ps = /* @__PURE__ */ v.makeMessageType("livekit.DataTrackSchemaId", () => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "encoding",
  kind: "message",
  T: uu
}]), fu = /* @__PURE__ */ v.makeMessageType("livekit.DataTrackSubscriptionOptions", () => [{
  no: 1,
  name: "target_fps",
  kind: "scalar",
  T: 13,
  opt: !0
}]), ms = /* @__PURE__ */ v.makeMessageType("livekit.DataBlobKey", () => [{
  no: 1,
  name: "generic",
  kind: "scalar",
  T: 9,
  oneof: "key"
}, {
  no: 2,
  name: "schema_id",
  kind: "message",
  T: ps,
  oneof: "key"
}]), Xo = /* @__PURE__ */ v.makeMessageType("livekit.DataBlob", () => [{
  no: 1,
  name: "key",
  kind: "message",
  T: ms
}, {
  no: 2,
  name: "contents",
  kind: "scalar",
  T: 12
  /* ScalarType.BYTES */
}]), kt = /* @__PURE__ */ v.makeMessageType("livekit.VideoLayer", () => [{
  no: 1,
  name: "quality",
  kind: "enum",
  T: v.getEnumType(fs)
}, {
  no: 2,
  name: "width",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 3,
  name: "height",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 4,
  name: "bitrate",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 5,
  name: "ssrc",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 6,
  name: "spatial_layer",
  kind: "scalar",
  T: 5
  /* ScalarType.INT32 */
}, {
  no: 7,
  name: "rid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 8,
  name: "repair_ssrc",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}]), gs = /* @__PURE__ */ v.makeEnum("livekit.VideoLayer.Mode", [{
  no: 0,
  name: "MODE_UNUSED"
}, {
  no: 1,
  name: "ONE_SPATIAL_LAYER_PER_STREAM"
}, {
  no: 2,
  name: "MULTIPLE_SPATIAL_LAYERS_PER_STREAM"
}, {
  no: 3,
  name: "ONE_SPATIAL_LAYER_PER_STREAM_INCOMPLETE_RTCP_SR"
}]), we = /* @__PURE__ */ v.makeMessageType("livekit.DataPacket", () => [{
  no: 1,
  name: "kind",
  kind: "enum",
  T: v.getEnumType(Tt)
}, {
  no: 4,
  name: "participant_identity",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 5,
  name: "destination_identities",
  kind: "scalar",
  T: 9,
  repeated: !0
}, {
  no: 2,
  name: "user",
  kind: "message",
  T: vs,
  oneof: "value"
}, {
  no: 3,
  name: "speaker",
  kind: "message",
  T: pu,
  oneof: "value"
}, {
  no: 6,
  name: "sip_dtmf",
  kind: "message",
  T: nc,
  oneof: "value"
}, {
  no: 7,
  name: "transcription",
  kind: "message",
  T: mu,
  oneof: "value"
}, {
  no: 8,
  name: "metrics",
  kind: "message",
  T: nu,
  oneof: "value"
}, {
  no: 9,
  name: "chat_message",
  kind: "message",
  T: yi,
  oneof: "value"
}, {
  no: 10,
  name: "rpc_request",
  kind: "message",
  T: bs,
  oneof: "value"
}, {
  no: 11,
  name: "rpc_ack",
  kind: "message",
  T: Li,
  oneof: "value"
}, {
  no: 12,
  name: "rpc_response",
  kind: "message",
  T: ys,
  oneof: "value"
}, {
  no: 13,
  name: "stream_header",
  kind: "message",
  T: xi,
  oneof: "value"
}, {
  no: 14,
  name: "stream_chunk",
  kind: "message",
  T: ut,
  oneof: "value"
}, {
  no: 15,
  name: "stream_trailer",
  kind: "message",
  T: ks,
  oneof: "value"
}, {
  no: 18,
  name: "encrypted_packet",
  kind: "message",
  T: Zo,
  oneof: "value"
}, {
  no: 16,
  name: "sequence",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 17,
  name: "participant_sid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}]), Tt = /* @__PURE__ */ v.makeEnum("livekit.DataPacket.Kind", [{
  no: 0,
  name: "RELIABLE"
}, {
  no: 1,
  name: "LOSSY"
}]), Zo = /* @__PURE__ */ v.makeMessageType("livekit.EncryptedPacket", () => [{
  no: 1,
  name: "encryption_type",
  kind: "enum",
  T: v.getEnumType(G)
}, {
  no: 2,
  name: "iv",
  kind: "scalar",
  T: 12
  /* ScalarType.BYTES */
}, {
  no: 3,
  name: "key_index",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 4,
  name: "encrypted_value",
  kind: "scalar",
  T: 12
  /* ScalarType.BYTES */
}]), ec = /* @__PURE__ */ v.makeMessageType("livekit.EncryptedPacketPayload", () => [{
  no: 1,
  name: "user",
  kind: "message",
  T: vs,
  oneof: "value"
}, {
  no: 3,
  name: "chat_message",
  kind: "message",
  T: yi,
  oneof: "value"
}, {
  no: 4,
  name: "rpc_request",
  kind: "message",
  T: bs,
  oneof: "value"
}, {
  no: 5,
  name: "rpc_ack",
  kind: "message",
  T: Li,
  oneof: "value"
}, {
  no: 6,
  name: "rpc_response",
  kind: "message",
  T: ys,
  oneof: "value"
}, {
  no: 7,
  name: "stream_header",
  kind: "message",
  T: xi,
  oneof: "value"
}, {
  no: 8,
  name: "stream_chunk",
  kind: "message",
  T: ut,
  oneof: "value"
}, {
  no: 9,
  name: "stream_trailer",
  kind: "message",
  T: ks,
  oneof: "value"
}]), pu = /* @__PURE__ */ v.makeMessageType("livekit.ActiveSpeakerUpdate", () => [{
  no: 1,
  name: "speakers",
  kind: "message",
  T: tc,
  repeated: !0
}]), tc = /* @__PURE__ */ v.makeMessageType("livekit.SpeakerInfo", () => [{
  no: 1,
  name: "sid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "level",
  kind: "scalar",
  T: 2
  /* ScalarType.FLOAT */
}, {
  no: 3,
  name: "active",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}]), vs = /* @__PURE__ */ v.makeMessageType("livekit.UserPacket", () => [{
  no: 1,
  name: "participant_sid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 5,
  name: "participant_identity",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "payload",
  kind: "scalar",
  T: 12
  /* ScalarType.BYTES */
}, {
  no: 3,
  name: "destination_sids",
  kind: "scalar",
  T: 9,
  repeated: !0
}, {
  no: 6,
  name: "destination_identities",
  kind: "scalar",
  T: 9,
  repeated: !0
}, {
  no: 4,
  name: "topic",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 8,
  name: "id",
  kind: "scalar",
  T: 9,
  opt: !0
}, {
  no: 9,
  name: "start_time",
  kind: "scalar",
  T: 4,
  opt: !0
}, {
  no: 10,
  name: "end_time",
  kind: "scalar",
  T: 4,
  opt: !0
}, {
  no: 11,
  name: "nonce",
  kind: "scalar",
  T: 12
  /* ScalarType.BYTES */
}]), nc = /* @__PURE__ */ v.makeMessageType("livekit.SipDTMF", () => [{
  no: 3,
  name: "code",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 4,
  name: "digit",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}]), mu = /* @__PURE__ */ v.makeMessageType("livekit.Transcription", () => [{
  no: 2,
  name: "transcribed_participant_identity",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 3,
  name: "track_id",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 4,
  name: "segments",
  kind: "message",
  T: gu,
  repeated: !0
}]), gu = /* @__PURE__ */ v.makeMessageType("livekit.TranscriptionSegment", () => [{
  no: 1,
  name: "id",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "text",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 3,
  name: "start_time",
  kind: "scalar",
  T: 4
  /* ScalarType.UINT64 */
}, {
  no: 4,
  name: "end_time",
  kind: "scalar",
  T: 4
  /* ScalarType.UINT64 */
}, {
  no: 5,
  name: "final",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}, {
  no: 6,
  name: "language",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}]), yi = /* @__PURE__ */ v.makeMessageType("livekit.ChatMessage", () => [{
  no: 1,
  name: "id",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "timestamp",
  kind: "scalar",
  T: 3
  /* ScalarType.INT64 */
}, {
  no: 3,
  name: "edit_timestamp",
  kind: "scalar",
  T: 3,
  opt: !0
}, {
  no: 4,
  name: "message",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 5,
  name: "deleted",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}, {
  no: 6,
  name: "generated",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}]), bs = /* @__PURE__ */ v.makeMessageType("livekit.RpcRequest", () => [{
  no: 1,
  name: "id",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "method",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 3,
  name: "payload",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 4,
  name: "response_timeout_ms",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 5,
  name: "version",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 6,
  name: "compressed_payload",
  kind: "scalar",
  T: 12
  /* ScalarType.BYTES */
}]), Li = /* @__PURE__ */ v.makeMessageType("livekit.RpcAck", () => [{
  no: 1,
  name: "request_id",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}]), ys = /* @__PURE__ */ v.makeMessageType("livekit.RpcResponse", () => [{
  no: 1,
  name: "request_id",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "payload",
  kind: "scalar",
  T: 9,
  oneof: "value"
}, {
  no: 3,
  name: "error",
  kind: "message",
  T: ic,
  oneof: "value"
}, {
  no: 4,
  name: "compressed_payload",
  kind: "scalar",
  T: 12,
  oneof: "value"
}]), ic = /* @__PURE__ */ v.makeMessageType("livekit.RpcError", () => [{
  no: 1,
  name: "code",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 2,
  name: "message",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 3,
  name: "data",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}]), rc = /* @__PURE__ */ v.makeMessageType("livekit.ParticipantTracks", () => [{
  no: 1,
  name: "participant_sid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "track_sids",
  kind: "scalar",
  T: 9,
  repeated: !0
}]), sc = /* @__PURE__ */ v.makeMessageType("livekit.ServerInfo", () => [{
  no: 1,
  name: "edition",
  kind: "enum",
  T: v.getEnumType(ac)
}, {
  no: 2,
  name: "version",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 3,
  name: "protocol",
  kind: "scalar",
  T: 5
  /* ScalarType.INT32 */
}, {
  no: 4,
  name: "region",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 5,
  name: "node_id",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 6,
  name: "debug_info",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 7,
  name: "agent_protocol",
  kind: "scalar",
  T: 5
  /* ScalarType.INT32 */
}]), ac = /* @__PURE__ */ v.makeEnum("livekit.ServerInfo.Edition", [{
  no: 0,
  name: "Standard"
}, {
  no: 1,
  name: "Cloud"
}]), oc = /* @__PURE__ */ v.makeMessageType("livekit.ClientInfo", () => [{
  no: 1,
  name: "sdk",
  kind: "enum",
  T: v.getEnumType(cc)
}, {
  no: 2,
  name: "version",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 3,
  name: "protocol",
  kind: "scalar",
  T: 5
  /* ScalarType.INT32 */
}, {
  no: 4,
  name: "os",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 5,
  name: "os_version",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 6,
  name: "device_model",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 7,
  name: "browser",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 8,
  name: "browser_version",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 9,
  name: "address",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 10,
  name: "network",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 11,
  name: "other_sdks",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 12,
  name: "client_protocol",
  kind: "scalar",
  T: 5
  /* ScalarType.INT32 */
}, {
  no: 13,
  name: "capabilities",
  kind: "enum",
  T: v.getEnumType(Nn),
  repeated: !0
}]), cc = /* @__PURE__ */ v.makeEnum("livekit.ClientInfo.SDK", [{
  no: 0,
  name: "UNKNOWN"
}, {
  no: 1,
  name: "JS"
}, {
  no: 2,
  name: "SWIFT"
}, {
  no: 3,
  name: "ANDROID"
}, {
  no: 4,
  name: "FLUTTER"
}, {
  no: 5,
  name: "GO"
}, {
  no: 6,
  name: "UNITY"
}, {
  no: 7,
  name: "REACT_NATIVE"
}, {
  no: 8,
  name: "RUST"
}, {
  no: 9,
  name: "PYTHON"
}, {
  no: 10,
  name: "CPP"
}, {
  no: 11,
  name: "UNITY_WEB"
}, {
  no: 12,
  name: "NODE"
}, {
  no: 13,
  name: "UNREAL"
}, {
  no: 14,
  name: "ESP32"
}, {
  no: 15,
  name: "DOTNET"
}]), Nn = /* @__PURE__ */ v.makeEnum("livekit.ClientInfo.Capability", [{
  no: 0,
  name: "CAP_UNUSED"
}, {
  no: 1,
  name: "CAP_PACKET_TRAILER"
}, {
  no: 2,
  name: "CAP_COMPRESSION_DEFLATE_RAW"
}]), dc = /* @__PURE__ */ v.makeMessageType("livekit.ClientConfiguration", () => [{
  no: 1,
  name: "video",
  kind: "message",
  T: fa
}, {
  no: 2,
  name: "screen",
  kind: "message",
  T: fa
}, {
  no: 3,
  name: "resume_connection",
  kind: "enum",
  T: v.getEnumType(Ln)
}, {
  no: 4,
  name: "disabled_codecs",
  kind: "message",
  T: vu
}, {
  no: 5,
  name: "force_relay",
  kind: "enum",
  T: v.getEnumType(Ln)
}]), fa = /* @__PURE__ */ v.makeMessageType("livekit.VideoConfiguration", () => [{
  no: 1,
  name: "hardware_encoder",
  kind: "enum",
  T: v.getEnumType(Ln)
}]), vu = /* @__PURE__ */ v.makeMessageType("livekit.DisabledCodecs", () => [{
  no: 1,
  name: "codecs",
  kind: "message",
  T: bi,
  repeated: !0
}, {
  no: 2,
  name: "publish",
  kind: "message",
  T: bi,
  repeated: !0
}]), lc = /* @__PURE__ */ v.makeMessageType("livekit.TimedVersion", () => [{
  no: 1,
  name: "unix_micro",
  kind: "scalar",
  T: 3
  /* ScalarType.INT64 */
}, {
  no: 2,
  name: "ticks",
  kind: "scalar",
  T: 5
  /* ScalarType.INT32 */
}]), Ar = /* @__PURE__ */ v.makeEnum("livekit.DataStream.OperationType", [{
  no: 0,
  name: "CREATE"
}, {
  no: 1,
  name: "UPDATE"
}, {
  no: 2,
  name: "DELETE"
}, {
  no: 3,
  name: "REACTION"
}]), Te = /* @__PURE__ */ v.makeEnum("livekit.DataStream.CompressionType", [{
  no: 0,
  name: "NONE"
}, {
  no: 1,
  name: "DEFLATE_RAW"
}]), uc = /* @__PURE__ */ v.makeMessageType("livekit.DataStream.TextHeader", () => [{
  no: 1,
  name: "operation_type",
  kind: "enum",
  T: v.getEnumType(Ar)
}, {
  no: 2,
  name: "version",
  kind: "scalar",
  T: 5
  /* ScalarType.INT32 */
}, {
  no: 3,
  name: "reply_to_stream_id",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 4,
  name: "attached_stream_ids",
  kind: "scalar",
  T: 9,
  repeated: !0
}, {
  no: 5,
  name: "generated",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}], {
  localName: "DataStream_TextHeader"
}), hc = /* @__PURE__ */ v.makeMessageType("livekit.DataStream.ByteHeader", () => [{
  no: 1,
  name: "name",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}], {
  localName: "DataStream_ByteHeader"
}), xi = /* @__PURE__ */ v.makeMessageType("livekit.DataStream.Header", () => [{
  no: 1,
  name: "stream_id",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "timestamp",
  kind: "scalar",
  T: 3
  /* ScalarType.INT64 */
}, {
  no: 3,
  name: "topic",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 4,
  name: "mime_type",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 5,
  name: "total_length",
  kind: "scalar",
  T: 4,
  opt: !0
}, {
  no: 7,
  name: "encryption_type",
  kind: "enum",
  T: v.getEnumType(G)
}, {
  no: 8,
  name: "attributes",
  kind: "map",
  K: 9,
  V: {
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
}, {
  no: 9,
  name: "text_header",
  kind: "message",
  T: uc,
  oneof: "content_header"
}, {
  no: 10,
  name: "byte_header",
  kind: "message",
  T: hc,
  oneof: "content_header"
}, {
  no: 11,
  name: "inline_content",
  kind: "scalar",
  T: 12,
  opt: !0
}, {
  no: 12,
  name: "compression",
  kind: "enum",
  T: v.getEnumType(Te)
}], {
  localName: "DataStream_Header"
}), ut = /* @__PURE__ */ v.makeMessageType("livekit.DataStream.Chunk", () => [{
  no: 1,
  name: "stream_id",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "chunk_index",
  kind: "scalar",
  T: 4
  /* ScalarType.UINT64 */
}, {
  no: 3,
  name: "content",
  kind: "scalar",
  T: 12
  /* ScalarType.BYTES */
}, {
  no: 4,
  name: "version",
  kind: "scalar",
  T: 5
  /* ScalarType.INT32 */
}, {
  no: 5,
  name: "iv",
  kind: "scalar",
  T: 12,
  opt: !0
}], {
  localName: "DataStream_Chunk"
}), ks = /* @__PURE__ */ v.makeMessageType("livekit.DataStream.Trailer", () => [{
  no: 1,
  name: "stream_id",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "reason",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 3,
  name: "attributes",
  kind: "map",
  K: 9,
  V: {
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
}], {
  localName: "DataStream_Trailer"
}), bu = /* @__PURE__ */ v.makeMessageType("livekit.SubscribedAudioCodec", () => [{
  no: 1,
  name: "codec",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "enabled",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}]), He = /* @__PURE__ */ v.makeEnum("livekit.SignalTarget", [{
  no: 0,
  name: "PUBLISHER"
}, {
  no: 1,
  name: "SUBSCRIBER"
}]), Dr = /* @__PURE__ */ v.makeEnum("livekit.StreamState", [{
  no: 0,
  name: "ACTIVE"
}, {
  no: 1,
  name: "PAUSED"
}]), yu = /* @__PURE__ */ v.makeEnum("livekit.CandidateProtocol", [{
  no: 0,
  name: "UDP"
}, {
  no: 1,
  name: "TCP"
}, {
  no: 2,
  name: "TLS"
}]), ku = /* @__PURE__ */ v.makeMessageType("livekit.SignalRequest", () => [{
  no: 1,
  name: "offer",
  kind: "message",
  T: Et,
  oneof: "message"
}, {
  no: 2,
  name: "answer",
  kind: "message",
  T: Et,
  oneof: "message"
}, {
  no: 3,
  name: "trickle",
  kind: "message",
  T: Ni,
  oneof: "message"
}, {
  no: 4,
  name: "add_track",
  kind: "message",
  T: Un,
  oneof: "message"
}, {
  no: 5,
  name: "mute",
  kind: "message",
  T: Ui,
  oneof: "message"
}, {
  no: 6,
  name: "subscription",
  kind: "message",
  T: Fi,
  oneof: "message"
}, {
  no: 7,
  name: "track_setting",
  kind: "message",
  T: pc,
  oneof: "message"
}, {
  no: 8,
  name: "leave",
  kind: "message",
  T: Bi,
  oneof: "message"
}, {
  no: 10,
  name: "update_layers",
  kind: "message",
  T: gc,
  oneof: "message"
}, {
  no: 11,
  name: "subscription_permission",
  kind: "message",
  T: yc,
  oneof: "message"
}, {
  no: 12,
  name: "sync_state",
  kind: "message",
  T: Is,
  oneof: "message"
}, {
  no: 13,
  name: "simulate",
  kind: "message",
  T: Ye,
  oneof: "message"
}, {
  no: 14,
  name: "ping",
  kind: "scalar",
  T: 3,
  oneof: "message"
}, {
  no: 15,
  name: "update_metadata",
  kind: "message",
  T: Ps,
  oneof: "message"
}, {
  no: 16,
  name: "ping_req",
  kind: "message",
  T: Sc,
  oneof: "message"
}, {
  no: 17,
  name: "update_audio_track",
  kind: "message",
  T: _s,
  oneof: "message"
}, {
  no: 18,
  name: "update_video_track",
  kind: "message",
  T: mc,
  oneof: "message"
}, {
  no: 19,
  name: "publish_data_track_request",
  kind: "message",
  T: Ts,
  oneof: "message"
}, {
  no: 20,
  name: "unpublish_data_track_request",
  kind: "message",
  T: Cs,
  oneof: "message"
}, {
  no: 21,
  name: "update_data_subscription",
  kind: "message",
  T: Es,
  oneof: "message"
}, {
  no: 22,
  name: "store_data_blob_request",
  kind: "message",
  T: Ru,
  oneof: "message"
}, {
  no: 23,
  name: "get_data_blob_request",
  kind: "message",
  T: Mu,
  oneof: "message"
}]), pa = /* @__PURE__ */ v.makeMessageType("livekit.SignalResponse", () => [{
  no: 1,
  name: "join",
  kind: "message",
  T: wu,
  oneof: "message"
}, {
  no: 2,
  name: "answer",
  kind: "message",
  T: Et,
  oneof: "message"
}, {
  no: 3,
  name: "offer",
  kind: "message",
  T: Et,
  oneof: "message"
}, {
  no: 4,
  name: "trickle",
  kind: "message",
  T: Ni,
  oneof: "message"
}, {
  no: 5,
  name: "update",
  kind: "message",
  T: Pu,
  oneof: "message"
}, {
  no: 6,
  name: "track_published",
  kind: "message",
  T: ws,
  oneof: "message"
}, {
  no: 8,
  name: "leave",
  kind: "message",
  T: Bi,
  oneof: "message"
}, {
  no: 9,
  name: "mute",
  kind: "message",
  T: Ui,
  oneof: "message"
}, {
  no: 10,
  name: "speakers_changed",
  kind: "message",
  T: Du,
  oneof: "message"
}, {
  no: 11,
  name: "room_update",
  kind: "message",
  T: Ou,
  oneof: "message"
}, {
  no: 12,
  name: "connection_quality",
  kind: "message",
  T: xu,
  oneof: "message"
}, {
  no: 13,
  name: "stream_state_update",
  kind: "message",
  T: Uu,
  oneof: "message"
}, {
  no: 14,
  name: "subscribed_quality_update",
  kind: "message",
  T: Bu,
  oneof: "message"
}, {
  no: 15,
  name: "subscription_permission_update",
  kind: "message",
  T: ju,
  oneof: "message"
}, {
  no: 16,
  name: "refresh_token",
  kind: "scalar",
  T: 9,
  oneof: "message"
}, {
  no: 17,
  name: "track_unpublished",
  kind: "message",
  T: _u,
  oneof: "message"
}, {
  no: 18,
  name: "pong",
  kind: "scalar",
  T: 3,
  oneof: "message"
}, {
  no: 19,
  name: "reconnect",
  kind: "message",
  T: Eu,
  oneof: "message"
}, {
  no: 20,
  name: "pong_resp",
  kind: "message",
  T: Wu,
  oneof: "message"
}, {
  no: 21,
  name: "subscription_response",
  kind: "message",
  T: Gu,
  oneof: "message"
}, {
  no: 22,
  name: "request_response",
  kind: "message",
  T: zu,
  oneof: "message"
}, {
  no: 23,
  name: "track_subscribed",
  kind: "message",
  T: Ju,
  oneof: "message"
}, {
  no: 24,
  name: "room_moved",
  kind: "message",
  T: Vu,
  oneof: "message"
}, {
  no: 25,
  name: "media_sections_requirement",
  kind: "message",
  T: $u,
  oneof: "message"
}, {
  no: 26,
  name: "subscribed_audio_codec_update",
  kind: "message",
  T: qu,
  oneof: "message"
}, {
  no: 27,
  name: "publish_data_track_response",
  kind: "message",
  T: Ss,
  oneof: "message"
}, {
  no: 28,
  name: "unpublish_data_track_response",
  kind: "message",
  T: Tu,
  oneof: "message"
}, {
  no: 29,
  name: "data_track_subscriber_handles",
  kind: "message",
  T: Su,
  oneof: "message"
}, {
  no: 30,
  name: "store_data_blob_response",
  kind: "message",
  T: Iu,
  oneof: "message"
}, {
  no: 31,
  name: "get_data_blob_response",
  kind: "message",
  T: Au,
  oneof: "message"
}]), Or = /* @__PURE__ */ v.makeMessageType("livekit.SimulcastCodec", () => [{
  no: 1,
  name: "codec",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "cid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 4,
  name: "layers",
  kind: "message",
  T: kt,
  repeated: !0
}, {
  no: 5,
  name: "video_layer_mode",
  kind: "enum",
  T: v.getEnumType(gs)
}]), Un = /* @__PURE__ */ v.makeMessageType("livekit.AddTrackRequest", () => [{
  no: 1,
  name: "cid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "name",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 3,
  name: "type",
  kind: "enum",
  T: v.getEnumType(We)
}, {
  no: 4,
  name: "width",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 5,
  name: "height",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 6,
  name: "muted",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}, {
  no: 7,
  name: "disable_dtx",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}, {
  no: 8,
  name: "source",
  kind: "enum",
  T: v.getEnumType(de)
}, {
  no: 9,
  name: "layers",
  kind: "message",
  T: kt,
  repeated: !0
}, {
  no: 10,
  name: "simulcast_codecs",
  kind: "message",
  T: Or,
  repeated: !0
}, {
  no: 11,
  name: "sid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 12,
  name: "stereo",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}, {
  no: 13,
  name: "disable_red",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}, {
  no: 14,
  name: "encryption",
  kind: "enum",
  T: v.getEnumType(G)
}, {
  no: 15,
  name: "stream",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 16,
  name: "backup_codec_policy",
  kind: "enum",
  T: v.getEnumType(Yo)
}, {
  no: 17,
  name: "audio_features",
  kind: "enum",
  T: v.getEnumType(ge),
  repeated: !0
}, {
  no: 18,
  name: "packet_trailer_features",
  kind: "enum",
  T: v.getEnumType(ln),
  repeated: !0
}]), Ts = /* @__PURE__ */ v.makeMessageType("livekit.PublishDataTrackRequest", () => [{
  no: 1,
  name: "pub_handle",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 2,
  name: "name",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 3,
  name: "encryption",
  kind: "enum",
  T: v.getEnumType(G)
}, {
  no: 4,
  name: "frame_encoding",
  kind: "message",
  T: $o,
  opt: !0
}, {
  no: 5,
  name: "schema",
  kind: "message",
  T: ps,
  opt: !0
}]), Ss = /* @__PURE__ */ v.makeMessageType("livekit.PublishDataTrackResponse", () => [{
  no: 1,
  name: "info",
  kind: "message",
  T: Oi
}]), Cs = /* @__PURE__ */ v.makeMessageType("livekit.UnpublishDataTrackRequest", () => [{
  no: 1,
  name: "pub_handle",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}]), Tu = /* @__PURE__ */ v.makeMessageType("livekit.UnpublishDataTrackResponse", () => [{
  no: 1,
  name: "info",
  kind: "message",
  T: Oi
}]), Su = /* @__PURE__ */ v.makeMessageType("livekit.DataTrackSubscriberHandles", () => [{
  no: 1,
  name: "sub_handles",
  kind: "map",
  K: 13,
  V: {
    kind: "message",
    T: Cu
  }
}]), Cu = /* @__PURE__ */ v.makeMessageType("livekit.DataTrackSubscriberHandles.PublishedDataTrack", () => [{
  no: 1,
  name: "publisher_identity",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "publisher_sid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 3,
  name: "track_sid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}], {
  localName: "DataTrackSubscriberHandles_PublishedDataTrack"
}), Ni = /* @__PURE__ */ v.makeMessageType("livekit.TrickleRequest", () => [{
  no: 1,
  name: "candidateInit",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "target",
  kind: "enum",
  T: v.getEnumType(He)
}, {
  no: 3,
  name: "final",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}]), Ui = /* @__PURE__ */ v.makeMessageType("livekit.MuteTrackRequest", () => [{
  no: 1,
  name: "sid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "muted",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}]), wu = /* @__PURE__ */ v.makeMessageType("livekit.JoinResponse", () => [{
  no: 1,
  name: "room",
  kind: "message",
  T: Di
}, {
  no: 2,
  name: "participant",
  kind: "message",
  T: Ft
}, {
  no: 3,
  name: "other_participants",
  kind: "message",
  T: Ft,
  repeated: !0
}, {
  no: 4,
  name: "server_version",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 5,
  name: "ice_servers",
  kind: "message",
  T: vc,
  repeated: !0
}, {
  no: 6,
  name: "subscriber_primary",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}, {
  no: 7,
  name: "alternative_url",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 8,
  name: "client_configuration",
  kind: "message",
  T: dc
}, {
  no: 9,
  name: "server_region",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 10,
  name: "ping_timeout",
  kind: "scalar",
  T: 5
  /* ScalarType.INT32 */
}, {
  no: 11,
  name: "ping_interval",
  kind: "scalar",
  T: 5
  /* ScalarType.INT32 */
}, {
  no: 12,
  name: "server_info",
  kind: "message",
  T: sc
}, {
  no: 13,
  name: "sif_trailer",
  kind: "scalar",
  T: 12
  /* ScalarType.BYTES */
}, {
  no: 14,
  name: "enabled_publish_codecs",
  kind: "message",
  T: bi,
  repeated: !0
}, {
  no: 15,
  name: "fast_publish",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}]), Eu = /* @__PURE__ */ v.makeMessageType("livekit.ReconnectResponse", () => [{
  no: 1,
  name: "ice_servers",
  kind: "message",
  T: vc,
  repeated: !0
}, {
  no: 2,
  name: "client_configuration",
  kind: "message",
  T: dc
}, {
  no: 3,
  name: "server_info",
  kind: "message",
  T: sc
}, {
  no: 4,
  name: "last_message_seq",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}]), ws = /* @__PURE__ */ v.makeMessageType("livekit.TrackPublishedResponse", () => [{
  no: 1,
  name: "cid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "track",
  kind: "message",
  T: zt
}]), _u = /* @__PURE__ */ v.makeMessageType("livekit.TrackUnpublishedResponse", () => [{
  no: 1,
  name: "track_sid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}]), Et = /* @__PURE__ */ v.makeMessageType("livekit.SessionDescription", () => [{
  no: 1,
  name: "type",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "sdp",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 3,
  name: "id",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 4,
  name: "mid_to_track_id",
  kind: "map",
  K: 9,
  V: {
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
}]), Pu = /* @__PURE__ */ v.makeMessageType("livekit.ParticipantUpdate", () => [{
  no: 1,
  name: "participants",
  kind: "message",
  T: Ft,
  repeated: !0
}]), Fi = /* @__PURE__ */ v.makeMessageType("livekit.UpdateSubscription", () => [{
  no: 1,
  name: "track_sids",
  kind: "scalar",
  T: 9,
  repeated: !0
}, {
  no: 2,
  name: "subscribe",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}, {
  no: 3,
  name: "participant_tracks",
  kind: "message",
  T: rc,
  repeated: !0
}]), Es = /* @__PURE__ */ v.makeMessageType("livekit.UpdateDataSubscription", () => [{
  no: 1,
  name: "updates",
  kind: "message",
  T: fc,
  repeated: !0
}]), fc = /* @__PURE__ */ v.makeMessageType("livekit.UpdateDataSubscription.Update", () => [{
  no: 1,
  name: "track_sid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "subscribe",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}, {
  no: 3,
  name: "options",
  kind: "message",
  T: fu
}], {
  localName: "UpdateDataSubscription_Update"
}), Ru = /* @__PURE__ */ v.makeMessageType("livekit.StoreDataBlobRequest", () => [{
  no: 1,
  name: "request_id",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 2,
  name: "blob",
  kind: "message",
  T: Xo
}]), Iu = /* @__PURE__ */ v.makeMessageType("livekit.StoreDataBlobResponse", () => [{
  no: 1,
  name: "request_id",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 2,
  name: "key",
  kind: "message",
  T: ms
}]), Mu = /* @__PURE__ */ v.makeMessageType("livekit.GetDataBlobRequest", () => [{
  no: 1,
  name: "request_id",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 2,
  name: "participant_identity",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 3,
  name: "key",
  kind: "message",
  T: ms
}]), Au = /* @__PURE__ */ v.makeMessageType("livekit.GetDataBlobResponse", () => [{
  no: 1,
  name: "request_id",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 2,
  name: "blob",
  kind: "message",
  T: Xo
}]), pc = /* @__PURE__ */ v.makeMessageType("livekit.UpdateTrackSettings", () => [{
  no: 1,
  name: "track_sids",
  kind: "scalar",
  T: 9,
  repeated: !0
}, {
  no: 3,
  name: "disabled",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}, {
  no: 4,
  name: "quality",
  kind: "enum",
  T: v.getEnumType(fs)
}, {
  no: 5,
  name: "width",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 6,
  name: "height",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 7,
  name: "fps",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 8,
  name: "priority",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}]), _s = /* @__PURE__ */ v.makeMessageType("livekit.UpdateLocalAudioTrack", () => [{
  no: 1,
  name: "track_sid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "features",
  kind: "enum",
  T: v.getEnumType(ge),
  repeated: !0
}]), mc = /* @__PURE__ */ v.makeMessageType("livekit.UpdateLocalVideoTrack", () => [{
  no: 1,
  name: "track_sid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "width",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 3,
  name: "height",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}]), Bi = /* @__PURE__ */ v.makeMessageType("livekit.LeaveRequest", () => [{
  no: 1,
  name: "can_reconnect",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}, {
  no: 2,
  name: "reason",
  kind: "enum",
  T: v.getEnumType(De)
}, {
  no: 3,
  name: "action",
  kind: "enum",
  T: v.getEnumType(Yt)
}, {
  no: 4,
  name: "regions",
  kind: "message",
  T: Hu
}]), Yt = /* @__PURE__ */ v.makeEnum("livekit.LeaveRequest.Action", [{
  no: 0,
  name: "DISCONNECT"
}, {
  no: 1,
  name: "RESUME"
}, {
  no: 2,
  name: "RECONNECT"
}]), gc = /* @__PURE__ */ v.makeMessageType("livekit.UpdateVideoLayers", () => [{
  no: 1,
  name: "track_sid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "layers",
  kind: "message",
  T: kt,
  repeated: !0
}]), Ps = /* @__PURE__ */ v.makeMessageType("livekit.UpdateParticipantMetadata", () => [{
  no: 1,
  name: "metadata",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "name",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 3,
  name: "attributes",
  kind: "map",
  K: 9,
  V: {
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
}, {
  no: 4,
  name: "request_id",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}]), vc = /* @__PURE__ */ v.makeMessageType("livekit.ICEServer", () => [{
  no: 1,
  name: "urls",
  kind: "scalar",
  T: 9,
  repeated: !0
}, {
  no: 2,
  name: "username",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 3,
  name: "credential",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}]), Du = /* @__PURE__ */ v.makeMessageType("livekit.SpeakersChanged", () => [{
  no: 1,
  name: "speakers",
  kind: "message",
  T: tc,
  repeated: !0
}]), Ou = /* @__PURE__ */ v.makeMessageType("livekit.RoomUpdate", () => [{
  no: 1,
  name: "room",
  kind: "message",
  T: Di
}]), Lu = /* @__PURE__ */ v.makeMessageType("livekit.ConnectionQualityInfo", () => [{
  no: 1,
  name: "participant_sid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "quality",
  kind: "enum",
  T: v.getEnumType(Gt)
}, {
  no: 3,
  name: "score",
  kind: "scalar",
  T: 2
  /* ScalarType.FLOAT */
}]), xu = /* @__PURE__ */ v.makeMessageType("livekit.ConnectionQualityUpdate", () => [{
  no: 1,
  name: "updates",
  kind: "message",
  T: Lu,
  repeated: !0
}]), Nu = /* @__PURE__ */ v.makeMessageType("livekit.StreamStateInfo", () => [{
  no: 1,
  name: "participant_sid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "track_sid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 3,
  name: "state",
  kind: "enum",
  T: v.getEnumType(Dr)
}]), Uu = /* @__PURE__ */ v.makeMessageType("livekit.StreamStateUpdate", () => [{
  no: 1,
  name: "stream_states",
  kind: "message",
  T: Nu,
  repeated: !0
}]), Rs = /* @__PURE__ */ v.makeMessageType("livekit.SubscribedQuality", () => [{
  no: 1,
  name: "quality",
  kind: "enum",
  T: v.getEnumType(fs)
}, {
  no: 2,
  name: "enabled",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}]), Fu = /* @__PURE__ */ v.makeMessageType("livekit.SubscribedCodec", () => [{
  no: 1,
  name: "codec",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "qualities",
  kind: "message",
  T: Rs,
  repeated: !0
}]), Bu = /* @__PURE__ */ v.makeMessageType("livekit.SubscribedQualityUpdate", () => [{
  no: 1,
  name: "track_sid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "subscribed_qualities",
  kind: "message",
  T: Rs,
  repeated: !0
}, {
  no: 3,
  name: "subscribed_codecs",
  kind: "message",
  T: Fu,
  repeated: !0
}]), qu = /* @__PURE__ */ v.makeMessageType("livekit.SubscribedAudioCodecUpdate", () => [{
  no: 1,
  name: "track_sid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "subscribed_audio_codecs",
  kind: "message",
  T: bu,
  repeated: !0
}]), bc = /* @__PURE__ */ v.makeMessageType("livekit.TrackPermission", () => [{
  no: 1,
  name: "participant_sid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "all_tracks",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}, {
  no: 3,
  name: "track_sids",
  kind: "scalar",
  T: 9,
  repeated: !0
}, {
  no: 4,
  name: "participant_identity",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}]), yc = /* @__PURE__ */ v.makeMessageType("livekit.SubscriptionPermission", () => [{
  no: 1,
  name: "all_participants",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}, {
  no: 2,
  name: "track_permissions",
  kind: "message",
  T: bc,
  repeated: !0
}]), ju = /* @__PURE__ */ v.makeMessageType("livekit.SubscriptionPermissionUpdate", () => [{
  no: 1,
  name: "participant_sid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "track_sid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 3,
  name: "allowed",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}]), Vu = /* @__PURE__ */ v.makeMessageType("livekit.RoomMovedResponse", () => [{
  no: 1,
  name: "room",
  kind: "message",
  T: Di
}, {
  no: 2,
  name: "token",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 3,
  name: "participant",
  kind: "message",
  T: Ft
}, {
  no: 4,
  name: "other_participants",
  kind: "message",
  T: Ft,
  repeated: !0
}]), Is = /* @__PURE__ */ v.makeMessageType("livekit.SyncState", () => [{
  no: 1,
  name: "answer",
  kind: "message",
  T: Et
}, {
  no: 2,
  name: "subscription",
  kind: "message",
  T: Fi
}, {
  no: 3,
  name: "publish_tracks",
  kind: "message",
  T: ws,
  repeated: !0
}, {
  no: 4,
  name: "data_channels",
  kind: "message",
  T: Tc,
  repeated: !0
}, {
  no: 5,
  name: "offer",
  kind: "message",
  T: Et
}, {
  no: 6,
  name: "track_sids_disabled",
  kind: "scalar",
  T: 9,
  repeated: !0
}, {
  no: 7,
  name: "datachannel_receive_states",
  kind: "message",
  T: kc,
  repeated: !0
}, {
  no: 8,
  name: "publish_data_tracks",
  kind: "message",
  T: Ss,
  repeated: !0
}, {
  no: 9,
  name: "data_subscription",
  kind: "message",
  T: Es
}]), kc = /* @__PURE__ */ v.makeMessageType("livekit.DataChannelReceiveState", () => [{
  no: 1,
  name: "publisher_sid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "last_seq",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}]), Tc = /* @__PURE__ */ v.makeMessageType("livekit.DataChannelInfo", () => [{
  no: 1,
  name: "label",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "id",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 3,
  name: "target",
  kind: "enum",
  T: v.getEnumType(He)
}]), Ye = /* @__PURE__ */ v.makeMessageType("livekit.SimulateScenario", () => [{
  no: 1,
  name: "speaker_update",
  kind: "scalar",
  T: 5,
  oneof: "scenario"
}, {
  no: 2,
  name: "node_failure",
  kind: "scalar",
  T: 8,
  oneof: "scenario"
}, {
  no: 3,
  name: "migration",
  kind: "scalar",
  T: 8,
  oneof: "scenario"
}, {
  no: 4,
  name: "server_leave",
  kind: "scalar",
  T: 8,
  oneof: "scenario"
}, {
  no: 5,
  name: "switch_candidate_protocol",
  kind: "enum",
  T: v.getEnumType(yu),
  oneof: "scenario"
}, {
  no: 6,
  name: "subscriber_bandwidth",
  kind: "scalar",
  T: 3,
  oneof: "scenario"
}, {
  no: 7,
  name: "disconnect_signal_on_resume",
  kind: "scalar",
  T: 8,
  oneof: "scenario"
}, {
  no: 8,
  name: "disconnect_signal_on_resume_no_messages",
  kind: "scalar",
  T: 8,
  oneof: "scenario"
}, {
  no: 9,
  name: "leave_request_full_reconnect",
  kind: "scalar",
  T: 8,
  oneof: "scenario"
}]), Sc = /* @__PURE__ */ v.makeMessageType("livekit.Ping", () => [{
  no: 1,
  name: "timestamp",
  kind: "scalar",
  T: 3
  /* ScalarType.INT64 */
}, {
  no: 2,
  name: "rtt",
  kind: "scalar",
  T: 3
  /* ScalarType.INT64 */
}]), Wu = /* @__PURE__ */ v.makeMessageType("livekit.Pong", () => [{
  no: 1,
  name: "last_ping_timestamp",
  kind: "scalar",
  T: 3
  /* ScalarType.INT64 */
}, {
  no: 2,
  name: "timestamp",
  kind: "scalar",
  T: 3
  /* ScalarType.INT64 */
}]), Hu = /* @__PURE__ */ v.makeMessageType("livekit.RegionSettings", () => [{
  no: 1,
  name: "regions",
  kind: "message",
  T: Ku,
  repeated: !0
}]), Ku = /* @__PURE__ */ v.makeMessageType("livekit.RegionInfo", () => [{
  no: 1,
  name: "region",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "url",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 3,
  name: "distance",
  kind: "scalar",
  T: 3
  /* ScalarType.INT64 */
}]), Gu = /* @__PURE__ */ v.makeMessageType("livekit.SubscriptionResponse", () => [{
  no: 1,
  name: "track_sid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 2,
  name: "err",
  kind: "enum",
  T: v.getEnumType(au)
}]), zu = /* @__PURE__ */ v.makeMessageType("livekit.RequestResponse", () => [{
  no: 1,
  name: "request_id",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 2,
  name: "reason",
  kind: "enum",
  T: v.getEnumType(Mt)
}, {
  no: 3,
  name: "message",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 4,
  name: "trickle",
  kind: "message",
  T: Ni,
  oneof: "request"
}, {
  no: 5,
  name: "add_track",
  kind: "message",
  T: Un,
  oneof: "request"
}, {
  no: 6,
  name: "mute",
  kind: "message",
  T: Ui,
  oneof: "request"
}, {
  no: 7,
  name: "update_metadata",
  kind: "message",
  T: Ps,
  oneof: "request"
}, {
  no: 8,
  name: "update_audio_track",
  kind: "message",
  T: _s,
  oneof: "request"
}, {
  no: 9,
  name: "update_video_track",
  kind: "message",
  T: mc,
  oneof: "request"
}, {
  no: 10,
  name: "publish_data_track",
  kind: "message",
  T: Ts,
  oneof: "request"
}, {
  no: 11,
  name: "unpublish_data_track",
  kind: "message",
  T: Cs,
  oneof: "request"
}]), Mt = /* @__PURE__ */ v.makeEnum("livekit.RequestResponse.Reason", [{
  no: 0,
  name: "OK"
}, {
  no: 1,
  name: "NOT_FOUND"
}, {
  no: 2,
  name: "NOT_ALLOWED"
}, {
  no: 3,
  name: "LIMIT_EXCEEDED"
}, {
  no: 4,
  name: "QUEUED"
}, {
  no: 5,
  name: "UNSUPPORTED_TYPE"
}, {
  no: 6,
  name: "UNCLASSIFIED_ERROR"
}, {
  no: 7,
  name: "INVALID_HANDLE"
}, {
  no: 8,
  name: "INVALID_NAME"
}, {
  no: 9,
  name: "DUPLICATE_HANDLE"
}, {
  no: 10,
  name: "DUPLICATE_NAME"
}, {
  no: 11,
  name: "INVALID_REQUEST"
}]), Ju = /* @__PURE__ */ v.makeMessageType("livekit.TrackSubscribed", () => [{
  no: 1,
  name: "track_sid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}]), Cc = /* @__PURE__ */ v.makeMessageType("livekit.ConnectionSettings", () => [{
  no: 1,
  name: "auto_subscribe",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}, {
  no: 2,
  name: "adaptive_stream",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}, {
  no: 3,
  name: "subscriber_allow_pause",
  kind: "scalar",
  T: 8,
  opt: !0
}, {
  no: 4,
  name: "disable_ice_lite",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}, {
  no: 5,
  name: "auto_subscribe_data_track",
  kind: "scalar",
  T: 8,
  opt: !0
}]), Qu = /* @__PURE__ */ v.makeMessageType("livekit.JoinRequest", () => [{
  no: 1,
  name: "client_info",
  kind: "message",
  T: oc
}, {
  no: 2,
  name: "connection_settings",
  kind: "message",
  T: Cc
}, {
  no: 3,
  name: "metadata",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 4,
  name: "participant_attributes",
  kind: "map",
  K: 9,
  V: {
    kind: "scalar",
    T: 9
    /* ScalarType.STRING */
  }
}, {
  no: 5,
  name: "add_track_requests",
  kind: "message",
  T: Un,
  repeated: !0
}, {
  no: 6,
  name: "publisher_offer",
  kind: "message",
  T: Et
}, {
  no: 7,
  name: "reconnect",
  kind: "scalar",
  T: 8
  /* ScalarType.BOOL */
}, {
  no: 8,
  name: "reconnect_reason",
  kind: "enum",
  T: v.getEnumType(rt)
}, {
  no: 9,
  name: "participant_sid",
  kind: "scalar",
  T: 9
  /* ScalarType.STRING */
}, {
  no: 10,
  name: "sync_state",
  kind: "message",
  T: Is
}]), Yu = /* @__PURE__ */ v.makeMessageType("livekit.WrappedJoinRequest", () => [{
  no: 1,
  name: "compression",
  kind: "enum",
  T: v.getEnumType(Lr)
}, {
  no: 2,
  name: "join_request",
  kind: "scalar",
  T: 12
  /* ScalarType.BYTES */
}]), Lr = /* @__PURE__ */ v.makeEnum("livekit.WrappedJoinRequest.Compression", [{
  no: 0,
  name: "NONE"
}, {
  no: 1,
  name: "GZIP"
}]), $u = /* @__PURE__ */ v.makeMessageType("livekit.MediaSectionsRequirement", () => [{
  no: 1,
  name: "num_audios",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}, {
  no: 2,
  name: "num_videos",
  kind: "scalar",
  T: 13
  /* ScalarType.UINT32 */
}]);
function Xu(i) {
  return i && i.__esModule && Object.prototype.hasOwnProperty.call(i, "default") ? i.default : i;
}
var oi = { exports: {} }, Zu = oi.exports, ma;
function eh() {
  return ma || (ma = 1, (function(i) {
    (function(e, t) {
      i.exports ? i.exports = t() : e.log = t();
    })(Zu, function() {
      var e = function() {
      }, t = "undefined", n = typeof window !== t && typeof window.navigator !== t && /Trident\/|MSIE /.test(window.navigator.userAgent), r = ["trace", "debug", "info", "warn", "error"], s = {}, a = null;
      function o(m, y) {
        var k = m[y];
        if (typeof k.bind == "function")
          return k.bind(m);
        try {
          return Function.prototype.bind.call(k, m);
        } catch {
          return function() {
            return Function.prototype.apply.apply(k, [m, arguments]);
          };
        }
      }
      function c() {
        console.log && (console.log.apply ? console.log.apply(console, arguments) : Function.prototype.apply.apply(console.log, [console, arguments])), console.trace && console.trace();
      }
      function d(m) {
        return m === "debug" && (m = "log"), typeof console === t ? !1 : m === "trace" && n ? c : console[m] !== void 0 ? o(console, m) : console.log !== void 0 ? o(console, "log") : e;
      }
      function l() {
        for (var m = this.getLevel(), y = 0; y < r.length; y++) {
          var k = r[y];
          this[k] = y < m ? e : this.methodFactory(k, m, this.name);
        }
        if (this.log = this.debug, typeof console === t && m < this.levels.SILENT)
          return "No console available for logging";
      }
      function u(m) {
        return function() {
          typeof console !== t && (l.call(this), this[m].apply(this, arguments));
        };
      }
      function h(m, y, k) {
        return d(m) || u.apply(this, arguments);
      }
      function f(m, y) {
        var k = this, S, R, b, T = "loglevel";
        typeof m == "string" ? T += ":" + m : typeof m == "symbol" && (T = void 0);
        function C(O) {
          var B = (r[O] || "silent").toUpperCase();
          if (!(typeof window === t || !T)) {
            try {
              window.localStorage[T] = B;
              return;
            } catch {
            }
            try {
              window.document.cookie = encodeURIComponent(T) + "=" + B + ";";
            } catch {
            }
          }
        }
        function M() {
          var O;
          if (!(typeof window === t || !T)) {
            try {
              O = window.localStorage[T];
            } catch {
            }
            if (typeof O === t)
              try {
                var B = window.document.cookie, q = encodeURIComponent(T), le = B.indexOf(q + "=");
                le !== -1 && (O = /^([^;]+)/.exec(B.slice(le + q.length + 1))[1]);
              } catch {
              }
            return k.levels[O] === void 0 && (O = void 0), O;
          }
        }
        function D() {
          if (!(typeof window === t || !T)) {
            try {
              window.localStorage.removeItem(T);
            } catch {
            }
            try {
              window.document.cookie = encodeURIComponent(T) + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC";
            } catch {
            }
          }
        }
        function F(O) {
          var B = O;
          if (typeof B == "string" && k.levels[B.toUpperCase()] !== void 0 && (B = k.levels[B.toUpperCase()]), typeof B == "number" && B >= 0 && B <= k.levels.SILENT)
            return B;
          throw new TypeError("log.setLevel() called with invalid level: " + O);
        }
        k.name = m, k.levels = {
          TRACE: 0,
          DEBUG: 1,
          INFO: 2,
          WARN: 3,
          ERROR: 4,
          SILENT: 5
        }, k.methodFactory = y || h, k.getLevel = function() {
          return b ?? R ?? S;
        }, k.setLevel = function(O, B) {
          return b = F(O), B !== !1 && C(b), l.call(k);
        }, k.setDefaultLevel = function(O) {
          R = F(O), M() || k.setLevel(O, !1);
        }, k.resetLevel = function() {
          b = null, D(), l.call(k);
        }, k.enableAll = function(O) {
          k.setLevel(k.levels.TRACE, O);
        }, k.disableAll = function(O) {
          k.setLevel(k.levels.SILENT, O);
        }, k.rebuild = function() {
          if (a !== k && (S = F(a.getLevel())), l.call(k), a === k)
            for (var O in s)
              s[O].rebuild();
        }, S = F(a ? a.getLevel() : "WARN");
        var U = M();
        U != null && (b = F(U)), l.call(k);
      }
      a = new f(), a.getLogger = function(y) {
        if (typeof y != "symbol" && typeof y != "string" || y === "")
          throw new TypeError("You must supply a name when creating a logger.");
        var k = s[y];
        return k || (k = s[y] = new f(y, a.methodFactory)), k;
      };
      var g = typeof window !== t ? window.log : void 0;
      return a.noConflict = function() {
        return typeof window !== t && window.log === a && (window.log = g), a;
      }, a.getLoggers = function() {
        return s;
      }, a.default = a, a;
    });
  })(oi)), oi.exports;
}
var qi = eh(), xr;
(function(i) {
  i[i.trace = 0] = "trace", i[i.debug = 1] = "debug", i[i.info = 2] = "info", i[i.warn = 3] = "warn", i[i.error = 4] = "error", i[i.silent = 5] = "silent";
})(xr || (xr = {}));
var ne;
(function(i) {
  i.Default = "livekit", i.Room = "livekit-room", i.TokenSource = "livekit-token-source", i.Participant = "livekit-participant", i.Track = "livekit-track", i.Publication = "livekit-track-publication", i.Engine = "livekit-engine", i.Signal = "livekit-signal", i.PCManager = "livekit-pc-manager", i.PCTransport = "livekit-pc-transport", i.E2EE = "lk-e2ee", i.DataTracks = "livekit-data-tracks", i.Region = "livekit-region", i.ICE = "livekit-ice", i.Stats = "livekit-stats";
})(ne || (ne = {}));
let V = qi.getLogger(ne.Default);
Object.values(ne).map((i) => qi.getLogger(i));
V.setDefaultLevel(xr.info);
function me(i, e) {
  const t = qi.getLogger(i);
  return t.setDefaultLevel(V.getLevel()), e ? th(t, e) : t;
}
function th(i, e) {
  const t = (r) => (s, a) => {
    const o = e(), c = o || a ? Object.assign(Object.assign({}, o), a) : void 0;
    i[r](s, c);
  }, n = Object.create(i);
  return n.trace = t("trace"), n.debug = t("debug"), n.info = t("info"), n.warn = t("warn"), n.error = t("error"), n;
}
const un = qi.getLogger(ne.E2EE), Nr = /* @__PURE__ */ new Set(), nh = un.setLevel.bind(un);
un.setLevel = (i, e) => {
  nh(i, e);
  const t = un.getLevel();
  Nr.forEach((n) => n(t));
};
function ga(i) {
  return Nr.add(i), () => {
    Nr.delete(i);
  };
}
const yn = 7e3, ih = 500, rh = [0, 300, 4 * 300, 9 * 300, 16 * 300, yn, yn, yn, yn, yn];
class sh {
  constructor(e) {
    this._retryDelays = e !== void 0 ? [...e] : rh;
  }
  nextRetryDelayInMs(e) {
    if (e.retryCount >= this._retryDelays.length) return null;
    const t = this._retryDelays[e.retryCount];
    return e.retryCount === 0 && t === 0 ? Math.random() * ih : Math.round(t * (0.5 + Math.random()));
  }
}
function ah(i, e) {
  var t = {};
  for (var n in i) Object.prototype.hasOwnProperty.call(i, n) && e.indexOf(n) < 0 && (t[n] = i[n]);
  if (i != null && typeof Object.getOwnPropertySymbols == "function")
    for (var r = 0, n = Object.getOwnPropertySymbols(i); r < n.length; r++)
      e.indexOf(n[r]) < 0 && Object.prototype.propertyIsEnumerable.call(i, n[r]) && (t[n[r]] = i[n[r]]);
  return t;
}
function p(i, e, t, n) {
  function r(s) {
    return s instanceof t ? s : new t(function(a) {
      a(s);
    });
  }
  return new (t || (t = Promise))(function(s, a) {
    function o(l) {
      try {
        d(n.next(l));
      } catch (u) {
        a(u);
      }
    }
    function c(l) {
      try {
        d(n.throw(l));
      } catch (u) {
        a(u);
      }
    }
    function d(l) {
      l.done ? s(l.value) : r(l.value).then(o, c);
    }
    d((n = n.apply(i, e || [])).next());
  });
}
function va(i) {
  var e = typeof Symbol == "function" && Symbol.iterator, t = e && i[e], n = 0;
  if (t) return t.call(i);
  if (i && typeof i.length == "number") return {
    next: function() {
      return i && n >= i.length && (i = void 0), { value: i && i[n++], done: !i };
    }
  };
  throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}
function ht(i) {
  return this instanceof ht ? (this.v = i, this) : new ht(i);
}
function wc(i, e, t) {
  if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
  var n = t.apply(i, e || []), r, s = [];
  return r = Object.create((typeof AsyncIterator == "function" ? AsyncIterator : Object).prototype), o("next"), o("throw"), o("return", a), r[Symbol.asyncIterator] = function() {
    return this;
  }, r;
  function a(f) {
    return function(g) {
      return Promise.resolve(g).then(f, u);
    };
  }
  function o(f, g) {
    n[f] && (r[f] = function(m) {
      return new Promise(function(y, k) {
        s.push([f, m, y, k]) > 1 || c(f, m);
      });
    }, g && (r[f] = g(r[f])));
  }
  function c(f, g) {
    try {
      d(n[f](g));
    } catch (m) {
      h(s[0][3], m);
    }
  }
  function d(f) {
    f.value instanceof ht ? Promise.resolve(f.value.v).then(l, u) : h(s[0][2], f);
  }
  function l(f) {
    c("next", f);
  }
  function u(f) {
    c("throw", f);
  }
  function h(f, g) {
    f(g), s.shift(), s.length && c(s[0][0], s[0][1]);
  }
}
function oh(i) {
  var e, t;
  return e = {}, n("next"), n("throw", function(r) {
    throw r;
  }), n("return"), e[Symbol.iterator] = function() {
    return this;
  }, e;
  function n(r, s) {
    e[r] = i[r] ? function(a) {
      return (t = !t) ? { value: ht(i[r](a)), done: !1 } : s ? s(a) : a;
    } : s;
  }
}
function Ne(i) {
  if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
  var e = i[Symbol.asyncIterator], t;
  return e ? e.call(i) : (i = typeof va == "function" ? va(i) : i[Symbol.iterator](), t = {}, n("next"), n("throw"), n("return"), t[Symbol.asyncIterator] = function() {
    return this;
  }, t);
  function n(s) {
    t[s] = i[s] && function(a) {
      return new Promise(function(o, c) {
        a = i[s](a), r(o, c, a.done, a.value);
      });
    };
  }
  function r(s, a, o, c) {
    Promise.resolve(c).then(function(d) {
      s({ value: d, done: o });
    }, a);
  }
}
var Jn = { exports: {} }, ba;
function ch() {
  if (ba) return Jn.exports;
  ba = 1;
  var i = typeof Reflect == "object" ? Reflect : null, e = i && typeof i.apply == "function" ? i.apply : function(T, C, M) {
    return Function.prototype.apply.call(T, C, M);
  }, t;
  i && typeof i.ownKeys == "function" ? t = i.ownKeys : Object.getOwnPropertySymbols ? t = function(T) {
    return Object.getOwnPropertyNames(T).concat(Object.getOwnPropertySymbols(T));
  } : t = function(T) {
    return Object.getOwnPropertyNames(T);
  };
  function n(b) {
    console && console.warn && console.warn(b);
  }
  var r = Number.isNaN || function(T) {
    return T !== T;
  };
  function s() {
    s.init.call(this);
  }
  Jn.exports = s, Jn.exports.once = k, s.EventEmitter = s, s.prototype._events = void 0, s.prototype._eventsCount = 0, s.prototype._maxListeners = void 0;
  var a = 10;
  function o(b) {
    if (typeof b != "function")
      throw new TypeError('The "listener" argument must be of type Function. Received type ' + typeof b);
  }
  Object.defineProperty(s, "defaultMaxListeners", {
    enumerable: !0,
    get: function() {
      return a;
    },
    set: function(b) {
      if (typeof b != "number" || b < 0 || r(b))
        throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' + b + ".");
      a = b;
    }
  }), s.init = function() {
    (this._events === void 0 || this._events === Object.getPrototypeOf(this)._events) && (this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0), this._maxListeners = this._maxListeners || void 0;
  }, s.prototype.setMaxListeners = function(T) {
    if (typeof T != "number" || T < 0 || r(T))
      throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received ' + T + ".");
    return this._maxListeners = T, this;
  };
  function c(b) {
    return b._maxListeners === void 0 ? s.defaultMaxListeners : b._maxListeners;
  }
  s.prototype.getMaxListeners = function() {
    return c(this);
  }, s.prototype.emit = function(T) {
    for (var C = [], M = 1; M < arguments.length; M++) C.push(arguments[M]);
    var D = T === "error", F = this._events;
    if (F !== void 0) D = D && F.error === void 0;
    else if (!D) return !1;
    if (D) {
      var U;
      if (C.length > 0 && (U = C[0]), U instanceof Error)
        throw U;
      var O = new Error("Unhandled error." + (U ? " (" + U.message + ")" : ""));
      throw O.context = U, O;
    }
    var B = F[T];
    if (B === void 0) return !1;
    if (typeof B == "function")
      e(B, this, C);
    else
      for (var q = B.length, le = g(B, q), M = 0; M < q; ++M) e(le[M], this, C);
    return !0;
  };
  function d(b, T, C, M) {
    var D, F, U;
    if (o(C), F = b._events, F === void 0 ? (F = b._events = /* @__PURE__ */ Object.create(null), b._eventsCount = 0) : (F.newListener !== void 0 && (b.emit("newListener", T, C.listener ? C.listener : C), F = b._events), U = F[T]), U === void 0)
      U = F[T] = C, ++b._eventsCount;
    else if (typeof U == "function" ? U = F[T] = M ? [C, U] : [U, C] : M ? U.unshift(C) : U.push(C), D = c(b), D > 0 && U.length > D && !U.warned) {
      U.warned = !0;
      var O = new Error("Possible EventEmitter memory leak detected. " + U.length + " " + String(T) + " listeners added. Use emitter.setMaxListeners() to increase limit");
      O.name = "MaxListenersExceededWarning", O.emitter = b, O.type = T, O.count = U.length, n(O);
    }
    return b;
  }
  s.prototype.addListener = function(T, C) {
    return d(this, T, C, !1);
  }, s.prototype.on = s.prototype.addListener, s.prototype.prependListener = function(T, C) {
    return d(this, T, C, !0);
  };
  function l() {
    if (!this.fired)
      return this.target.removeListener(this.type, this.wrapFn), this.fired = !0, arguments.length === 0 ? this.listener.call(this.target) : this.listener.apply(this.target, arguments);
  }
  function u(b, T, C) {
    var M = {
      fired: !1,
      wrapFn: void 0,
      target: b,
      type: T,
      listener: C
    }, D = l.bind(M);
    return D.listener = C, M.wrapFn = D, D;
  }
  s.prototype.once = function(T, C) {
    return o(C), this.on(T, u(this, T, C)), this;
  }, s.prototype.prependOnceListener = function(T, C) {
    return o(C), this.prependListener(T, u(this, T, C)), this;
  }, s.prototype.removeListener = function(T, C) {
    var M, D, F, U, O;
    if (o(C), D = this._events, D === void 0) return this;
    if (M = D[T], M === void 0) return this;
    if (M === C || M.listener === C)
      --this._eventsCount === 0 ? this._events = /* @__PURE__ */ Object.create(null) : (delete D[T], D.removeListener && this.emit("removeListener", T, M.listener || C));
    else if (typeof M != "function") {
      for (F = -1, U = M.length - 1; U >= 0; U--)
        if (M[U] === C || M[U].listener === C) {
          O = M[U].listener, F = U;
          break;
        }
      if (F < 0) return this;
      F === 0 ? M.shift() : m(M, F), M.length === 1 && (D[T] = M[0]), D.removeListener !== void 0 && this.emit("removeListener", T, O || C);
    }
    return this;
  }, s.prototype.off = s.prototype.removeListener, s.prototype.removeAllListeners = function(T) {
    var C, M, D;
    if (M = this._events, M === void 0) return this;
    if (M.removeListener === void 0)
      return arguments.length === 0 ? (this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0) : M[T] !== void 0 && (--this._eventsCount === 0 ? this._events = /* @__PURE__ */ Object.create(null) : delete M[T]), this;
    if (arguments.length === 0) {
      var F = Object.keys(M), U;
      for (D = 0; D < F.length; ++D)
        U = F[D], U !== "removeListener" && this.removeAllListeners(U);
      return this.removeAllListeners("removeListener"), this._events = /* @__PURE__ */ Object.create(null), this._eventsCount = 0, this;
    }
    if (C = M[T], typeof C == "function")
      this.removeListener(T, C);
    else if (C !== void 0)
      for (D = C.length - 1; D >= 0; D--)
        this.removeListener(T, C[D]);
    return this;
  };
  function h(b, T, C) {
    var M = b._events;
    if (M === void 0) return [];
    var D = M[T];
    return D === void 0 ? [] : typeof D == "function" ? C ? [D.listener || D] : [D] : C ? y(D) : g(D, D.length);
  }
  s.prototype.listeners = function(T) {
    return h(this, T, !0);
  }, s.prototype.rawListeners = function(T) {
    return h(this, T, !1);
  }, s.listenerCount = function(b, T) {
    return typeof b.listenerCount == "function" ? b.listenerCount(T) : f.call(b, T);
  }, s.prototype.listenerCount = f;
  function f(b) {
    var T = this._events;
    if (T !== void 0) {
      var C = T[b];
      if (typeof C == "function")
        return 1;
      if (C !== void 0)
        return C.length;
    }
    return 0;
  }
  s.prototype.eventNames = function() {
    return this._eventsCount > 0 ? t(this._events) : [];
  };
  function g(b, T) {
    for (var C = new Array(T), M = 0; M < T; ++M) C[M] = b[M];
    return C;
  }
  function m(b, T) {
    for (; T + 1 < b.length; T++) b[T] = b[T + 1];
    b.pop();
  }
  function y(b) {
    for (var T = new Array(b.length), C = 0; C < T.length; ++C)
      T[C] = b[C].listener || b[C];
    return T;
  }
  function k(b, T) {
    return new Promise(function(C, M) {
      function D(U) {
        b.removeListener(T, F), M(U);
      }
      function F() {
        typeof b.removeListener == "function" && b.removeListener("error", D), C([].slice.call(arguments));
      }
      R(b, T, F, {
        once: !0
      }), T !== "error" && S(b, D, {
        once: !0
      });
    });
  }
  function S(b, T, C) {
    typeof b.on == "function" && R(b, "error", T, C);
  }
  function R(b, T, C, M) {
    if (typeof b.on == "function")
      M.once ? b.once(T, C) : b.on(T, C);
    else if (typeof b.addEventListener == "function")
      b.addEventListener(T, function D(F) {
        M.once && b.removeEventListener(T, D), C(F);
      });
    else
      throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type ' + typeof b);
  }
  return Jn.exports;
}
var Me = ch();
let Ec = !0, _c = !0;
function wn(i, e, t) {
  const n = i.match(e);
  return n && n.length >= t && parseFloat(n[t], 10);
}
function jt(i, e, t) {
  if (!i.RTCPeerConnection)
    return;
  if (!Object.getOwnPropertyDescriptor(EventTarget.prototype, "addEventListener").writable) {
    Ms("Unable to polyfill events");
    return;
  }
  const r = i.RTCPeerConnection.prototype, s = r.addEventListener;
  r.addEventListener = function(o, c) {
    if (o !== e)
      return s.apply(this, arguments);
    const d = (l) => {
      const u = t(l);
      u && (c.handleEvent ? c.handleEvent(u) : c(u));
    };
    return this._eventMap = this._eventMap || {}, this._eventMap[e] || (this._eventMap[e] = /* @__PURE__ */ new Map()), this._eventMap[e].set(c, d), s.apply(this, [o, d]);
  };
  const a = r.removeEventListener;
  r.removeEventListener = function(o, c) {
    if (o !== e || !this._eventMap || !this._eventMap[e])
      return a.apply(this, arguments);
    if (!this._eventMap[e].has(c))
      return a.apply(this, arguments);
    const d = this._eventMap[e].get(c);
    return this._eventMap[e].delete(c), this._eventMap[e].size === 0 && delete this._eventMap[e], Object.keys(this._eventMap).length === 0 && delete this._eventMap, a.apply(this, [o, d]);
  }, Object.defineProperty(r, "on" + e, {
    get() {
      return this["_on" + e];
    },
    set(o) {
      this["_on" + e] && (this.removeEventListener(e, this["_on" + e]), delete this["_on" + e]), o && this.addEventListener(e, this["_on" + e] = o);
    },
    enumerable: !0,
    configurable: !0
  });
}
function dh(i) {
  return typeof i != "boolean" ? new Error("Argument type: " + typeof i + ". Please use a boolean.") : (Ec = i, i ? "adapter.js logging disabled" : "adapter.js logging enabled");
}
function lh(i) {
  return typeof i != "boolean" ? new Error("Argument type: " + typeof i + ". Please use a boolean.") : (_c = !i, "adapter.js deprecation warnings " + (i ? "disabled" : "enabled"));
}
function Ms() {
  if (typeof window == "object") {
    if (Ec)
      return;
    typeof console < "u" && typeof console.log == "function" && console.log.apply(console, arguments);
  }
}
function As(i, e) {
  _c && console.warn(i + " is deprecated, please use " + e + " instead.");
}
function uh(i) {
  const e = {
    browser: null,
    version: null
  };
  if (typeof i > "u" || !i.navigator || !i.navigator.userAgent)
    return e.browser = "Not a browser.", e;
  const t = i.navigator;
  if (t.userAgentData && t.userAgentData.brands) {
    const n = t.userAgentData.brands.find((r) => r.brand === "Chromium");
    if (n) {
      const r = parseInt(n.version, 10);
      if (r >= 90)
        return {
          browser: "chrome",
          version: r
        };
    }
  }
  if (t.mozGetUserMedia)
    e.browser = "firefox", e.version = parseInt(wn(t.userAgent, /Firefox\/(\d+)\./, 1));
  else if (t.webkitGetUserMedia || i.isSecureContext === !1 && i.webkitRTCPeerConnection)
    e.browser = "chrome", e.version = parseInt(wn(t.userAgent, /Chrom(e|ium)\/(\d+)\./, 2)) || null;
  else if (i.RTCPeerConnection && t.userAgent.match(/AppleWebKit\/(\d+)\./))
    e.browser = "safari", e.version = parseInt(wn(t.userAgent, /AppleWebKit\/(\d+)\./, 1)), e.supportsUnifiedPlan = i.RTCRtpTransceiver && "currentDirection" in i.RTCRtpTransceiver.prototype, e._safariVersion = wn(t.userAgent, /Version\/(\d+(\.?\d+))/, 1);
  else
    return e.browser = "Not a supported browser.", e;
  return e;
}
function ya(i) {
  return Object.prototype.toString.call(i) === "[object Object]";
}
function Pc(i) {
  return ya(i) ? Object.keys(i).reduce(function(e, t) {
    const n = ya(i[t]), r = n ? Pc(i[t]) : i[t], s = n && !Object.keys(r).length;
    return r === void 0 || s ? e : Object.assign(e, {
      [t]: r
    });
  }, {}) : i;
}
function Ur(i, e, t) {
  !e || t.has(e.id) || (t.set(e.id, e), Object.keys(e).forEach((n) => {
    n.endsWith("Id") ? Ur(i, i.get(e[n]), t) : n.endsWith("Ids") && e[n].forEach((r) => {
      Ur(i, i.get(r), t);
    });
  }));
}
function ka(i, e, t) {
  const n = t ? "outbound-rtp" : "inbound-rtp", r = /* @__PURE__ */ new Map();
  if (e === null)
    return r;
  const s = [];
  return i.forEach((a) => {
    a.type === "track" && a.trackIdentifier === e.id && s.push(a);
  }), s.forEach((a) => {
    i.forEach((o) => {
      o.type === n && o.trackId === a.id && Ur(i, o, r);
    });
  }), r;
}
const Ta = Ms;
function Rc(i, e) {
  if (e.version >= 64)
    return;
  const t = i && i.navigator;
  if (!t.mediaDevices)
    return;
  const n = function(o) {
    if (typeof o != "object" || o.mandatory || o.optional)
      return o;
    const c = {};
    return Object.keys(o).forEach((d) => {
      if (d === "require" || d === "advanced" || d === "mediaSource")
        return;
      const l = typeof o[d] == "object" ? o[d] : {
        ideal: o[d]
      };
      l.exact !== void 0 && typeof l.exact == "number" && (l.min = l.max = l.exact);
      const u = function(h, f) {
        return h ? h + f.charAt(0).toUpperCase() + f.slice(1) : f === "deviceId" ? "sourceId" : f;
      };
      if (l.ideal !== void 0) {
        c.optional = c.optional || [];
        let h = {};
        typeof l.ideal == "number" ? (h[u("min", d)] = l.ideal, c.optional.push(h), h = {}, h[u("max", d)] = l.ideal, c.optional.push(h)) : (h[u("", d)] = l.ideal, c.optional.push(h));
      }
      l.exact !== void 0 && typeof l.exact != "number" ? (c.mandatory = c.mandatory || {}, c.mandatory[u("", d)] = l.exact) : ["min", "max"].forEach((h) => {
        l[h] !== void 0 && (c.mandatory = c.mandatory || {}, c.mandatory[u(h, d)] = l[h]);
      });
    }), o.advanced && (c.optional = (c.optional || []).concat(o.advanced)), c;
  }, r = function(o, c) {
    if (e.version >= 61)
      return c(o);
    if (o = JSON.parse(JSON.stringify(o)), o && typeof o.audio == "object") {
      const d = function(l, u, h) {
        u in l && !(h in l) && (l[h] = l[u], delete l[u]);
      };
      o = JSON.parse(JSON.stringify(o)), d(o.audio, "autoGainControl", "googAutoGainControl"), d(o.audio, "noiseSuppression", "googNoiseSuppression"), o.audio = n(o.audio);
    }
    if (o && typeof o.video == "object") {
      let d = o.video.facingMode;
      d = d && (typeof d == "object" ? d : {
        ideal: d
      });
      const l = e.version < 66;
      if (d && (d.exact === "user" || d.exact === "environment" || d.ideal === "user" || d.ideal === "environment") && !(t.mediaDevices.getSupportedConstraints && t.mediaDevices.getSupportedConstraints().facingMode && !l)) {
        delete o.video.facingMode;
        let u;
        if (d.exact === "environment" || d.ideal === "environment" ? u = ["back", "rear"] : (d.exact === "user" || d.ideal === "user") && (u = ["front"]), u)
          return t.mediaDevices.enumerateDevices().then((h) => {
            h = h.filter((g) => g.kind === "videoinput");
            let f = h.find((g) => u.some((m) => g.label.toLowerCase().includes(m)));
            return !f && h.length && u.includes("back") && (f = h[h.length - 1]), f && (o.video.deviceId = d.exact ? {
              exact: f.deviceId
            } : {
              ideal: f.deviceId
            }), o.video = n(o.video), Ta("chrome: " + JSON.stringify(o)), c(o);
          });
      }
      o.video = n(o.video);
    }
    return Ta("chrome: " + JSON.stringify(o)), c(o);
  }, s = function(o) {
    return e.version >= 64 ? o : {
      name: {
        PermissionDeniedError: "NotAllowedError",
        PermissionDismissedError: "NotAllowedError",
        InvalidStateError: "NotAllowedError",
        DevicesNotFoundError: "NotFoundError",
        ConstraintNotSatisfiedError: "OverconstrainedError",
        TrackStartError: "NotReadableError",
        MediaDeviceFailedDueToShutdown: "NotAllowedError",
        MediaDeviceKillSwitchOn: "NotAllowedError",
        TabCaptureError: "AbortError",
        ScreenCaptureError: "AbortError",
        DeviceCaptureError: "AbortError"
      }[o.name] || o.name,
      message: o.message,
      constraint: o.constraint || o.constraintName,
      toString() {
        return this.name + (this.message && ": ") + this.message;
      }
    };
  }, a = function(o, c, d) {
    r(o, (l) => {
      t.webkitGetUserMedia(l, c, (u) => {
        d && d(s(u));
      });
    });
  };
  if (t.getUserMedia = a.bind(t), t.mediaDevices.getUserMedia) {
    const o = t.mediaDevices.getUserMedia.bind(t.mediaDevices);
    t.mediaDevices.getUserMedia = function(c) {
      return r(c, (d) => o(d).then((l) => {
        if (d.audio && !l.getAudioTracks().length || d.video && !l.getVideoTracks().length)
          throw l.getTracks().forEach((u) => {
            u.stop();
          }), new DOMException("", "NotFoundError");
        return l;
      }, (l) => Promise.reject(s(l))));
    };
  }
}
function Ic(i) {
  i.MediaStream = i.MediaStream || i.webkitMediaStream;
}
function Mc(i, e) {
  if (!(e.version > 102))
    if (typeof i == "object" && i.RTCPeerConnection && !("ontrack" in i.RTCPeerConnection.prototype)) {
      Object.defineProperty(i.RTCPeerConnection.prototype, "ontrack", {
        get() {
          return this._ontrack;
        },
        set(n) {
          this._ontrack && this.removeEventListener("track", this._ontrack), this.addEventListener("track", this._ontrack = n);
        },
        enumerable: !0,
        configurable: !0
      });
      const t = i.RTCPeerConnection.prototype.setRemoteDescription;
      i.RTCPeerConnection.prototype.setRemoteDescription = function() {
        return this._ontrackpoly || (this._ontrackpoly = (r) => {
          r.stream.addEventListener("addtrack", (s) => {
            let a;
            i.RTCPeerConnection.prototype.getReceivers ? a = this.getReceivers().find((c) => c.track && c.track.id === s.track.id) : a = {
              track: s.track
            };
            const o = new Event("track");
            o.track = s.track, o.receiver = a, o.transceiver = {
              receiver: a
            }, o.streams = [r.stream], this.dispatchEvent(o);
          }), r.stream.getTracks().forEach((s) => {
            let a;
            i.RTCPeerConnection.prototype.getReceivers ? a = this.getReceivers().find((c) => c.track && c.track.id === s.id) : a = {
              track: s
            };
            const o = new Event("track");
            o.track = s, o.receiver = a, o.transceiver = {
              receiver: a
            }, o.streams = [r.stream], this.dispatchEvent(o);
          });
        }, this.addEventListener("addstream", this._ontrackpoly)), t.apply(this, arguments);
      };
    } else
      jt(i, "track", (t) => (t.transceiver || Object.defineProperty(t, "transceiver", {
        value: {
          receiver: t.receiver
        }
      }), t));
}
function Ac(i) {
  if (typeof i == "object" && i.RTCPeerConnection && !("getSenders" in i.RTCPeerConnection.prototype) && "createDTMFSender" in i.RTCPeerConnection.prototype) {
    const e = function(r, s) {
      return {
        track: s,
        get dtmf() {
          return this._dtmf === void 0 && (s.kind === "audio" ? this._dtmf = r.createDTMFSender(s) : this._dtmf = null), this._dtmf;
        },
        _pc: r
      };
    };
    if (!i.RTCPeerConnection.prototype.getSenders) {
      i.RTCPeerConnection.prototype.getSenders = function() {
        return this._senders = this._senders || [], this._senders.slice();
      };
      const r = i.RTCPeerConnection.prototype.addTrack;
      i.RTCPeerConnection.prototype.addTrack = function(o, c) {
        let d = r.apply(this, arguments);
        return d || (d = e(this, o), this._senders.push(d)), d;
      };
      const s = i.RTCPeerConnection.prototype.removeTrack;
      i.RTCPeerConnection.prototype.removeTrack = function(o) {
        s.apply(this, arguments);
        const c = this._senders.indexOf(o);
        c !== -1 && this._senders.splice(c, 1);
      };
    }
    const t = i.RTCPeerConnection.prototype.addStream;
    i.RTCPeerConnection.prototype.addStream = function(s) {
      this._senders = this._senders || [], t.apply(this, [s]), s.getTracks().forEach((a) => {
        this._senders.push(e(this, a));
      });
    };
    const n = i.RTCPeerConnection.prototype.removeStream;
    i.RTCPeerConnection.prototype.removeStream = function(s) {
      this._senders = this._senders || [], n.apply(this, [s]), s.getTracks().forEach((a) => {
        const o = this._senders.find((c) => c.track === a);
        o && this._senders.splice(this._senders.indexOf(o), 1);
      });
    };
  } else if (typeof i == "object" && i.RTCPeerConnection && "getSenders" in i.RTCPeerConnection.prototype && "createDTMFSender" in i.RTCPeerConnection.prototype && i.RTCRtpSender && !("dtmf" in i.RTCRtpSender.prototype)) {
    const e = i.RTCPeerConnection.prototype.getSenders;
    i.RTCPeerConnection.prototype.getSenders = function() {
      const n = e.apply(this, []);
      return n.forEach((r) => r._pc = this), n;
    }, Object.defineProperty(i.RTCRtpSender.prototype, "dtmf", {
      get() {
        return this._dtmf === void 0 && (this.track.kind === "audio" ? this._dtmf = this._pc.createDTMFSender(this.track) : this._dtmf = null), this._dtmf;
      }
    });
  }
}
function Dc(i, e) {
  if (e.version >= 67 || !(typeof i == "object" && i.RTCPeerConnection && i.RTCRtpSender && i.RTCRtpReceiver))
    return;
  if (!("getStats" in i.RTCRtpSender.prototype)) {
    const n = i.RTCPeerConnection.prototype.getSenders;
    n && (i.RTCPeerConnection.prototype.getSenders = function() {
      const a = n.apply(this, []);
      return a.forEach((o) => o._pc = this), a;
    });
    const r = i.RTCPeerConnection.prototype.addTrack;
    r && (i.RTCPeerConnection.prototype.addTrack = function() {
      const a = r.apply(this, arguments);
      return a._pc = this, a;
    }), i.RTCRtpSender.prototype.getStats = function() {
      const a = this;
      return this._pc.getStats().then((o) => (
        /* Note: this will include stats of all senders that
         *   send a track with the same id as sender.track as
         *   it is not possible to identify the RTCRtpSender.
         */
        ka(o, a.track, !0)
      ));
    };
  }
  if (!("getStats" in i.RTCRtpReceiver.prototype)) {
    const n = i.RTCPeerConnection.prototype.getReceivers;
    n && (i.RTCPeerConnection.prototype.getReceivers = function() {
      const s = n.apply(this, []);
      return s.forEach((a) => a._pc = this), s;
    }), jt(i, "track", (r) => (r.receiver._pc = r.srcElement, r)), i.RTCRtpReceiver.prototype.getStats = function() {
      const s = this;
      return this._pc.getStats().then((a) => ka(a, s.track, !1));
    };
  }
  if (!("getStats" in i.RTCRtpSender.prototype && "getStats" in i.RTCRtpReceiver.prototype))
    return;
  const t = i.RTCPeerConnection.prototype.getStats;
  i.RTCPeerConnection.prototype.getStats = function() {
    if (arguments.length > 0 && arguments[0] instanceof i.MediaStreamTrack) {
      const r = arguments[0];
      let s, a, o;
      return this.getSenders().forEach((c) => {
        c.track === r && (s ? o = !0 : s = c);
      }), this.getReceivers().forEach((c) => (c.track === r && (a ? o = !0 : a = c), c.track === r)), o || s && a ? Promise.reject(new DOMException("There are more than one sender or receiver for the track.", "InvalidAccessError")) : s ? s.getStats() : a ? a.getStats() : Promise.reject(new DOMException("There is no sender or receiver for the track.", "InvalidAccessError"));
    }
    return t.apply(this, arguments);
  };
}
function Oc(i) {
  i.RTCPeerConnection.prototype.getLocalStreams = function() {
    return this._shimmedLocalStreams = this._shimmedLocalStreams || {}, Object.keys(this._shimmedLocalStreams).map((a) => this._shimmedLocalStreams[a][0]);
  };
  const e = i.RTCPeerConnection.prototype.addTrack;
  i.RTCPeerConnection.prototype.addTrack = function(a, o) {
    if (!o)
      return e.apply(this, arguments);
    this._shimmedLocalStreams = this._shimmedLocalStreams || {};
    const c = e.apply(this, arguments);
    return this._shimmedLocalStreams[o.id] ? this._shimmedLocalStreams[o.id].indexOf(c) === -1 && this._shimmedLocalStreams[o.id].push(c) : this._shimmedLocalStreams[o.id] = [o, c], c;
  };
  const t = i.RTCPeerConnection.prototype.addStream;
  i.RTCPeerConnection.prototype.addStream = function(a) {
    this._shimmedLocalStreams = this._shimmedLocalStreams || {}, a.getTracks().forEach((d) => {
      if (this.getSenders().find((u) => u.track === d))
        throw new DOMException("Track already exists.", "InvalidAccessError");
    });
    const o = this.getSenders();
    t.apply(this, arguments);
    const c = this.getSenders().filter((d) => o.indexOf(d) === -1);
    this._shimmedLocalStreams[a.id] = [a].concat(c);
  };
  const n = i.RTCPeerConnection.prototype.removeStream;
  i.RTCPeerConnection.prototype.removeStream = function(a) {
    return this._shimmedLocalStreams = this._shimmedLocalStreams || {}, delete this._shimmedLocalStreams[a.id], n.apply(this, arguments);
  };
  const r = i.RTCPeerConnection.prototype.removeTrack;
  i.RTCPeerConnection.prototype.removeTrack = function(a) {
    return this._shimmedLocalStreams = this._shimmedLocalStreams || {}, a && Object.keys(this._shimmedLocalStreams).forEach((o) => {
      const c = this._shimmedLocalStreams[o].indexOf(a);
      c !== -1 && this._shimmedLocalStreams[o].splice(c, 1), this._shimmedLocalStreams[o].length === 1 && delete this._shimmedLocalStreams[o];
    }), r.apply(this, arguments);
  };
}
function Lc(i, e) {
  if (!i.RTCPeerConnection)
    return;
  if (i.RTCPeerConnection.prototype.addTrack && e.version >= 65)
    return Oc(i);
  const t = i.RTCPeerConnection.prototype.getLocalStreams;
  i.RTCPeerConnection.prototype.getLocalStreams = function() {
    const l = t.apply(this);
    return this._reverseStreams = this._reverseStreams || {}, l.map((u) => this._reverseStreams[u.id]);
  };
  const n = i.RTCPeerConnection.prototype.addStream;
  i.RTCPeerConnection.prototype.addStream = function(l) {
    if (this._streams = this._streams || {}, this._reverseStreams = this._reverseStreams || {}, l.getTracks().forEach((u) => {
      if (this.getSenders().find((f) => f.track === u))
        throw new DOMException("Track already exists.", "InvalidAccessError");
    }), !this._reverseStreams[l.id]) {
      const u = new i.MediaStream(l.getTracks());
      this._streams[l.id] = u, this._reverseStreams[u.id] = l, l = u;
    }
    n.apply(this, [l]);
  };
  const r = i.RTCPeerConnection.prototype.removeStream;
  i.RTCPeerConnection.prototype.removeStream = function(l) {
    this._streams = this._streams || {}, this._reverseStreams = this._reverseStreams || {}, r.apply(this, [this._streams[l.id] || l]), delete this._reverseStreams[this._streams[l.id] ? this._streams[l.id].id : l.id], delete this._streams[l.id];
  }, i.RTCPeerConnection.prototype.addTrack = function(l, u) {
    if (this.signalingState === "closed")
      throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.", "InvalidStateError");
    const h = [].slice.call(arguments, 1);
    if (h.length !== 1 || !h[0].getTracks().find((m) => m === l))
      throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.", "NotSupportedError");
    if (this.getSenders().find((m) => m.track === l))
      throw new DOMException("Track already exists.", "InvalidAccessError");
    this._streams = this._streams || {}, this._reverseStreams = this._reverseStreams || {};
    const g = this._streams[u.id];
    if (g)
      g.addTrack(l), Promise.resolve().then(() => {
        this.dispatchEvent(new Event("negotiationneeded"));
      });
    else {
      const m = new i.MediaStream([l]);
      this._streams[u.id] = m, this._reverseStreams[m.id] = u, this.addStream(m);
    }
    return this.getSenders().find((m) => m.track === l);
  };
  function s(d, l) {
    let u = l.sdp;
    return Object.keys(d._reverseStreams || []).forEach((h) => {
      const f = d._reverseStreams[h], g = d._streams[f.id];
      u = u.replace(new RegExp(g.id, "g"), f.id);
    }), new RTCSessionDescription({
      type: l.type,
      sdp: u
    });
  }
  function a(d, l) {
    let u = l.sdp;
    return Object.keys(d._reverseStreams || []).forEach((h) => {
      const f = d._reverseStreams[h], g = d._streams[f.id];
      u = u.replace(new RegExp(f.id, "g"), g.id);
    }), new RTCSessionDescription({
      type: l.type,
      sdp: u
    });
  }
  ["createOffer", "createAnswer"].forEach(function(d) {
    const l = i.RTCPeerConnection.prototype[d], u = {
      [d]() {
        const h = arguments;
        return arguments.length && typeof arguments[0] == "function" ? l.apply(this, [(g) => {
          const m = s(this, g);
          h[0].apply(null, [m]);
        }, (g) => {
          h[1] && h[1].apply(null, g);
        }, arguments[2]]) : l.apply(this, arguments).then((g) => s(this, g));
      }
    };
    i.RTCPeerConnection.prototype[d] = u[d];
  });
  const o = i.RTCPeerConnection.prototype.setLocalDescription;
  i.RTCPeerConnection.prototype.setLocalDescription = function() {
    return !arguments.length || !arguments[0].type ? o.apply(this, arguments) : (arguments[0] = a(this, arguments[0]), o.apply(this, arguments));
  };
  const c = Object.getOwnPropertyDescriptor(i.RTCPeerConnection.prototype, "localDescription");
  Object.defineProperty(i.RTCPeerConnection.prototype, "localDescription", {
    get() {
      const d = c.get.apply(this);
      return d.type === "" ? d : s(this, d);
    }
  }), i.RTCPeerConnection.prototype.removeTrack = function(l) {
    if (this.signalingState === "closed")
      throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.", "InvalidStateError");
    if (!l._pc)
      throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.", "TypeError");
    if (!(l._pc === this))
      throw new DOMException("Sender was not created by this connection.", "InvalidAccessError");
    this._streams = this._streams || {};
    let h;
    Object.keys(this._streams).forEach((f) => {
      this._streams[f].getTracks().find((m) => l.track === m) && (h = this._streams[f]);
    }), h && (h.getTracks().length === 1 ? this.removeStream(this._reverseStreams[h.id]) : h.removeTrack(l.track), this.dispatchEvent(new Event("negotiationneeded")));
  };
}
function Fr(i, e) {
  !i.RTCPeerConnection && i.webkitRTCPeerConnection && (i.RTCPeerConnection = i.webkitRTCPeerConnection), i.RTCPeerConnection && e.version < 53 && ["setLocalDescription", "setRemoteDescription", "addIceCandidate"].forEach(function(t) {
    const n = i.RTCPeerConnection.prototype[t], r = {
      [t]() {
        return arguments[0] = new (t === "addIceCandidate" ? i.RTCIceCandidate : i.RTCSessionDescription)(arguments[0]), n.apply(this, arguments);
      }
    };
    i.RTCPeerConnection.prototype[t] = r[t];
  });
}
function xc(i, e) {
  e.version > 102 || jt(i, "negotiationneeded", (t) => {
    const n = t.target;
    if (!((e.version < 72 || n.getConfiguration && n.getConfiguration().sdpSemantics === "plan-b") && n.signalingState !== "stable"))
      return t;
  });
}
var Sa = /* @__PURE__ */ Object.freeze({ __proto__: null, fixNegotiationNeeded: xc, shimAddTrackRemoveTrack: Lc, shimAddTrackRemoveTrackWithNative: Oc, shimGetSendersWithDtmf: Ac, shimGetUserMedia: Rc, shimMediaStream: Ic, shimOnTrack: Mc, shimPeerConnection: Fr, shimSenderReceiverGetStats: Dc });
function Nc(i, e) {
  const t = i && i.navigator;
  if (!t.mediaDevices)
    return;
  const n = i && i.MediaStreamTrack;
  if (t.getUserMedia = function(r, s, a) {
    As("navigator.getUserMedia", "navigator.mediaDevices.getUserMedia"), t.mediaDevices.getUserMedia(r).then(s, a);
  }, !(e.version > 55 && "autoGainControl" in t.mediaDevices.getSupportedConstraints())) {
    const r = function(a, o, c) {
      o in a && !(c in a) && (a[c] = a[o], delete a[o]);
    }, s = t.mediaDevices.getUserMedia.bind(t.mediaDevices);
    if (t.mediaDevices.getUserMedia = function(a) {
      return typeof a == "object" && typeof a.audio == "object" && (a = JSON.parse(JSON.stringify(a)), r(a.audio, "autoGainControl", "mozAutoGainControl"), r(a.audio, "noiseSuppression", "mozNoiseSuppression")), s(a);
    }, n && n.prototype.getSettings) {
      const a = n.prototype.getSettings;
      n.prototype.getSettings = function() {
        const o = a.apply(this, arguments);
        return r(o, "mozAutoGainControl", "autoGainControl"), r(o, "mozNoiseSuppression", "noiseSuppression"), o;
      };
    }
    if (n && n.prototype.applyConstraints) {
      const a = n.prototype.applyConstraints;
      n.prototype.applyConstraints = function(o) {
        return this.kind === "audio" && typeof o == "object" && (o = JSON.parse(JSON.stringify(o)), r(o, "autoGainControl", "mozAutoGainControl"), r(o, "noiseSuppression", "mozNoiseSuppression")), a.apply(this, [o]);
      };
    }
  }
}
function hh(i, e) {
  i.navigator.mediaDevices && (i.navigator.mediaDevices && "getDisplayMedia" in i.navigator.mediaDevices || (i.navigator.mediaDevices.getDisplayMedia = function(n) {
    if (!(n && n.video)) {
      const r = new DOMException("getDisplayMedia without video constraints is undefined");
      return r.name = "NotFoundError", r.code = 8, Promise.reject(r);
    }
    return n.video === !0 ? n.video = {
      mediaSource: e
    } : n.video.mediaSource = e, i.navigator.mediaDevices.getUserMedia(n);
  }));
}
function Uc(i) {
  typeof i == "object" && i.RTCTrackEvent && "receiver" in i.RTCTrackEvent.prototype && !("transceiver" in i.RTCTrackEvent.prototype) && Object.defineProperty(i.RTCTrackEvent.prototype, "transceiver", {
    get() {
      return {
        receiver: this.receiver
      };
    }
  });
}
function Br(i, e) {
  typeof i != "object" || !(i.RTCPeerConnection || i.mozRTCPeerConnection) || (!i.RTCPeerConnection && i.mozRTCPeerConnection && (i.RTCPeerConnection = i.mozRTCPeerConnection), e.version < 53 && ["setLocalDescription", "setRemoteDescription", "addIceCandidate"].forEach(function(t) {
    const n = i.RTCPeerConnection.prototype[t], r = {
      [t]() {
        return arguments[0] = new (t === "addIceCandidate" ? i.RTCIceCandidate : i.RTCSessionDescription)(arguments[0]), n.apply(this, arguments);
      }
    };
    i.RTCPeerConnection.prototype[t] = r[t];
  }));
}
function Fc(i, e) {
  if (typeof i != "object" || !(i.RTCPeerConnection || i.mozRTCPeerConnection) || e.version >= 151)
    return;
  const t = {
    inboundrtp: "inbound-rtp",
    outboundrtp: "outbound-rtp",
    candidatepair: "candidate-pair",
    localcandidate: "local-candidate",
    remotecandidate: "remote-candidate"
  }, n = i.RTCPeerConnection.prototype.getStats;
  i.RTCPeerConnection.prototype.getStats = function() {
    const s = Array.prototype.slice.call(arguments), a = s[0], o = s[1], c = s[2];
    return this.signalingState === "closed" ? Promise.resolve(/* @__PURE__ */ new Map()) : n.apply(this, [a || null]).then((d) => {
      if (e.version < 53 && !o)
        try {
          d.forEach((l) => {
            l.type = t[l.type] || l.type;
          });
        } catch (l) {
          if (l.name !== "TypeError")
            throw l;
          d.forEach((u, h) => {
            d.set(h, Object.assign({}, u, {
              type: t[u.type] || u.type
            }));
          });
        }
      return d;
    }).then(o, c);
  };
}
function Bc(i) {
  if (!(typeof i == "object" && i.RTCPeerConnection && i.RTCRtpSender) || i.RTCRtpSender && "getStats" in i.RTCRtpSender.prototype)
    return;
  const e = i.RTCPeerConnection.prototype.getSenders;
  e && (i.RTCPeerConnection.prototype.getSenders = function() {
    const r = e.apply(this, []);
    return r.forEach((s) => s._pc = this), r;
  });
  const t = i.RTCPeerConnection.prototype.addTrack;
  t && (i.RTCPeerConnection.prototype.addTrack = function() {
    const r = t.apply(this, arguments);
    return r._pc = this, r;
  }), i.RTCRtpSender.prototype.getStats = function() {
    return this.track ? this._pc.getStats(this.track) : Promise.resolve(/* @__PURE__ */ new Map());
  };
}
function qc(i) {
  if (!(typeof i == "object" && i.RTCPeerConnection && i.RTCRtpSender) || i.RTCRtpSender && "getStats" in i.RTCRtpReceiver.prototype)
    return;
  const e = i.RTCPeerConnection.prototype.getReceivers;
  e && (i.RTCPeerConnection.prototype.getReceivers = function() {
    const n = e.apply(this, []);
    return n.forEach((r) => r._pc = this), n;
  }), jt(i, "track", (t) => (t.receiver._pc = t.srcElement, t)), i.RTCRtpReceiver.prototype.getStats = function() {
    return this._pc.getStats(this.track);
  };
}
function jc(i) {
  !i.RTCPeerConnection || "removeStream" in i.RTCPeerConnection.prototype || (i.RTCPeerConnection.prototype.removeStream = function(t) {
    As("removeStream", "removeTrack"), this.getSenders().forEach((n) => {
      n.track && t.getTracks().includes(n.track) && this.removeTrack(n);
    });
  });
}
function Vc(i) {
  i.DataChannel && !i.RTCDataChannel && (i.RTCDataChannel = i.DataChannel);
}
function Wc(i, e) {
  if (!(typeof i == "object" && i.RTCPeerConnection) || e.version >= 110)
    return;
  const t = i.RTCPeerConnection.prototype.addTransceiver;
  t && (i.RTCPeerConnection.prototype.addTransceiver = function() {
    this.setParametersPromises = [];
    let r = arguments[1] && arguments[1].sendEncodings;
    r === void 0 && (r = []), r = [...r];
    const s = r.length > 0;
    s && r.forEach((o) => {
      if ("rid" in o && !/^[a-z0-9]{0,16}$/i.test(o.rid))
        throw new TypeError("Invalid RID value provided.");
      if ("scaleResolutionDownBy" in o && !(parseFloat(o.scaleResolutionDownBy) >= 1))
        throw new RangeError("scale_resolution_down_by must be >= 1.0");
      if ("maxFramerate" in o && !(parseFloat(o.maxFramerate) >= 0))
        throw new RangeError("max_framerate must be >= 0.0");
    });
    const a = t.apply(this, arguments);
    if (s) {
      const o = a.sender, c = o.getParameters();
      (!("encodings" in c) || // Avoid being fooled by patched getParameters() below.
      c.encodings.length === 1 && Object.keys(c.encodings[0]).length === 0) && (c.encodings = r, o.sendEncodings = r, this.setParametersPromises.push(o.setParameters(c).then(() => {
        delete o.sendEncodings;
      }).catch(() => {
        delete o.sendEncodings;
      })));
    }
    return a;
  });
}
function Hc(i, e) {
  if (!(typeof i == "object" && i.RTCRtpSender) || e.version >= 110)
    return;
  const t = i.RTCRtpSender.prototype.getParameters;
  t && (i.RTCRtpSender.prototype.getParameters = function() {
    const r = t.apply(this, arguments);
    return "encodings" in r || (r.encodings = [].concat(this.sendEncodings || [{}])), r;
  });
}
function Kc(i, e) {
  if (!(typeof i == "object" && i.RTCPeerConnection) || e.version >= 110)
    return;
  const t = i.RTCPeerConnection.prototype.createOffer;
  i.RTCPeerConnection.prototype.createOffer = function() {
    return this.setParametersPromises && this.setParametersPromises.length ? Promise.all(this.setParametersPromises).then(() => t.apply(this, arguments)).finally(() => {
      this.setParametersPromises = [];
    }) : t.apply(this, arguments);
  };
}
function Gc(i, e) {
  if (!(typeof i == "object" && i.RTCPeerConnection) || e.version >= 110)
    return;
  const t = i.RTCPeerConnection.prototype.createAnswer;
  i.RTCPeerConnection.prototype.createAnswer = function() {
    return this.setParametersPromises && this.setParametersPromises.length ? Promise.all(this.setParametersPromises).then(() => t.apply(this, arguments)).finally(() => {
      this.setParametersPromises = [];
    }) : t.apply(this, arguments);
  };
}
var Ca = /* @__PURE__ */ Object.freeze({ __proto__: null, shimAddTransceiver: Wc, shimCreateAnswer: Gc, shimCreateOffer: Kc, shimGetDisplayMedia: hh, shimGetParameters: Hc, shimGetStats: Fc, shimGetUserMedia: Nc, shimOnTrack: Uc, shimPeerConnection: Br, shimRTCDataChannel: Vc, shimReceiverGetStats: qc, shimRemoveStream: jc, shimSenderGetStats: Bc });
function zc(i) {
  if (!(typeof i != "object" || !i.RTCPeerConnection)) {
    if ("getLocalStreams" in i.RTCPeerConnection.prototype || (i.RTCPeerConnection.prototype.getLocalStreams = function() {
      return this._localStreams || (this._localStreams = []), this._localStreams;
    }), !("addStream" in i.RTCPeerConnection.prototype)) {
      const e = i.RTCPeerConnection.prototype.addTrack;
      i.RTCPeerConnection.prototype.addStream = function(n) {
        this._localStreams || (this._localStreams = []), this._localStreams.includes(n) || this._localStreams.push(n), n.getAudioTracks().forEach((r) => e.call(this, r, n)), n.getVideoTracks().forEach((r) => e.call(this, r, n));
      }, i.RTCPeerConnection.prototype.addTrack = function(n) {
        for (var r = arguments.length, s = new Array(r > 1 ? r - 1 : 0), a = 1; a < r; a++)
          s[a - 1] = arguments[a];
        return s && s.forEach((o) => {
          this._localStreams ? this._localStreams.includes(o) || this._localStreams.push(o) : this._localStreams = [o];
        }), e.apply(this, arguments);
      };
    }
    "removeStream" in i.RTCPeerConnection.prototype || (i.RTCPeerConnection.prototype.removeStream = function(t) {
      this._localStreams || (this._localStreams = []);
      const n = this._localStreams.indexOf(t);
      if (n === -1)
        return;
      this._localStreams.splice(n, 1);
      const r = t.getTracks();
      this.getSenders().forEach((s) => {
        r.includes(s.track) && this.removeTrack(s);
      });
    });
  }
}
function Jc(i) {
  if (!(typeof i != "object" || !i.RTCPeerConnection) && ("getRemoteStreams" in i.RTCPeerConnection.prototype || (i.RTCPeerConnection.prototype.getRemoteStreams = function() {
    return this._remoteStreams ? this._remoteStreams : [];
  }), !("onaddstream" in i.RTCPeerConnection.prototype))) {
    Object.defineProperty(i.RTCPeerConnection.prototype, "onaddstream", {
      get() {
        return this._onaddstream;
      },
      set(t) {
        this._onaddstream && (this.removeEventListener("addstream", this._onaddstream), this.removeEventListener("track", this._onaddstreampoly)), this.addEventListener("addstream", this._onaddstream = t), this.addEventListener("track", this._onaddstreampoly = (n) => {
          n.streams.forEach((r) => {
            if (this._remoteStreams || (this._remoteStreams = []), this._remoteStreams.includes(r))
              return;
            this._remoteStreams.push(r);
            const s = new Event("addstream");
            s.stream = r, this.dispatchEvent(s);
          });
        });
      }
    });
    const e = i.RTCPeerConnection.prototype.setRemoteDescription;
    i.RTCPeerConnection.prototype.setRemoteDescription = function() {
      const n = this;
      return this._onaddstreampoly || this.addEventListener("track", this._onaddstreampoly = function(r) {
        r.streams.forEach((s) => {
          if (n._remoteStreams || (n._remoteStreams = []), n._remoteStreams.indexOf(s) >= 0)
            return;
          n._remoteStreams.push(s);
          const a = new Event("addstream");
          a.stream = s, n.dispatchEvent(a);
        });
      }), e.apply(n, arguments);
    };
  }
}
function Qc(i) {
  if (typeof i != "object" || !i.RTCPeerConnection)
    return;
  const e = i.RTCPeerConnection.prototype, t = e.createOffer, n = e.createAnswer, r = e.setLocalDescription, s = e.setRemoteDescription, a = e.addIceCandidate;
  e.createOffer = function(d, l) {
    const u = arguments.length >= 2 ? arguments[2] : arguments[0], h = t.apply(this, [u]);
    return l ? (h.then(d, l), Promise.resolve()) : h;
  }, e.createAnswer = function(d, l) {
    const u = arguments.length >= 2 ? arguments[2] : arguments[0], h = n.apply(this, [u]);
    return l ? (h.then(d, l), Promise.resolve()) : h;
  };
  let o = function(c, d, l) {
    const u = r.apply(this, [c]);
    return l ? (u.then(d, l), Promise.resolve()) : u;
  };
  e.setLocalDescription = o, o = function(c, d, l) {
    const u = s.apply(this, [c]);
    return l ? (u.then(d, l), Promise.resolve()) : u;
  }, e.setRemoteDescription = o, o = function(c, d, l) {
    const u = a.apply(this, [c]);
    return l ? (u.then(d, l), Promise.resolve()) : u;
  }, e.addIceCandidate = o;
}
function Yc(i) {
  const e = i && i.navigator;
  if (e.mediaDevices && e.mediaDevices.getUserMedia) {
    const t = e.mediaDevices, n = t.getUserMedia.bind(t);
    e.mediaDevices.getUserMedia = (r) => n($c(r));
  }
  !e.getUserMedia && e.mediaDevices && e.mediaDevices.getUserMedia && (e.getUserMedia = (function(n, r, s) {
    e.mediaDevices.getUserMedia(n).then(r, s);
  }).bind(e));
}
function $c(i) {
  return i && i.video !== void 0 ? Object.assign({}, i, {
    video: Pc(i.video)
  }) : i;
}
function Xc(i) {
  if (!i.RTCPeerConnection)
    return;
  const e = i.RTCPeerConnection;
  i.RTCPeerConnection = function(n, r) {
    if (n && n.iceServers) {
      const s = [];
      for (let a = 0; a < n.iceServers.length; a++) {
        let o = n.iceServers[a];
        o.urls === void 0 && o.url ? (As("RTCIceServer.url", "RTCIceServer.urls"), o = JSON.parse(JSON.stringify(o)), o.urls = o.url, delete o.url, s.push(o)) : s.push(n.iceServers[a]);
      }
      n.iceServers = s;
    }
    return new e(n, r);
  }, i.RTCPeerConnection.prototype = e.prototype, "generateCertificate" in e && Object.defineProperty(i.RTCPeerConnection, "generateCertificate", {
    get() {
      return e.generateCertificate;
    }
  });
}
function Zc(i) {
  typeof i == "object" && i.RTCTrackEvent && "receiver" in i.RTCTrackEvent.prototype && !("transceiver" in i.RTCTrackEvent.prototype) && Object.defineProperty(i.RTCTrackEvent.prototype, "transceiver", {
    get() {
      return {
        receiver: this.receiver
      };
    }
  });
}
function ed(i) {
  const e = i.RTCPeerConnection.prototype.createOffer;
  i.RTCPeerConnection.prototype.createOffer = function(n) {
    if (n) {
      typeof n.offerToReceiveAudio < "u" && (n.offerToReceiveAudio = !!n.offerToReceiveAudio);
      const r = this.getTransceivers().find((a) => a.receiver.track.kind === "audio");
      n.offerToReceiveAudio === !1 && r ? r.direction === "sendrecv" ? r.setDirection ? r.setDirection("sendonly") : r.direction = "sendonly" : r.direction === "recvonly" && (r.setDirection ? r.setDirection("inactive") : r.direction = "inactive") : n.offerToReceiveAudio === !0 && !r && this.addTransceiver("audio", {
        direction: "recvonly"
      }), typeof n.offerToReceiveVideo < "u" && (n.offerToReceiveVideo = !!n.offerToReceiveVideo);
      const s = this.getTransceivers().find((a) => a.receiver.track.kind === "video");
      n.offerToReceiveVideo === !1 && s ? s.direction === "sendrecv" ? s.setDirection ? s.setDirection("sendonly") : s.direction = "sendonly" : s.direction === "recvonly" && (s.setDirection ? s.setDirection("inactive") : s.direction = "inactive") : n.offerToReceiveVideo === !0 && !s && this.addTransceiver("video", {
        direction: "recvonly"
      });
    }
    return e.apply(this, arguments);
  };
}
function td(i) {
  typeof i != "object" || i.AudioContext || (i.AudioContext = i.webkitAudioContext);
}
var wa = /* @__PURE__ */ Object.freeze({ __proto__: null, shimAudioContext: td, shimCallbacksAPI: Qc, shimConstraints: $c, shimCreateOfferLegacy: ed, shimGetUserMedia: Yc, shimLocalStreamsAPI: zc, shimRTCIceServerUrls: Xc, shimRemoteStreamsAPI: Jc, shimTrackEventTransceiver: Zc }), tr = { exports: {} }, Ea;
function fh() {
  return Ea || (Ea = 1, (function(i) {
    const e = {};
    e.generateIdentifier = function() {
      return Math.random().toString(36).substring(2, 12);
    }, e.localCName = e.generateIdentifier(), e.splitLines = function(t) {
      return t.trim().split(`
`).map((n) => n.trim());
    }, e.splitSections = function(t) {
      return t.split(`
m=`).map((r, s) => (s > 0 ? "m=" + r : r).trim() + `\r
`);
    }, e.getDescription = function(t) {
      const n = e.splitSections(t);
      return n && n[0];
    }, e.getMediaSections = function(t) {
      const n = e.splitSections(t);
      return n.shift(), n;
    }, e.matchPrefix = function(t, n) {
      return e.splitLines(t).filter((r) => r.indexOf(n) === 0);
    }, e.parseCandidate = function(t) {
      let n;
      t.indexOf("a=candidate:") === 0 ? n = t.substring(12).split(" ") : n = t.substring(10).split(" ");
      const r = {
        foundation: n[0],
        component: {
          1: "rtp",
          2: "rtcp"
        }[n[1]] || n[1],
        protocol: n[2].toLowerCase(),
        priority: parseInt(n[3], 10),
        ip: n[4],
        address: n[4],
        // address is an alias for ip.
        port: parseInt(n[5], 10),
        // skip parts[6] == 'typ'
        type: n[7]
      };
      for (let s = 8; s < n.length; s += 2)
        switch (n[s]) {
          case "raddr":
            r.relatedAddress = n[s + 1];
            break;
          case "rport":
            r.relatedPort = parseInt(n[s + 1], 10);
            break;
          case "tcptype":
            r.tcpType = n[s + 1];
            break;
          case "ufrag":
            r.ufrag = n[s + 1], r.usernameFragment = n[s + 1];
            break;
          default:
            r[n[s]] === void 0 && (r[n[s]] = n[s + 1]);
            break;
        }
      return r;
    }, e.writeCandidate = function(t) {
      const n = [];
      n.push(t.foundation);
      const r = t.component;
      r === "rtp" ? n.push(1) : r === "rtcp" ? n.push(2) : n.push(r), n.push(t.protocol.toUpperCase()), n.push(t.priority), n.push(t.address || t.ip), n.push(t.port);
      const s = t.type;
      return n.push("typ"), n.push(s), s !== "host" && t.relatedAddress && t.relatedPort !== void 0 && (n.push("raddr"), n.push(t.relatedAddress), n.push("rport"), n.push(t.relatedPort)), t.tcpType && t.protocol.toLowerCase() === "tcp" && (n.push("tcptype"), n.push(t.tcpType)), (t.usernameFragment || t.ufrag) && (n.push("ufrag"), n.push(t.usernameFragment || t.ufrag)), "candidate:" + n.join(" ");
    }, e.parseIceOptions = function(t) {
      return t.substring(14).split(" ");
    }, e.parseRtpMap = function(t) {
      let n = t.substring(9).split(" ");
      const r = {
        payloadType: parseInt(n.shift(), 10)
        // was: id
      };
      return n = n[0].split("/"), r.name = n[0], r.clockRate = parseInt(n[1], 10), r.channels = n.length === 3 ? parseInt(n[2], 10) : 1, r.numChannels = r.channels, r;
    }, e.writeRtpMap = function(t) {
      let n = t.payloadType;
      t.preferredPayloadType !== void 0 && (n = t.preferredPayloadType);
      const r = t.channels || t.numChannels || 1;
      return "a=rtpmap:" + n + " " + t.name + "/" + t.clockRate + (r !== 1 ? "/" + r : "") + `\r
`;
    }, e.parseExtmap = function(t) {
      const n = t.substring(9).split(" ");
      return {
        id: parseInt(n[0], 10),
        direction: n[0].indexOf("/") > 0 ? n[0].split("/")[1] : "sendrecv",
        uri: n[1],
        attributes: n.slice(2).join(" ")
      };
    }, e.writeExtmap = function(t) {
      return "a=extmap:" + (t.id || t.preferredId) + (t.direction && t.direction !== "sendrecv" ? "/" + t.direction : "") + " " + t.uri + (t.attributes ? " " + t.attributes : "") + `\r
`;
    }, e.parseFmtp = function(t) {
      const n = {};
      let r;
      const s = t.substring(t.indexOf(" ") + 1).split(";");
      for (let a = 0; a < s.length; a++)
        r = s[a].trim().split("="), n[r[0].trim()] = r[1];
      return n;
    }, e.writeFmtp = function(t) {
      let n = "", r = t.payloadType;
      if (t.preferredPayloadType !== void 0 && (r = t.preferredPayloadType), t.parameters && Object.keys(t.parameters).length) {
        const s = [];
        Object.keys(t.parameters).forEach((a) => {
          t.parameters[a] !== void 0 ? s.push(a + "=" + t.parameters[a]) : s.push(a);
        }), n += "a=fmtp:" + r + " " + s.join(";") + `\r
`;
      }
      return n;
    }, e.parseRtcpFb = function(t) {
      const n = t.substring(t.indexOf(" ") + 1).split(" ");
      return {
        type: n.shift(),
        parameter: n.join(" ")
      };
    }, e.writeRtcpFb = function(t) {
      let n = "", r = t.payloadType;
      return t.preferredPayloadType !== void 0 && (r = t.preferredPayloadType), t.rtcpFeedback && t.rtcpFeedback.length && t.rtcpFeedback.forEach((s) => {
        n += "a=rtcp-fb:" + r + " " + s.type + (s.parameter && s.parameter.length ? " " + s.parameter : "") + `\r
`;
      }), n;
    }, e.parseSsrcMedia = function(t) {
      const n = t.indexOf(" "), r = {
        ssrc: parseInt(t.substring(7, n), 10)
      }, s = t.indexOf(":", n);
      return s > -1 ? (r.attribute = t.substring(n + 1, s), r.value = t.substring(s + 1)) : r.attribute = t.substring(n + 1), r;
    }, e.parseSsrcGroup = function(t) {
      const n = t.substring(13).split(" ");
      return {
        semantics: n.shift(),
        ssrcs: n.map((r) => parseInt(r, 10))
      };
    }, e.getMid = function(t) {
      const n = e.matchPrefix(t, "a=mid:")[0];
      if (n)
        return n.substring(6);
    }, e.parseFingerprint = function(t) {
      const n = t.substring(14).split(" ");
      return {
        algorithm: n[0].toLowerCase(),
        // algorithm is case-sensitive in Edge.
        value: n[1].toUpperCase()
        // the definition is upper-case in RFC 4572.
      };
    }, e.getDtlsParameters = function(t, n) {
      return {
        role: "auto",
        fingerprints: e.matchPrefix(t + n, "a=fingerprint:").map(e.parseFingerprint)
      };
    }, e.writeDtlsParameters = function(t, n) {
      let r = "a=setup:" + n + `\r
`;
      return t.fingerprints.forEach((s) => {
        r += "a=fingerprint:" + s.algorithm + " " + s.value + `\r
`;
      }), r;
    }, e.parseCryptoLine = function(t) {
      const n = t.substring(9).split(" ");
      return {
        tag: parseInt(n[0], 10),
        cryptoSuite: n[1],
        keyParams: n[2],
        sessionParams: n.slice(3)
      };
    }, e.writeCryptoLine = function(t) {
      return "a=crypto:" + t.tag + " " + t.cryptoSuite + " " + (typeof t.keyParams == "object" ? e.writeCryptoKeyParams(t.keyParams) : t.keyParams) + (t.sessionParams ? " " + t.sessionParams.join(" ") : "") + `\r
`;
    }, e.parseCryptoKeyParams = function(t) {
      if (t.indexOf("inline:") !== 0)
        return null;
      const n = t.substring(7).split("|");
      return {
        keyMethod: "inline",
        keySalt: n[0],
        lifeTime: n[1],
        mkiValue: n[2] ? n[2].split(":")[0] : void 0,
        mkiLength: n[2] ? n[2].split(":")[1] : void 0
      };
    }, e.writeCryptoKeyParams = function(t) {
      return t.keyMethod + ":" + t.keySalt + (t.lifeTime ? "|" + t.lifeTime : "") + (t.mkiValue && t.mkiLength ? "|" + t.mkiValue + ":" + t.mkiLength : "");
    }, e.getCryptoParameters = function(t, n) {
      return e.matchPrefix(t + n, "a=crypto:").map(e.parseCryptoLine);
    }, e.getIceParameters = function(t, n) {
      const r = e.matchPrefix(t + n, "a=ice-ufrag:")[0], s = e.matchPrefix(t + n, "a=ice-pwd:")[0];
      return r && s ? {
        usernameFragment: r.substring(12),
        password: s.substring(10)
      } : null;
    }, e.writeIceParameters = function(t) {
      let n = "a=ice-ufrag:" + t.usernameFragment + `\r
a=ice-pwd:` + t.password + `\r
`;
      return t.iceLite && (n += `a=ice-lite\r
`), n;
    }, e.parseRtpParameters = function(t) {
      const n = {
        codecs: [],
        headerExtensions: [],
        fecMechanisms: [],
        rtcp: []
      }, s = e.splitLines(t)[0].split(" ");
      n.profile = s[2];
      for (let o = 3; o < s.length; o++) {
        const c = s[o], d = e.matchPrefix(t, "a=rtpmap:" + c + " ")[0];
        if (d) {
          const l = e.parseRtpMap(d), u = e.matchPrefix(t, "a=fmtp:" + c + " ");
          switch (l.parameters = u.length ? e.parseFmtp(u[0]) : {}, l.rtcpFeedback = e.matchPrefix(t, "a=rtcp-fb:" + c + " ").map(e.parseRtcpFb), n.codecs.push(l), l.name.toUpperCase()) {
            case "RED":
            case "ULPFEC":
              n.fecMechanisms.push(l.name.toUpperCase());
              break;
          }
        }
      }
      e.matchPrefix(t, "a=extmap:").forEach((o) => {
        n.headerExtensions.push(e.parseExtmap(o));
      });
      const a = e.matchPrefix(t, "a=rtcp-fb:* ").map(e.parseRtcpFb);
      return n.codecs.forEach((o) => {
        a.forEach((c) => {
          o.rtcpFeedback.find((l) => l.type === c.type && l.parameter === c.parameter) || o.rtcpFeedback.push(c);
        });
      }), n;
    }, e.writeRtpDescription = function(t, n) {
      let r = "";
      r += "m=" + t + " ", r += n.codecs.length > 0 ? "9" : "0", r += " " + (n.profile || "UDP/TLS/RTP/SAVPF") + " ", r += n.codecs.map((a) => a.preferredPayloadType !== void 0 ? a.preferredPayloadType : a.payloadType).join(" ") + `\r
`, r += `c=IN IP4 0.0.0.0\r
`, r += `a=rtcp:9 IN IP4 0.0.0.0\r
`, n.codecs.forEach((a) => {
        r += e.writeRtpMap(a), r += e.writeFmtp(a), r += e.writeRtcpFb(a);
      });
      let s = 0;
      return n.codecs.forEach((a) => {
        a.maxptime > s && (s = a.maxptime);
      }), s > 0 && (r += "a=maxptime:" + s + `\r
`), n.headerExtensions && n.headerExtensions.forEach((a) => {
        r += e.writeExtmap(a);
      }), r;
    }, e.parseRtpEncodingParameters = function(t) {
      const n = [], r = e.parseRtpParameters(t), s = r.fecMechanisms.indexOf("RED") !== -1, a = r.fecMechanisms.indexOf("ULPFEC") !== -1, o = e.matchPrefix(t, "a=ssrc:").map((h) => e.parseSsrcMedia(h)).filter((h) => h.attribute === "cname"), c = o.length > 0 && o[0].ssrc;
      let d;
      const l = e.matchPrefix(t, "a=ssrc-group:FID").map((h) => h.substring(17).split(" ").map((g) => parseInt(g, 10)));
      l.length > 0 && l[0].length > 1 && l[0][0] === c && (d = l[0][1]), r.codecs.forEach((h) => {
        if (h.name.toUpperCase() === "RTX" && h.parameters.apt) {
          let f = {
            ssrc: c,
            codecPayloadType: parseInt(h.parameters.apt, 10)
          };
          c && d && (f.rtx = {
            ssrc: d
          }), n.push(f), s && (f = JSON.parse(JSON.stringify(f)), f.fec = {
            ssrc: c,
            mechanism: a ? "red+ulpfec" : "red"
          }, n.push(f));
        }
      }), n.length === 0 && c && n.push({
        ssrc: c
      });
      let u = e.matchPrefix(t, "b=");
      return u.length && (u[0].indexOf("b=TIAS:") === 0 ? u = parseInt(u[0].substring(7), 10) : u[0].indexOf("b=AS:") === 0 ? u = parseInt(u[0].substring(5), 10) * 1e3 * 0.95 - 2e3 * 8 : u = void 0, n.forEach((h) => {
        h.maxBitrate = u;
      })), n;
    }, e.parseRtcpParameters = function(t) {
      const n = {}, r = e.matchPrefix(t, "a=ssrc:").map((o) => e.parseSsrcMedia(o)).filter((o) => o.attribute === "cname")[0];
      r && (n.cname = r.value, n.ssrc = r.ssrc);
      const s = e.matchPrefix(t, "a=rtcp-rsize");
      n.reducedSize = s.length > 0, n.compound = s.length === 0;
      const a = e.matchPrefix(t, "a=rtcp-mux");
      return n.mux = a.length > 0, n;
    }, e.writeRtcpParameters = function(t) {
      let n = "";
      return t.reducedSize && (n += `a=rtcp-rsize\r
`), t.mux && (n += `a=rtcp-mux\r
`), t.ssrc !== void 0 && t.cname && (n += "a=ssrc:" + t.ssrc + " cname:" + t.cname + `\r
`), n;
    }, e.parseMsid = function(t) {
      let n;
      const r = e.matchPrefix(t, "a=msid:");
      if (r.length === 1)
        return n = r[0].substring(7).split(" "), {
          stream: n[0],
          track: n[1]
        };
      const s = e.matchPrefix(t, "a=ssrc:").map((a) => e.parseSsrcMedia(a)).filter((a) => a.attribute === "msid");
      if (s.length > 0)
        return n = s[0].value.split(" "), {
          stream: n[0],
          track: n[1]
        };
    }, e.parseSctpDescription = function(t) {
      const n = e.parseMLine(t), r = e.matchPrefix(t, "a=max-message-size:");
      let s;
      r.length > 0 && (s = parseInt(r[0].substring(19), 10)), isNaN(s) && (s = 65536);
      const a = e.matchPrefix(t, "a=sctp-port:");
      if (a.length > 0)
        return {
          port: parseInt(a[0].substring(12), 10),
          protocol: n.fmt,
          maxMessageSize: s
        };
      const o = e.matchPrefix(t, "a=sctpmap:");
      if (o.length > 0) {
        const c = o[0].substring(10).split(" ");
        return {
          port: parseInt(c[0], 10),
          protocol: c[1],
          maxMessageSize: s
        };
      }
    }, e.writeSctpDescription = function(t, n) {
      let r = [];
      return t.protocol !== "DTLS/SCTP" ? r = ["m=" + t.kind + " 9 " + t.protocol + " " + n.protocol + `\r
`, `c=IN IP4 0.0.0.0\r
`, "a=sctp-port:" + n.port + `\r
`] : r = ["m=" + t.kind + " 9 " + t.protocol + " " + n.port + `\r
`, `c=IN IP4 0.0.0.0\r
`, "a=sctpmap:" + n.port + " " + n.protocol + ` 65535\r
`], n.maxMessageSize !== void 0 && r.push("a=max-message-size:" + n.maxMessageSize + `\r
`), r.join("");
    }, e.generateSessionId = function() {
      return Math.random().toString().substr(2, 22);
    }, e.writeSessionBoilerplate = function(t, n, r) {
      let s;
      const a = n !== void 0 ? n : 2;
      return t ? s = t : s = e.generateSessionId(), `v=0\r
o=` + (r || "thisisadapterortc") + " " + s + " " + a + ` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`;
    }, e.getDirection = function(t, n) {
      const r = e.splitLines(t);
      for (let s = 0; s < r.length; s++)
        switch (r[s]) {
          case "a=sendrecv":
          case "a=sendonly":
          case "a=recvonly":
          case "a=inactive":
            return r[s].substring(2);
        }
      return n ? e.getDirection(n) : "sendrecv";
    }, e.getKind = function(t) {
      return e.splitLines(t)[0].split(" ")[0].substring(2);
    }, e.isRejected = function(t) {
      return t.split(" ", 2)[1] === "0";
    }, e.parseMLine = function(t) {
      const r = e.splitLines(t)[0].substring(2).split(" ");
      return {
        kind: r[0],
        port: parseInt(r[1], 10),
        protocol: r[2],
        fmt: r.slice(3).join(" ")
      };
    }, e.parseOLine = function(t) {
      const r = e.matchPrefix(t, "o=")[0].substring(2).split(" ");
      return {
        username: r[0],
        sessionId: r[1],
        sessionVersion: parseInt(r[2], 10),
        netType: r[3],
        addressType: r[4],
        address: r[5]
      };
    }, e.isValidSDP = function(t) {
      if (typeof t != "string" || t.length === 0)
        return !1;
      const n = e.splitLines(t);
      for (let r = 0; r < n.length; r++)
        if (n[r].length < 2 || n[r].charAt(1) !== "=")
          return !1;
      return !0;
    }, i.exports = e;
  })(tr)), tr.exports;
}
var nd = fh(), $t = /* @__PURE__ */ Xu(nd), ph = /* @__PURE__ */ el({ __proto__: null, default: $t }, [nd]);
function ci(i) {
  if (!i.RTCIceCandidate || i.RTCIceCandidate && "foundation" in i.RTCIceCandidate.prototype)
    return;
  const e = i.RTCIceCandidate;
  i.RTCIceCandidate = function(n) {
    if (typeof n == "object" && n.candidate && n.candidate.indexOf("a=") === 0 && (n = JSON.parse(JSON.stringify(n)), n.candidate = n.candidate.substring(2)), n.candidate && n.candidate.length) {
      const r = new e(n), s = $t.parseCandidate(n.candidate);
      for (const a in s)
        a in r || Object.defineProperty(r, a, {
          value: s[a]
        });
      return r.toJSON = function() {
        return {
          candidate: r.candidate,
          sdpMid: r.sdpMid,
          sdpMLineIndex: r.sdpMLineIndex,
          usernameFragment: r.usernameFragment
        };
      }, r;
    }
    return new e(n);
  }, i.RTCIceCandidate.prototype = e.prototype, jt(i, "icecandidate", (t) => (t.candidate && Object.defineProperty(t, "candidate", {
    value: new i.RTCIceCandidate(t.candidate),
    writable: "false"
  }), t));
}
function qr(i) {
  !i.RTCIceCandidate || i.RTCIceCandidate && "relayProtocol" in i.RTCIceCandidate.prototype || jt(i, "icecandidate", (e) => {
    if (e.candidate) {
      const t = $t.parseCandidate(e.candidate.candidate);
      t.type === "relay" && (e.candidate.relayProtocol = {
        0: "tls",
        1: "tcp",
        2: "udp"
      }[t.priority >> 24]);
    }
    return e;
  });
}
function di(i, e) {
  if (!i.RTCPeerConnection || e.browser === "chrome" && e.version > 102 || e.browser === "firefox" && e.version >= 113)
    return;
  "sctp" in i.RTCPeerConnection.prototype || Object.defineProperty(i.RTCPeerConnection.prototype, "sctp", {
    get() {
      return typeof this._sctp > "u" ? null : this._sctp;
    }
  });
  const t = function(o) {
    if (!o || !o.sdp)
      return !1;
    const c = $t.splitSections(o.sdp);
    return c.shift(), c.some((d) => {
      const l = $t.parseMLine(d);
      return l && l.kind === "application" && l.protocol.indexOf("SCTP") !== -1;
    });
  }, n = function(o) {
    const c = o.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);
    if (c === null || c.length < 2)
      return -1;
    const d = parseInt(c[1], 10);
    return d !== d ? -1 : d;
  }, r = function(o) {
    let c = 65536;
    return e.browser === "firefox" && (e.version < 57 ? o === -1 ? c = 16384 : c = 2147483637 : e.version < 60 ? c = e.version === 57 ? 65535 : 65536 : c = 2147483637), c;
  }, s = function(o, c) {
    let d = 65536;
    e.browser === "firefox" && e.version === 57 && (d = 65535);
    const l = $t.matchPrefix(o.sdp, "a=max-message-size:");
    return l.length > 0 ? d = parseInt(l[0].substring(19), 10) : e.browser === "firefox" && c !== -1 && (d = 2147483637), d;
  }, a = i.RTCPeerConnection.prototype.setRemoteDescription;
  i.RTCPeerConnection.prototype.setRemoteDescription = function() {
    if (this._sctp = null, e.browser === "chrome" && e.version >= 76 && this.getConfiguration().sdpSemantics === "plan-b" && Object.defineProperty(this, "sctp", {
      get() {
        return typeof this._sctp > "u" ? null : this._sctp;
      },
      enumerable: !0,
      configurable: !0
    }), t(arguments[0])) {
      const c = n(arguments[0]), d = r(c), l = s(arguments[0], c);
      let u;
      d === 0 && l === 0 ? u = Number.POSITIVE_INFINITY : d === 0 || l === 0 ? u = Math.max(d, l) : u = Math.min(d, l);
      const h = {};
      Object.defineProperty(h, "maxMessageSize", {
        get() {
          return u;
        }
      }), this._sctp = h;
    }
    return a.apply(this, arguments);
  };
}
function li(i, e) {
  if (!(i.RTCPeerConnection && "createDataChannel" in i.RTCPeerConnection.prototype) || e.browser === "chrome" && e.version >= 149 || e.browser === "firefox" && e.version > 60)
    return;
  function t(r, s) {
    const a = r.send;
    r.send = function() {
      const c = arguments[0], d = c.length || c.size || c.byteLength;
      if (r.readyState === "open" && s.sctp && d > s.sctp.maxMessageSize)
        throw new TypeError("Message too large (can send a maximum of " + s.sctp.maxMessageSize + " bytes)");
      return a.apply(r, arguments);
    };
  }
  const n = i.RTCPeerConnection.prototype.createDataChannel;
  i.RTCPeerConnection.prototype.createDataChannel = function() {
    const s = n.apply(this, arguments);
    return t(s, this), s;
  }, jt(i, "datachannel", (r) => (t(r.channel, r.target), r));
}
function jr(i) {
  if (!i.RTCPeerConnection || "connectionState" in i.RTCPeerConnection.prototype)
    return;
  const e = i.RTCPeerConnection.prototype;
  Object.defineProperty(e, "connectionState", {
    get() {
      return {
        completed: "connected",
        checking: "connecting"
      }[this.iceConnectionState] || this.iceConnectionState;
    },
    enumerable: !0,
    configurable: !0
  }), Object.defineProperty(e, "onconnectionstatechange", {
    get() {
      return this._onconnectionstatechange || null;
    },
    set(t) {
      this._onconnectionstatechange && (this.removeEventListener("connectionstatechange", this._onconnectionstatechange), delete this._onconnectionstatechange), t && this.addEventListener("connectionstatechange", this._onconnectionstatechange = t);
    },
    enumerable: !0,
    configurable: !0
  }), ["setLocalDescription", "setRemoteDescription"].forEach((t) => {
    const n = e[t];
    e[t] = function() {
      return this._connectionstatechangepoly || (this._connectionstatechangepoly = (r) => {
        const s = r.target;
        if (s._lastConnectionState !== s.connectionState) {
          s._lastConnectionState = s.connectionState;
          const a = new Event("connectionstatechange", r);
          s.dispatchEvent(a);
        }
        return r;
      }, this.addEventListener("iceconnectionstatechange", this._connectionstatechangepoly)), n.apply(this, arguments);
    };
  });
}
function Vr(i, e) {
  if (!i.RTCPeerConnection || e.browser === "chrome" && e.version >= 71 || e.browser === "safari" && e._safariVersion >= 13.1)
    return;
  const t = i.RTCPeerConnection.prototype.setRemoteDescription;
  i.RTCPeerConnection.prototype.setRemoteDescription = function(r) {
    if (r && r.sdp && r.sdp.indexOf(`
a=extmap-allow-mixed`) !== -1) {
      const s = r.sdp.split(`
`).filter((a) => a.trim() !== "a=extmap-allow-mixed").join(`
`);
      i.RTCSessionDescription && r instanceof i.RTCSessionDescription ? arguments[0] = new i.RTCSessionDescription({
        type: r.type,
        sdp: s
      }) : r.sdp = s;
    }
    return t.apply(this, arguments);
  };
}
function ui(i, e) {
  if (!(i.RTCPeerConnection && i.RTCPeerConnection.prototype))
    return;
  const t = i.RTCPeerConnection.prototype.addIceCandidate;
  !t || t.length === 0 || (i.RTCPeerConnection.prototype.addIceCandidate = function() {
    return arguments[0] ? (e.browser === "chrome" && e.version < 78 || e.browser === "firefox" && e.version < 68 || e.browser === "safari") && arguments[0] && arguments[0].candidate === "" ? Promise.resolve() : t.apply(this, arguments) : (arguments[1] && arguments[1].apply(null), Promise.resolve());
  });
}
function hi(i, e) {
  if (!(i.RTCPeerConnection && i.RTCPeerConnection.prototype))
    return;
  const t = i.RTCPeerConnection.prototype.setLocalDescription;
  !t || t.length === 0 || (i.RTCPeerConnection.prototype.setLocalDescription = function() {
    let r = arguments[0] || {};
    if (typeof r != "object" || r.type && r.sdp)
      return t.apply(this, arguments);
    if (r = {
      type: r.type,
      sdp: r.sdp
    }, !r.type)
      switch (this.signalingState) {
        case "stable":
        case "have-local-offer":
        case "have-remote-pranswer":
          r.type = "offer";
          break;
        default:
          r.type = "answer";
          break;
      }
    return r.sdp || r.type !== "offer" && r.type !== "answer" ? t.apply(this, [r]) : (r.type === "offer" ? this.createOffer : this.createAnswer).apply(this).then((a) => t.apply(this, [a]));
  });
}
var mh = /* @__PURE__ */ Object.freeze({ __proto__: null, removeExtmapAllowMixed: Vr, shimAddIceCandidateNullOrEmpty: ui, shimConnectionState: jr, shimMaxMessageSize: di, shimParameterlessSetLocalDescription: hi, shimRTCIceCandidate: ci, shimRTCIceCandidateRelayProtocol: qr, shimSendThrowTypeError: li });
function gh() {
  let i = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, e = i.window, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {
    shimChrome: !0,
    shimFirefox: !0,
    shimSafari: !0
  };
  const n = Ms, r = uh(e), s = {
    browserDetails: r,
    commonShim: mh,
    extractVersion: wn,
    disableLog: dh,
    disableWarnings: lh,
    // Expose sdp as a convenience. For production apps include directly.
    sdp: ph
  };
  switch (r.browser) {
    case "chrome":
      if (!Sa || !Fr || !t.shimChrome)
        return n("Chrome shim is not included in this adapter release."), s;
      if (r.version === null)
        return n("Chrome shim can not determine version, not shimming."), s;
      n("adapter.js shimming chrome."), s.browserShim = Sa, ui(e, r), hi(e), Rc(e, r), Ic(e), Fr(e, r), Mc(e, r), Lc(e, r), Ac(e), Dc(e, r), xc(e, r), ci(e), qr(e), jr(e), di(e, r), li(e, r), Vr(e, r);
      break;
    case "firefox":
      if (!Ca || !Br || !t.shimFirefox)
        return n("Firefox shim is not included in this adapter release."), s;
      n("adapter.js shimming firefox."), s.browserShim = Ca, ui(e, r), hi(e), Nc(e, r), Br(e, r), Fc(e, r), Uc(e), jc(e), Bc(e), qc(e), Vc(e), Wc(e, r), Hc(e, r), Kc(e, r), Gc(e, r), ci(e), jr(e), di(e, r), li(e, r);
      break;
    case "safari":
      if (!wa || !t.shimSafari)
        return n("Safari shim is not included in this adapter release."), s;
      n("adapter.js shimming safari."), s.browserShim = wa, ui(e, r), hi(e), Xc(e), ed(e), Qc(e), zc(e), Jc(e), Zc(e), Yc(e), td(e), ci(e), qr(e), di(e, r), li(e, r), Vr(e, r);
      break;
    default:
      n("Unsupported browser!");
      break;
  }
  return s;
}
gh({
  window: typeof window > "u" ? void 0 : window
});
var Wr, id;
class Ee extends (id = Promise) {
  // eslint-disable-next-line @typescript-eslint/no-useless-constructor
  constructor(e) {
    super(e);
  }
  catch(e) {
    return super.catch(e);
  }
  static reject(e) {
    return super.reject(e);
  }
  static all(e) {
    return super.all(e);
  }
  static race(e) {
    return super.race(e);
  }
}
Wr = Ee;
Ee.resolve = (i) => Reflect.get(id, "resolve", Wr).call(Wr, i);
const vh = /version\/(\d+(\.?_?\d+)+)/i;
let nr;
function ke(i) {
  let e = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
  if (typeof navigator > "u")
    return;
  const t = navigator.userAgent.toLowerCase();
  if (nr === void 0 || e) {
    const n = bh.find((r) => r.test.test(t));
    nr = n == null ? void 0 : n.describe(t);
  }
  return nr;
}
const bh = [
  {
    test: /firefox|iceweasel|fxios/i,
    describe(i) {
      return {
        name: "Firefox",
        version: fi(/(?:firefox|iceweasel|fxios)[\s/](\d+(\.?_?\d+)+)/i, i),
        os: i.toLowerCase().includes("fxios") ? "iOS" : void 0,
        osVersion: ir(i)
      };
    }
  },
  {
    test: /chrom|crios|crmo/i,
    describe(i) {
      return {
        name: "Chrome",
        version: fi(/(?:chrome|chromium|crios|crmo)\/(\d+(\.?_?\d+)+)/i, i),
        os: i.toLowerCase().includes("crios") ? "iOS" : void 0,
        osVersion: ir(i)
      };
    }
  },
  /* Safari */
  {
    test: /safari|applewebkit/i,
    describe(i) {
      return {
        name: "Safari",
        version: fi(vh, i),
        os: i.includes("mobile/") ? "iOS" : "macOS",
        osVersion: ir(i)
      };
    }
  }
];
function fi(i, e) {
  let t = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 1;
  const n = e.match(i);
  return n && n.length >= t && n[t] || "";
}
function ir(i) {
  return i.includes("mac os") ? fi(/\(.+?(\d+_\d+(:?_\d+)?)/, i, 1).replace(/_/g, ".") : void 0;
}
var yh = "2.23.0";
const kh = yh, Th = 17, rd = 0, Hr = 1, sd = 2, Sh = sd;
class tt extends Error {
  constructor(e, t, n) {
    super(t || "an error has occurred"), this.name = "LiveKitError", this.code = e, typeof (n == null ? void 0 : n.cause) < "u" && (this.cause = n == null ? void 0 : n.cause);
  }
}
class Fe extends tt {
}
var J;
(function(i) {
  i[i.NotAllowed = 0] = "NotAllowed", i[i.ServerUnreachable = 1] = "ServerUnreachable", i[i.InternalError = 2] = "InternalError", i[i.Cancelled = 3] = "Cancelled", i[i.LeaveRequest = 4] = "LeaveRequest", i[i.Timeout = 5] = "Timeout", i[i.WebSocket = 6] = "WebSocket", i[i.ServiceNotFound = 7] = "ServiceNotFound";
})(J || (J = {}));
class L extends Fe {
  constructor(e, t, n, r) {
    super(1, e), this.name = "ConnectionError", this.status = n, this.reason = t, this.context = r, this.reasonName = J[t];
  }
  static notAllowed(e, t, n) {
    return new L(e, J.NotAllowed, t, n);
  }
  static timeout(e) {
    return new L(e, J.Timeout);
  }
  static leaveRequest(e, t) {
    return new L(e, J.LeaveRequest, void 0, t);
  }
  static internal(e, t) {
    return new L(e, J.InternalError, void 0, t);
  }
  static cancelled(e) {
    return new L(e, J.Cancelled);
  }
  static serverUnreachable(e, t) {
    return new L(e, J.ServerUnreachable, t);
  }
  static websocket(e, t, n) {
    return new L(e, J.WebSocket, t, n);
  }
  static serviceNotFound(e, t) {
    return new L(e, J.ServiceNotFound, void 0, t);
  }
}
function Ch(i) {
  return i.reason === J.Cancelled ? !1 : i.reason === J.NotAllowed ? i.status === 403 : !0;
}
class Ds extends tt {
  constructor(e) {
    super(21, e ?? "device is unsupported"), this.name = "DeviceUnsupportedError";
  }
}
class dt extends tt {
  constructor(e) {
    super(20, e ?? "track is invalid"), this.name = "TrackInvalidError";
  }
}
class wh extends tt {
  constructor(e) {
    super(10, e || "unsupported server"), this.name = "UnsupportedServer";
  }
}
class $ extends tt {
  constructor(e) {
    super(12, e || "unexpected connection state"), this.name = "UnexpectedConnectionState";
  }
}
class St extends tt {
  constructor(e) {
    super(13, e || "unable to negotiate"), this.name = "NegotiationError";
  }
}
class Eh extends tt {
  constructor(e) {
    super(14, e || "unable to publish data"), this.name = "PublishDataError";
  }
}
class _a extends tt {
  constructor(e, t) {
    super(15, e), this.name = "PublishTrackError", this.status = t;
  }
}
class Pa extends Fe {
  constructor(e, t) {
    super(15, e), this.name = "SignalRequestError", this.reason = t, this.reasonName = typeof t == "string" ? t : Mt[t];
  }
}
var te;
(function(i) {
  i[i.AlreadyOpened = 0] = "AlreadyOpened", i[i.AbnormalEnd = 1] = "AbnormalEnd", i[i.DecodeFailed = 2] = "DecodeFailed", i[i.LengthExceeded = 3] = "LengthExceeded", i[i.Incomplete = 4] = "Incomplete", i[i.HandlerAlreadyRegistered = 7] = "HandlerAlreadyRegistered", i[i.EncryptionTypeMismatch = 8] = "EncryptionTypeMismatch", i[i.HeaderTooLarge = 9] = "HeaderTooLarge", i[i.PayloadTooLarge = 10] = "PayloadTooLarge";
})(te || (te = {}));
class ce extends Fe {
  constructor(e, t) {
    super(16, e), this.name = "DataStreamError", this.reason = t, this.reasonName = te[t];
  }
}
class Ht extends tt {
  constructor(e) {
    super(18, e), this.name = "SignalReconnectError";
  }
}
var ki;
(function(i) {
  i.PermissionDenied = "PermissionDenied", i.NotFound = "NotFound", i.DeviceInUse = "DeviceInUse", i.Other = "Other";
})(ki || (ki = {}));
(function(i) {
  function e(t) {
    if (t && "name" in t)
      return t.name === "NotFoundError" || t.name === "DevicesNotFoundError" ? i.NotFound : t.name === "NotAllowedError" || t.name === "PermissionDeniedError" ? i.PermissionDenied : t.name === "NotReadableError" || t.name === "TrackStartError" ? i.DeviceInUse : i.Other;
  }
  i.getFailure = e;
})(ki || (ki = {}));
class Q {
}
Q.setTimeout = function() {
  return setTimeout(...arguments);
};
Q.setInterval = // eslint-disable-next-line @typescript-eslint/no-implied-eval
function() {
  return setInterval(...arguments);
};
Q.clearTimeout = function() {
  return clearTimeout(...arguments);
};
Q.clearInterval = function() {
  return clearInterval(...arguments);
};
var _;
(function(i) {
  i.Connected = "connected", i.Reconnecting = "reconnecting", i.SignalReconnecting = "signalReconnecting", i.Reconnected = "reconnected", i.Disconnected = "disconnected", i.ConnectionStateChanged = "connectionStateChanged", i.Moved = "moved", i.MediaDevicesChanged = "mediaDevicesChanged", i.ParticipantConnected = "participantConnected", i.ParticipantDisconnected = "participantDisconnected", i.TrackPublished = "trackPublished", i.TrackSubscribed = "trackSubscribed", i.TrackSubscriptionFailed = "trackSubscriptionFailed", i.TrackUnpublished = "trackUnpublished", i.TrackUnsubscribed = "trackUnsubscribed", i.TrackMuted = "trackMuted", i.TrackUnmuted = "trackUnmuted", i.LocalTrackPublished = "localTrackPublished", i.LocalTrackUnpublished = "localTrackUnpublished", i.LocalAudioSilenceDetected = "localAudioSilenceDetected", i.ActiveSpeakersChanged = "activeSpeakersChanged", i.ParticipantMetadataChanged = "participantMetadataChanged", i.ParticipantNameChanged = "participantNameChanged", i.ParticipantAttributesChanged = "participantAttributesChanged", i.ParticipantActive = "participantActive", i.RoomMetadataChanged = "roomMetadataChanged", i.DataReceived = "dataReceived", i.SipDTMFReceived = "sipDTMFReceived", i.TranscriptionReceived = "transcriptionReceived", i.ConnectionQualityChanged = "connectionQualityChanged", i.TrackStreamStateChanged = "trackStreamStateChanged", i.TrackSubscriptionPermissionChanged = "trackSubscriptionPermissionChanged", i.TrackSubscriptionStatusChanged = "trackSubscriptionStatusChanged", i.AudioPlaybackStatusChanged = "audioPlaybackChanged", i.VideoPlaybackStatusChanged = "videoPlaybackChanged", i.MediaDevicesError = "mediaDevicesError", i.ParticipantPermissionsChanged = "participantPermissionsChanged", i.SignalConnected = "signalConnected", i.RecordingStatusChanged = "recordingStatusChanged", i.ParticipantEncryptionStatusChanged = "participantEncryptionStatusChanged", i.EncryptionError = "encryptionError", i.DCBufferStatusChanged = "dcBufferStatusChanged", i.ActiveDeviceChanged = "activeDeviceChanged", i.ChatMessage = "chatMessage", i.LocalTrackSubscribed = "localTrackSubscribed", i.MetricsReceived = "metricsReceived", i.DataTrackPublished = "dataTrackPublished", i.DataTrackUnpublished = "dataTrackUnpublished", i.LocalDataTrackPublished = "localDataTrackPublished", i.LocalDataTrackUnpublished = "localDataTrackUnpublished";
})(_ || (_ = {}));
var A;
(function(i) {
  i.TrackPublished = "trackPublished", i.TrackSubscribed = "trackSubscribed", i.TrackSubscriptionFailed = "trackSubscriptionFailed", i.TrackUnpublished = "trackUnpublished", i.TrackUnsubscribed = "trackUnsubscribed", i.TrackMuted = "trackMuted", i.TrackUnmuted = "trackUnmuted", i.LocalTrackPublished = "localTrackPublished", i.LocalTrackUnpublished = "localTrackUnpublished", i.LocalTrackCpuConstrained = "localTrackCpuConstrained", i.LocalSenderCreated = "localSenderCreated", i.ParticipantMetadataChanged = "participantMetadataChanged", i.ParticipantNameChanged = "participantNameChanged", i.DataReceived = "dataReceived", i.SipDTMFReceived = "sipDTMFReceived", i.TranscriptionReceived = "transcriptionReceived", i.IsSpeakingChanged = "isSpeakingChanged", i.ConnectionQualityChanged = "connectionQualityChanged", i.TrackStreamStateChanged = "trackStreamStateChanged", i.TrackSubscriptionPermissionChanged = "trackSubscriptionPermissionChanged", i.TrackSubscriptionStatusChanged = "trackSubscriptionStatusChanged", i.TrackCpuConstrained = "trackCpuConstrained", i.MediaDevicesError = "mediaDevicesError", i.AudioStreamAcquired = "audioStreamAcquired", i.ParticipantPermissionsChanged = "participantPermissionsChanged", i.PCTrackAdded = "pcTrackAdded", i.AttributesChanged = "attributesChanged", i.LocalTrackSubscribed = "localTrackSubscribed", i.ChatMessage = "chatMessage", i.Active = "active";
})(A || (A = {}));
var P;
(function(i) {
  i.TransportsCreated = "transportsCreated", i.Connected = "connected", i.Disconnected = "disconnected", i.Resuming = "resuming", i.Resumed = "resumed", i.Restarting = "restarting", i.Restarted = "restarted", i.SignalResumed = "signalResumed", i.SignalRestarted = "signalRestarted", i.Closing = "closing", i.MediaTrackAdded = "mediaTrackAdded", i.ActiveSpeakersUpdate = "activeSpeakersUpdate", i.DataPacketReceived = "dataPacketReceived", i.RTPVideoMapUpdate = "rtpVideoMapUpdate", i.DCBufferStatusChanged = "dcBufferStatusChanged", i.ParticipantUpdate = "participantUpdate", i.RoomUpdate = "roomUpdate", i.SpeakersChanged = "speakersChanged", i.StreamStateChanged = "streamStateChanged", i.ConnectionQualityUpdate = "connectionQualityUpdate", i.SubscriptionError = "subscriptionError", i.SubscriptionPermissionUpdate = "subscriptionPermissionUpdate", i.RemoteMute = "remoteMute", i.SubscribedQualityUpdate = "subscribedQualityUpdate", i.LocalTrackUnpublished = "localTrackUnpublished", i.LocalTrackSubscribed = "localTrackSubscribed", i.Offline = "offline", i.SignalRequestResponse = "signalRequestResponse", i.SignalConnected = "signalConnected", i.RoomMoved = "roomMoved", i.PublishDataTrackResponse = "publishDataTrackResponse", i.UnPublishDataTrackResponse = "unPublishDataTrackResponse", i.DataTrackSubscriberHandles = "dataTrackSubscriberHandles", i.DataTrackPacketReceived = "dataTrackPacketReceived", i.Joined = "joined", i.TokenRefreshed = "tokenRefreshed", i.ServerRegionsReported = "serverRegionsReported", i.RequestSubscribedCodecRefresh = "requestSubscribedCodecRefresh";
})(P || (P = {}));
var I;
(function(i) {
  i.Message = "message", i.Muted = "muted", i.Unmuted = "unmuted", i.Restarted = "restarted", i.Ended = "ended", i.Subscribed = "subscribed", i.Unsubscribed = "unsubscribed", i.CpuConstrained = "cpuConstrained", i.UpdateSettings = "updateSettings", i.UpdateSubscription = "updateSubscription", i.AudioPlaybackStarted = "audioPlaybackStarted", i.AudioPlaybackFailed = "audioPlaybackFailed", i.AudioSilenceDetected = "audioSilenceDetected", i.VisibilityChanged = "visibilityChanged", i.VideoDimensionsChanged = "videoDimensionsChanged", i.VideoPlaybackStarted = "videoPlaybackStarted", i.VideoPlaybackFailed = "videoPlaybackFailed", i.ElementAttached = "elementAttached", i.ElementDetached = "elementDetached", i.UpstreamPaused = "upstreamPaused", i.UpstreamResumed = "upstreamResumed", i.SubscriptionPermissionChanged = "subscriptionPermissionChanged", i.SubscriptionStatusChanged = "subscriptionStatusChanged", i.SubscriptionFailed = "subscriptionFailed", i.TrackProcessorUpdate = "trackProcessorUpdate", i.AudioTrackFeatureUpdate = "audioTrackFeatureUpdate", i.TranscriptionReceived = "transcriptionReceived", i.TimeSyncUpdate = "timeSyncUpdate", i.PreConnectBufferFlushed = "preConnectBufferFlushed";
})(I || (I = {}));
function rr(i) {
  const e = {};
  for (const n of Object.entries(i)) {
    var t = x(n, 2);
    const r = t[0], s = t[1];
    s !== void 0 && (e[r] = s);
  }
  return e;
}
function sr(i, e) {
  return i && e ? "".concat(i, "x").concat(e) : void 0;
}
function Kr(i) {
  return Math.round(i * 1e4) / 1e4;
}
function _h(i) {
  const e = i.jitterBufferDelay, t = i.jitterBufferEmittedCount;
  return e !== void 0 && t ? Kr(e / t) : void 0;
}
function Ph(i, e) {
  if (i.playoutDelay !== void 0)
    return Kr(i.playoutDelay);
  const t = e == null ? void 0 : e.totalPlayoutDelay, n = e == null ? void 0 : e.totalSamplesCount;
  return t !== void 0 && n ? Kr(t / n) : void 0;
}
function Gr(i) {
  var e, t;
  const n = /* @__PURE__ */ new Map(), r = [], s = [], a = [];
  let o;
  i.forEach((m) => n.set(m.id, m));
  const c = (m) => {
    var y;
    return m.codecId ? (y = n.get(m.codecId)) === null || y === void 0 ? void 0 : y.mimeType : void 0;
  }, d = (m, y) => m[y] ? n.get(m[y]) : void 0;
  i.forEach((m) => {
    switch (m.type) {
      case "inbound-rtp": {
        const y = d(m, "playoutId");
        s.push(rr({
          kind: m.kind,
          ssrc: m.ssrc,
          mid: m.mid,
          // matches `streamTrackID` in the track's own log context
          trackId: m.trackIdentifier,
          codec: c(m),
          decoder: m.decoderImplementation,
          resolution: sr(m.frameWidth, m.frameHeight),
          fps: m.framesPerSecond,
          bytesReceived: m.bytesReceived,
          packetsReceived: m.packetsReceived,
          packetsLost: m.packetsLost,
          packetsDiscarded: m.packetsDiscarded,
          // frames received without frames decoded is a decode failure
          framesReceived: m.framesReceived,
          framesDecoded: m.framesDecoded,
          framesDropped: m.framesDropped,
          keyFramesDecoded: m.keyFramesDecoded,
          freezeCount: m.freezeCount,
          totalFreezesDuration: m.totalFreezesDuration,
          pauseCount: m.pauseCount,
          nackCount: m.nackCount,
          pliCount: m.pliCount,
          firCount: m.firCount,
          jitter: m.jitter,
          jitterBuffer: _h(m),
          playoutDelay: Ph(m, y),
          audioLevel: m.audioLevel,
          totalSamplesReceived: m.totalSamplesReceived,
          concealedSamples: m.concealedSamples
        }));
        break;
      }
      case "outbound-rtp": {
        const y = d(m, "remoteId"), k = d(m, "mediaSourceId");
        a.push(rr({
          kind: m.kind,
          ssrc: m.ssrc,
          mid: m.mid,
          rid: m.rid,
          trackId: k == null ? void 0 : k.trackIdentifier,
          active: m.active,
          codec: c(m),
          encoder: m.encoderImplementation,
          resolution: sr(m.frameWidth, m.frameHeight),
          fps: m.framesPerSecond,
          // what the source produces, to tell a stalled capture from a stalled encoder
          captureResolution: sr(k == null ? void 0 : k.width, k == null ? void 0 : k.height),
          captureFps: k == null ? void 0 : k.framesPerSecond,
          audioLevel: k == null ? void 0 : k.audioLevel,
          targetBitrate: m.targetBitrate,
          bytesSent: m.bytesSent,
          packetsSent: m.packetsSent,
          retransmittedPacketsSent: m.retransmittedPacketsSent,
          framesEncoded: m.framesEncoded,
          keyFramesEncoded: m.keyFramesEncoded,
          limitedBy: m.qualityLimitationReason === "none" ? void 0 : m.qualityLimitationReason,
          nackCount: m.nackCount,
          pliCount: m.pliCount,
          firCount: m.firCount,
          // loss, jitter and RTT are only known from what the remote reports
          remotePacketsLost: y == null ? void 0 : y.packetsLost,
          remoteFractionLost: y == null ? void 0 : y.fractionLost,
          remoteJitter: y == null ? void 0 : y.jitter,
          remoteRoundTripTime: y == null ? void 0 : y.roundTripTime
        }));
        break;
      }
      case "transport":
        o = m;
        break;
      case "candidate-pair":
        r.push(m);
        break;
    }
  });
  const l = o == null ? void 0 : o.selectedCandidatePairId, u = (t = (e = l ? n.get(l) : void 0) !== null && e !== void 0 ? e : r.find((m) => m.selected)) !== null && t !== void 0 ? t : r.find((m) => m.nominated), h = u != null && u.localCandidateId ? n.get(u.localCandidateId) : void 0, f = u != null && u.remoteCandidateId ? n.get(u.remoteCandidateId) : void 0, g = rr({
    ice: o == null ? void 0 : o.iceState,
    dtls: o == null ? void 0 : o.dtlsState,
    route: h && f ? "".concat(h.candidateType, "/").concat(h.protocol, " -> ").concat(f.candidateType) : void 0,
    network: h == null ? void 0 : h.networkType,
    currentRoundTripTime: u == null ? void 0 : u.currentRoundTripTime,
    // the send bandwidth estimate; no RTP stream reports it
    availableOutgoingBitrate: u == null ? void 0 : u.availableOutgoingBitrate,
    availableIncomingBitrate: u == null ? void 0 : u.availableIncomingBitrate,
    bytesSent: u == null ? void 0 : u.bytesSent,
    bytesReceived: u == null ? void 0 : u.bytesReceived,
    candidatePairChanges: o == null ? void 0 : o.selectedCandidatePairChanges
  });
  return {
    connection: Object.keys(g).length > 0 ? g : void 0,
    outbound: a.length > 0 ? a : void 0,
    inbound: s.length > 0 ? s : void 0
  };
}
function Rh(i) {
  return typeof i > "u" ? i : typeof structuredClone == "function" ? typeof i == "object" && i !== null ? structuredClone(Object.assign({}, i)) : structuredClone(i) : JSON.parse(JSON.stringify(i));
}
class Y {
  constructor(e, t, n, r, s) {
    if (typeof e == "object")
      this.width = e.width, this.height = e.height, this.aspectRatio = e.aspectRatio, this.encoding = {
        maxBitrate: e.maxBitrate,
        maxFramerate: e.maxFramerate,
        priority: e.priority
      };
    else if (t !== void 0 && n !== void 0)
      this.width = e, this.height = t, this.aspectRatio = e / t, this.encoding = {
        maxBitrate: n,
        maxFramerate: r,
        priority: s
      };
    else
      throw new TypeError("Unsupported options: provide at least width, height and maxBitrate");
  }
  get resolution() {
    return {
      width: this.width,
      height: this.height,
      frameRate: this.encoding.maxFramerate,
      aspectRatio: this.aspectRatio
    };
  }
}
const Ih = ["vp8", "h264"], Mh = ["vp8", "h264", "vp9", "av1", "h265"];
function ad(i) {
  return !!Ih.find((e) => e === i);
}
const Ah = ad;
var Ra;
(function(i) {
  i[i.PREFER_REGRESSION = 0] = "PREFER_REGRESSION", i[i.SIMULCAST = 1] = "SIMULCAST", i[i.REGRESSION = 2] = "REGRESSION";
})(Ra || (Ra = {}));
var zr;
(function(i) {
  i.telephone = {
    maxBitrate: 12e3
  }, i.speech = {
    maxBitrate: 24e3
  }, i.music = {
    maxBitrate: 48e3
  }, i.musicStereo = {
    maxBitrate: 64e3
  }, i.musicHighQuality = {
    maxBitrate: 96e3
  }, i.musicHighQualityStereo = {
    maxBitrate: 128e3
  };
})(zr || (zr = {}));
const Fn = {
  h90: new Y(160, 90, 9e4, 20),
  h180: new Y(320, 180, 16e4, 20),
  h216: new Y(384, 216, 18e4, 20),
  h360: new Y(640, 360, 45e4, 20),
  h540: new Y(960, 540, 8e5, 25),
  h720: new Y(1280, 720, 17e5, 30),
  h1080: new Y(1920, 1080, 3e6, 30),
  h1440: new Y(2560, 1440, 5e6, 30),
  h2160: new Y(3840, 2160, 8e6, 30)
}, Jr = {
  h120: new Y(160, 120, 7e4, 20),
  h180: new Y(240, 180, 125e3, 20),
  h240: new Y(320, 240, 14e4, 20),
  h360: new Y(480, 360, 33e4, 20),
  h480: new Y(640, 480, 5e5, 20),
  h540: new Y(720, 540, 6e5, 25),
  h720: new Y(960, 720, 13e5, 30),
  h1080: new Y(1440, 1080, 23e5, 30),
  h1440: new Y(1920, 1440, 38e5, 30)
}, Os = {
  h360fps3: new Y(640, 360, 2e5, 3, "medium"),
  h360fps15: new Y(640, 360, 4e5, 15, "medium"),
  h720fps5: new Y(1280, 720, 8e5, 5, "medium"),
  h720fps15: new Y(1280, 720, 15e5, 15, "medium"),
  h720fps30: new Y(1280, 720, 2e6, 30, "medium"),
  h1080fps15: new Y(1920, 1080, 25e5, 15, "medium"),
  h1080fps30: new Y(1920, 1080, 5e6, 30, "medium"),
  // original resolution, without resizing
  original: new Y(0, 0, 7e6, 30, "medium")
};
function od(i, e, t) {
  var n, r, s, a;
  const o = ld(i ?? {}), c = o.optionsWithoutProcessor, d = o.audioProcessor, l = o.videoProcessor, u = e == null ? void 0 : e.processor, h = t == null ? void 0 : t.processor, f = c ?? {};
  return f.audio === !0 && (f.audio = {}), f.video === !0 && (f.video = {}), f.audio && (Qr(f.audio, e), (n = (s = f.audio).deviceId) !== null && n !== void 0 || (s.deviceId = {
    ideal: "default"
  }), (d || u) && (f.audio.processor = d ?? u)), f.video && (Qr(f.video, t), (r = (a = f.video).deviceId) !== null && r !== void 0 || (a.deviceId = {
    ideal: "default"
  }), (l || h) && (f.video.processor = l ?? h)), f;
}
function Qr(i, e) {
  return Object.keys(e).forEach((t) => {
    i[t] === void 0 && (i[t] = e[t]);
  }), i;
}
function Ls(i) {
  var e, t, n, r;
  const s = {};
  if (i.video)
    if (typeof i.video == "object") {
      const a = {}, o = a, c = i.video;
      Object.keys(c).forEach((d) => {
        switch (d) {
          case "resolution":
            Qr(o, c.resolution);
            break;
          default:
            o[d] = c[d];
        }
      }), s.video = a, (e = (n = s.video).deviceId) !== null && e !== void 0 || (n.deviceId = {
        ideal: "default"
      });
    } else
      s.video = i.video ? {
        deviceId: {
          ideal: "default"
        }
      } : !1;
  else
    s.video = !1;
  return i.audio ? typeof i.audio == "object" ? (s.audio = i.audio, (t = (r = s.audio).deviceId) !== null && t !== void 0 || (r.deviceId = {
    ideal: "default"
  })) : s.audio = {
    deviceId: {
      ideal: "default"
    }
  } : s.audio = !1, s;
}
function cd(i) {
  return p(this, arguments, void 0, function(e) {
    let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 200;
    return (function* () {
      const n = dd();
      if (!n)
        return !1;
      let r, s;
      try {
        s = n.createAnalyser(), s.fftSize = 2048;
        const a = s.frequencyBinCount, o = new Uint8Array(a);
        r = n.createMediaStreamSource(new MediaStream([e.mediaStreamTrack])), r.connect(s);
        const c = () => n.state === "running";
        if (!c()) {
          try {
            yield Promise.race([n.resume(), be(200)]);
          } catch {
          }
          if (!c())
            return !1;
        }
        return yield be(t), s.getByteTimeDomainData(o), !o.some((l) => l !== 128 && l !== 0);
      } finally {
        r == null || r.disconnect(), s == null || s.disconnect(), yield n.close().catch(() => {
        });
      }
    })();
  });
}
function dd() {
  var i;
  const e = (
    // @ts-ignore
    typeof window < "u" && (window.AudioContext || window.webkitAudioContext)
  );
  if (e) {
    const t = new e({
      latencyHint: "interactive"
    });
    if (t.state === "suspended" && typeof window < "u" && (!((i = window.document) === null || i === void 0) && i.body)) {
      const n = () => p(this, void 0, void 0, function* () {
        var r;
        try {
          t.state === "suspended" && (yield t.resume());
        } catch (s) {
          console.warn("Error trying to auto-resume audio context", s);
        } finally {
          (r = window.document.body) === null || r === void 0 || r.removeEventListener("click", n);
        }
      });
      t.addEventListener("statechange", () => {
        var r;
        t.state === "closed" && ((r = window.document.body) === null || r === void 0 || r.removeEventListener("click", n));
      }), window.document.body.addEventListener("click", n);
    }
    return t;
  }
}
function Dh(i) {
  return i === "audioinput" ? w.Source.Microphone : i === "videoinput" ? w.Source.Camera : w.Source.Unknown;
}
function Yr(i) {
  return i === w.Source.Microphone ? "audioinput" : i === w.Source.Camera ? "videoinput" : void 0;
}
function Oh(i) {
  var e, t;
  let n = (e = i.video) !== null && e !== void 0 ? e : !0;
  return i.resolution && i.resolution.width > 0 && i.resolution.height > 0 && (n = typeof n == "boolean" ? {} : n, qt() ? n = Object.assign(Object.assign({}, n), {
    width: {
      max: i.resolution.width
    },
    height: {
      max: i.resolution.height
    },
    frameRate: i.resolution.frameRate
  }) : n = Object.assign(Object.assign({}, n), {
    width: {
      ideal: i.resolution.width
    },
    height: {
      ideal: i.resolution.height
    },
    frameRate: i.resolution.frameRate
  })), {
    audio: (t = i.audio) !== null && t !== void 0 ? t : !1,
    video: n,
    // @ts-expect-error support for experimental display media features
    controller: i.controller,
    selfBrowserSurface: i.selfBrowserSurface,
    surfaceSwitching: i.surfaceSwitching,
    systemAudio: i.systemAudio,
    preferCurrentTab: i.preferCurrentTab
  };
}
function Pn(i) {
  return i.split("/")[1].toLowerCase();
}
function Lh(i) {
  const e = [];
  return i.forEach((t) => {
    t.track !== void 0 && e.push(new ws({
      cid: t.track.mediaStreamID,
      track: t.trackInfo
    }));
  }), e;
}
function j(i) {
  return "mediaStreamTrack" in i ? {
    trackID: i.sid,
    source: i.source,
    muted: i.isMuted,
    enabled: i.mediaStreamTrack.enabled,
    kind: i.kind,
    streamID: i.mediaStreamID,
    streamTrackID: i.mediaStreamTrack.id
  } : {
    trackID: i.trackSid,
    enabled: i.isEnabled,
    muted: i.isMuted,
    trackInfo: Object.assign({
      mimeType: i.mimeType,
      name: i.trackName,
      encrypted: i.isEncrypted,
      kind: i.kind,
      source: i.source
    }, i.track ? j(i.track) : {})
  };
}
function xh() {
  return typeof RTCRtpReceiver < "u" && typeof RTCRtpReceiver.prototype.getSynchronizationSources == "function";
}
function Nh(i, e) {
  var t;
  i === void 0 && (i = {}), e === void 0 && (e = {});
  const n = [...Object.keys(e), ...Object.keys(i)], r = {};
  for (const s of n)
    i[s] !== e[s] && (r[s] = (t = e[s]) !== null && t !== void 0 ? t : "");
  return r;
}
function ld(i) {
  const e = Object.assign({}, i);
  let t, n;
  return typeof e.audio == "object" && e.audio.processor && (t = e.audio.processor, e.audio = Object.assign(Object.assign({}, e.audio), {
    processor: void 0
  })), typeof e.video == "object" && e.video.processor && (n = e.video.processor, e.video = Object.assign(Object.assign({}, e.video), {
    processor: void 0
  })), {
    audioProcessor: t,
    videoProcessor: n,
    optionsWithoutProcessor: Rh(e)
  };
}
function Uh(i) {
  switch (i) {
    case de.CAMERA:
      return w.Source.Camera;
    case de.MICROPHONE:
      return w.Source.Microphone;
    case de.SCREEN_SHARE:
      return w.Source.ScreenShare;
    case de.SCREEN_SHARE_AUDIO:
      return w.Source.ScreenShareAudio;
    default:
      return w.Source.Unknown;
  }
}
function Ia(i, e) {
  return i.width * i.height < e.width * e.height;
}
function Fh(i, e) {
  var t;
  return (t = i.layers) === null || t === void 0 ? void 0 : t.find((n) => n.quality === e);
}
function Bh(i, e) {
  return p(this, arguments, void 0, function(t, n) {
    let r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : [];
    return (function* () {
      var s;
      if (typeof document > "u" || t.readyState === "ended" || t.muted || !t.enabled)
        return !1;
      const a = typeof HTMLVideoElement.prototype.requestVideoFrameCallback == "function", o = r.find((h) => h instanceof HTMLVideoElement && h.srcObject instanceof MediaStream && h.srcObject.getVideoTracks().includes(t) && // without requestVideoFrameCallback we depend on `loadeddata`, which is one-shot: an element
      // that already decoded a frame (readyState >= HAVE_CURRENT_DATA) never fires it again.
      // Leave those alone and set up our own element, which starts out empty.
      (a || h.readyState < 2)), c = o ?? document.createElement("video");
      o || (c.playsInline = !0, c.muted = !0, c.srcObject = new MediaStream([t]), c.play().catch((h) => {
        V.debug("could not play element while waiting for the first video frame", {
          error: h
        });
      }));
      let d, l, u;
      try {
        return yield new Promise((h) => {
          d = setTimeout(() => h(!1), n), a ? l = c.requestVideoFrameCallback(() => h(!0)) : (u = () => h(!0), c.addEventListener("loadeddata", u));
        });
      } finally {
        clearTimeout(d), l !== void 0 && ((s = c.cancelVideoFrameCallback) === null || s === void 0 || s.call(c, l)), u && c.removeEventListener("loadeddata", u), o || (c.pause(), c.srcObject = null);
      }
    })();
  });
}
const qh = 5e3, kn = [];
var Oe;
(function(i) {
  i[i.LOW = 0] = "LOW", i[i.MEDIUM = 1] = "MEDIUM", i[i.HIGH = 2] = "HIGH";
})(Oe || (Oe = {}));
class w extends Me.EventEmitter {
  /**
   * indicates current state of stream, it'll indicate `paused` if the track
   * has been paused by congestion controller
   */
  get streamState() {
    return this._streamState;
  }
  /** @internal */
  setStreamState(e) {
    this._streamState !== e && this.log.debug("stream state changed: ".concat(this._streamState, " -> ").concat(e)), this._streamState = e;
  }
  constructor(e, t) {
    let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
    var r;
    super(), this.attachedElements = [], this.isMuted = !1, this._streamState = w.StreamState.Active, this.isInBackground = !1, this._currentBitrate = 0, this.finalStatsLogged = !1, this.log = V, this.appVisibilityChangedListener = () => {
      this.backgroundTimeout && clearTimeout(this.backgroundTimeout), document.visibilityState === "hidden" ? this.backgroundTimeout = setTimeout(() => this.handleAppVisibilityChanged(), qh) : this.handleAppVisibilityChanged();
    }, this.loggerContextCb = n.loggerContextCb, this.log = me((r = n.loggerName) !== null && r !== void 0 ? r : ne.Track, () => this.logContext), this.setMaxListeners(100), this.kind = t, this._mediaStreamTrack = e, this._mediaStreamID = e.id, this.source = w.Source.Unknown;
  }
  get logContext() {
    var e;
    return Object.assign(Object.assign({}, (e = this.loggerContextCb) === null || e === void 0 ? void 0 : e.call(this)), j(this));
  }
  /** current receive bits per second */
  get currentBitrate() {
    return this._currentBitrate;
  }
  get mediaStreamTrack() {
    return this._mediaStreamTrack;
  }
  /**
   * @internal
   * used for keep mediaStream's first id, since it's id might change
   * if we disable/enable a track
   */
  get mediaStreamID() {
    return this._mediaStreamID;
  }
  attach(e) {
    let t = "audio";
    this.kind === w.Kind.Video && (t = "video"), this.attachedElements.length === 0 && this.kind === w.Kind.Video && this.addAppVisibilityListener(), e || (t === "audio" && (kn.forEach((s) => {
      s.parentElement === null && !e && (e = s);
    }), e && kn.splice(kn.indexOf(e), 1)), e || (e = document.createElement(t))), this.attachedElements.includes(e) || this.attachedElements.push(e), Jt(this.mediaStreamTrack, e);
    const n = e.srcObject.getTracks(), r = n.some((s) => s.kind === "audio");
    return e.play().then(() => {
      this.emit(r ? I.AudioPlaybackStarted : I.VideoPlaybackStarted);
    }).catch((s) => {
      s.name === "NotAllowedError" ? this.emit(r ? I.AudioPlaybackFailed : I.VideoPlaybackFailed, s) : s.name === "AbortError" ? this.log.debug("".concat(r ? "audio" : "video", " playback aborted, likely due to new play request")) : this.log.warn("could not playback ".concat(r ? "audio" : "video"), {
        error: s
      }), r && e && n.some((a) => a.kind === "video") && s.name === "NotAllowedError" && (e.muted = !0, e.play().catch(() => {
      }));
    }), this.emit(I.ElementAttached, e), e;
  }
  detach(e) {
    try {
      if (e) {
        Xt(this.mediaStreamTrack, e);
        const n = this.attachedElements.indexOf(e);
        return n >= 0 && (this.attachedElements.splice(n, 1), this.recycleElement(e), this.emit(I.ElementDetached, e)), e;
      }
      const t = [];
      return this.attachedElements.forEach((n) => {
        Xt(this.mediaStreamTrack, n), t.push(n), this.recycleElement(n), this.emit(I.ElementDetached, n);
      }), this.attachedElements = [], t;
    } finally {
      this.attachedElements.length === 0 && this.removeAppVisibilityListener();
    }
  }
  stop() {
    this.log.debug("stopping track"), this.stopMonitor(), this._mediaStreamTrack.stop();
  }
  enable() {
    this._mediaStreamTrack.enabled = !0;
  }
  disable() {
    this._mediaStreamTrack.enabled = !1;
  }
  /* @internal */
  stopMonitor() {
    this.monitorInterval && clearInterval(this.monitorInterval), this.timeSyncHandle !== void 0 && (cancelAnimationFrame(this.timeSyncHandle), this.timeSyncHandle = void 0), this.logFinalStats();
  }
  /**
   * Dumps the raw stats of the track as it ends, once: a track that stops
   * between two of the room's stats dumps is gone by the time the next one runs.
   */
  logFinalStats() {
    this.finalStatsLogged || (this.finalStatsLogged = !0, this.getRTCStatsReport().then((e) => {
      e && this.log.info("final track stats", Gr(e));
    }).catch((e) => this.log.debug("could not collect final track stats", {
      error: e
    })));
  }
  /** @internal */
  updateLoggerOptions(e) {
    e.loggerContextCb && (this.loggerContextCb = e.loggerContextCb), e.loggerName && (this.log = me(e.loggerName, () => this.logContext));
  }
  recycleElement(e) {
    if (e instanceof HTMLAudioElement) {
      let t = !0;
      e.pause(), kn.forEach((n) => {
        n.parentElement || (t = !1);
      }), t && kn.push(e);
    }
  }
  handleAppVisibilityChanged() {
    return p(this, void 0, void 0, function* () {
      this.isInBackground = document.visibilityState === "hidden", !this.isInBackground && this.kind === w.Kind.Video && setTimeout(() => this.attachedElements.forEach((e) => e.play().catch(() => {
      })), 0);
    });
  }
  addAppVisibilityListener() {
    _e() ? (this.isInBackground = document.visibilityState === "hidden", document.addEventListener("visibilitychange", this.appVisibilityChangedListener)) : this.isInBackground = !1;
  }
  removeAppVisibilityListener() {
    _e() && document.removeEventListener("visibilitychange", this.appVisibilityChangedListener);
  }
}
function Jt(i, e) {
  let t;
  e.srcObject instanceof MediaStream ? t = e.srcObject : t = new MediaStream();
  let n;
  i.kind === "audio" ? n = t.getAudioTracks() : n = t.getVideoTracks(), n.includes(i) || (n.forEach((r) => {
    t.removeTrack(r);
  }), t.addTrack(i)), (!qt() || !(e instanceof HTMLVideoElement)) && (e.autoplay = !0), e.muted = t.getAudioTracks().length === 0, e instanceof HTMLVideoElement && (e.playsInline = !0), e.srcObject !== t && (e.srcObject = t, (qt() || Bt()) && e instanceof HTMLVideoElement && setTimeout(() => {
    e.srcObject = t, e.play().catch(() => {
    });
  }, 0));
}
function Xt(i, e) {
  if (e.srcObject instanceof MediaStream) {
    const t = e.srcObject;
    t.removeTrack(i), t.getTracks().length > 0 ? e.srcObject = t : e.srcObject = null;
  }
}
(function(i) {
  let e;
  (function(d) {
    d.Audio = "audio", d.Video = "video", d.Unknown = "unknown";
  })(e = i.Kind || (i.Kind = {}));
  let t;
  (function(d) {
    d.Camera = "camera", d.Microphone = "microphone", d.ScreenShare = "screen_share", d.ScreenShareAudio = "screen_share_audio", d.Unknown = "unknown";
  })(t = i.Source || (i.Source = {}));
  let n;
  (function(d) {
    d.Active = "active", d.Paused = "paused", d.Unknown = "unknown";
  })(n = i.StreamState || (i.StreamState = {}));
  function r(d) {
    switch (d) {
      case e.Audio:
        return We.AUDIO;
      case e.Video:
        return We.VIDEO;
      default:
        return We.DATA;
    }
  }
  i.kindToProto = r;
  function s(d) {
    switch (d) {
      case We.AUDIO:
        return e.Audio;
      case We.VIDEO:
        return e.Video;
      default:
        return e.Unknown;
    }
  }
  i.kindFromProto = s;
  function a(d) {
    switch (d) {
      case t.Camera:
        return de.CAMERA;
      case t.Microphone:
        return de.MICROPHONE;
      case t.ScreenShare:
        return de.SCREEN_SHARE;
      case t.ScreenShareAudio:
        return de.SCREEN_SHARE_AUDIO;
      default:
        return de.UNKNOWN;
    }
  }
  i.sourceToProto = a;
  function o(d) {
    switch (d) {
      case de.CAMERA:
        return t.Camera;
      case de.MICROPHONE:
        return t.Microphone;
      case de.SCREEN_SHARE:
        return t.ScreenShare;
      case de.SCREEN_SHARE_AUDIO:
        return t.ScreenShareAudio;
      default:
        return t.Unknown;
    }
  }
  i.sourceFromProto = o;
  function c(d) {
    switch (d) {
      case Dr.ACTIVE:
        return n.Active;
      case Dr.PAUSED:
        return n.Paused;
      default:
        return n.Unknown;
    }
  }
  i.streamStateFromProto = c;
})(w || (w = {}));
const jh = "|", Zt = "https://aomediacodec.github.io/av1-rtp-spec/#dependency-descriptor-rtp-header-extension";
function ud(i) {
  const e = i.split(jh);
  return e.length > 1 ? [e[0], i.substr(e[0].length + 1)] : [i, ""];
}
function be(i) {
  return new Ee((e) => Q.setTimeout(e, i));
}
function $r() {
  return "addTransceiver" in RTCPeerConnection.prototype;
}
function Xr() {
  return "addTrack" in RTCPeerConnection.prototype;
}
function Vh() {
  if (!("getCapabilities" in RTCRtpSender) || qt() || Bt())
    return !1;
  const i = RTCRtpSender.getCapabilities("video");
  let e = !1;
  if (i) {
    for (const t of i.codecs)
      if (t.mimeType.toLowerCase() === "video/av1") {
        e = !0;
        break;
      }
  }
  return e;
}
function Wh() {
  if (!("getCapabilities" in RTCRtpSender) || Bt())
    return !1;
  if (qt()) {
    const t = ke();
    if (t != null && t.version && Qe(t.version, "16") < 0 || (t == null ? void 0 : t.os) === "iOS" && (t != null && t.osVersion) && Qe(t.osVersion, "16") < 0)
      return !1;
  }
  const i = RTCRtpSender.getCapabilities("video");
  let e = !1;
  if (i) {
    for (const t of i.codecs)
      if (t.mimeType.toLowerCase() === "video/vp9") {
        e = !0;
        break;
      }
  }
  return e;
}
function _t(i) {
  return i === "av1" || i === "vp9";
}
function Hh(i) {
  var e;
  const t = (e = i.getHeaderExtensionsToNegotiate) === null || e === void 0 ? void 0 : e.call(i);
  if (!t || !i.setHeaderExtensionsToNegotiate)
    return !1;
  const n = t.find((r) => r.uri === Zt);
  if (!n)
    return !1;
  if (n.direction !== "stopped")
    return !0;
  n.direction = "sendrecv";
  try {
    return i.setHeaderExtensionsToNegotiate(t), !0;
  } catch {
    return !1;
  }
}
function en(i, e) {
  var t;
  return _t(i) && !!(e != null && e.simulcast) && !!(!((t = e.scalabilityMode) === null || t === void 0) && t.startsWith("L1T"));
}
function hd() {
  const i = ke();
  return Bn() || // Even tho RN runs M114, it does not produce SVC layers when a single encoding
  // is provided. So we'll use the legacy SVC specification for now.
  // TODO: when we upstream libwebrtc, this will need additional verification
  Ue() || (i == null ? void 0 : i.name) === "Chrome" && Qe(i.version, "113") < 0;
}
const Kh = "1.13.6";
function Gh(i) {
  return i ? Qe(i, Kh) > 0 : !1;
}
function Zr(i) {
  return !document || Bn() ? !1 : (i || (i = document.createElement("audio")), "setSinkId" in i);
}
function zh() {
  return typeof RTCPeerConnection > "u" ? !1 : $r() || Xr();
}
function Bt() {
  var i;
  return ((i = ke()) === null || i === void 0 ? void 0 : i.name) === "Firefox";
}
function fd() {
  const i = ke();
  return !!i && i.name === "Chrome" && i.os !== "iOS";
}
function es() {
  return typeof window < "u" && // @ts-ignore
  typeof window.RTCRtpScriptTransform < "u" && !fd();
}
function qt() {
  var i;
  return ((i = ke()) === null || i === void 0 ? void 0 : i.name) === "Safari";
}
function Bn() {
  const i = ke();
  return (i == null ? void 0 : i.name) === "Safari" || (i == null ? void 0 : i.os) === "iOS";
}
function Jh() {
  if (!_e())
    return !1;
  const i = ke();
  return (i == null ? void 0 : i.name) === "Safari" && (i == null ? void 0 : i.os) === "macOS" && navigator.maxTouchPoints > 1;
}
function Qh() {
  var i;
  return ((i = ke()) === null || i === void 0 ? void 0 : i.os) === "iOS" || Jh();
}
function Yh() {
  const i = ke();
  return (i == null ? void 0 : i.name) === "Safari" && i.version.startsWith("17.") || (i == null ? void 0 : i.os) === "iOS" && !!(i != null && i.osVersion) && Qe(i.osVersion, "17") >= 0;
}
function $h(i) {
  return i || (i = ke()), (i == null ? void 0 : i.name) === "Safari" && Qe(i.version, "18.3") > 0 || (i == null ? void 0 : i.os) === "iOS" && !!(i != null && i.osVersion) && Qe(i.osVersion, "18.3") > 0;
}
function pd() {
  var i, e;
  return _e() ? (
    // @ts-expect-error `userAgentData` is not yet part of typescript
    (e = (i = navigator.userAgentData) === null || i === void 0 ? void 0 : i.mobile) !== null && e !== void 0 ? e : /Tablet|iPad|Mobile|Android|BlackBerry/.test(navigator.userAgent)
  ) : !1;
}
function Xh() {
  const i = ke(), e = "17.2";
  if (i)
    return i.name !== "Safari" && i.os !== "iOS" || i.os === "iOS" && i.osVersion && Qe(i.osVersion, e) >= 0 ? !0 : i.name === "Safari" && Qe(i.version, e) >= 0;
}
function _e() {
  return typeof document < "u";
}
function Ue() {
  return navigator.product == "ReactNative";
}
function hn(i) {
  return i.hostname.endsWith(".livekit.cloud") || i.hostname.endsWith(".livekit.run");
}
function ar(i) {
  return hn(i) ? i.hostname.split(".")[0] : null;
}
function md() {
  if (global && global.LiveKitReactNativeGlobal)
    return global.LiveKitReactNativeGlobal;
}
function gd() {
  if (!Ue())
    return;
  let i = md();
  if (i)
    return i.platform;
}
function Ma() {
  if (_e())
    return window.devicePixelRatio;
  if (Ue()) {
    let i = md();
    if (i)
      return i.devicePixelRatio;
  }
  return 1;
}
function Qe(i, e) {
  const t = i.split("."), n = e.split("."), r = Math.min(t.length, n.length);
  for (let s = 0; s < r; ++s) {
    const a = parseInt(t[s], 10), o = parseInt(n[s], 10);
    if (a > o) return 1;
    if (a < o) return -1;
    if (s === r - 1 && a === o) return 0;
  }
  return i === "" && e !== "" ? -1 : e === "" ? 1 : t.length == n.length ? 0 : t.length < n.length ? -1 : 1;
}
function Zh(i) {
  for (const e of i)
    e.target.handleResize(e);
}
function ef(i) {
  for (const e of i)
    e.target.handleVisibilityChanged(e);
}
let or = null;
const Aa = () => (or || (or = new ResizeObserver(Zh)), or);
let cr = null;
const Da = () => (cr || (cr = new IntersectionObserver(ef, {
  root: null,
  rootMargin: "0px"
})), cr);
function tf(i) {
  var e;
  const t = new oc({
    capabilities: i,
    sdk: cc.JS,
    protocol: Th,
    clientProtocol: Sh,
    version: kh
  });
  return Ue() && (t.os = (e = gd()) !== null && e !== void 0 ? e : ""), t;
}
function Oa() {
  let i = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 16, e = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 16, t = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1, n = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
  const r = document.createElement("canvas");
  r.width = i, r.height = e;
  const s = r.getContext("2d");
  s == null || s.fillRect(0, 0, r.width, r.height), n && s && (s.beginPath(), s.arc(i / 2, e / 2, 50, 0, Math.PI * 2, !0), s.closePath(), s.fillStyle = "grey", s.fill());
  const o = r.captureStream().getTracks(), c = x(o, 1), d = c[0];
  if (!d)
    throw Error("Could not get empty media stream video track");
  return d.enabled = t, d;
}
let lt, ts;
const ns = /* @__PURE__ */ new Set();
function vd() {
  if (!lt) {
    const n = new AudioContext(), r = n.createOscillator(), s = n.createGain();
    s.gain.setValueAtTime(0, 0);
    const a = n.createMediaStreamDestination();
    r.connect(s), s.connect(a), r.start();
    var i = a.stream.getAudioTracks(), e = x(i, 1);
    if (lt = e[0], !lt)
      throw n.close().catch(() => {
      }), Error("Could not get empty media stream audio track");
    lt.enabled = !1, ts = n;
  }
  const t = lt.clone();
  return ns.add(t), t;
}
function La(i) {
  return p(this, void 0, void 0, function* () {
    if (!ns.delete(i) || (i.stop(), ns.size > 0))
      return;
    const e = ts;
    lt == null || lt.stop(), lt = void 0, ts = void 0, yield e == null ? void 0 : e.close();
  });
}
class ye {
  get isResolved() {
    return this._isResolved;
  }
  constructor(e, t) {
    this._isResolved = !1, this.onFinally = t, this.promise = new Promise((n, r) => p(this, void 0, void 0, function* () {
      this.resolve = n, this.reject = r, e && (yield e(n, r));
    })).finally(() => {
      var n;
      this._isResolved = !0, (n = this.onFinally) === null || n === void 0 || n.call(this);
    });
  }
}
function bd(i) {
  return Mh.includes(i);
}
function tn(i) {
  if (typeof i == "string" || typeof i == "number")
    return i;
  if (Array.isArray(i))
    return i[0];
  if (i.exact !== void 0)
    return Array.isArray(i.exact) ? i.exact[0] : i.exact;
  if (i.ideal !== void 0)
    return Array.isArray(i.ideal) ? i.ideal[0] : i.ideal;
  throw Error("could not unwrap constraint");
}
function nf(i) {
  return typeof i == "object" && i !== null && "name" in i && (i.name === "NotAllowedError" || i.name === "SecurityError" || i.name === "PermissionDeniedError" || i.name === "PermissionDismissedError");
}
const yd = /* @__PURE__ */ new WeakSet();
function rf(i) {
  typeof i == "object" && i !== null && yd.add(i);
}
function sf(i) {
  return typeof i == "object" && i !== null && yd.has(i);
}
function af(i) {
  return i.startsWith("http") ? i.replace(/^(http)/, "ws") : i;
}
function qn(i) {
  return i.startsWith("ws") ? i.replace(/^(ws)/, "http") : i;
}
function of(i, e) {
  return i.segments.map((t) => {
    let n = t.id, r = t.text, s = t.language, a = t.startTime, o = t.endTime, c = t.final;
    var d;
    const l = (d = e.get(n)) !== null && d !== void 0 ? d : Date.now(), u = Date.now();
    return c ? e.delete(n) : e.set(n, l), {
      id: n,
      text: r,
      startTime: Number.parseInt(a.toString()),
      endTime: Number.parseInt(o.toString()),
      final: c,
      language: s,
      firstReceivedTime: l,
      lastReceivedTime: u
    };
  });
}
function cf(i) {
  const e = i.id, t = i.timestamp, n = i.message, r = i.editTimestamp;
  return {
    id: e,
    timestamp: Number.parseInt(t.toString()),
    editTimestamp: r ? Number.parseInt(r.toString()) : void 0,
    message: n
  };
}
function xa(i) {
  switch (i.reason) {
    case J.LeaveRequest:
      return i.context;
    case J.Cancelled:
      return De.CLIENT_INITIATED;
    case J.NotAllowed:
      return De.USER_REJECTED;
    case J.ServerUnreachable:
      return De.JOIN_FAILURE;
    default:
      return De.UNKNOWN_REASON;
  }
}
function Kt(i) {
  return i !== void 0 ? Number(i) : void 0;
}
function Je(i) {
  return i !== void 0 ? BigInt(i) : void 0;
}
function nn(i) {
  return !!i && !(i instanceof MediaStreamTrack) && i.isLocal;
}
function et(i) {
  return !!i && i.kind == w.Kind.Audio;
}
function ft(i) {
  return !!i && i.kind == w.Kind.Video;
}
function qe(i) {
  return nn(i) && ft(i);
}
function $e(i) {
  return nn(i) && et(i);
}
function is(i) {
  return !!i && !i.isLocal;
}
function df(i) {
  return !!i && !i.isLocal;
}
function dr(i) {
  return is(i) && ft(i);
}
function lf(i) {
  return i.isLocal;
}
function uf(i, e) {
  const t = [];
  let n = new TextEncoder().encode(i);
  for (; n.length > e; ) {
    let r = e;
    for (; r > 0; ) {
      const s = n[r];
      if (s !== void 0 && (s & 192) !== 128)
        break;
      r--;
    }
    t.push(n.slice(0, r)), n = n.slice(r);
  }
  return n.length > 0 && t.push(n), t;
}
function pi(i) {
  return new ReadableStream({
    start(e) {
      e.enqueue(i), e.close();
    }
  });
}
function hf(i, e) {
  return wc(this, arguments, function* () {
    const n = i.getReader();
    let r = new Uint8Array(0);
    try {
      for (; ; ) {
        const s = yield ht(n.read()), a = s.done, o = s.value;
        if (a)
          break;
        if (o.byteLength === 0)
          continue;
        const c = new Uint8Array(r.byteLength + o.byteLength);
        for (c.set(r), c.set(o, r.byteLength), r = c; r.byteLength >= e; )
          yield yield ht(r.slice(0, e)), r = r.slice(e);
      }
      r.byteLength > 0 && (yield yield ht(r));
    } finally {
      n.releaseLock();
    }
  });
}
function ff(i) {
  var e;
  const t = i.get("Cache-Control");
  if (t) {
    const n = (e = t.match(/(?:^|[,\s])max-age=(\d+)/)) === null || e === void 0 ? void 0 : e[1];
    if (n)
      return parseInt(n, 10);
  }
}
function kd() {
  return typeof CompressionStream < "u";
}
let lr = null;
function rn() {
  return typeof lr != "boolean" && (lr = pf()), lr;
}
function pf() {
  if (typeof CompressionStream > "u" || typeof DecompressionStream > "u")
    return !1;
  try {
    return new CompressionStream("deflate-raw"), new DecompressionStream("deflate-raw"), !0;
  } catch {
    return !1;
  }
}
function mf() {
  return kd() && !Bt();
}
function Na(i, e) {
  const t = ud(e.id), n = x(t, 2), r = n[1];
  if (r != null && r.startsWith("TR"))
    return r;
  if (i.id.startsWith("TR"))
    return i.id;
}
function gf(i, e) {
  let t = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
  const n = vf(i, e);
  return t ? n : xs(n, "v1");
}
function vf(i, e) {
  const t = new URL(af(i));
  return e.forEach((n, r) => {
    t.searchParams.set(r, n);
  }), xs(t, "rtc");
}
function bf(i) {
  const e = new URL(qn(i));
  return xs(e, "validate");
}
function Td(i) {
  return i.endsWith("/") ? i : "".concat(i, "/");
}
function xs(i, e) {
  return i.pathname = "".concat(Td(i.pathname)).concat(e), i;
}
function Ua(i) {
  if (typeof i == "string")
    return pa.fromJson(JSON.parse(i), {
      ignoreUnknownFields: !0
    });
  if (i instanceof ArrayBuffer)
    return pa.fromBinary(new Uint8Array(i));
  throw new Error("could not decode websocket message: ".concat(typeof i));
}
function yf(i) {
  let e = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "Unknown reason";
  if (i instanceof Error)
    return i.message;
  if (!(i instanceof AbortSignal))
    return e;
  const t = i.reason;
  switch (typeof t) {
    case "string":
      return t;
    case "object":
      return t instanceof Error ? t.message : e;
    default:
      return "toString" in t ? t.toString() : e;
  }
}
function kf(i, e) {
  return i instanceof Error ? i.name && i.message ? "".concat(i.name, ": ").concat(i.message) : i.name : "Encountered unknown ".concat(e, " error: ").concat(String(i));
}
const Tf = 10, Qn = "lk_e2ee", Yn = "lk_e2ee_track_id", Sf = "LKFrameEncryptionKey", Cf = {
  sharedKey: !1,
  ratchetSalt: Sf,
  ratchetWindowSize: 8,
  failureTolerance: Tf,
  keyringSize: 16,
  keySize: 128
};
var Ct;
(function(i) {
  i.SetKey = "setKey", i.RatchetRequest = "ratchetRequest", i.KeyRatcheted = "keyRatcheted";
})(Ct || (Ct = {}));
var Fa;
(function(i) {
  i.KeyRatcheted = "keyRatcheted";
})(Fa || (Fa = {}));
var vt;
(function(i) {
  i.ParticipantEncryptionStatusChanged = "participantEncryptionStatusChanged", i.EncryptionError = "encryptionError";
})(vt || (vt = {}));
var Ba;
(function(i) {
  i.Error = "cryptorError";
})(Ba || (Ba = {}));
function wf() {
  return Ns() || Ef();
}
function Ef() {
  return typeof window < "u" && typeof window.RTCRtpScriptTransform < "u";
}
function Ns() {
  return typeof window < "u" && typeof window.RTCRtpSender < "u" && // @ts-ignore
  typeof window.RTCRtpSender.prototype.createEncodedStreams < "u";
}
function _f(i) {
  var e, t, n, r, s;
  if (((e = i.value) === null || e === void 0 ? void 0 : e.case) !== "sipDtmf" && ((t = i.value) === null || t === void 0 ? void 0 : t.case) !== "metrics" && ((n = i.value) === null || n === void 0 ? void 0 : n.case) !== "speaker" && ((r = i.value) === null || r === void 0 ? void 0 : r.case) !== "transcription" && ((s = i.value) === null || s === void 0 ? void 0 : s.case) !== "encryptedPacket")
    return new ec({
      value: i.value
    });
}
class hg extends Me.EventEmitter {
  constructor() {
    let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    super(), this.latestManuallySetKeyIndex = 0, this.onKeyRatcheted = (t, n, r) => {
      V.debug("key ratcheted event received", {
        ratchetResult: t,
        participantId: n,
        keyIndex: r
      });
    }, this.keyInfoMap = /* @__PURE__ */ new Map(), this.options = Object.assign(Object.assign({}, Cf), e), this.on(Ct.KeyRatcheted, this.onKeyRatcheted);
  }
  /**
   * callback to invoke once a key has been set for a participant
   * @param key
   * @param participantIdentity
   * @param keyIndex
   */
  onSetEncryptionKey(e, t, n) {
    const r = {
      key: e,
      participantIdentity: t,
      keyIndex: n
    };
    if (!this.options.sharedKey && !t)
      throw new Error("participant identity needs to be passed for encryption key if sharedKey option is false");
    this.keyInfoMap.set("".concat(t ?? "shared", "-").concat(n ?? 0), r), n !== void 0 && (this.latestManuallySetKeyIndex = n), this.emit(Ct.SetKey, r, n !== void 0);
  }
  getKeys() {
    return Array.from(this.keyInfoMap.values());
  }
  getLatestManuallySetKeyIndex() {
    return this.latestManuallySetKeyIndex;
  }
  getOptions() {
    return this.options;
  }
  ratchetKey(e, t) {
    this.emit(Ct.RatchetRequest, e, t);
  }
}
var Ti;
(function(i) {
  i[i.InvalidKey = 0] = "InvalidKey", i[i.MissingKey = 1] = "MissingKey", i[i.InternalError = 2] = "InternalError";
})(Ti || (Ti = {}));
class Pf extends tt {
  constructor(e) {
    let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : Ti.InternalError, n = arguments.length > 2 ? arguments[2] : void 0;
    super(40, e), this.reason = t, this.participantIdentity = n;
  }
}
function jn() {
  return es();
}
function Vn(i) {
  return !!(i != null && i.worker) && (Ns() || jn());
}
function Si(i) {
  return !!(i != null && i.timestamp || i != null && i.frameId);
}
function Rf(i) {
  const e = [];
  return i != null && i.timestamp && e.push(ln.PTF_USER_TIMESTAMP), i != null && i.frameId && e.push(ln.PTF_FRAME_ID), e;
}
function If(i) {
  if (!i || i.length === 0)
    return;
  const e = {};
  return i.includes(ln.PTF_USER_TIMESTAMP) && (e.timestamp = !0), i.includes(ln.PTF_FRAME_ID) && (e.frameId = !0), e.timestamp || e.frameId ? e : void 0;
}
function Us(i) {
  let e = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 50, t = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
  var n, r;
  let s;
  const a = (n = t.isImmediate) !== null && n !== void 0 ? n : !1, o = (r = t.callback) !== null && r !== void 0 ? r : !1, c = t.maxWait;
  let d = Date.now(), l = [];
  function u() {
    if (c !== void 0) {
      const f = Date.now() - d;
      if (f + e >= c)
        return c - f;
    }
    return e;
  }
  const h = function() {
    for (var f = arguments.length, g = new Array(f), m = 0; m < f; m++)
      g[m] = arguments[m];
    const y = this;
    return new Promise((k, S) => {
      const R = function() {
        if (s = void 0, d = Date.now(), !a) {
          const T = i.apply(y, g);
          o && o(T), l.forEach((C) => {
            let M = C.resolve;
            return M(T);
          }), l = [];
        }
      }, b = a && s === void 0;
      if (s !== void 0 && Q.clearTimeout(s), s = Q.setTimeout(R, u()), b) {
        const T = i.apply(y, g);
        return o && o(T), k(T);
      }
      l.push({
        resolve: k,
        reject: S
      });
    });
  };
  return h.cancel = function(f) {
    s !== void 0 && Q.clearTimeout(s), l.forEach((g) => {
      let m = g.reject;
      return m(f);
    }), l = [];
  }, h;
}
const Fs = 2e3;
function ji(i, e) {
  if (!e)
    return 0;
  let t, n;
  return "bytesReceived" in i ? (t = i.bytesReceived, n = e.bytesReceived) : "bytesSent" in i && (t = i.bytesSent, n = e.bytesSent), t === void 0 || n === void 0 || i.timestamp === void 0 || e.timestamp === void 0 ? 0 : (t - n) * 8 * 1e3 / (i.timestamp - e.timestamp);
}
class Sd extends w {
  constructor(e, t, n, r, s) {
    super(e, n, s), this.timeSyncLoop = () => {
      var a;
      if (this.listenerCount(I.TimeSyncUpdate) === 0) {
        this.timeSyncHandle = void 0;
        return;
      }
      this.timeSyncHandle = requestAnimationFrame(this.timeSyncLoop);
      const o = (a = this.receiver) === null || a === void 0 ? void 0 : a.getSynchronizationSources()[0];
      if (o) {
        const c = o.timestamp, d = o.rtpTimestamp;
        d && this.rtpTimestamp !== d && (this.emit(I.TimeSyncUpdate, {
          timestamp: c,
          rtpTimestamp: d
        }), this.rtpTimestamp = d);
      }
    }, this.onTimeSyncListenerAdded = (a) => {
      a === I.TimeSyncUpdate && this.timeSyncHandle === void 0 && (this.timeSyncHandle = requestAnimationFrame(this.timeSyncLoop));
    }, this.sid = t, this.receiver = r;
  }
  get isLocal() {
    return !1;
  }
  /** @internal */
  setMuted(e) {
    this.isMuted !== e && (this.isMuted = e, this._mediaStreamTrack.enabled = !e, this.emit(e ? I.Muted : I.Unmuted, this));
  }
  /** @internal */
  setMediaStream(e) {
    this.mediaStream = e;
    const t = (n) => {
      n.track === this._mediaStreamTrack && (e.removeEventListener("removetrack", t), this.receiver && "playoutDelayHint" in this.receiver && (this.receiver.playoutDelayHint = void 0), this.receiver = void 0, this._currentBitrate = 0, this.emit(I.Ended, this));
    };
    e.addEventListener("removetrack", t);
  }
  start() {
    this.startMonitor(), super.enable();
  }
  stop() {
    this.stopMonitor(), super.disable();
  }
  /**
   * Gets the RTCStatsReport for the RemoteTrack's underlying RTCRtpReceiver
   * See https://developer.mozilla.org/en-US/docs/Web/API/RTCStatsReport
   *
   * @returns Promise<RTCStatsReport> | undefined
   */
  getRTCStatsReport() {
    return p(this, void 0, void 0, function* () {
      var e;
      return !((e = this.receiver) === null || e === void 0) && e.getStats ? yield this.receiver.getStats() : void 0;
    });
  }
  /**
   * Allows to set a playout delay (in seconds) for this track.
   * A higher value allows for more buffering of the track in the browser
   * and will result in a delay of media being played back of `delayInSeconds`
   */
  setPlayoutDelay(e) {
    this.receiver ? "playoutDelayHint" in this.receiver ? this.receiver.playoutDelayHint = e : this.log.warn("Playout delay not supported in this browser") : this.log.warn("Cannot set playout delay, track already ended");
  }
  /**
   * Returns the current playout delay (in seconds) of this track.
   */
  getPlayoutDelay() {
    if (this.receiver) {
      if ("playoutDelayHint" in this.receiver)
        return this.receiver.playoutDelayHint;
      this.log.warn("Playout delay not supported in this browser");
    } else
      this.log.warn("Cannot get playout delay, track already ended");
    return 0;
  }
  /* @internal */
  startMonitor() {
    this.monitorInterval || (this.monitorInterval = setInterval(() => this.monitorReceiver(), Fs)), xh() && this.registerTimeSyncUpdate();
  }
  /* @internal */
  stopMonitor() {
    super.stopMonitor(), this.off("newListener", this.onTimeSyncListenerAdded);
  }
  registerTimeSyncUpdate() {
    const e = this;
    e.off("newListener", this.onTimeSyncListenerAdded), e.on("newListener", this.onTimeSyncListenerAdded), this.timeSyncHandle === void 0 && this.timeSyncLoop();
  }
}
const ur = 100;
class Bs extends Sd {
  constructor(e, t, n, r, s) {
    super(e, t, w.Kind.Video, n, s), this.elementInfos = [], this.monitorReceiver = () => p(this, void 0, void 0, function* () {
      if (!this.receiver) {
        this._currentBitrate = 0;
        return;
      }
      const a = yield this.getReceiverStats();
      a && this.prevStats && this.receiver && (this._currentBitrate = ji(a, this.prevStats)), this.prevStats = a;
    }), this.debouncedHandleResize = Us(() => {
      this.updateDimensions();
    }, ur), this.adaptiveStreamSettings = r;
  }
  get isAdaptiveStream() {
    return this.adaptiveStreamSettings !== void 0;
  }
  /**
   * Look up frame-level metadata for a given RTP timestamp.
   * Use with the `TrackEvent.TimeSyncUpdate` event to correlate displayed frames
   * with their capture-time metadata.
   *
   * Requires the room to be configured with the `frameMetadata` worker option
   * and the publishing track to have frame metadata features enabled.
   *
   */
  lookupFrameMetadata(e) {
    let t = e.rtpTimestamp;
    var n;
    return (n = this.frameMetadataExtractor) === null || n === void 0 ? void 0 : n.lookupMetadata(t);
  }
  setStreamState(e) {
    super.setStreamState(e), this.log.debug("setStreamState", e), this.isAdaptiveStream && e === w.StreamState.Active && this.updateVisibility();
  }
  /**
   * Note: When using adaptiveStream, you need to use remoteVideoTrack.attach() to add the track to a HTMLVideoElement, otherwise your video tracks might never start
   */
  get mediaStreamTrack() {
    return this._mediaStreamTrack;
  }
  /** @internal */
  setMuted(e) {
    super.setMuted(e), this.attachedElements.forEach((t) => {
      e ? Xt(this._mediaStreamTrack, t) : Jt(this._mediaStreamTrack, t);
    });
  }
  attach(e) {
    if (e ? super.attach(e) : e = super.attach(), this.adaptiveStreamSettings && this.elementInfos.find((t) => t.element === e) === void 0) {
      const t = new Mf(e);
      this.observeElementInfo(t);
    }
    return e;
  }
  /**
   * Observe an ElementInfo for changes when adaptive streaming.
   * @param elementInfo
   * @internal
   */
  observeElementInfo(e) {
    this.adaptiveStreamSettings && this.elementInfos.find((t) => t === e) === void 0 ? (e.handleResize = () => {
      this.debouncedHandleResize();
    }, e.handleVisibilityChanged = () => {
      this.updateVisibility();
    }, this.elementInfos.push(e), e.observe(), this.debouncedHandleResize(), this.updateVisibility()) : this.log.warn("visibility resize observer not triggered", this.logContext);
  }
  /**
   * Stop observing an ElementInfo for changes.
   * @param elementInfo
   * @internal
   */
  stopObservingElementInfo(e) {
    if (!this.isAdaptiveStream) {
      this.log.warn("stopObservingElementInfo ignored", this.logContext);
      return;
    }
    const t = this.elementInfos.filter((n) => n === e);
    for (const n of t)
      n.stopObserving();
    this.elementInfos = this.elementInfos.filter((n) => n !== e), this.updateVisibility(), this.debouncedHandleResize();
  }
  detach(e) {
    if (e)
      return this.stopObservingElement(e), super.detach(e);
    const t = super.detach();
    for (const n of t)
      this.stopObservingElement(n);
    return t;
  }
  /** @internal */
  getDecoderImplementation() {
    var e;
    return (e = this.prevStats) === null || e === void 0 ? void 0 : e.decoderImplementation;
  }
  getReceiverStats() {
    return p(this, void 0, void 0, function* () {
      if (!this.receiver || !this.receiver.getStats)
        return;
      const e = yield this.receiver.getStats();
      let t, n = "", r = /* @__PURE__ */ new Map();
      return e.forEach((s) => {
        s.type === "inbound-rtp" ? (n = s.codecId, t = {
          type: "video",
          streamId: s.id,
          framesDecoded: s.framesDecoded,
          framesDropped: s.framesDropped,
          framesReceived: s.framesReceived,
          packetsReceived: s.packetsReceived,
          packetsLost: s.packetsLost,
          frameWidth: s.frameWidth,
          frameHeight: s.frameHeight,
          pliCount: s.pliCount,
          firCount: s.firCount,
          nackCount: s.nackCount,
          jitter: s.jitter,
          timestamp: s.timestamp,
          bytesReceived: s.bytesReceived,
          decoderImplementation: s.decoderImplementation
        }) : s.type === "codec" && r.set(s.id, s);
      }), t && n !== "" && r.get(n) && (t.mimeType = r.get(n).mimeType), t;
    });
  }
  stopObservingElement(e) {
    const t = this.elementInfos.filter((n) => n.element === e);
    for (const n of t)
      this.stopObservingElementInfo(n);
  }
  handleAppVisibilityChanged() {
    const e = Object.create(null, {
      handleAppVisibilityChanged: {
        get: () => super.handleAppVisibilityChanged
      }
    });
    return p(this, void 0, void 0, function* () {
      yield e.handleAppVisibilityChanged.call(this), this.isAdaptiveStream && this.updateVisibility();
    });
  }
  updateVisibility(e) {
    var t, n;
    const r = this.elementInfos.reduce((c, d) => Math.max(c, d.visibilityChangedAt || 0), 0), s = !((n = (t = this.adaptiveStreamSettings) === null || t === void 0 ? void 0 : t.pauseVideoInBackground) !== null && n !== void 0) || n ? this.isInBackground : !1, a = this.elementInfos.some((c) => c.pictureInPicture), o = this.elementInfos.some((c) => c.visible) && !s || a;
    if (!(this.lastVisible === o && !e)) {
      if (!o && Date.now() - r < ur) {
        Q.setTimeout(() => {
          this.updateVisibility();
        }, ur);
        return;
      }
      this.lastVisible = o, this.emit(I.VisibilityChanged, o, this);
    }
  }
  updateDimensions() {
    var e, t;
    let n = 0, r = 0;
    const s = this.getPixelDensity();
    for (const a of this.elementInfos) {
      const o = a.width() * s, c = a.height() * s;
      o + c > n + r && (n = o, r = c);
    }
    ((e = this.lastDimensions) === null || e === void 0 ? void 0 : e.width) === n && ((t = this.lastDimensions) === null || t === void 0 ? void 0 : t.height) === r || (this.lastDimensions = {
      width: n,
      height: r
    }, this.emit(I.VideoDimensionsChanged, this.lastDimensions, this));
  }
  getPixelDensity() {
    var e;
    const t = (e = this.adaptiveStreamSettings) === null || e === void 0 ? void 0 : e.pixelDensity;
    return t === "screen" ? Ma() : t || (Ma() > 2 ? 2 : 1);
  }
}
class Mf {
  get visible() {
    return this.isPiP || this.isIntersecting;
  }
  get pictureInPicture() {
    return this.isPiP;
  }
  constructor(e, t) {
    this.onVisibilityChanged = (n) => {
      var r;
      const s = n.target, a = n.isIntersecting;
      s === this.element && (this.isIntersecting = a, this.isPiP = Tn(this.element), this.visibilityChangedAt = Date.now(), (r = this.handleVisibilityChanged) === null || r === void 0 || r.call(this));
    }, this.onEnterPiP = () => {
      var n, r;
      (r = (n = window.documentPictureInPicture) === null || n === void 0 ? void 0 : n.window) === null || r === void 0 || r.addEventListener("pagehide", this.onLeavePiP), queueMicrotask(() => {
        requestAnimationFrame(() => {
          var s;
          this.isPiP = Tn(this.element), (s = this.handleVisibilityChanged) === null || s === void 0 || s.call(this);
        });
      });
    }, this.onLeavePiP = () => {
      var n;
      this.isPiP = Tn(this.element), (n = this.handleVisibilityChanged) === null || n === void 0 || n.call(this);
    }, this.element = e, this.isIntersecting = t ?? rs(e), this.isPiP = _e() && Tn(e), this.visibilityChangedAt = 0;
  }
  width() {
    return this.element.clientWidth;
  }
  height() {
    return this.element.clientHeight;
  }
  observe() {
    var e, t, n;
    this.isIntersecting = rs(this.element), this.isPiP = Tn(this.element), this.element.handleResize = () => {
      var r;
      (r = this.handleResize) === null || r === void 0 || r.call(this);
    }, this.element.handleVisibilityChanged = this.onVisibilityChanged, Da().observe(this.element), Aa().observe(this.element), this.element.addEventListener("enterpictureinpicture", this.onEnterPiP), this.element.addEventListener("leavepictureinpicture", this.onLeavePiP), (e = window.documentPictureInPicture) === null || e === void 0 || e.addEventListener("enter", this.onEnterPiP), (n = (t = window.documentPictureInPicture) === null || t === void 0 ? void 0 : t.window) === null || n === void 0 || n.addEventListener("pagehide", this.onLeavePiP);
  }
  stopObserving() {
    var e, t, n, r, s;
    (e = Da()) === null || e === void 0 || e.unobserve(this.element), (t = Aa()) === null || t === void 0 || t.unobserve(this.element), this.element.removeEventListener("enterpictureinpicture", this.onEnterPiP), this.element.removeEventListener("leavepictureinpicture", this.onLeavePiP), (n = window.documentPictureInPicture) === null || n === void 0 || n.removeEventListener("enter", this.onEnterPiP), (s = (r = window.documentPictureInPicture) === null || r === void 0 ? void 0 : r.window) === null || s === void 0 || s.removeEventListener("pagehide", this.onLeavePiP);
  }
}
function Tn(i) {
  var e;
  if (document.pictureInPictureElement === i) return !0;
  const t = (e = window.documentPictureInPicture) === null || e === void 0 ? void 0 : e.window;
  return t ? Af(i.ownerDocument, t) && rs(i, t) : !1;
}
function Af(i, e) {
  var t, n, r;
  if (((t = i.defaultView) === null || t === void 0 ? void 0 : t.top) === e) return !0;
  let s = i;
  for (; s; ) {
    if (s === e.document) return !0;
    try {
      s = (r = (n = s.defaultView) === null || n === void 0 ? void 0 : n.frameElement) === null || r === void 0 ? void 0 : r.ownerDocument;
    } catch {
      return !1;
    }
  }
  return !1;
}
function rs(i, e) {
  const t = e || window;
  let n = i.offsetTop, r = i.offsetLeft;
  const s = i.offsetWidth, a = i.offsetHeight, o = i, c = o.hidden, d = getComputedStyle(i), l = d.display;
  for (; i.offsetParent; )
    i = i.offsetParent, n += i.offsetTop, r += i.offsetLeft;
  return n < t.pageYOffset + t.innerHeight && r < t.pageXOffset + t.innerWidth && n + a > t.pageYOffset && r + s > t.pageXOffset && !c && l !== "none";
}
class Nt extends Me.EventEmitter {
  get logContext() {
    var e, t;
    return {
      room: (e = this.room) === null || e === void 0 ? void 0 : e.name,
      participant: (t = this.room) === null || t === void 0 ? void 0 : t.localParticipant.identity
    };
  }
  constructor(e, t) {
    super(), this.decryptDataRequests = /* @__PURE__ */ new Map(), this.encryptDataRequests = /* @__PURE__ */ new Map(), this.log = me(ne.E2EE, () => this.logContext), this.onWorkerMessage = (n) => {
      var r, s;
      const a = n.data, o = a.kind, c = a.data;
      switch (o) {
        case "error":
          if (c.uuid) {
            const u = this.decryptDataRequests.get(c.uuid);
            if (u != null && u.reject) {
              u.reject(c.error);
              break;
            }
            const h = this.encryptDataRequests.get(c.uuid);
            if (h != null && h.reject) {
              h.reject(c.error);
              break;
            }
          }
          this.log.error(c.error.message), this.emit(vt.EncryptionError, c.error, c.participantIdentity);
          break;
        case "initAck":
          c.enabled && this.keyProvider.getKeys().forEach((u) => {
            this.postKey(u, !1);
          });
          break;
        case "enable":
          if (c.enabled && this.keyProvider.getKeys().forEach((u) => {
            this.postKey(u, !1);
          }), this.encryptionEnabled !== c.enabled && c.participantIdentity === ((r = this.room) === null || r === void 0 ? void 0 : r.localParticipant.identity))
            this.emit(vt.ParticipantEncryptionStatusChanged, c.enabled, this.room.localParticipant), this.encryptionEnabled = c.enabled;
          else if (c.participantIdentity) {
            const u = (s = this.room) === null || s === void 0 ? void 0 : s.getParticipantByIdentity(c.participantIdentity);
            if (!u)
              throw TypeError("couldn't set encryption status, participant not found".concat(c.participantIdentity));
            this.emit(vt.ParticipantEncryptionStatusChanged, c.enabled, u);
          }
          break;
        case "ratchetKey":
          this.keyProvider.emit(Ct.KeyRatcheted, c.ratchetResult, c.participantIdentity, c.keyIndex);
          break;
        case "decryptDataResponse":
          const d = this.decryptDataRequests.get(c.uuid);
          d != null && d.resolve && d.resolve(c);
          break;
        case "encryptDataResponse":
          const l = this.encryptDataRequests.get(c.uuid);
          l != null && l.resolve && l.resolve(c);
          break;
        case "packetTrailerMetadata":
          this.handleFrameMetadata(c.trackId, c.rtpTimestamp, c.ssrc, c.metadata);
          break;
        case "log":
          un[c.level](c.msg, c.context);
          break;
      }
    }, this.onWorkerError = (n) => {
      this.log.error("e2ee worker encountered an error:", {
        error: n.error
      }), this.emit(vt.EncryptionError, n.error, void 0);
    }, this.keyProvider = e.keyProvider, this.worker = e.worker, this.encryptionEnabled = !1, this.dataChannelEncryptionEnabled = t;
  }
  get isEnabled() {
    return this.encryptionEnabled;
  }
  get isDataChannelEncryptionEnabled() {
    return this.isEnabled && this.dataChannelEncryptionEnabled;
  }
  /**
   * @internal
   */
  setup(e) {
    if (!wf())
      throw new Ds("tried to setup end-to-end encryption on an unsupported browser");
    if (this.log.info("setting up e2ee"), e !== this.room) {
      this.room = e, this.setupEventListeners(e, this.keyProvider);
      const t = {
        kind: "init",
        data: {
          keyProviderOptions: this.keyProvider.getOptions(),
          loglevel: un.getLevel()
        }
      };
      this.worker && (this.log.info("initializing worker", {
        worker: this.worker
      }), this.worker.onmessage = this.onWorkerMessage, this.worker.onerror = this.onWorkerError, this.worker.postMessage(t), this.subscribeToLogLevelChanges());
    }
  }
  /**
   * Subscribe the current worker to main-thread `workerLogger` level changes,
   * without strongly retaining `this` or `this.worker` from the module-global
   * listener Set on the logger. See {@link disposeRegistry}.
   */
  subscribeToLogLevelChanges() {
    var e;
    (e = this.unsubscribeLogLevel) === null || e === void 0 || e.call(this);
    let t;
    if (Nt.disposeRegistry) {
      const n = new WeakRef(this.worker);
      t = ga((r) => {
        const s = n.deref();
        if (!s) {
          t == null || t();
          return;
        }
        s.postMessage({
          kind: "setLogLevel",
          data: {
            level: r
          }
        });
      }), Nt.disposeRegistry.register(this, t, this);
    } else {
      const n = this.worker;
      t = ga((r) => {
        n.postMessage({
          kind: "setLogLevel",
          data: {
            level: r
          }
        });
      });
    }
    this.unsubscribeLogLevel = t;
  }
  /**
   * @internal
   * Release the log-level subscription, reject any pending encrypt/decrypt
   * futures, and detach the worker message handlers. The worker itself is
   * caller-owned and is not terminated. Idempotent.
   */
  dispose() {
    var e, t, n;
    (e = this.unsubscribeLogLevel) === null || e === void 0 || e.call(this), this.unsubscribeLogLevel = void 0, Nt.disposeRegistry && Nt.disposeRegistry.unregister(this);
    const r = new Pf("E2EEManager disposed", Ti.InternalError);
    for (const s of [...this.encryptDataRequests.values()])
      (t = s.reject) === null || t === void 0 || t.call(s, r);
    for (const s of [...this.decryptDataRequests.values()])
      (n = s.reject) === null || n === void 0 || n.call(s, r);
    this.worker && (this.worker.onmessage = null, this.worker.onerror = null), this.removeAllListeners();
  }
  /**
   * @internal
   */
  setParticipantCryptorEnabled(e, t) {
    this.log.debug("set e2ee to ".concat(e, " for participant ").concat(t)), this.postEnable(e, t);
  }
  /**
   * @internal
   */
  setSifTrailer(e) {
    !e || e.length === 0 ? this.log.warn("ignoring server sent trailer as it's empty") : this.postSifTrailer(e);
  }
  handleFrameMetadata(e, t, n, r) {
    if (this.room) {
      for (const s of [this.room.localParticipant, ...this.room.remoteParticipants.values()])
        for (const a of s.trackPublications.values())
          if (a.track && a.track.mediaStreamID === e && a.track instanceof Bs && a.track.frameMetadataExtractor) {
            a.track.frameMetadataExtractor.storeMetadata(t, n, r);
            return;
          }
    }
  }
  setupEngine(e) {
    e.on(P.RTPVideoMapUpdate, (t) => {
      this.postRTPMap(t);
    });
  }
  setupEventListeners(e, t) {
    e.on(_.TrackPublished, (n, r) => this.setParticipantCryptorEnabledForPublication(n, r.identity)), e.on(_.ConnectionStateChanged, (n) => {
      n === K.Connected && e.remoteParticipants.forEach((r) => {
        r.trackPublications.forEach((s) => {
          this.setParticipantCryptorEnabledForPublication(s, r.identity);
        });
      });
    }).on(_.TrackUnsubscribed, (n, r, s) => {
      var a;
      const o = {
        kind: "removeTransform",
        data: {
          participantIdentity: s.identity,
          trackId: n.mediaStreamID
        }
      };
      (a = this.worker) === null || a === void 0 || a.postMessage(o);
    }).on(_.TrackSubscribed, (n, r, s) => {
      this.setupE2EEReceiver(n, s.identity, r.trackInfo);
    }).on(_.SignalConnected, () => {
      if (!this.room)
        throw new TypeError("expected room to be present on signal connect");
      const n = t.getLatestManuallySetKeyIndex();
      t.getKeys().forEach((r) => {
        var s;
        this.postKey(r, n === ((s = r.keyIndex) !== null && s !== void 0 ? s : 0));
      }), this.setParticipantCryptorEnabled(this.room.localParticipant.isE2EEEnabled, this.room.localParticipant.identity);
    }), e.localParticipant.on(A.LocalSenderCreated, (n, r) => p(this, void 0, void 0, function* () {
      this.setupE2EESender(r, n);
    })), e.localParticipant.on(A.LocalTrackPublished, (n) => {
      if (!ft(n.track) || !Bn())
        return;
      const r = {
        kind: "updateCodec",
        data: {
          trackId: n.track.mediaStreamID,
          codec: Pn(n.trackInfo.codecs[0].mimeType),
          participantIdentity: this.room.localParticipant.identity,
          hasPacketTrailer: !1
        }
      };
      this.worker.postMessage(r);
    }), t.on(Ct.SetKey, (n, r) => this.postKey(n, r ?? !0)).on(Ct.RatchetRequest, (n, r) => this.postRatchetRequest(n, r));
  }
  encryptData(e) {
    return p(this, void 0, void 0, function* () {
      if (!this.worker)
        throw Error("could not encrypt data, worker is missing");
      const t = crypto.randomUUID(), n = {
        kind: "encryptDataRequest",
        data: {
          uuid: t,
          payload: e,
          participantIdentity: this.room.localParticipant.identity
        }
      }, r = new ye();
      return r.onFinally = () => {
        this.encryptDataRequests.delete(t);
      }, this.encryptDataRequests.set(t, r), this.worker.postMessage(n), r.promise;
    });
  }
  handleEncryptedData(e, t, n, r) {
    if (!this.worker)
      throw Error("could not handle encrypted data, worker is missing");
    const s = crypto.randomUUID(), a = {
      kind: "decryptDataRequest",
      data: {
        uuid: s,
        payload: e,
        iv: t,
        participantIdentity: n,
        keyIndex: r
      }
    }, o = new ye();
    return o.onFinally = () => {
      this.decryptDataRequests.delete(s);
    }, this.decryptDataRequests.set(s, o), this.worker.postMessage(a), o.promise;
  }
  postRatchetRequest(e, t) {
    if (!this.worker)
      throw Error("could not ratchet key, worker is missing");
    const n = {
      kind: "ratchetRequest",
      data: {
        participantIdentity: e,
        keyIndex: t
      }
    };
    this.worker.postMessage(n);
  }
  postKey(e, t) {
    let n = e.key, r = e.participantIdentity, s = e.keyIndex;
    var a;
    if (!this.worker)
      throw Error("could not set key, worker is missing");
    const o = {
      kind: "setKey",
      data: {
        participantIdentity: r,
        isPublisher: r === ((a = this.room) === null || a === void 0 ? void 0 : a.localParticipant.identity),
        key: n,
        keyIndex: s,
        updateCurrentKeyIndex: t
      }
    };
    this.worker.postMessage(o);
  }
  postEnable(e, t) {
    if (this.worker) {
      const n = {
        kind: "enable",
        data: {
          enabled: e,
          participantIdentity: t
        }
      };
      this.worker.postMessage(n);
    } else
      throw new ReferenceError("failed to enable e2ee, worker is not ready");
  }
  postRTPMap(e) {
    var t;
    if (!this.worker)
      throw TypeError("could not post rtp map, worker is missing");
    if (!(!((t = this.room) === null || t === void 0) && t.localParticipant.identity))
      throw TypeError("could not post rtp map, local participant identity is missing");
    const n = {
      kind: "setRTPMap",
      data: {
        map: e,
        participantIdentity: this.room.localParticipant.identity
      }
    };
    this.worker.postMessage(n);
  }
  postSifTrailer(e) {
    if (!this.worker)
      throw Error("could not post SIF trailer, worker is missing");
    const t = {
      kind: "setSifTrailer",
      data: {
        trailer: e
      }
    };
    this.worker.postMessage(t);
  }
  /**
   * Derive the participant's encryption state from one of its publications.
   * Publications without trackInfo are skipped rather than thrown on: throwing
   * inside the forEach above would leave every remaining participant without an
   * encryption state, and a cryptor with unknown state can no longer decrypt.
   */
  setParticipantCryptorEnabledForPublication(e, t) {
    if (!e.trackInfo) {
      this.log.warn("skipping e2ee enabled update for publication without trackInfo", {
        trackSid: e.trackSid
      });
      return;
    }
    this.setParticipantCryptorEnabled(e.trackInfo.encryption !== G.NONE, t);
  }
  setupE2EEReceiver(e, t, n) {
    if (!e.receiver)
      return;
    if (!(n != null && n.mimeType) || n.mimeType === "")
      throw new TypeError("MimeType missing from trackInfo, cannot set up E2EE cryptor");
    const r = e.kind === "video" && !!n.packetTrailerFeatures && n.packetTrailerFeatures.length > 0;
    this.handleReceiver(e.receiver, e.mediaStreamID, t, e.kind === "video" ? Pn(n.mimeType) : void 0, r);
  }
  setupE2EESender(e, t) {
    var n, r, s, a;
    if (!nn(e) || !t) {
      t || this.log.warn("early return because sender is not ready");
      return;
    }
    const o = ft(e), c = o ? (n = e.publishOptions) === null || n === void 0 ? void 0 : n.videoCodec : void 0;
    this.handleSender(t, e.mediaStreamID, c === "h264" || c === "h265" ? c : void 0, o ? (s = (r = e.publishOptions) === null || r === void 0 ? void 0 : r.frameMetadata) !== null && s !== void 0 ? s : (a = e.publishOptions) === null || a === void 0 ? void 0 : a.packetTrailer : void 0);
  }
  /**
   * Handles the given {@code RTCRtpReceiver} by creating a {@code TransformStream} which will inject
   * a frame decoder.
   *
   */
  handleReceiver(e, t, n, r, s) {
    return p(this, void 0, void 0, function* () {
      if (this.worker) {
        if (es()) {
          const a = {
            kind: "decode",
            participantIdentity: n,
            trackId: t,
            codec: r,
            hasPacketTrailer: s
          };
          e.transform = new RTCRtpScriptTransform(this.worker, a);
        } else {
          if (Qn in e && Yn in e) {
            const d = {
              kind: "updateCodec",
              data: {
                trackId: t,
                previousTrackId: e[Yn],
                codec: r,
                participantIdentity: n,
                hasPacketTrailer: s
              }
            };
            this.worker.postMessage(d), e[Yn] = t;
            return;
          }
          let a = e.writableStream, o = e.readableStream;
          if (!a || !o) {
            const d = e.createEncodedStreams();
            e.writableStream = d.writable, a = d.writable, e.readableStream = d.readable, o = d.readable;
          }
          const c = {
            kind: "decode",
            data: {
              readableStream: o,
              writableStream: a,
              trackId: t,
              codec: r,
              participantIdentity: n,
              hasPacketTrailer: s
            }
          };
          this.worker.postMessage(c, [o, a]);
        }
        e[Qn] = !0, e[Yn] = t;
      }
    });
  }
  /**
   * Handles the given {@code RTCRtpSender} by creating a {@code TransformStream} which will inject
   * a frame encoder.
   *
   */
  handleSender(e, t, n, r) {
    var s;
    if (!(Qn in e || !this.worker)) {
      if (!(!((s = this.room) === null || s === void 0) && s.localParticipant.identity) || this.room.localParticipant.identity === "")
        throw TypeError("local identity needs to be known in order to set up encrypted sender");
      if (es()) {
        this.log.info("initialize script transform");
        const a = {
          kind: "encode",
          participantIdentity: this.room.localParticipant.identity,
          trackId: t,
          codec: n,
          hasPacketTrailer: Si(r),
          packetTrailer: r
        };
        e.transform = new RTCRtpScriptTransform(this.worker, a);
      } else {
        this.log.info("initialize encoded streams");
        const a = e.createEncodedStreams(), o = {
          kind: "encode",
          data: {
            readableStream: a.readable,
            writableStream: a.writable,
            codec: n,
            trackId: t,
            participantIdentity: this.room.localParticipant.identity,
            hasPacketTrailer: Si(r),
            packetTrailer: r
          }
        };
        this.worker.postMessage(o, [a.readable, a.writable]);
      }
      e[Qn] = !0;
    }
  }
}
Nt.disposeRegistry = typeof FinalizationRegistry < "u" && typeof WeakRef < "u" && new FinalizationRegistry((i) => {
  i();
});
const Df = 300;
class Of {
  constructor() {
    this.metadataMap = /* @__PURE__ */ new Map(), this.activeSsrc = 0;
  }
  storeMetadata(e, t, n) {
    for (this.activeSsrc !== 0 && this.activeSsrc !== t && this.metadataMap.clear(), this.activeSsrc = t; this.metadataMap.size >= Df; ) {
      const r = this.metadataMap.keys().next().value;
      this.metadataMap.delete(r);
    }
    this.metadataMap.set(e, n);
  }
  lookupMetadata(e) {
    return this.metadataMap.get(e);
  }
  dispose() {
    this.metadataMap.clear(), this.activeSsrc = 0;
  }
}
class Lf {
  constructor(e) {
    this.extractors = /* @__PURE__ */ new Map(), this.workerPipelines = /* @__PURE__ */ new Map(), this.onWorkerMessage = (t) => {
      const n = t.data;
      if (n.kind === "metadata") {
        const r = this.extractors.get(n.data.trackId);
        r && r.storeMetadata(n.data.rtpTimestamp, n.data.ssrc, n.data.metadata);
      }
    }, this.onWorkerError = (t) => {
      V.error("frame metadata worker encountered an error:", {
        error: t.error
      });
    }, this.worker = e == null ? void 0 : e.worker;
  }
  /** @internal */
  setup(e) {
    e !== this.room && (this.room = e, this.worker && (this.worker.onmessage = this.onWorkerMessage, this.worker.onerror = this.onWorkerError, this.worker.postMessage({
      kind: "init"
    })), e.on(_.TrackSubscribed, (t, n, r) => {
      t.kind === "video" && this.setupReceiver(t, n.trackInfo);
    }).on(_.TrackUnsubscribed, (t) => {
      this.teardownTrack(t);
    }).on(_.Disconnected, () => {
      this.cleanup();
    }));
  }
  setupReceiver(e, t) {
    var n, r, s;
    const a = e.receiver;
    if (!a)
      return;
    if (!(!!(t != null && t.packetTrailerFeatures) && t.packetTrailerFeatures.length > 0)) {
      !((n = this.room) === null || n === void 0) && n.hasE2EESetup || this.setupPassthroughReceiver(a, e.mediaStreamID);
      return;
    }
    if (!Vn(this.worker ? {
      worker: this.worker
    } : void 0) && !(!((r = this.room) === null || r === void 0) && r.hasE2EESetup)) {
      V.warn("frame metadata transform not supported; skipping extraction");
      return;
    }
    const c = new Of(), d = e.mediaStreamID;
    this.extractors.set(d, c), e.frameMetadataExtractor = c, !(!((s = this.room) === null || s === void 0) && s.hasE2EESetup) && this.setupWorkerReceiver(a, d, !0);
  }
  setupPassthroughReceiver(e, t) {
    if (jn()) {
      "transform" in e && (e.transform = null);
      return;
    }
    if (this.worker && Vn({
      worker: this.worker
    }) && !this.workerPipelines.has(e)) {
      this.setupWorkerReceiver(e, t, !1);
      return;
    }
    this.worker && this.workerPipelines.has(e) && this.setupWorkerReceiver(e, t, !1);
  }
  setupWorkerReceiver(e, t) {
    let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
    const r = this.worker;
    if (!r)
      return;
    if (jn()) {
      e.transform = new RTCRtpScriptTransform(r, {
        kind: "decode",
        trackId: t
      });
      return;
    }
    const s = this.workerPipelines.get(e);
    if (s) {
      const c = {
        kind: "updateTrackId",
        data: {
          oldTrackId: s,
          newTrackId: t,
          hasPacketTrailer: n
        }
      };
      r.postMessage(c), this.workerPipelines.set(e, t);
      return;
    }
    if (!("createEncodedStreams" in e)) {
      V.warn("createEncodedStreams not supported");
      return;
    }
    let a;
    try {
      a = e.createEncodedStreams();
    } catch (c) {
      V.warn("failed to create encoded streams", {
        error: c
      });
      return;
    }
    const o = {
      kind: "decode",
      data: {
        readableStream: a.readable,
        writableStream: a.writable,
        trackId: t,
        hasPacketTrailer: n
      }
    };
    r.postMessage(o, [a.readable, a.writable]), this.workerPipelines.set(e, t);
  }
  teardownTrack(e) {
    const t = e.mediaStreamID, n = this.extractors.get(t);
    n && (n.dispose(), this.extractors.delete(t)), e instanceof Bs && (e.frameMetadataExtractor = void 0);
  }
  cleanup() {
    var e;
    for (const t of this.extractors.values())
      t.dispose();
    this.extractors.clear(), this.workerPipelines.clear(), (e = this.worker) === null || e === void 0 || e.terminate();
  }
}
const xf = 500, Nf = 15e3;
class sn {
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  constructor() {
    this.failedConnectionAttempts = /* @__PURE__ */ new Map(), this.backOffPromises = /* @__PURE__ */ new Map();
  }
  static getInstance() {
    return this._instance || (this._instance = new sn()), this._instance;
  }
  addFailedConnectionAttempt(e) {
    var t;
    const n = new URL(e), r = ar(n);
    if (!r)
      return;
    let s = (t = this.failedConnectionAttempts.get(r)) !== null && t !== void 0 ? t : 0;
    this.failedConnectionAttempts.set(r, s + 1), this.backOffPromises.set(r, be(Math.min(xf * Math.pow(2, s), Nf)));
  }
  getBackOffPromise(e) {
    const t = new URL(e), n = t && ar(t);
    return n && this.backOffPromises.get(n) || Promise.resolve();
  }
  resetFailedConnectionAttempts(e) {
    const t = new URL(e), n = t && ar(t);
    n && (this.failedConnectionAttempts.set(n, 0), this.backOffPromises.set(n, Promise.resolve()));
  }
  resetAll() {
    this.backOffPromises.clear(), this.failedConnectionAttempts.clear();
  }
}
sn._instance = null;
const hr = "default";
class fe {
  constructor() {
    this._previousDevices = [];
  }
  static getInstance() {
    return this.instance === void 0 && (this.instance = new fe()), this.instance;
  }
  get previousDevices() {
    return this._previousDevices;
  }
  getDevices(e) {
    return p(this, arguments, void 0, function(t) {
      var n = this;
      let r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
      return (function* () {
        var s;
        if (((s = fe.userMediaPromiseMap) === null || s === void 0 ? void 0 : s.size) > 0) {
          V.debug("awaiting getUserMedia promise");
          try {
            t ? yield fe.userMediaPromiseMap.get(t) : yield Promise.all(fe.userMediaPromiseMap.values());
          } catch {
            V.warn("error waiting for media permissons");
          }
        }
        let a = yield navigator.mediaDevices.enumerateDevices();
        if (r && // for safari we need to skip this check, as otherwise it will re-acquire user media and fail on iOS https://bugs.webkit.org/show_bug.cgi?id=179363
        !(qt() && n.hasDeviceInUse(t)) && (a.filter((c) => c.kind === t).length === 0 || a.some((c) => {
          const d = c.label === "", l = t ? c.kind === t : !0;
          return d && l;
        }))) {
          const c = {
            video: t !== "audioinput" && t !== "audiooutput",
            audio: t !== "videoinput" && {
              deviceId: {
                ideal: "default"
              }
            }
          }, d = yield navigator.mediaDevices.getUserMedia(c);
          a = yield navigator.mediaDevices.enumerateDevices(), d.getTracks().forEach((l) => {
            l.stop();
          });
        }
        return n._previousDevices = a, t && (a = a.filter((o) => o.kind === t)), a;
      })();
    });
  }
  normalizeDeviceId(e, t, n) {
    return p(this, void 0, void 0, function* () {
      if (t !== hr)
        return t;
      const r = yield this.getDevices(e), s = r.find((o) => o.deviceId === hr);
      if (!s) {
        V.warn("could not reliably determine default device");
        return;
      }
      const a = r.find((o) => o.deviceId !== hr && o.groupId === (n ?? s.groupId));
      if (!a) {
        V.warn("could not reliably determine default device");
        return;
      }
      return a == null ? void 0 : a.deviceId;
    });
  }
  hasDeviceInUse(e) {
    return e ? fe.userMediaPromiseMap.has(e) : fe.userMediaPromiseMap.size > 0;
  }
}
fe.mediaDeviceKinds = ["audioinput", "audiooutput", "videoinput"];
fe.userMediaPromiseMap = /* @__PURE__ */ new Map();
const qs = 65535, Cd = 4294967295;
class ze {
  static u16(e) {
    return new ze(e, qs);
  }
  static u32(e) {
    return new ze(e, Cd);
  }
  constructor(e, t) {
    if (this.value = e, e < 0)
      throw new Error("WrapAroundUnsignedInt: cannot faithfully represent an integer smaller than 0");
    if (t > Number.MAX_SAFE_INTEGER)
      throw new Error("WrapAroundUnsignedInt: cannot faithfully represent an integer bigger than MAX_SAFE_INTEGER.");
    this.maxSize = t, this.clamp();
  }
  /** Manually clamp the given containing value according to the wrap around max size bounds. Use
   * this after out of bounds modification to the contained value by external code. */
  clamp() {
    for (; this.value > this.maxSize; )
      this.value -= this.maxSize + 1;
    for (; this.value < 0; )
      this.value += this.maxSize + 1;
  }
  clone() {
    return new ze(this.value, this.maxSize);
  }
  /** When called, maps the containing value to a new containing value. After mapping, the wrap
   * around external max size bounds are applied. Note that this is a mutative operation. */
  update(e) {
    this.value = e(this.value), this.clamp();
  }
  /** Increments the given `n` to the inner value. Note that this is a mutative operation. */
  increment() {
    let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 1;
    this.update((t) => t + e);
  }
  /** Decrements the given `n` from the inner value. Note that this is a mutative operation. */
  decrement() {
    let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 1;
    this.update((t) => t - e);
  }
  getThenIncrement() {
    const e = this.value;
    return this.increment(), new ze(e, this.maxSize);
  }
  /** Returns true if {@link this} is before the passed other {@link WrapAroundUnsignedInt}. */
  isBefore(e) {
    const t = this.value >>> 0, r = (e.value >>> 0) - t >>> 0;
    return r !== 0 && r < this.maxSize + 1;
  }
}
class an {
  static fromRtpTicks(e) {
    return new an(e, 9e4);
  }
  /** Generates a timestamp initialized to a non cryptographically secure random value, so that
   * different streams are more difficult to correlate in packet capture. */
  static rtpRandom() {
    const e = Math.round(Math.random() * Cd);
    return an.fromRtpTicks(e);
  }
  constructor(e, t) {
    this.timestamp = ze.u32(e), this.rateInHz = t;
  }
  asTicks() {
    return this.timestamp.value;
  }
  clone() {
    return new an(this.timestamp.value, this.rateInHz);
  }
  wrappingAdd(e) {
    this.timestamp.increment(e);
  }
  /** Returns true if {@link this} is before the passed other {@link DataTrackTimestamp}. */
  isBefore(e) {
    return this.timestamp.isBefore(e.timestamp);
  }
}
class At {
  constructor(e, t, n) {
    this.epoch = t, this.base = n, this.previous = n.clone(), this.rateInHz = e;
  }
  static startingNow(e, t) {
    return new At(t, /* @__PURE__ */ new Date(), e);
  }
  static startingAtTime(e, t, n) {
    return new At(n, e, t);
  }
  static rtpStartingNow(e) {
    return At.startingNow(e, 9e4);
  }
  static rtpStartingAtTime(e, t) {
    return At.startingAtTime(e, t, 9e4);
  }
  now() {
    return this.at(/* @__PURE__ */ new Date());
  }
  at(e) {
    let t = e.getTime() - this.epoch.getTime(), n = At.durationInMsToTicks(t, this.rateInHz), r = this.base.clone();
    return r.wrappingAdd(n), r.isBefore(this.previous) && (r = this.previous), this.previous = r.clone(), r.clone();
  }
  /** Convert a duration since the epoch into clock ticks. */
  static durationInMsToTicks(e, t) {
    let r = (e * 1e6 * t + 5e8) / 1e9;
    return Math.round(r);
  }
}
function js(i) {
  if (i instanceof DataView)
    return i;
  if (i instanceof ArrayBuffer)
    return new DataView(i);
  if (i instanceof Uint8Array)
    return new DataView(i.buffer, i.byteOffset, i.byteLength);
  throw new Error("Error coercing ".concat(i, " to DataView - input was not DataView, ArrayBuffer, or Uint8Array."));
}
var Ut;
(function(i) {
  i[i.Reserved = 0] = "Reserved", i[i.TooLarge = 1] = "TooLarge";
})(Ut || (Ut = {}));
class fn extends Fe {
  constructor(e, t) {
    super(19, e), this.name = "DataTrackHandleError", this.reason = t, this.reasonName = Ut[t];
  }
  isReason(e) {
    return this.reason === e;
  }
  static tooLarge() {
    return new fn("Value too large to be a valid track handle", Ut.TooLarge);
  }
  static reserved(e) {
    return new fn("0x".concat(e.toString(16), " is a reserved value."), Ut.Reserved);
  }
}
const Uf = {
  fromNumber(i) {
    if (i === 0)
      throw fn.reserved(i);
    if (i > qs)
      throw fn.tooLarge();
    return i;
  }
};
class Ff {
  constructor() {
    this.value = 0;
  }
  /** Returns a unique track handle for the next publication, if one can be obtained. */
  get() {
    return this.value += 1, this.value > qs ? null : this.value;
  }
  reset() {
    this.value = 0;
  }
}
const Ci = {
  from(i) {
    return {
      sid: i.sid,
      pubHandle: i.pubHandle,
      name: i.name,
      usesE2ee: i.encryption !== G.NONE
    };
  },
  toProtobuf(i) {
    return new Oi({
      sid: i.sid,
      pubHandle: i.pubHandle,
      name: i.name,
      encryption: i.usesE2ee ? G.GCM : G.NONE
    });
  }
};
var Rn;
(function(i) {
  i[i.WAITING = 0] = "WAITING", i[i.RUNNING = 1] = "RUNNING", i[i.COMPLETED = 2] = "COMPLETED";
})(Rn || (Rn = {}));
class Bf {
  constructor() {
    this.pendingTasks = /* @__PURE__ */ new Map(), this.taskMutex = new pe(), this.nextTaskIndex = 0;
  }
  run(e) {
    return p(this, void 0, void 0, function* () {
      const t = {
        id: this.nextTaskIndex++,
        enqueuedAt: Date.now(),
        status: Rn.WAITING
      };
      this.pendingTasks.set(t.id, t);
      const n = yield this.taskMutex.lock();
      try {
        return t.executedAt = Date.now(), t.status = Rn.RUNNING, yield e();
      } finally {
        t.status = Rn.COMPLETED, this.pendingTasks.delete(t.id), n();
      }
    });
  }
  flush() {
    return p(this, void 0, void 0, function* () {
      return this.run(() => p(this, void 0, void 0, function* () {
      }));
    });
  }
  snapshot() {
    return Array.from(this.pendingTasks.values());
  }
}
function wd(i) {
  if (i.length === 0)
    return new AbortController().signal;
  if (i.length === 1)
    return i[0];
  for (const r of i)
    if (r.aborted)
      return r;
  const e = new AbortController(), t = Array(i.length), n = () => {
    for (const r of t)
      r();
  };
  return i.forEach((r, s) => {
    const a = () => {
      e.abort(r.reason), n();
    };
    r.addEventListener("abort", a), t[s] = () => r.removeEventListener("abort", a);
  }), e.signal;
}
function Vs(i) {
  const e = new AbortController();
  return setTimeout(() => {
    e.abort(new DOMException("signal timed out after ".concat(i, " ms"), "TimeoutError"));
  }, i), e.signal;
}
const qf = ["client"];
var Ed = class {
  constructor() {
    N(this, "listeners", /* @__PURE__ */ new Map());
  }
  on(e, t) {
    let n = this.listeners.get(e);
    return n || (n = /* @__PURE__ */ new Set(), this.listeners.set(e, n)), n.add(t), {
      off: () => {
        n.delete(t);
      }
    };
  }
  /**
  * Emit a named event, notifying wildcard listeners first, then named listeners.
  *
  * Wildcard listeners receive `(eventName, data)`; named listeners receive
  * only `data`. The firing order (wildcards before named) is intentional —
  * it lets relay listeners (like Fsm's bfsm proxy) observe all events
  * before specific subscribers react.
  */
  emit(e, t) {
    const n = this.listeners.get("*");
    if (n) for (const s of n) s(e, t);
    const r = this.listeners.get(e);
    if (r) for (const s of r) s(t);
  }
  /**
  * Remove all listeners (named and wildcard).
  *
  * Existing `Subscription` objects remain valid — their `off()` closures
  * hold a reference to the now-empty Set, so calling them is harmless.
  * Called by `dispose()` to prevent memory retention after an FSM shuts down.
  */
  clear() {
    this.listeners.clear();
  }
}, on = class extends Error {
  constructor(i, e) {
    super("non-serializable value at ".concat(i, " (").concat(e, ")")), this.path = i, this.label = e;
  }
};
const jf = (i, e) => ss(i, e, /* @__PURE__ */ new Set()), ss = (i, e, t) => {
  if (i === null) return null;
  switch (typeof i) {
    case "string":
    case "boolean":
      return i;
    case "number":
      if (!Number.isFinite(i)) throw new on(e, Wf(i));
      return i;
    case "object":
      return Vf(i, e, t);
    default:
      throw new on(e, typeof i);
  }
}, Vf = (i, e, t) => {
  var n, r;
  if (t.has(i)) throw new on(e, "circular reference");
  if (Array.isArray(i)) {
    if (i.length !== Object.keys(i).length) throw new on(e, "sparse array or array with non-index properties");
    t.add(i);
    const o = i.map((c, d) => ss(c, "".concat(e, "[").concat(d, "]"), t));
    return t.delete(i), o;
  }
  const s = Object.getPrototypeOf(i);
  if (s !== Object.prototype && s !== null) throw new on(e, (n = (r = i.constructor) === null || r === void 0 ? void 0 : r.name) !== null && n !== void 0 ? n : "object");
  t.add(i);
  const a = {};
  for (const o of Object.keys(i)) {
    const c = ss(i[o], "".concat(e, ".").concat(o), t);
    Object.defineProperty(a, o, {
      value: c,
      enumerable: !0,
      writable: !0,
      configurable: !0
    });
  }
  return t.delete(i), a;
}, Wf = (i) => Number.isNaN(i) ? "NaN" : i > 0 ? "Infinity" : "-Infinity", as = function(i) {
  let e = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : /* @__PURE__ */ new Set();
  if (i === null || typeof i != "object" || e.has(i)) return i;
  if (Array.isArray(i)) {
    e.add(i);
    const r = i.map((s) => as(s, e));
    return e.delete(i), r;
  }
  const t = Object.getPrototypeOf(i);
  if (t !== Object.prototype && t !== null) return i;
  e.add(i);
  const n = {};
  for (const r of Object.keys(i)) {
    const s = as(i[r], e);
    Object.defineProperty(n, r, {
      value: s,
      enumerable: !0,
      writable: !0,
      configurable: !0
    });
  }
  return e.delete(i), n;
}, In = Symbol("machina.type"), qa = 20;
var Hf = class {
  constructor(e) {
    N(this, "id", void 0), N(this, "initialState", void 0), N(this, In, "BehavioralFsm"), N(this, "states", void 0), N(this, "emitter", new Ed()), N(this, "clients", /* @__PURE__ */ new WeakMap()), N(this, "knownClients", /* @__PURE__ */ new Set()), N(this, "childSubscriptions", []), N(this, "disposed", !1), N(this, "transitionDepth", 0), this.id = e.id, this.initialState = e.initialState, this.states = e.states, this.wrapChildLinks(), this.setupChildSubscriptions();
  }
  /**
  * Dispatch an input to the given client's current state handler.
  *
  * Delegation order: if the current state has a `_child` FSM that can
  * handle the input, it is dispatched there. If the child emits `nohandler`,
  * the input bubbles up to this FSM's local handler. If no handler exists
  * here either, `nohandler` is emitted on this FSM's emitter.
  *
  * No-ops silently when disposed.
  */
  handle(e, t) {
    var n;
    if (this.disposed) return;
    const r = this.getOrCreateClientMeta(e);
    for (var s = arguments.length, a = new Array(s > 2 ? s - 2 : 0), o = 2; o < s; o++)
      a[o - 2] = arguments[o];
    r.currentActionArgs = a;
    const c = (n = this.states[r.state]) === null || n === void 0 ? void 0 : n._child;
    if (c && c.canHandle(e, t)) {
      try {
        c.handle(e, t, ...a);
      } finally {
        r.currentActionArgs = void 0;
      }
      return;
    }
    this.handleLocally(e, t, a, r);
  }
  /**
  * Returns true if the client's current state has a handler for `inputName`
  * (or a catch-all `"*"` handler), or if the current state's `_child` chain
  * can handle it — the check recurses to the same depth `handle()`'s
  * delegation can actually reach, so a grandchild-only input answers true
  * from the root. Does NOT initialize the client — no `_onEnter`, no
  * events, no side effects. Unseen clients are treated as if they were
  * already in `initialState`. Returns false when disposed.
  */
  canHandle(e, t) {
    var n, r, s;
    if (this.disposed) return !1;
    const a = (n = (r = this.clients.get(e)) === null || r === void 0 ? void 0 : r.state) !== null && n !== void 0 ? n : this.initialState, o = this.states[a];
    if ((s = o == null ? void 0 : o[t]) !== null && s !== void 0 ? s : o != null && o["*"]) return !0;
    const c = o == null ? void 0 : o._child;
    return c ? c.canHandle(e, t) : !1;
  }
  /**
  * Transition the client back to `initialState`, firing `_onEnter` and
  * lifecycle events as if entering it fresh. No-ops when disposed.
  */
  reset(e) {
    this.disposed || this.transition(e, this.initialState);
  }
  /**
  * Returns the client's current state, or `undefined` if the client has
  * never been initialized (i.e. `handle()`, `transition()`, or `reset()`
  * have never been called for it). Does NOT trigger initialization.
  */
  currentState(e) {
    var t;
    return (t = this.clients.get(e)) === null || t === void 0 ? void 0 : t.state;
  }
  /**
  * Directly transition `client` to `toState`, running the full lifecycle:
  * `_onExit` for the current state → `transitioning` event → update state →
  * `_onEnter` for new state → `transitioned` event → child reset → deferred
  * queue replay → bounce (if `_onEnter` returned a state name).
  *
  * Same-state transitions are silently ignored. Transitions to unknown state
  * names emit `invalidstate` instead of throwing. Throws if the transition
  * depth exceeds `MAX_TRANSITION_DEPTH` (likely an `_onEnter` → transition loop).
  *
  * No-ops when disposed.
  */
  transition(e, t) {
    if (this.disposed) return;
    const n = this.getOrCreateClientMeta(e), r = n.state;
    if (t !== r) {
      if (!Object.hasOwn(this.states, t)) {
        this.emitter.emit("invalidstate", {
          stateName: t,
          client: e
        });
        return;
      }
      if (this.transitionDepth++, this.transitionDepth > qa)
        throw this.transitionDepth = 0, new Error("Max transition depth (".concat(qa, ') exceeded in FSM "').concat(this.id, '". Likely an infinite _onEnter → transition loop.'));
      try {
        const s = this.states[r], a = this.states[t];
        if (s != null && s._onExit && typeof s._onExit == "function") {
          const l = this.buildHandlerArgs(e, "", n);
          s._onExit(l);
        }
        n.state = t;
        const o = {
          fromState: r,
          toState: t,
          client: e
        };
        this.emitter.emit("transitioning", o);
        let c;
        if (a != null && a._onEnter && typeof a._onEnter == "function") {
          const l = this.buildHandlerArgs(e, "", n);
          c = a._onEnter(l);
        }
        this.emitter.emit("transitioned", o);
        const d = a == null ? void 0 : a._child;
        d && d.reset(e), this.processQueue(e, n), typeof c == "string" && n.state === t && this.transition(e, c);
      } finally {
        this.transitionDepth--;
      }
    }
  }
  /**
  * Returns the client's state as a dot-delimited path including any active
  * child FSM states (e.g. `"active.connecting.retrying"`). Returns just the
  * current state name when no child is active. Returns `""` for clients that
  * have never been initialized (unlike `currentState()` which returns `undefined`).
  */
  compositeState(e) {
    var t;
    const n = this.clients.get(e);
    if (!n) return "";
    const r = (t = this.states[n.state]) === null || t === void 0 ? void 0 : t._child;
    if (r) {
      const s = r.compositeState(e);
      if (s) return "".concat(n.state, ".").concat(s);
    }
    return n.state;
  }
  rehydrate(e, t) {
    if (this.disposed) return;
    if (typeof t == "string") {
      this.rehydrateCompositePath(e, t);
      return;
    }
    const n = this.planSnapshotWrites(e, t);
    for (const r of n) r();
  }
  /**
  * Snapshot everything machina tracks for `client`: current state, pending
  * deferred inputs, and — recursively — the same for every `_child` that has
  * ever seen this client, active or not. Feed the result to the object form
  * of `rehydrate()` to restore it later, deferrals included.
  *
  * Returns `undefined` for a client this FSM has never seen (mirrors
  * `currentState()`) — the call does NOT trigger initialization.
  *
  * Throws if any deferred input's args contain a non-serializable value
  * (function, undefined, symbol, bigint, non-finite number, Date/Map/class
  * instance, or a circular reference) — naming the input, its `until` target
  * if any, the FSM id, and the exact value path. Throws for an Fsm child
  * that's on `client`'s active path *relative to the true root* (consistent
  * with `rehydrate()`'s conditional throw) — an Fsm owns its own context, so
  * there's nothing per-client to snapshot. An Fsm child declared at a state
  * `client` never visited, OR nested under a `BehavioralFsm` child that is
  * itself off-path from the root, is skipped rather than throwing — neither
  * has any per-client state to lose, so one Fsm child anywhere in the
  * hierarchy doesn't disable `dehydrate()` for clients that never reach that
  * branch, no matter how deeply nested the Fsm child is.
  *
  * Meant for clients at rest between `handle()` calls — `currentActionArgs`
  * (the in-flight args mid-handler) has no meaning here and is excluded.
  *
  * @param isOnActivePath - @internal Whether this FSM itself is currently
  * reachable from the true root's active path. Defaults to `true` for the
  * public entry point (this FSM IS the root from its own perspective); the
  * `ChildLink` adapter passes `false` down when recursing into a nested
  * `BehavioralFsm` child that is itself off-path, so that child's own
  * Fsm-child checks don't recompute reachability from its dormant local
  * state alone.
  */
  dehydrate(e) {
    let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
    const n = this.clients.get(e);
    if (!n) return;
    const r = {
      state: n.state,
      deferred: n.deferredQueue.map((a) => this.snapshotDeferredInput(a))
    }, s = this.collectChildSnapshots(e, n.state, t);
    return s && (r.children = s), r;
  }
  /**
  * @internal
  * Validates `snapshot` against this level's state graph and recurses into
  * every declared child, returning write thunks to run only once the WHOLE
  * tree — every level — validates successfully. Nothing is written here.
  * Called by the object-form of `rehydrate()` and, recursively, by ChildLink
  * so a nested BehavioralFsm participates in the same validate-then-write
  * pass. Not part of the public persistence API — call `rehydrate()` instead.
  */
  planSnapshotWrites(e, t) {
    if (this.disposed) return [];
    const n = t.state, r = t.deferred, s = t.children;
    if (!Object.hasOwn(this.states, n)) throw new Error('rehydrate: unknown state "'.concat(n, '" in FSM "').concat(this.id, '". Valid states: ').concat(Object.keys(this.states).join(", ")));
    const a = [];
    if (s) for (const d of Object.keys(s)) {
      var o;
      if (!Object.hasOwn(this.states, d)) throw new Error('rehydrate: unknown state "'.concat(d, '" in FSM "').concat(this.id, '" referenced by snapshot.children.'));
      const l = (o = this.states[d]) === null || o === void 0 ? void 0 : o._child;
      if (!l) throw new Error('rehydrate: state "'.concat(d, '" in FSM "').concat(this.id, '" has no _child, but the snapshot has a children["').concat(d, '"] entry.'));
      a.push(...l.planRehydrate(e, s[d]));
    }
    const c = r.map((d) => yl({
      inputName: d.inputName,
      args: as(d.args)
    }, d.untilState !== void 0 ? {
      untilState: d.untilState
    } : {}));
    return a.push(() => {
      this.clients.has(e) || this.knownClients.add(new WeakRef(e)), this.clients.set(e, {
        state: n,
        deferredQueue: c
      });
    }), a;
  }
  rehydrateCompositePath(e, t) {
    const n = t.split("."), r = Sl(n), s = r[0], a = Mr(r).slice(1);
    if (!Object.hasOwn(this.states, s)) throw new Error('rehydrate: unknown state "'.concat(s, '" in FSM "').concat(this.id, '". Valid states: ').concat(Object.keys(this.states).join(", ")));
    if (a.length > 0) {
      var o;
      const c = a.join("."), d = (o = this.states[s]) === null || o === void 0 ? void 0 : o._child;
      if (!d) throw new Error('rehydrate: state "'.concat(s, '" in FSM "').concat(this.id, '" has no _child, but composite path "').concat(t, '" requires one.'));
      d.rehydrate(e, c);
    }
    this.clients.has(e) || this.knownClients.add(new WeakRef(e)), this.clients.set(e, {
      state: s,
      deferredQueue: []
    });
  }
  /**
  * Walks every declared state's `_child`, dehydrating each one that has ever
  * seen `client`. The same child instance can be declared under multiple
  * state names (shared child) — it's dehydrated once and the result is
  * reused under every declaring state name, matching how the engine already
  * treats shared children elsewhere (dispose, event subscriptions).
  *
  * Declaring names are grouped by `childLink.instance` (the actual FSM
  * instance, not the `ChildLink` wrapper — `wrapChildLinks()` mints a fresh
  * wrapper per declaring state, so grouping by wrapper would never hit for a
  * shared child) BEFORE any `onPath` is computed or any child is dehydrated.
  * A shared child's `onPath` is the OR of `stateName === activeState` across
  * every declaring name in its group: at most one declaring name can ever
  * equal `activeState`, so this combined flag is correct and, critically,
  * independent of `Object.keys(this.states)` iteration order — computing
  * `onPath` per-declaring-name and caching whichever one happened to run
  * first would silently launder an on-path client's Fsm-child throw through
  * an unrelated off-path declaring name.
  *
  * An off-path Fsm child (declared only at states other than `activeState`,
  * OR nested anywhere under a `BehavioralFsm` child that is itself off-path
  * relative to the true root) is skipped entirely rather than dehydrated:
  * Fsm state isn't tracked per-client to begin with, so an off-path Fsm
  * child has nothing to lose by being skipped — unlike a BehavioralFsm
  * child's off-path meta, which is real per-client data. `isOnActivePath`
  * is the inherited "am I even reachable from the root" flag; combining it
  * with the group's `stateNames.includes(activeState)` check (rather than
  * using that check alone) is what keeps a nested Fsm grandchild from
  * throwing when its immediate BehavioralFsm parent is itself off-path —
  * the parent's own dormant `activeState` is irrelevant once the parent
  * isn't reachable. This keeps one Fsm child anywhere in the hierarchy from
  * disabling `dehydrate()` for every client, only for clients actually on
  * that branch.
  */
  collectChildSnapshots(e, t, n) {
    const r = /* @__PURE__ */ new Map();
    for (const o of Object.keys(this.states)) {
      var s;
      const c = (s = this.states[o]) === null || s === void 0 ? void 0 : s._child;
      if (!c) continue;
      const d = r.get(c.instance);
      d ? d.stateNames.push(o) : r.set(c.instance, {
        childLink: c,
        stateNames: [o]
      });
    }
    let a;
    for (const o of r.values()) {
      const c = o.childLink, d = o.stateNames, l = n && d.includes(t);
      if (c.instance[In] === "Fsm" && !l) continue;
      const u = c.dehydrate(e, l);
      if (u) {
        a ?? (a = {});
        for (const h of d) a[h] = u;
      }
    }
    return a;
  }
  snapshotDeferredInput(e) {
    let t;
    try {
      t = jf(e.args, "args");
    } catch (r) {
      if (!(r instanceof on)) throw r;
      const s = e.untilState ? ' (until "'.concat(e.untilState, '")') : "";
      throw new Error('dehydrate: deferred input "'.concat(e.inputName, '"').concat(s, ' in FSM "').concat(this.id, '" has a non-serializable value at ').concat(r.path, " (").concat(r.label, ")"));
    }
    const n = {
      inputName: e.inputName,
      args: t
    };
    return e.untilState !== void 0 && (n.untilState = e.untilState), n;
  }
  on(e, t) {
    return this.disposed ? {
      off() {
      }
    } : this.emitter.on(e, t);
  }
  /**
  * Emit a custom event through the FSM. Built-in lifecycle events are
  * emitted automatically — this is for user-defined events from handlers.
  * No-ops when disposed.
  */
  emit(e, t) {
    this.disposed || this.emitter.emit(e, t);
  }
  /**
  * Permanently shut down this FSM. Irreversible — all subsequent method
  * calls become silent no-ops. Tears down child subscriptions, clears all
  * listeners, and cascades disposal to child FSMs (unless `preserveChildren`
  * is set). The same child appearing in multiple states is disposed once.
  */
  dispose(e) {
    this.disposed = !0;
    for (const n of this.childSubscriptions) n.off();
    if (!(e != null && e.preserveChildren)) {
      const n = /* @__PURE__ */ new Set();
      for (const r of Object.keys(this.states)) {
        var t;
        const s = (t = this.states[r]) === null || t === void 0 ? void 0 : t._child;
        s && !n.has(s.instance) && (n.add(s.instance), s.dispose());
      }
    }
    this.emitter.clear();
  }
  /**
  * Walks all states at construction time, detects raw FSM instances assigned
  * to _child, and wraps them into ChildLink adapters via createChildLink().
  * Must run BEFORE setupChildSubscriptions() so the subscriptions see
  * ChildLink objects, not raw FSM instances.
  */
  wrapChildLinks() {
    for (const e of Object.keys(this.states)) {
      const t = this.states[e], n = t == null ? void 0 : t._child;
      if (n) {
        if (typeof n != "object") throw new Error('State "'.concat(e, '"._child: expected an Fsm or BehavioralFsm instance, got ').concat(String(n)));
        if (!(In in n)) throw new Error('State "'.concat(e, '"._child: expected an Fsm or BehavioralFsm instance, got a plain object'));
        t._child = Kf(n);
      }
    }
  }
  /**
  * Walks all states at construction time, finds states with _child, and
  * subscribes once to each unique child's wildcard events. Subscriptions are
  * stored for cleanup in dispose(). We deduplicate by `childLink.instance`
  * (the underlying Fsm/BehavioralFsm instance), not the `ChildLink` wrapper —
  * `wrapChildLinks()` mints a fresh wrapper per declaring state, so a child
  * shared across states would otherwise get one subscription PER declaring
  * state, each independently walking known clients and relaying events. That
  * silently double-fires client-less relays (Fsm-child events, or a
  * BehavioralFsm child's custom `emit()` with no `client` in the payload)
  * whenever two different clients are active on two different declaring
  * names at once — the same wrapper-vs-instance identity bug
  * `collectChildSnapshots()` had before its #184 fix.
  */
  setupChildSubscriptions() {
    const e = /* @__PURE__ */ new Set();
    for (const n of Object.keys(this.states)) {
      var t;
      const r = (t = this.states[n]) === null || t === void 0 ? void 0 : t._child;
      if (!r || e.has(r.instance)) continue;
      e.add(r.instance);
      const s = r.onAny((a, o) => {
        if (a === "nohandler") {
          var c;
          const u = o;
          if (u.client !== void 0) this.bubbleNohandler(u.client, r, u.inputName, (c = u.args) !== null && c !== void 0 ? c : []);
          else for (const h of this.knownClients) {
            var d;
            const f = h.deref();
            if (f === void 0) {
              this.knownClients.delete(h);
              continue;
            }
            this.bubbleNohandler(f, r, u.inputName, (d = u.args) !== null && d !== void 0 ? d : []);
          }
          return;
        }
        const l = o;
        if (l && typeof l == "object" && "client" in l)
          this.isChildActiveForClient(l.client, r) && this.emitter.emit(a, o);
        else for (const u of this.knownClients) {
          const h = u.deref();
          if (!h) {
            this.knownClients.delete(u);
            continue;
          }
          if (this.isChildActiveForClient(h, r)) {
            this.emitter.emit(a, o);
            break;
          }
        }
      });
      this.childSubscriptions.push(s);
    }
  }
  /**
  * Bubbles a child nohandler to the parent for the given client.
  * Only fires if the client is currently in a state that has this childLink.
  * Extracted from the lambda in setupChildSubscriptions to keep it readable.
  */
  bubbleNohandler(e, t, n, r) {
    if (!this.isChildActiveForClient(e, t)) return;
    const s = this.clients.get(e);
    s.currentActionArgs = r, this.handleLocally(e, n, r, s);
  }
  /**
  * Returns true if the given client is currently in a parent state whose
  * _child resolves to the same underlying instance as childLink. Returns
  * false if the client has no meta (never initialized) or is in a state
  * with a different (or no) child.
  *
  * Compares `.instance`, not the `ChildLink` wrapper itself — setupChildSubscriptions()
  * dedupes subscriptions by instance and keeps only ONE representative wrapper
  * per shared child, so the client's actual active declaring state may hold a
  * DIFFERENT wrapper for that same instance (wrapChildLinks() mints one per
  * declaring state). Comparing wrappers directly would only ever match the one
  * declaring state whose wrapper happened to be kept for the subscription,
  * silently breaking relay for every other declaring name of a shared child.
  */
  isChildActiveForClient(e, t) {
    var n;
    const r = this.clients.get(e);
    return r ? ((n = this.states[r.state]) === null || n === void 0 || (n = n._child) === null || n === void 0 ? void 0 : n.instance) === t.instance : !1;
  }
  /**
  * The inner handler dispatch — no delegation, no initialization side effects
  * beyond what getOrCreateClientMeta already did. Called by handle() after
  * the delegation check, and by the nohandler child listener for bubbling.
  */
  handleLocally(e, t, n, r) {
    var s;
    const a = this.states[r.state], o = (s = a == null ? void 0 : a[t]) !== null && s !== void 0 ? s : a == null ? void 0 : a["*"];
    if (!o) {
      this.emitter.emit("nohandler", {
        inputName: t,
        args: n,
        client: e
      }), r.currentActionArgs = void 0;
      return;
    }
    try {
      this.emitter.emit("handling", {
        inputName: t,
        client: e
      });
      const c = this.buildHandlerArgs(e, t, r);
      let d;
      typeof o == "string" ? d = o : typeof o == "function" && (d = o(c, ...n)), this.emitter.emit("handled", {
        inputName: t,
        client: e
      }), typeof d == "string" && this.transition(e, d);
    } finally {
      r.currentActionArgs = void 0;
    }
  }
  getOrCreateClientMeta(e) {
    let t = this.clients.get(e);
    return t || (t = {
      state: void 0,
      deferredQueue: []
    }, this.clients.set(e, t), this.knownClients.add(new WeakRef(e)), this.transition(e, this.initialState), t);
  }
  buildHandlerArgs(e, t, n) {
    return {
      ctx: e,
      inputName: t,
      defer: (r) => {
        if (!n.currentActionArgs) return;
        const s = {
          inputName: t,
          args: [...n.currentActionArgs],
          untilState: r == null ? void 0 : r.until
        };
        n.deferredQueue.push(s), this.emitter.emit("deferred", {
          inputName: t,
          client: e
        });
      },
      emit: (r, s) => {
        this.emitter.emit(r, s);
      }
    };
  }
  processQueue(e, t) {
    const n = [], r = [];
    for (const s of t.deferredQueue) s.untilState === void 0 || s.untilState === t.state ? n.push(s) : r.push(s);
    t.deferredQueue = r;
    for (const s of n) this.handle(e, s.inputName, ...s.args);
  }
};
function Kf(i) {
  if (!i || typeof i != "object") throw new Error("createChildLink: expected an Fsm or BehavioralFsm instance, got ".concat(String(i)));
  const e = i[In];
  if (e === "BehavioralFsm") return {
    instance: i,
    canHandle(t, n) {
      return i.canHandle(t, n);
    },
    handle(t, n) {
      for (var r = arguments.length, s = new Array(r > 2 ? r - 2 : 0), a = 2; a < r; a++)
        s[a - 2] = arguments[a];
      i.handle(t, n, ...s);
    },
    reset(t) {
      i.transition(t, i.initialState);
    },
    onAny(t) {
      return i.on("*", t);
    },
    compositeState(t) {
      return i.compositeState(t);
    },
    rehydrate(t, n) {
      i.rehydrate(t, n);
    },
    dehydrate(t, n) {
      return i.dehydrate(t, n);
    },
    planRehydrate(t, n) {
      return i.planSnapshotWrites(t, n);
    },
    dispose() {
      i.dispose();
    }
  };
  if (e === "Fsm") return {
    instance: i,
    canHandle(t, n) {
      return i.canHandle(n);
    },
    handle(t, n) {
      for (var r = arguments.length, s = new Array(r > 2 ? r - 2 : 0), a = 2; a < r; a++)
        s[a - 2] = arguments[a];
      i.handle(n, ...s);
    },
    reset(t) {
      i.reset();
    },
    onAny(t) {
      return i.on("*", t);
    },
    compositeState(t) {
      return i.compositeState();
    },
    rehydrate(t, n) {
      throw new Error("rehydrate: cannot rehydrate an Fsm child. Fsm owns its own context; rehydrate is only valid for BehavioralFsm hierarchies.");
    },
    dehydrate(t, n) {
      throw new Error("dehydrate: cannot dehydrate an Fsm child. Fsm owns its own context; dehydrate is only valid for BehavioralFsm hierarchies.");
    },
    planRehydrate(t, n) {
      throw new Error("rehydrate: cannot rehydrate an Fsm child. Fsm owns its own context; rehydrate is only valid for BehavioralFsm hierarchies.");
    },
    dispose() {
      i.dispose();
    }
  };
  throw new Error("createChildLink: expected an Fsm or BehavioralFsm instance, got [MACHINA_TYPE] = ".concat(String(e ?? "undefined")));
}
var Gf = class {
  constructor(e) {
    var t;
    N(this, "id", void 0), N(this, "initialState", void 0), N(this, In, "Fsm"), N(this, "states", void 0), N(this, "bfsm", void 0), N(this, "context", void 0), N(this, "emitter", new Ed()), N(this, "disposed", !1), this.id = e.id, this.initialState = e.initialState, this.context = (t = e.context) !== null && t !== void 0 ? t : {}, this.bfsm = new Hf(e), this.states = e.states, this.bfsm.on("*", (n, r) => {
      if (r && typeof r == "object" && "client" in r) {
        r.client;
        const s = kl(r, qf);
        this.emitter.emit(n, s);
      } else this.emitter.emit(n, r);
    }), this.bfsm.transition(this.context, e.initialState);
  }
  /**
  * Dispatch an input to the current state's handler.
  * If a `_child` FSM in the current state can handle it, delegation occurs
  * there first; unhandled inputs bubble up to the parent.
  * No-ops silently when disposed.
  */
  handle(e) {
    if (!this.disposed) {
      for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), r = 1; r < t; r++)
        n[r - 1] = arguments[r];
      this.bfsm.handle(this.context, e, ...n);
    }
  }
  /**
  * Returns true if the current state has a handler for `inputName`
  * (or a catch-all `"*"` handler), or if the current state's `_child`
  * chain can handle it (checked recursively, matching `handle()`'s
  * delegation reach). Does not trigger initialization or any side
  * effects. Returns false when disposed.
  */
  canHandle(e) {
    return this.disposed ? !1 : this.bfsm.canHandle(this.context, e);
  }
  /**
  * Transition back to `initialState`, firing `_onEnter` and lifecycle
  * events as if entering it fresh. No-ops silently when disposed.
  */
  reset() {
    this.disposed || this.bfsm.reset(this.context);
  }
  /**
  * Returns the current state name. Always defined — Fsm eagerly
  * initializes into `initialState` during construction.
  */
  currentState() {
    return this.bfsm.currentState(this.context);
  }
  /**
  * Directly transition to `toState`, firing `_onExit`, `_onEnter`, and
  * lifecycle events. Same-state transitions are silently ignored.
  * No-ops when disposed.
  */
  transition(e) {
    this.disposed || this.bfsm.transition(this.context, e);
  }
  /**
  * Returns the current state as a dot-delimited path that includes
  * any active child FSM states (e.g. `"active.connecting.retrying"`).
  * Returns just the current state name when no child is active.
  */
  compositeState() {
    return this.bfsm.compositeState(this.context);
  }
  on(e, t) {
    return this.disposed ? {
      off() {
      }
    } : this.emitter.on(e, t);
  }
  /**
  * Emit a custom event through the FSM. Built-in lifecycle events are
  * emitted automatically — this is for user-defined events from handlers.
  * Routes through the BehavioralFsm so all relay paths are consistent.
  * No-ops when disposed.
  */
  emit(e, t) {
    this.disposed || this.bfsm.emit(e, t);
  }
  /**
  * Permanently shut down this FSM. Irreversible — all subsequent method
  * calls become silent no-ops. Clears all listeners and cascades disposal
  * to child FSMs (unless `preserveChildren` is set).
  */
  dispose(e) {
    this.disposed = !0, this.bfsm.dispose(e), this.emitter.clear();
  }
};
function zf(i) {
  return new Gf(i);
}
function _d(i, e) {
  return e.attemptId === i.attemptId;
}
const ja = (i, e) => {
  let t = i.ctx;
  if (_d(t, e))
    return "connected";
}, fr = (i) => {
  let e = i.ctx;
  return e.attemptId += 1, e.lastError = void 0, "connecting";
}, pr = (i) => {
  let e = i.ctx;
  return e.attemptId += 1, e.lastError = void 0, "reconnecting";
}, Sn = (i, e) => {
  let t = i.ctx;
  return t.closeReason = e.reason, "disconnecting";
}, Jf = {
  new: {
    connect: fr,
    close: Sn
  },
  connecting: {
    connectComplete: ja,
    // An initial connect has no session to fall back on, so failure is terminal.
    connectFailed: (i, e) => {
      let t = i.ctx;
      return t.lastError = e.error, "closed";
    },
    close: Sn
  },
  connected: {
    reconnect: pr,
    transportFailed: (i, e) => {
      let t = i.ctx;
      if (_d(t, e))
        return t.lastError = e.reason, "offline";
    },
    close: Sn
  },
  offline: {
    connect: fr,
    reconnect: pr,
    close: Sn
  },
  reconnecting: {
    reconnectComplete: ja,
    reconnectFailed: (i, e) => {
      let t = i.ctx;
      return t.lastError = e.error, e.recoverable ? "offline" : "closed";
    },
    close: Sn
  },
  // Owns the transport until the close handshake settles. Every path into this state is followed
  // by a `closeComplete`, so it cannot become a trap.
  disconnecting: {
    closeComplete: "closed"
  },
  // No transport, but the session may still be resumable: the engine resumes after an unexpected
  // close just as it does from `offline`.
  closed: {
    connect: fr,
    reconnect: pr
  }
};
function Qf() {
  let i = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "new";
  return zf({
    id: "signal",
    initialState: i,
    context: {
      attemptId: 0
    },
    states: Jf
  });
}
class Yf {
  get readyState() {
    return this.ws.readyState;
  }
  constructor(e) {
    let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    var n, r;
    if (!((n = t.signal) === null || n === void 0) && n.aborted)
      throw new DOMException("This operation was aborted", "AbortError");
    this.url = e;
    const s = new WebSocket(e, (r = t.protocols) !== null && r !== void 0 ? r : []);
    s.binaryType = "arraybuffer", this.ws = s;
    const a = function() {
      let o = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, c = o.closeCode, d = o.reason;
      return s.close(c, d === void 0 ? void 0 : $f(d));
    };
    this.opened = new Ee((o, c) => {
      const d = () => {
        c(L.websocket("Encountered websocket error during connection establishment"));
      };
      s.onopen = () => {
        o({
          readable: new ReadableStream({
            start(l) {
              s.onmessage = (u) => {
                let h = u.data;
                return l.enqueue(h);
              }, s.onerror = (u) => l.error(L.websocket(kf(u, "websocket"))), s.onclose = (u) => {
                u.wasClean || u.code === 1e3 ? l.close() : l.error(L.websocket("WS closed unexpectedly with code ".concat(u.code)));
              };
            },
            cancel: a
          }),
          writable: new WritableStream({
            write(l) {
              s.send(l);
            },
            abort() {
              s.close();
            },
            close: a
          }),
          protocol: s.protocol,
          extensions: s.extensions
        }), s.removeEventListener("error", d);
      }, s.addEventListener("error", d);
    }), this.closed = new Ee((o, c) => {
      const d = () => p(this, void 0, void 0, function* () {
        const l = new Ee((h) => {
          s.readyState !== WebSocket.CLOSED && s.addEventListener("close", (f) => {
            h(f);
          }, {
            once: !0
          });
        }), u = yield Ee.race([be(250), l]);
        u ? o(u) : c(L.websocket("Encountered unspecified websocket error without a timely close event"));
      });
      s.addEventListener("close", (l) => {
        let u = l.code, h = l.reason;
        o({
          closeCode: u,
          reason: h
        }), s.removeEventListener("error", d);
      }), s.addEventListener("error", d);
    }), t.signal && (t.signal.onabort = () => s.close()), this.close = a;
  }
}
const Va = 123;
function $f(i) {
  const e = new TextEncoder();
  if (e.encode(i).length <= Va)
    return i;
  let t = "", n = 0;
  for (const r of i) {
    if (n += e.encode(r).length, n > Va)
      break;
    t += r;
  }
  return t;
}
const Xf = ["syncState", "trickle", "offer", "answer", "simulate", "leave"];
function Zf(i) {
  return i instanceof L ? i.reason !== J.LeaveRequest && i.reason !== J.NotAllowed : !0;
}
function ep(i) {
  const e = Xf.indexOf(i.case) >= 0;
  return V.trace("request allowed to bypass queue:", {
    canPass: e,
    req: i
  }), e;
}
var Ce;
(function(i) {
  i[i.CONNECTING = 0] = "CONNECTING", i[i.CONNECTED = 1] = "CONNECTED", i[i.RECONNECTING = 2] = "RECONNECTING", i[i.DISCONNECTING = 3] = "DISCONNECTING", i[i.DISCONNECTED = 4] = "DISCONNECTED";
})(Ce || (Ce = {}));
function tp(i) {
  switch (i) {
    case "connected":
      return Ce.CONNECTED;
    case "connecting":
      return Ce.CONNECTING;
    case "reconnecting":
      return Ce.RECONNECTING;
    case "disconnecting":
      return Ce.DISCONNECTING;
    default:
      return Ce.DISCONNECTED;
  }
}
const np = 250, ip = 5e3;
class Ws {
  get currentState() {
    return tp(this.lifecycleState);
  }
  get isDisconnected() {
    const e = this.currentState;
    return e === Ce.DISCONNECTING || e === Ce.DISCONNECTED;
  }
  /** Runtime lifecycle state, finer grained than the public {@link currentState} projection. */
  get lifecycleState() {
    return this.machine.currentState();
  }
  /** Id of the current connection attempt and of the transport it owns. */
  get attemptId() {
    return this.machine.context.attemptId;
  }
  /**
   * Applies a lifecycle input and reports whether it moved the machine
   */
  sendLifecycleInput(e) {
    const t = this.lifecycleState;
    return this.machine.handle(e.type, e), this.lifecycleState !== t;
  }
  /**
   * Waits out a close that is already in flight. Establishing a session while one is tearing down
   * would race it for the transport — the teardown can close the socket the new attempt just
   * opened.
   */
  settleInFlightClose() {
    return p(this, void 0, void 0, function* () {
      this.log.debug("waiting for an in-flight close to settle before establishing a session"), (yield this.closingLock.lock())();
    });
  }
  get isEstablishingConnection() {
    return this.lifecycleState === "connecting" || this.lifecycleState === "reconnecting";
  }
  getNextRequestId() {
    return this._requestId += 1, this._requestId;
  }
  constructor() {
    let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1, t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    var n;
    this.rtt = 0, this.log = V, this._requestId = 0, this.useV0SignalPath = !1, this.resetCallbacks = () => {
      this.onAnswer = void 0, this.onLeave = void 0, this.onLocalTrackPublished = void 0, this.onLocalTrackUnpublished = void 0, this.onNegotiateRequested = void 0, this.onOffer = void 0, this.onRemoteMuteChanged = void 0, this.onSubscribedQualityUpdate = void 0, this.onTokenRefresh = void 0, this.onTrickle = void 0, this.onClose = void 0, this.onMediaSectionsRequirement = void 0;
    }, this.loggerContextCb = t.loggerContextCb, this.log = me((n = t.loggerName) !== null && n !== void 0 ? n : ne.Signal, () => this.logContext), this.useJSON = e, this.requestQueue = new Bf(), this.queuedRequests = [], this.closingLock = new pe(), this.connectionLock = new pe(), this.machine = Qf(), this.machine.on("transitioned", (r) => {
      let s = r.fromState, a = r.toState;
      this.log.debug("signal lifecycle: ".concat(s, " -> ").concat(a));
    }), this.machine.on("nohandler", (r) => {
      let s = r.inputName;
      this.log.debug("ignoring signal lifecycle input ".concat(s, " in state ").concat(this.lifecycleState));
    }), this.machine;
  }
  get logContext() {
    var e, t;
    return (t = (e = this.loggerContextCb) === null || e === void 0 ? void 0 : e.call(this)) !== null && t !== void 0 ? t : {};
  }
  join(e, t, n, r) {
    return p(this, arguments, void 0, function(s, a, o, c) {
      var d = this;
      let l = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : !1, u = arguments.length > 5 ? arguments[5] : void 0;
      return (function* () {
        if (d.lifecycleState === "disconnecting" && (yield d.settleInFlightClose()), !d.sendLifecycleInput({
          type: "connect"
        }))
          throw L.internal("cannot establish a signal session from '".concat(d.lifecycleState, "', close the current one first"));
        d.options = o;
        try {
          return yield d.connect(s, a, o, c, l, u);
        } catch (h) {
          throw d.sendLifecycleInput({
            type: "connectFailed",
            error: h
          }), h;
        }
      })();
    });
  }
  reconnect(e, t, n, r) {
    return p(this, void 0, void 0, function* () {
      if (!this.options) {
        this.log.warn("attempted to reconnect without signal options being set, ignoring");
        return;
      }
      if (this.lifecycleState === "disconnecting" && (yield this.settleInFlightClose()), !this.sendLifecycleInput({
        type: "reconnect"
      }))
        throw L.internal("cannot resume the signal session from '".concat(this.lifecycleState, "'"));
      this.clearPingInterval();
      try {
        return yield this.connect(e, t, Object.assign(Object.assign({}, this.options), {
          reconnect: !0,
          sid: n,
          reconnectReason: r
        }), void 0, this.useV0SignalPath);
      } catch (s) {
        throw this.sendLifecycleInput({
          type: "reconnectFailed",
          error: s,
          recoverable: Zf(s)
        }), s;
      }
    });
  }
  connect(e, t, n, r) {
    return p(this, arguments, void 0, function(s, a, o, c) {
      var d = this;
      let l = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : !1, u = arguments.length > 5 ? arguments[5] : void 0;
      return (function* () {
        const h = yield d.connectionLock.lock();
        let f, g;
        try {
          d.connectOptions = o, d.useV0SignalPath = l;
          const m = tf(o.clientInfoCapabilities), y = l ? rp(a, m, o) : yield sp(a, m, o, u);
          f = gf(s, y, l).toString(), g = bf(f).toString();
        } catch (m) {
          throw h(), m;
        }
        if (c != null && c.aborted)
          throw h(), d.log.debug("signal connect abandoned before opening a transport"), L.cancelled("Connection aborted");
        return new Promise((m, y) => p(d, void 0, void 0, function* () {
          var k, S, R, b, T;
          try {
            let C = !1;
            const M = (q) => p(this, void 0, void 0, function* () {
              if (C)
                return;
              C = !0;
              const le = q instanceof Event ? q.currentTarget : q, ae = yf(le, "Abort handler called");
              this.streamWriter && !this.isDisconnected ? this.sendLeave().then(() => this.close(!0, ae)).catch((nt) => {
                this.log.error(nt), this.close(!0, ae);
              }) : this.close(!0, ae), D(), y(q instanceof L ? q : L.cancelled(ae));
            });
            c == null || c.addEventListener("abort", M);
            const D = () => {
              clearTimeout(F), c == null || c.removeEventListener("abort", M);
            }, F = setTimeout(() => {
              M(L.timeout("room connection has timed out (signal)"));
            }, o.websocketTimeout), U = new URL(f);
            if (U.searchParams.has("access_token") && U.searchParams.set("access_token", "<redacted>"), this.ws) {
              const q = performance.now();
              yield this.teardownTransport("replaced by a new connection attempt"), this.log.debug("closed previous ws connection in ".concat(performance.now() - q, "ms"));
            }
            if (C) {
              this.log.debug("signal connect abandoned after tearing down the previous transport");
              return;
            }
            const O = this.attemptId;
            this.log.info("signal connecting to ".concat(U), {
              reconnect: o.reconnect,
              reconnectReason: o.reconnectReason
            }), this.ws = new Yf(f);
            let B = !1;
            this.ws.opened.catch(() => {
              B = !0;
            });
            try {
              this.ws.closed.then((ue) => {
                this.isEstablishingConnection && !B && y(L.internal("Websocket got closed during a (re)connection attempt: ".concat(ue.reason))), this.log.debug("websocket closed", {
                  reason: ue.reason,
                  code: ue.closeCode,
                  attemptId: O,
                  state: this.lifecycleState
                }), this.handleOnClose(ue.reason || (ue.closeCode === 1e3 ? "server closed the signal connection" : "Unexpected WS error"), O);
              }).catch((ue) => {
                this.isEstablishingConnection && !B && y(L.internal("Websocket error during a (re)connection attempt: ".concat(ue)));
              });
              const q = yield this.ws.opened.catch((ue) => p(this, void 0, void 0, function* () {
                if (C) {
                  this.log.debug("signal connect abandoned while the websocket was opening");
                  return;
                }
                if (this.lifecycleState !== "connected") {
                  clearTimeout(F);
                  const Rt = yield this.handleConnectionError(ue, g);
                  y(Rt);
                  return;
                }
                this.handleWSError(ue), y(ue);
              }));
              if (clearTimeout(F), !q)
                return;
              const le = q.readable.getReader();
              this.streamWriter = q.writable.getWriter();
              let ae;
              try {
                const ue = Date.now() + ip;
                for (; ; ) {
                  const Rt = ue - Date.now();
                  if (Rt <= 0)
                    throw L.timeout("signal connection timed out while waiting for the first message");
                  let gn;
                  const Vt = yield Promise.race([le.read(), new Promise((Gn, vn) => {
                    gn = setTimeout(() => {
                      vn(L.timeout("signal connection timed out while waiting for the first message"));
                    }, Rt);
                  })]);
                  if (clearTimeout(gn), !Vt.value)
                    throw L.internal("no message received as first message");
                  const pt = Ua(Vt.value);
                  if (this.lifecycleState === "reconnecting" && ((k = pt.message) === null || k === void 0 ? void 0 : k.case) !== "reconnect" && ((S = pt.message) === null || S === void 0 ? void 0 : S.case) !== "leave") {
                    this.log.warn("dropping signal message while awaiting reconnect response", {
                      messageCase: (R = pt.message) === null || R === void 0 ? void 0 : R.case
                    });
                    continue;
                  }
                  ae = pt;
                  break;
                }
              } catch (ue) {
                le.releaseLock(), y(ue), this.close();
                return;
              }
              if (le.releaseLock(), C) {
                this.log.debug("signal connect abandoned while waiting for the first message");
                return;
              }
              const nt = this.validateFirstMessage(ae, (b = o.reconnect) !== null && b !== void 0 ? b : !1);
              if (!nt.isValid) {
                y(nt.error);
                return;
              }
              ((T = ae.message) === null || T === void 0 ? void 0 : T.case) === "join" && (this.pingTimeoutDuration = ae.message.value.pingTimeout, this.pingIntervalDuration = ae.message.value.pingInterval, this.pingTimeoutDuration && this.pingTimeoutDuration > 0 && this.log.debug("ping config", {
                timeout: this.pingTimeoutDuration,
                interval: this.pingIntervalDuration
              }), this.onJoined && this.onJoined(ae.message.value)), this.handleSignalConnected(q, F, O), m(nt.response);
            } catch (q) {
              y(q);
            } finally {
              D();
            }
          } finally {
            h();
          }
        }));
      })();
    });
  }
  startReadingLoop(e) {
    return p(this, void 0, void 0, function* () {
      const t = this.attemptId;
      for (; ; ) {
        this.signalLatency && (yield be(this.signalLatency));
        try {
          const n = yield e.read(), r = n.done, s = n.value;
          if (r)
            break;
          const a = Ua(s);
          this.handleSignalResponse(a);
        } catch (n) {
          this.log.error("error reading from signal stream", {
            error: n
          }), yield this.handleOnClose("error in reading loop", t);
          break;
        }
      }
    });
  }
  close() {
    return p(this, arguments, void 0, function() {
      var e = this;
      let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0, n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "Close method called on signal client";
      return (function* () {
        const r = t && e.sendLifecycleInput({
          type: "close",
          reason: n
        }), s = yield e.closingLock.lock();
        try {
          yield e.teardownTransport(n);
        } finally {
          r && e.sendLifecycleInput({
            type: "closeComplete"
          }), s();
        }
      })();
    });
  }
  /**
   * Releases the transport and everything tied to it, without touching the lifecycle state. Used
   * both by {@link close} and by paths that replace the transport under a live lifecycle (a new
   * attempt, or an unexpected close that leaves the client in `offline`).
   */
  teardownTransport(e) {
    return p(this, void 0, void 0, function* () {
      try {
        this.clearPingInterval();
        const t = this.ws;
        t && (this.ws = void 0, this.streamWriter = void 0, t.close({
          closeCode: 1e3,
          reason: e
        }), yield Promise.race([t.closed, be(np)]));
      } catch (t) {
        this.log.debug("websocket error while closing", {
          error: t
        });
      }
    });
  }
  // initial offer after joining
  sendOffer(e, t) {
    this.log.debug("sending offer", {
      offerSdp: e.sdp
    }), this.sendRequest({
      case: "offer",
      value: Dt(e, t)
    });
  }
  // answer a server-initiated offer
  sendAnswer(e, t) {
    return this.log.debug("sending answer", {
      answerSdp: e.sdp
    }), this.sendRequest({
      case: "answer",
      value: Dt(e, t)
    });
  }
  sendIceCandidate(e, t) {
    return this.log.debug("sending ice candidate", {
      candidate: e
    }), this.sendRequest({
      case: "trickle",
      value: new Ni({
        candidateInit: JSON.stringify(e),
        target: t
      })
    });
  }
  sendMuteTrack(e, t) {
    return this.sendRequest({
      case: "mute",
      value: new Ui({
        sid: e,
        muted: t
      })
    });
  }
  sendAddTrack(e) {
    return this.sendRequest({
      case: "addTrack",
      value: e
    });
  }
  sendUpdateLocalMetadata(e, t) {
    return p(this, arguments, void 0, function(n, r) {
      var s = this;
      let a = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
      return (function* () {
        const o = s.getNextRequestId();
        return yield s.sendRequest({
          case: "updateMetadata",
          value: new Ps({
            requestId: o,
            metadata: n,
            name: r,
            attributes: a
          })
        }), o;
      })();
    });
  }
  sendUpdateTrackSettings(e) {
    this.sendRequest({
      case: "trackSetting",
      value: e
    });
  }
  sendUpdateSubscription(e) {
    return this.sendRequest({
      case: "subscription",
      value: e
    });
  }
  sendSyncState(e) {
    return this.sendRequest({
      case: "syncState",
      value: e
    });
  }
  sendUpdateVideoLayers(e, t) {
    return this.sendRequest({
      case: "updateLayers",
      value: new gc({
        trackSid: e,
        layers: t
      })
    });
  }
  sendUpdateSubscriptionPermissions(e, t) {
    return this.sendRequest({
      case: "subscriptionPermission",
      value: new yc({
        allParticipants: e,
        trackPermissions: t
      })
    });
  }
  sendSimulateScenario(e) {
    return this.sendRequest({
      case: "simulate",
      value: e
    });
  }
  sendPing() {
    return Promise.all([this.sendRequest({
      case: "ping",
      value: ee.parse(Date.now())
    }), this.sendRequest({
      case: "pingReq",
      value: new Sc({
        timestamp: ee.parse(Date.now()),
        rtt: ee.parse(this.rtt)
      })
    })]);
  }
  sendUpdateLocalAudioTrack(e, t) {
    return this.sendRequest({
      case: "updateAudioTrack",
      value: new _s({
        trackSid: e,
        features: t
      })
    });
  }
  sendLeave() {
    return this.sendRequest({
      case: "leave",
      value: new Bi({
        reason: De.CLIENT_INITIATED,
        // server doesn't process this field, keeping it here to indicate the intent of a full disconnect
        action: Yt.DISCONNECT
      })
    });
  }
  sendPublishDataTrackRequest(e, t, n) {
    return this.sendRequest({
      case: "publishDataTrackRequest",
      value: new Ts({
        pubHandle: e,
        name: t,
        encryption: n ? G.GCM : G.NONE
      })
    });
  }
  sendUnPublishDataTrackRequest(e) {
    return this.sendRequest({
      case: "unpublishDataTrackRequest",
      value: new Cs({
        pubHandle: e
      })
    });
  }
  sendUpdateDataSubscription(e, t) {
    return this.sendRequest({
      case: "updateDataSubscription",
      value: new Es({
        // FIXME: consider refactoring to allow caller to pass an array of events through
        updates: [new fc({
          trackSid: e,
          subscribe: t
        })]
      })
    });
  }
  sendRequest(e) {
    return p(this, arguments, void 0, function(t) {
      var n = this;
      let r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      return (function* () {
        const s = !r && !ep(t), a = n.lifecycleState === "reconnecting" || n.queuedRequests.length > 0;
        if (s && a) {
          n.queuedRequests.push(() => p(n, void 0, void 0, function* () {
            yield this.sendRequest(t, !0);
          }));
          return;
        }
        r || (yield n.requestQueue.flush()), n.signalLatency && (yield be(n.signalLatency));
        const o = t.case === "leave" && !!n.streamWriter;
        if (n.isDisconnected && !o) {
          n.log.debug("skipping signal request (type: ".concat(t.case, ") - SignalClient disconnected"));
          return;
        }
        if (!n.streamWriter) {
          n.log.error("cannot send signal request before connected, type: ".concat(t == null ? void 0 : t.case));
          return;
        }
        const c = new ku({
          message: t
        });
        try {
          n.useJSON ? yield n.streamWriter.write(c.toJsonString()) : yield n.streamWriter.write(c.toBinary().buffer);
        } catch (d) {
          n.log.error("error sending signal message", {
            error: d
          });
        }
      })();
    });
  }
  handleSignalResponse(e) {
    var t, n;
    const r = e.message;
    if (r == null) {
      this.log.debug("received unsupported message");
      return;
    }
    let s = !1;
    if (r.case === "answer") {
      const a = Wa(r.value);
      this.onAnswer && this.onAnswer(a, r.value.id, r.value.midToTrackId);
    } else if (r.case === "offer") {
      const a = Wa(r.value);
      this.onOffer && this.onOffer(a, r.value.id, r.value.midToTrackId);
    } else if (r.case === "trickle") {
      const a = JSON.parse(r.value.candidateInit);
      this.onTrickle && this.onTrickle(a, r.value.target);
    } else r.case === "update" ? this.onParticipantUpdate && this.onParticipantUpdate((t = r.value.participants) !== null && t !== void 0 ? t : []) : r.case === "trackPublished" ? this.onLocalTrackPublished && this.onLocalTrackPublished(r.value) : r.case === "speakersChanged" ? this.onSpeakersChanged && this.onSpeakersChanged((n = r.value.speakers) !== null && n !== void 0 ? n : []) : r.case === "leave" ? this.onLeave && this.onLeave(r.value) : r.case === "mute" ? this.onRemoteMuteChanged && this.onRemoteMuteChanged(r.value.sid, r.value.muted) : r.case === "roomUpdate" ? this.onRoomUpdate && r.value.room && this.onRoomUpdate(r.value.room) : r.case === "connectionQuality" ? this.onConnectionQuality && this.onConnectionQuality(r.value) : r.case === "streamStateUpdate" ? this.onStreamStateUpdate && this.onStreamStateUpdate(r.value) : r.case === "subscribedQualityUpdate" ? this.onSubscribedQualityUpdate && this.onSubscribedQualityUpdate(r.value) : r.case === "subscriptionPermissionUpdate" ? this.onSubscriptionPermissionUpdate && this.onSubscriptionPermissionUpdate(r.value) : r.case === "refreshToken" ? this.onTokenRefresh && this.onTokenRefresh(r.value) : r.case === "trackUnpublished" ? this.onLocalTrackUnpublished && this.onLocalTrackUnpublished(r.value) : r.case === "subscriptionResponse" ? this.onSubscriptionError && this.onSubscriptionError(r.value) : r.case === "pong" || (r.case === "pongResp" ? (this.rtt = Date.now() - Number.parseInt(r.value.lastPingTimestamp.toString()), this.resetPingTimeout(), s = !0) : r.case === "requestResponse" ? this.onRequestResponse && this.onRequestResponse(r.value) : r.case === "trackSubscribed" ? this.onLocalTrackSubscribed && this.onLocalTrackSubscribed(r.value.trackSid) : r.case === "roomMoved" ? (this.onTokenRefresh && this.onTokenRefresh(r.value.token), this.onRoomMoved && this.onRoomMoved(r.value)) : r.case === "mediaSectionsRequirement" ? this.onMediaSectionsRequirement && this.onMediaSectionsRequirement(r.value) : r.case === "publishDataTrackResponse" ? this.onPublishDataTrackResponse && this.onPublishDataTrackResponse(r.value) : r.case === "unpublishDataTrackResponse" ? this.onUnPublishDataTrackResponse && this.onUnPublishDataTrackResponse(r.value) : r.case === "dataTrackSubscriberHandles" ? this.onDataTrackSubscriberHandles && this.onDataTrackSubscriberHandles(r.value) : this.log.debug("unsupported message", {
      msgCase: r.case
    }));
    s || this.resetPingTimeout();
  }
  setReconnected() {
    for (; this.queuedRequests.length > 0; ) {
      const e = this.queuedRequests.shift();
      e && this.requestQueue.run(e);
    }
  }
  /**
   * Handles a transport we lost without asking to. The client goes to `offline` rather than
   * `closed`: whether this session gets resumed, restarted or given up on is the engine's call.
   */
  handleOnClose(e) {
    return p(this, arguments, void 0, function(t) {
      var n = this;
      let r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : this.attemptId, s = arguments.length > 2 ? arguments[2] : void 0;
      return (function* () {
        const a = n.onClose;
        if (!n.sendLifecycleInput({
          type: "transportFailed",
          attemptId: r,
          reason: t
        })) {
          n.log.debug("ignoring transport close in state ".concat(n.lifecycleState), {
            reason: t,
            attemptId: r,
            currentAttemptId: n.attemptId
          });
          return;
        }
        yield n.teardownTransport(t), n.log.info("websocket connection closed: ".concat(t), {
          reason: t
        }), s && (n.log.info("waiting for ".concat(s, "ms until reconnecting signal")), yield be(s)), a && a(t);
      })();
    });
  }
  handleWSError(e) {
    this.log.error("websocket error", {
      error: e
    });
  }
  /**
   * Resets the ping timeout and starts a new timeout.
   * Call this after receiving a pong message
   */
  resetPingTimeout() {
    if (this.clearPingTimeout(), !this.pingTimeoutDuration) {
      this.log.warn("ping timeout duration not set");
      return;
    }
    this.pingTimeout = Q.setTimeout(() => {
      this.log.warn("ping timeout triggered. last pong received at: ".concat(new Date(Date.now() - this.pingTimeoutDuration * 1e3).toUTCString())), this.handleOnClose("ping timeout");
    }, this.pingTimeoutDuration * 1e3);
  }
  /**
   * Clears ping timeout (does not start a new timeout)
   */
  clearPingTimeout() {
    this.pingTimeout && Q.clearTimeout(this.pingTimeout);
  }
  startPingInterval() {
    if (this.clearPingInterval(), this.resetPingTimeout(), !this.pingIntervalDuration) {
      this.log.warn("ping interval duration not set");
      return;
    }
    this.log.debug("start ping interval"), this.pingInterval = Q.setInterval(() => {
      this.sendPing();
    }, this.pingIntervalDuration * 1e3);
  }
  clearPingInterval() {
    this.log.debug("clearing ping interval"), this.clearPingTimeout(), this.pingInterval && Q.clearInterval(this.pingInterval);
  }
  /**
   * Handles the successful connection to the signal server
   * @param connection The WebSocket connection
   * @param timeoutHandle The timeout handle to clear
   * @param firstMessage Optional first message to process
   * @internal
   */
  handleSignalConnected(e, t, n) {
    if (clearTimeout(t), !this.sendLifecycleInput(this.lifecycleState === "reconnecting" ? {
      type: "reconnectComplete",
      attemptId: n
    } : {
      type: "connectComplete",
      attemptId: n
    })) {
      this.log.debug("discarding a connection whose attempt no longer owns the session", {
        attemptId: n,
        currentAttemptId: this.attemptId,
        state: this.lifecycleState
      });
      return;
    }
    this.log.info("signal connected"), this.startPingInterval(), this.startReadingLoop(e.readable.getReader());
  }
  /**
   * Validates the first message received from the signal server
   * @param firstSignalResponse The first signal response received
   * @param isReconnect Whether this is a reconnection attempt
   * @returns Validation result with response or error
   * @internal
   */
  validateFirstMessage(e, t) {
    var n, r, s, a;
    return ((n = e.message) === null || n === void 0 ? void 0 : n.case) === "join" ? {
      isValid: !0,
      response: e.message.value
    } : this.lifecycleState === "reconnecting" && ((r = e.message) === null || r === void 0 ? void 0 : r.case) === "reconnect" ? {
      isValid: !0,
      response: e.message.value
    } : this.isEstablishingConnection && ((s = e.message) === null || s === void 0 ? void 0 : s.case) === "leave" ? {
      isValid: !1,
      error: L.leaveRequest("Received leave request while trying to (re)connect", e.message.value.reason)
    } : t ? {
      isValid: !1,
      error: L.internal("Unexpected first message")
    } : {
      isValid: !1,
      error: L.internal("did not receive join response, got ".concat((a = e.message) === null || a === void 0 ? void 0 : a.case, " instead"))
    };
  }
  /**
   * Handles WebSocket connection errors by validating with the server
   * @param reason The error that occurred
   * @param validateUrl The URL to validate the connection with
   * @returns A ConnectionError with appropriate reason and status
   * @internal
   */
  handleConnectionError(e, t) {
    return p(this, void 0, void 0, function* () {
      try {
        const n = yield fetch(t, {
          signal: Vs(3e3)
        });
        switch (n.status) {
          case 404:
            const r = yield n.text();
            return r.includes("requested room does not exist") ? L.notAllowed(r, n.status) : L.serviceNotFound("v1 RTC path not found. Consider upgrading your LiveKit server version", "v0-rtc");
          case 401:
          case 403:
            const s = yield n.text();
            return L.notAllowed(s, n.status);
          default:
            break;
        }
        return e instanceof L ? e : L.internal("Encountered unknown websocket error during connection: ".concat(e), {
          status: n.status,
          statusText: n.statusText
        });
      } catch (n) {
        return n instanceof L ? n : L.serverUnreachable(n instanceof Error ? n.message : "server was not reachable");
      }
    });
  }
}
function Wa(i) {
  const e = {
    type: "offer",
    sdp: i.sdp
  };
  switch (i.type) {
    case "answer":
    case "offer":
    case "pranswer":
    case "rollback":
      e.type = i.type;
      break;
  }
  return e;
}
function Dt(i, e) {
  return new Et({
    sdp: i.sdp,
    type: i.type,
    id: e
  });
}
function rp(i, e, t) {
  var n;
  const r = new URLSearchParams();
  return r.set("access_token", i), t.reconnect && (r.set("reconnect", "1"), t.sid && r.set("sid", t.sid)), r.set("auto_subscribe", t.autoSubscribe ? "1" : "0"), r.set("sdk", Ue() ? "reactnative" : "js"), r.set("version", e.version), r.set("protocol", e.protocol.toString()), r.set("client_protocol", e.clientProtocol.toString()), e.deviceModel && r.set("device_model", e.deviceModel), e.os && r.set("os", e.os), e.osVersion && r.set("os_version", e.osVersion), e.browser && r.set("browser", e.browser), e.browserVersion && r.set("browser_version", e.browserVersion), t.adaptiveStream && r.set("adaptive_stream", "1"), t.disableIceLite && r.set("disable_ice_lite", "1"), typeof t.subscriberAllowPause < "u" && r.set("subscriber_allow_pause", t.subscriberAllowPause ? "1" : "0"), t.reconnectReason && r.set("reconnect_reason", t.reconnectReason.toString()), !((n = navigator.connection) === null || n === void 0) && n.type && r.set("network", navigator.connection.type), r;
}
function sp(i, e, t, n) {
  return p(this, void 0, void 0, function* () {
    const r = new URLSearchParams();
    r.set("access_token", i);
    const s = new Qu({
      clientInfo: e,
      connectionSettings: new Cc({
        autoSubscribe: !!t.autoSubscribe,
        adaptiveStream: !!t.adaptiveStream,
        disableIceLite: !!t.disableIceLite,
        subscriberAllowPause: t.subscriberAllowPause
      }),
      reconnect: !!t.reconnect,
      participantSid: t.sid ? t.sid : void 0,
      publisherOffer: n
    });
    t.reconnectReason && (s.reconnectReason = t.reconnectReason);
    const a = s.toBinary();
    let o, c;
    if (kd()) {
      const h = new CompressionStream("gzip"), f = h.writable.getWriter();
      f.write(new Uint8Array(a)), f.close();
      const g = [], m = h.readable.getReader();
      for (; ; ) {
        const R = yield m.read(), b = R.done, T = R.value;
        if (b) break;
        g.push(T);
      }
      const y = g.reduce((R, b) => R + b.length, 0), k = new Uint8Array(y);
      let S = 0;
      for (const R of g)
        k.set(R, S), S += R.length;
      o = k, c = Lr.GZIP;
    } else
      o = a, c = Lr.NONE;
    const l = new Yu({
      joinRequest: o,
      compression: c
    }).toBinary(), u = (h) => {
      const f = Array.from(h, (g) => String.fromCodePoint(g)).join("");
      return btoa(f);
    };
    return r.set("join_request", u(l).replace(/\+/g, "-").replace(/\//g, "_")), r;
  });
}
class ap {
  /**
   * @param ttl ttl of the key (ms)
   */
  constructor(e) {
    this._map = /* @__PURE__ */ new Map(), this._lastCleanup = 0, this.ttl = e;
  }
  set(e, t) {
    const n = Date.now();
    n - this._lastCleanup > this.ttl / 2 && this.cleanup();
    const r = n + this.ttl;
    return this._map.set(e, {
      value: t,
      expiresAt: r
    }), this;
  }
  get(e) {
    const t = this._map.get(e);
    if (t) {
      if (t.expiresAt < Date.now()) {
        this._map.delete(e);
        return;
      }
      return t.value;
    }
  }
  has(e) {
    const t = this._map.get(e);
    return t ? t.expiresAt < Date.now() ? (this._map.delete(e), !1) : !0 : !1;
  }
  delete(e) {
    return this._map.delete(e);
  }
  clear() {
    this._map.clear();
  }
  cleanup() {
    const e = Date.now();
    for (const n of this._map.entries()) {
      var t = x(n, 2);
      const r = t[0];
      t[1].expiresAt < e && this._map.delete(r);
    }
    this._lastCleanup = e;
  }
  get size() {
    return this.cleanup(), this._map.size;
  }
  forEach(e) {
    this.cleanup();
    for (const n of this._map.entries()) {
      var t = x(n, 2);
      const r = t[0], s = t[1];
      s.expiresAt >= Date.now() && e(s.value, r, this.asValueMap());
    }
  }
  map(e) {
    this.cleanup();
    const t = [], n = this.asValueMap();
    for (const s of n.entries()) {
      var r = x(s, 2);
      const a = r[0], o = r[1];
      t.push(e(o, a, n));
    }
    return t;
  }
  asValueMap() {
    const e = /* @__PURE__ */ new Map();
    for (const n of this._map.entries()) {
      var t = x(n, 2);
      const r = t[0], s = t[1];
      s.expiresAt >= Date.now() && e.set(r, s.value);
    }
    return e;
  }
}
var Be = {}, mr = {}, gr = { exports: {} }, Ha;
function Hs() {
  if (Ha) return gr.exports;
  Ha = 1;
  var i = gr.exports = {
    v: [{
      name: "version",
      reg: /^(\d*)$/
    }],
    o: [{
      // o=- 20518 0 IN IP4 203.0.113.1
      // NB: sessionId will be a String in most cases because it is huge
      name: "origin",
      reg: /^(\S*) (\d*) (\d*) (\S*) IP(\d) (\S*)/,
      names: ["username", "sessionId", "sessionVersion", "netType", "ipVer", "address"],
      format: "%s %s %d %s IP%d %s"
    }],
    // default parsing of these only (though some of these feel outdated)
    s: [{
      name: "name"
    }],
    i: [{
      name: "description"
    }],
    u: [{
      name: "uri"
    }],
    e: [{
      name: "email"
    }],
    p: [{
      name: "phone"
    }],
    z: [{
      name: "timezones"
    }],
    // TODO: this one can actually be parsed properly...
    r: [{
      name: "repeats"
    }],
    // TODO: this one can also be parsed properly
    // k: [{}], // outdated thing ignored
    t: [{
      // t=0 0
      name: "timing",
      reg: /^(\d*) (\d*)/,
      names: ["start", "stop"],
      format: "%d %d"
    }],
    c: [{
      // c=IN IP4 10.47.197.26
      name: "connection",
      reg: /^IN IP(\d) (\S*)/,
      names: ["version", "ip"],
      format: "IN IP%d %s"
    }],
    b: [{
      // b=AS:4000
      push: "bandwidth",
      reg: /^(TIAS|AS|CT|RR|RS):(\d*)/,
      names: ["type", "limit"],
      format: "%s:%s"
    }],
    m: [{
      // m=video 51744 RTP/AVP 126 97 98 34 31
      // NB: special - pushes to session
      // TODO: rtp/fmtp should be filtered by the payloads found here?
      reg: /^(\w*) (\d*) ([\w/]*)(?: (.*))?/,
      names: ["type", "port", "protocol", "payloads"],
      format: "%s %d %s %s"
    }],
    a: [
      {
        // a=rtpmap:110 opus/48000/2
        push: "rtp",
        reg: /^rtpmap:(\d*) ([\w\-.]*)(?:\s*\/(\d*)(?:\s*\/(\S*))?)?/,
        names: ["payload", "codec", "rate", "encoding"],
        format: function(e) {
          return e.encoding ? "rtpmap:%d %s/%s/%s" : e.rate ? "rtpmap:%d %s/%s" : "rtpmap:%d %s";
        }
      },
      {
        // a=fmtp:108 profile-level-id=24;object=23;bitrate=64000
        // a=fmtp:111 minptime=10; useinbandfec=1
        push: "fmtp",
        reg: /^fmtp:(\d*) ([\S| ]*)/,
        names: ["payload", "config"],
        format: "fmtp:%d %s"
      },
      {
        // a=control:streamid=0
        name: "control",
        reg: /^control:(.*)/,
        format: "control:%s"
      },
      {
        // a=rtcp:65179 IN IP4 193.84.77.194
        name: "rtcp",
        reg: /^rtcp:(\d*)(?: (\S*) IP(\d) (\S*))?/,
        names: ["port", "netType", "ipVer", "address"],
        format: function(e) {
          return e.address != null ? "rtcp:%d %s IP%d %s" : "rtcp:%d";
        }
      },
      {
        // a=rtcp-fb:98 trr-int 100
        push: "rtcpFbTrrInt",
        reg: /^rtcp-fb:(\*|\d*) trr-int (\d*)/,
        names: ["payload", "value"],
        format: "rtcp-fb:%s trr-int %d"
      },
      {
        // a=rtcp-fb:98 nack rpsi
        push: "rtcpFb",
        reg: /^rtcp-fb:(\*|\d*) ([\w-_]*)(?: ([\w-_]*))?/,
        names: ["payload", "type", "subtype"],
        format: function(e) {
          return e.subtype != null ? "rtcp-fb:%s %s %s" : "rtcp-fb:%s %s";
        }
      },
      {
        // a=extmap:2 urn:ietf:params:rtp-hdrext:toffset
        // a=extmap:1/recvonly URI-gps-string
        // a=extmap:3 urn:ietf:params:rtp-hdrext:encrypt urn:ietf:params:rtp-hdrext:smpte-tc 25@600/24
        push: "ext",
        reg: /^extmap:(\d+)(?:\/(\w+))?(?: (urn:ietf:params:rtp-hdrext:encrypt))? (\S*)(?: (\S*))?/,
        names: ["value", "direction", "encrypt-uri", "uri", "config"],
        format: function(e) {
          return "extmap:%d" + (e.direction ? "/%s" : "%v") + (e["encrypt-uri"] ? " %s" : "%v") + " %s" + (e.config ? " %s" : "");
        }
      },
      {
        // a=extmap-allow-mixed
        name: "extmapAllowMixed",
        reg: /^(extmap-allow-mixed)/
      },
      {
        // a=crypto:1 AES_CM_128_HMAC_SHA1_80 inline:PS1uQCVeeCFCanVmcjkpPywjNWhcYD0mXXtxaVBR|2^20|1:32
        push: "crypto",
        reg: /^crypto:(\d*) ([\w_]*) (\S*)(?: (\S*))?/,
        names: ["id", "suite", "config", "sessionConfig"],
        format: function(e) {
          return e.sessionConfig != null ? "crypto:%d %s %s %s" : "crypto:%d %s %s";
        }
      },
      {
        // a=setup:actpass
        name: "setup",
        reg: /^setup:(\w*)/,
        format: "setup:%s"
      },
      {
        // a=connection:new
        name: "connectionType",
        reg: /^connection:(new|existing)/,
        format: "connection:%s"
      },
      {
        // a=mid:1
        name: "mid",
        reg: /^mid:([^\s]*)/,
        format: "mid:%s"
      },
      {
        // a=msid:0c8b064d-d807-43b4-b434-f92a889d8587 98178685-d409-46e0-8e16-7ef0db0db64a
        name: "msid",
        reg: /^msid:(.*)/,
        format: "msid:%s"
      },
      {
        // a=ptime:20
        name: "ptime",
        reg: /^ptime:(\d*(?:\.\d*)*)/,
        format: "ptime:%d"
      },
      {
        // a=maxptime:60
        name: "maxptime",
        reg: /^maxptime:(\d*(?:\.\d*)*)/,
        format: "maxptime:%d"
      },
      {
        // a=sendrecv
        name: "direction",
        reg: /^(sendrecv|recvonly|sendonly|inactive)/
      },
      {
        // a=ice-lite
        name: "icelite",
        reg: /^(ice-lite)/
      },
      {
        // a=ice-ufrag:F7gI
        name: "iceUfrag",
        reg: /^ice-ufrag:(\S*)/,
        format: "ice-ufrag:%s"
      },
      {
        // a=ice-pwd:x9cml/YzichV2+XlhiMu8g
        name: "icePwd",
        reg: /^ice-pwd:(\S*)/,
        format: "ice-pwd:%s"
      },
      {
        // a=fingerprint:SHA-1 00:11:22:33:44:55:66:77:88:99:AA:BB:CC:DD:EE:FF:00:11:22:33
        name: "fingerprint",
        reg: /^fingerprint:(\S*) (\S*)/,
        names: ["type", "hash"],
        format: "fingerprint:%s %s"
      },
      {
        // a=candidate:0 1 UDP 2113667327 203.0.113.1 54400 typ host
        // a=candidate:1162875081 1 udp 2113937151 192.168.34.75 60017 typ host generation 0 network-id 3 network-cost 10
        // a=candidate:3289912957 2 udp 1845501695 193.84.77.194 60017 typ srflx raddr 192.168.34.75 rport 60017 generation 0 network-id 3 network-cost 10
        // a=candidate:229815620 1 tcp 1518280447 192.168.150.19 60017 typ host tcptype active generation 0 network-id 3 network-cost 10
        // a=candidate:3289912957 2 tcp 1845501695 193.84.77.194 60017 typ srflx raddr 192.168.34.75 rport 60017 tcptype passive generation 0 network-id 3 network-cost 10
        push: "candidates",
        reg: /^candidate:(\S*) (\d*) (\S*) (\d*) (\S*) (\d*) typ (\S*)(?: raddr (\S*) rport (\d*))?(?: tcptype (\S*))?(?: generation (\d*))?(?: network-id (\d*))?(?: network-cost (\d*))?/,
        names: ["foundation", "component", "transport", "priority", "ip", "port", "type", "raddr", "rport", "tcptype", "generation", "network-id", "network-cost"],
        format: function(e) {
          var t = "candidate:%s %d %s %d %s %d typ %s";
          return t += e.raddr != null ? " raddr %s rport %d" : "%v%v", t += e.tcptype != null ? " tcptype %s" : "%v", e.generation != null && (t += " generation %d"), t += e["network-id"] != null ? " network-id %d" : "%v", t += e["network-cost"] != null ? " network-cost %d" : "%v", t;
        }
      },
      {
        // a=end-of-candidates (keep after the candidates line for readability)
        name: "endOfCandidates",
        reg: /^(end-of-candidates)/
      },
      {
        // a=remote-candidates:1 203.0.113.1 54400 2 203.0.113.1 54401 ...
        name: "remoteCandidates",
        reg: /^remote-candidates:(.*)/,
        format: "remote-candidates:%s"
      },
      {
        // a=ice-options:google-ice
        name: "iceOptions",
        reg: /^ice-options:(\S*)/,
        format: "ice-options:%s"
      },
      {
        // a=ssrc:2566107569 cname:t9YU8M1UxTF8Y1A1
        push: "ssrcs",
        reg: /^ssrc:(\d*) ([\w_-]*)(?::(.*))?/,
        names: ["id", "attribute", "value"],
        format: function(e) {
          var t = "ssrc:%d";
          return e.attribute != null && (t += " %s", e.value != null && (t += ":%s")), t;
        }
      },
      {
        // a=ssrc-group:FEC 1 2
        // a=ssrc-group:FEC-FR 3004364195 1080772241
        push: "ssrcGroups",
        // token-char = %x21 / %x23-27 / %x2A-2B / %x2D-2E / %x30-39 / %x41-5A / %x5E-7E
        reg: /^ssrc-group:([\x21\x23\x24\x25\x26\x27\x2A\x2B\x2D\x2E\w]*) (.*)/,
        names: ["semantics", "ssrcs"],
        format: "ssrc-group:%s %s"
      },
      {
        // a=msid-semantic: WMS Jvlam5X3SX1OP6pn20zWogvaKJz5Hjf9OnlV
        name: "msidSemantic",
        reg: /^msid-semantic:\s?(\w*) (\S*)/,
        names: ["semantic", "token"],
        format: "msid-semantic: %s %s"
        // space after ':' is not accidental
      },
      {
        // a=group:BUNDLE audio video
        push: "groups",
        reg: /^group:(\w*) (.*)/,
        names: ["type", "mids"],
        format: "group:%s %s"
      },
      {
        // a=rtcp-mux
        name: "rtcpMux",
        reg: /^(rtcp-mux)/
      },
      {
        // a=rtcp-rsize
        name: "rtcpRsize",
        reg: /^(rtcp-rsize)/
      },
      {
        // a=sctpmap:5000 webrtc-datachannel 1024
        name: "sctpmap",
        reg: /^sctpmap:([\w_/]*) (\S*)(?: (\S*))?/,
        names: ["sctpmapNumber", "app", "maxMessageSize"],
        format: function(e) {
          return e.maxMessageSize != null ? "sctpmap:%s %s %s" : "sctpmap:%s %s";
        }
      },
      {
        // a=x-google-flag:conference
        name: "xGoogleFlag",
        reg: /^x-google-flag:([^\s]*)/,
        format: "x-google-flag:%s"
      },
      {
        // a=rid:1 send max-width=1280;max-height=720;max-fps=30;depend=0
        push: "rids",
        reg: /^rid:([\d\w]+) (\w+)(?: ([\S| ]*))?/,
        names: ["id", "direction", "params"],
        format: function(e) {
          return e.params ? "rid:%s %s %s" : "rid:%s %s";
        }
      },
      {
        // a=imageattr:97 send [x=800,y=640,sar=1.1,q=0.6] [x=480,y=320] recv [x=330,y=250]
        // a=imageattr:* send [x=800,y=640] recv *
        // a=imageattr:100 recv [x=320,y=240]
        push: "imageattrs",
        reg: new RegExp(
          // a=imageattr:97
          "^imageattr:(\\d+|\\*)[\\s\\t]+(send|recv)[\\s\\t]+(\\*|\\[\\S+\\](?:[\\s\\t]+\\[\\S+\\])*)(?:[\\s\\t]+(recv|send)[\\s\\t]+(\\*|\\[\\S+\\](?:[\\s\\t]+\\[\\S+\\])*))?"
        ),
        names: ["pt", "dir1", "attrs1", "dir2", "attrs2"],
        format: function(e) {
          return "imageattr:%s %s %s" + (e.dir2 ? " %s %s" : "");
        }
      },
      {
        // a=simulcast:send 1,2,3;~4,~5 recv 6;~7,~8
        // a=simulcast:recv 1;4,5 send 6;7
        name: "simulcast",
        reg: new RegExp(
          // a=simulcast:
          "^simulcast:(send|recv) ([a-zA-Z0-9\\-_~;,]+)(?:\\s?(send|recv) ([a-zA-Z0-9\\-_~;,]+))?$"
        ),
        names: ["dir1", "list1", "dir2", "list2"],
        format: function(e) {
          return "simulcast:%s %s" + (e.dir2 ? " %s %s" : "");
        }
      },
      {
        // old simulcast draft 03 (implemented by Firefox)
        //   https://tools.ietf.org/html/draft-ietf-mmusic-sdp-simulcast-03
        // a=simulcast: recv pt=97;98 send pt=97
        // a=simulcast: send rid=5;6;7 paused=6,7
        name: "simulcast_03",
        reg: /^simulcast:[\s\t]+([\S+\s\t]+)$/,
        names: ["value"],
        format: "simulcast: %s"
      },
      {
        // a=framerate:25
        // a=framerate:29.97
        name: "framerate",
        reg: /^framerate:(\d+(?:$|\.\d+))/,
        format: "framerate:%s"
      },
      {
        // RFC4570
        // a=source-filter: incl IN IP4 239.5.2.31 10.1.15.5
        name: "sourceFilter",
        reg: /^source-filter: *(excl|incl) (\S*) (IP4|IP6|\*) (\S*) (.*)/,
        names: ["filterMode", "netType", "addressTypes", "destAddress", "srcList"],
        format: "source-filter: %s %s %s %s %s"
      },
      {
        // a=bundle-only
        name: "bundleOnly",
        reg: /^(bundle-only)/
      },
      {
        // a=label:1
        name: "label",
        reg: /^label:(.+)/,
        format: "label:%s"
      },
      {
        // RFC version 26 for SCTP over DTLS
        // https://tools.ietf.org/html/draft-ietf-mmusic-sctp-sdp-26#section-5
        name: "sctpPort",
        reg: /^sctp-port:(\d+)$/,
        format: "sctp-port:%s"
      },
      {
        // RFC version 26 for SCTP over DTLS
        // https://tools.ietf.org/html/draft-ietf-mmusic-sctp-sdp-26#section-6
        name: "maxMessageSize",
        reg: /^max-message-size:(\d+)$/,
        format: "max-message-size:%s"
      },
      {
        // RFC7273
        // a=ts-refclk:ptp=IEEE1588-2008:39-A7-94-FF-FE-07-CB-D0:37
        push: "tsRefClocks",
        reg: /^ts-refclk:([^\s=]*)(?:=(\S*))?/,
        names: ["clksrc", "clksrcExt"],
        format: function(e) {
          return "ts-refclk:%s" + (e.clksrcExt != null ? "=%s" : "");
        }
      },
      {
        // RFC7273
        // a=mediaclk:direct=963214424
        name: "mediaClk",
        reg: /^mediaclk:(?:id=(\S*))? *([^\s=]*)(?:=(\S*))?(?: *rate=(\d+)\/(\d+))?/,
        names: ["id", "mediaClockName", "mediaClockValue", "rateNumerator", "rateDenominator"],
        format: function(e) {
          var t = "mediaclk:";
          return t += e.id != null ? "id=%s %s" : "%v%s", t += e.mediaClockValue != null ? "=%s" : "", t += e.rateNumerator != null ? " rate=%s" : "", t += e.rateDenominator != null ? "/%s" : "", t;
        }
      },
      {
        // a=keywds:keywords
        name: "keywords",
        reg: /^keywds:(.+)$/,
        format: "keywds:%s"
      },
      {
        // a=content:main
        name: "content",
        reg: /^content:(.+)/,
        format: "content:%s"
      },
      // BFCP https://tools.ietf.org/html/rfc4583
      {
        // a=floorctrl:c-s
        name: "bfcpFloorCtrl",
        reg: /^floorctrl:(c-only|s-only|c-s)/,
        format: "floorctrl:%s"
      },
      {
        // a=confid:1
        name: "bfcpConfId",
        reg: /^confid:(\d+)/,
        format: "confid:%s"
      },
      {
        // a=userid:1
        name: "bfcpUserId",
        reg: /^userid:(\d+)/,
        format: "userid:%s"
      },
      {
        // a=floorid:1
        name: "bfcpFloorId",
        reg: /^floorid:(.+) (?:m-stream|mstrm):(.+)/,
        names: ["id", "mStream"],
        format: "floorid:%s mstrm:%s"
      },
      {
        // any a= that we don't understand is kept verbatim on media.invalid
        push: "invalid",
        names: ["value"]
      }
    ]
  };
  return Object.keys(i).forEach(function(e) {
    var t = i[e];
    t.forEach(function(n) {
      n.reg || (n.reg = /(.*)/), n.format || (n.format = "%s");
    });
  }), gr.exports;
}
var Ka;
function op() {
  return Ka || (Ka = 1, (function(i) {
    var e = function(o) {
      return String(Number(o)) === o ? Number(o) : o;
    }, t = function(o, c, d, l) {
      if (l && !d)
        c[l] = e(o[1]);
      else
        for (var u = 0; u < d.length; u += 1)
          o[u + 1] != null && (c[d[u]] = e(o[u + 1]));
    }, n = function(o, c, d) {
      var l = o.name && o.names;
      o.push && !c[o.push] ? c[o.push] = [] : l && !c[o.name] && (c[o.name] = {});
      var u = o.push ? {} : (
        // blank object that will be pushed
        l ? c[o.name] : c
      );
      t(d.match(o.reg), u, o.names, o.name), o.push && c[o.push].push(u);
    }, r = Hs(), s = RegExp.prototype.test.bind(/^([a-z])=(.*)/);
    i.parse = function(o) {
      var c = {}, d = [], l = c;
      return o.split(/(\r\n|\r|\n)/).filter(s).forEach(function(u) {
        var h = u[0], f = u.slice(2);
        h === "m" && (d.push({
          rtp: [],
          fmtp: []
        }), l = d[d.length - 1]);
        for (var g = 0; g < (r[h] || []).length; g += 1) {
          var m = r[h][g];
          if (m.reg.test(f))
            return n(m, l, f);
        }
      }), c.media = d, c;
    };
    var a = function(o, c) {
      var d = c.split(/=(.+)/, 2);
      return d.length === 2 ? o[d[0]] = e(d[1]) : d.length === 1 && c.length > 1 && (o[d[0]] = void 0), o;
    };
    i.parseParams = function(o) {
      return o.split(/;\s?/).reduce(a, {});
    }, i.parseFmtpConfig = i.parseParams, i.parsePayloads = function(o) {
      return o.toString().split(" ").map(Number);
    }, i.parseRemoteCandidates = function(o) {
      for (var c = [], d = o.split(" ").map(e), l = 0; l < d.length; l += 3)
        c.push({
          component: d[l],
          ip: d[l + 1],
          port: d[l + 2]
        });
      return c;
    }, i.parseImageAttributes = function(o) {
      return o.split(" ").map(function(c) {
        return c.substring(1, c.length - 1).split(",").reduce(a, {});
      });
    }, i.parseSimulcastStreamList = function(o) {
      return o.split(";").map(function(c) {
        return c.split(",").map(function(d) {
          var l, u = !1;
          return d[0] !== "~" ? l = e(d) : (l = e(d.substring(1, d.length)), u = !0), {
            scid: l,
            paused: u
          };
        });
      });
    };
  })(mr)), mr;
}
var vr, Ga;
function cp() {
  if (Ga) return vr;
  Ga = 1;
  var i = Hs(), e = /%[sdv%]/g, t = function(a) {
    var o = 1, c = arguments, d = c.length;
    return a.replace(e, function(l) {
      if (o >= d)
        return l;
      var u = c[o];
      switch (o += 1, l) {
        case "%%":
          return "%";
        case "%s":
          return String(u);
        case "%d":
          return Number(u);
        case "%v":
          return "";
      }
    });
  }, n = function(a, o, c) {
    var d = o.format instanceof Function ? o.format(o.push ? c : c[o.name]) : o.format, l = [a + "=" + d];
    if (o.names)
      for (var u = 0; u < o.names.length; u += 1) {
        var h = o.names[u];
        o.name ? l.push(c[o.name][h]) : l.push(c[o.names[u]]);
      }
    else
      l.push(c[o.name]);
    return t.apply(null, l);
  }, r = ["v", "o", "s", "i", "u", "e", "p", "c", "b", "t", "r", "z", "a"], s = ["i", "c", "b", "a"];
  return vr = function(a, o) {
    o = o || {}, a.version == null && (a.version = 0), a.name == null && (a.name = " "), a.media.forEach(function(u) {
      u.payloads == null && (u.payloads = "");
    });
    var c = o.outerOrder || r, d = o.innerOrder || s, l = [];
    return c.forEach(function(u) {
      i[u].forEach(function(h) {
        h.name in a && a[h.name] != null ? l.push(n(u, h, a)) : h.push in a && a[h.push] != null && a[h.push].forEach(function(f) {
          l.push(n(u, h, f));
        });
      });
    }), a.media.forEach(function(u) {
      l.push(n("m", i.m[0], u)), d.forEach(function(h) {
        i[h].forEach(function(f) {
          f.name in u && u[f.name] != null ? l.push(n(h, f, u)) : f.push in u && u[f.push] != null && u[f.push].forEach(function(g) {
            l.push(n(h, f, g));
          });
        });
      });
    }), l.join(`\r
`) + `\r
`;
  }, vr;
}
var za;
function dp() {
  if (za) return Be;
  za = 1;
  var i = op(), e = cp(), t = Hs();
  return Be.grammar = t, Be.write = e, Be.parse = i.parse, Be.parseParams = i.parseParams, Be.parseFmtpConfig = i.parseFmtpConfig, Be.parsePayloads = i.parsePayloads, Be.parseRemoteCandidates = i.parseRemoteCandidates, Be.parseImageAttributes = i.parseImageAttributes, Be.parseSimulcastStreamList = i.parseSimulcastStreamList, Be;
}
var xe = dp();
const lp = 0.9, mi = 1e3, Ks = 300, Ja = 1500, up = 3500, hp = 500, fp = 20;
function Pd(i, e, t) {
  var n, r, s;
  if (!((n = i.msid) === null || n === void 0) && n.includes(e))
    return (s = (r = i.rtp.find((a) => a.codec.toUpperCase() === t.toUpperCase())) === null || r === void 0 ? void 0 : r.payload) !== null && s !== void 0 ? s : 0;
}
function pp(i, e) {
  if (i.maxbr < Ks)
    return;
  const t = Math.min(Math.round(i.maxbr * lp), i.maxbr);
  if (i.isScreenShare)
    return t;
  const n = Math.min(gp(e), mp());
  return Math.min(t, n);
}
function mp() {
  const i = typeof navigator < "u" ? navigator.connection : void 0;
  switch (i == null ? void 0 : i.effectiveType) {
    case "slow-2g":
    case "2g":
      return Ks;
    case "3g":
      return hp;
    default:
      return mi;
  }
}
function gp(i) {
  if (i === void 0)
    return mi;
  const e = Math.min(Math.max((i - Ja) / (up - Ja), 0), 1);
  return Math.round(mi - e * (mi - Ks));
}
function vp(i, e, t) {
  let n;
  for (const r of i)
    if (!(r.type !== "video" || r.direction === "recvonly" || r.direction === "inactive"))
      for (const s of e) {
        if (!s.cid)
          continue;
        const a = Pd(r, s.cid, s.codec);
        if (a === void 0)
          continue;
        const o = a > 0 ? pp(s, t) : void 0;
        o !== void 0 && (n === void 0 || o > n) && (n = o);
        break;
      }
  return n;
}
function bp(i, e, t) {
  const n = i.fmtp.find((r) => r.payload === e);
  return n ? n.config.includes("x-google-start-bitrate") || (n.config += ";x-google-start-bitrate=".concat(t)) : i.fmtp.push({
    payload: e,
    config: "x-google-start-bitrate=".concat(t)
  }), !0;
}
const bt = {
  NegotiationStarted: "negotiationStarted",
  NegotiationComplete: "negotiationComplete",
  // Fired with the offerId for every successful publisher answer application,
  // including answers that immediately recurse into another offer via
  // `renegotiate`. Use this rather than NegotiationComplete to know that a
  // specific offer has been negotiated end-to-end.
  OfferAnswered: "offerAnswered",
  RTPVideoPayloadTypes: "rtpVideoPayloadTypes"
};
class Qa extends Me.EventEmitter {
  get pc() {
    return this._pc || (this._pc = this.createPC()), this._pc;
  }
  constructor(e) {
    let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    var n;
    super(), this.log = V, this.iceLog = V, this.ddExtID = 0, this.latestOfferId = 0, this.answeredOfferId = 0, this.latestAcknowledgedOfferId = 0, this.pendingCandidates = [], this.restartingIce = !1, this.renegotiate = !1, this.trackBitrates = [], this.hasAppliedVideoStartBitrate = !1, this.remoteStereoMids = [], this.remoteNackMids = [], this.negotiate = Us((r) => p(this, void 0, void 0, function* () {
      this.emit(bt.NegotiationStarted);
      try {
        yield this.createAndSendOffer();
      } catch (s) {
        if (r)
          r(s);
        else
          throw s;
      }
    }), fp), this.close = () => {
      this._pc && (this.log.debug("closing peer connection"), this.pendingInitialOffer = void 0, this._pc.close(), this._pc.onconnectionstatechange = null, this._pc.oniceconnectionstatechange = null, this._pc.onicegatheringstatechange = null, this._pc.ondatachannel = null, this._pc.onnegotiationneeded = null, this._pc.onsignalingstatechange = null, this._pc.onicecandidate = null, this._pc.ondatachannel = null, this._pc.ontrack = null, this._pc.onconnectionstatechange = null, this._pc.oniceconnectionstatechange = null, this._pc = null);
    }, this.loggerOptions = t, this.log = me((n = t.loggerName) !== null && n !== void 0 ? n : ne.PCTransport, () => this.logContext), this.iceLog = me(ne.ICE, () => this.logContext), this.config = e, this._pc = this.createPC(), this.offerLock = new pe();
  }
  createPC() {
    const e = new RTCPeerConnection(this.config);
    return e.onicecandidate = (t) => {
      var n;
      t.candidate && (this.iceLog.debug("local ICE candidate gathered", {
        candidate: t.candidate.candidate
      }), (n = this.onIceCandidate) === null || n === void 0 || n.call(this, t.candidate));
    }, e.onicecandidateerror = (t) => {
      var n;
      this.iceLog.debug("ICE candidate error", {
        event: t
      }), (n = this.onIceCandidateError) === null || n === void 0 || n.call(this, t);
    }, e.oniceconnectionstatechange = () => {
      var t;
      this.iceLog.debug("ICE connection state: ".concat(e.iceConnectionState)), (t = this.onIceConnectionStateChange) === null || t === void 0 || t.call(this, e.iceConnectionState);
    }, e.onsignalingstatechange = () => {
      var t;
      this.log.debug("signaling state: ".concat(e.signalingState)), (t = this.onSignalingStatechange) === null || t === void 0 || t.call(this, e.signalingState);
    }, e.onconnectionstatechange = () => {
      var t;
      this.log.debug("connection state: ".concat(e.connectionState)), (t = this.onConnectionStateChange) === null || t === void 0 || t.call(this, e.connectionState);
    }, e.ondatachannel = (t) => {
      var n;
      this.log.debug("data channel opened by peer", {
        label: t.channel.label,
        id: t.channel.id
      }), (n = this.onDataChannel) === null || n === void 0 || n.call(this, t);
    }, e.ontrack = (t) => {
      var n;
      (n = this.onTrack) === null || n === void 0 || n.call(this, t);
    }, e;
  }
  get logContext() {
    var e, t;
    return Object.assign({}, (t = (e = this.loggerOptions).loggerContextCb) === null || t === void 0 ? void 0 : t.call(e));
  }
  get isICEConnected() {
    return this._pc !== null && (this.pc.iceConnectionState === "connected" || this.pc.iceConnectionState === "completed");
  }
  addIceCandidate(e) {
    return p(this, void 0, void 0, function* () {
      if (this.pc.remoteDescription && !this.restartingIce)
        return this.pc.addIceCandidate(e);
      this.iceLog.debug("queuing remote ICE candidate until remote description applied", {
        pendingCount: this.pendingCandidates.length + 1
      }), this.pendingCandidates.push(e);
    });
  }
  setRemoteDescription(e, t) {
    return p(this, void 0, void 0, function* () {
      var n;
      if (e.type === "answer" && this.latestOfferId > 0 && t > 0 && t !== this.latestOfferId)
        return this.log.warn("ignoring answer for old offer", {
          offerId: t,
          latestOfferId: this.latestOfferId
        }), !1;
      if (e.type === "answer") {
        if (wp(t, this.answerInFlight, this.answeredOfferId, (n = this._pc) === null || n === void 0 ? void 0 : n.signalingState, this.pendingInitialOffer !== void 0))
          return this.log.warn("ignoring duplicate answer", {
            offerId: t
          }), !1;
        this.answerInFlight = t;
      }
      try {
        return yield this.applyRemoteDescription(e, t);
      } finally {
        e.type === "answer" && (this.answerInFlight = void 0);
      }
    });
  }
  applyRemoteDescription(e, t) {
    return p(this, void 0, void 0, function* () {
      var n, r;
      let s;
      if (e.type === "offer") {
        let a = Ep(e), o = a.stereoMids, c = a.nackMids;
        this.remoteStereoMids = o, this.remoteNackMids = c;
      } else if (e.type === "answer") {
        if (this.pendingInitialOffer && this._pc) {
          const c = this.pendingInitialOffer;
          this.pendingInitialOffer = void 0;
          const d = xe.parse((n = c.sdp) !== null && n !== void 0 ? n : "");
          d.media.forEach((l) => {
            $n(l);
          }), this.log.debug("setting pending initial offer before processing answer"), yield this.setMungedSDP(c, xe.write(d));
        }
        const a = xe.parse((r = e.sdp) !== null && r !== void 0 ? r : "");
        a.media.forEach((c) => {
          const d = Mn(c.mid);
          c.type === "audio" && this.trackBitrates.some((l) => {
            if (!l.transceiver || d != l.transceiver.mid)
              return !1;
            let u = 0;
            if (c.rtp.some((f) => f.codec.toUpperCase() === l.codec.toUpperCase() ? (u = f.payload, !0) : !1), u === 0)
              return !0;
            let h = !1;
            for (const f of c.fmtp)
              if (f.payload === u) {
                f.config = f.config.split(";").filter((g) => !g.includes("maxaveragebitrate")).join(";"), l.maxbr > 0 && (f.config += ";maxaveragebitrate=".concat(l.maxbr * 1e3)), h = !0;
                break;
              }
            return h || l.maxbr > 0 && c.fmtp.push({
              payload: u,
              config: "maxaveragebitrate=".concat(l.maxbr * 1e3)
            }), !0;
          });
        });
        const o = this.getPlaceholderMids();
        o.size > 0 && Xa(a.media, (c) => o.has(Mn(c.mid))), s = xe.write(a);
      }
      return yield this.setMungedSDP(e, s, !0), e.type === "answer" && t > 0 && (this.answeredOfferId = t), this.pendingCandidates.length > 0 && this.iceLog.debug("flushing queued ICE candidates", {
        count: this.pendingCandidates.length
      }), this.pendingCandidates.forEach((a) => {
        this.pc.addIceCandidate(a);
      }), this.pendingCandidates = [], this.restartingIce = !1, e.type === "answer" && (this.latestAcknowledgedOfferId = t, this.emit(bt.OfferAnswered, t)), this.renegotiate ? (this.renegotiate = !1, yield this.createAndSendOffer()) : e.type === "answer" && (this.emit(bt.NegotiationComplete), e.sdp && xe.parse(e.sdp).media.forEach((o) => {
        o.type === "video" && this.emit(bt.RTPVideoPayloadTypes, o.rtp);
      })), !0;
    });
  }
  createInitialOffer() {
    return p(this, void 0, void 0, function* () {
      var e;
      const t = yield this.offerLock.lock();
      try {
        if (this.pc.signalingState !== "stable") {
          this.log.warn("signaling state is not stable, cannot create initial offer");
          return;
        }
        const n = this.latestOfferId + 1;
        this.latestOfferId = n;
        const r = yield this.pc.createOffer();
        this.pendingInitialOffer = {
          sdp: r.sdp,
          type: r.type
        };
        const s = xe.parse((e = r.sdp) !== null && e !== void 0 ? e : "");
        return s.media.forEach((a) => {
          $n(a);
        }), r.sdp = xe.write(s), {
          offer: r,
          offerId: n
        };
      } finally {
        t();
      }
    });
  }
  createAndSendOffer(e) {
    return p(this, void 0, void 0, function* () {
      var t;
      const n = yield this.offerLock.lock();
      try {
        if (this.onOffer === void 0)
          return;
        if (e != null && e.iceRestart && (this.iceLog.debug("restarting ICE"), this.restartingIce = !0), this._pc && (this._pc.signalingState === "have-local-offer" || this.pendingInitialOffer)) {
          const u = this._pc.remoteDescription;
          if (e != null && e.iceRestart && u)
            yield this._pc.setRemoteDescription(u);
          else {
            if (e != null && e.iceRestart)
              throw new St("ICE restart requested without a remote description, peer connection must be recreated");
            this.renegotiate = !0, this.log.debug("requesting renegotiation");
            return;
          }
        } else if (!this._pc || this._pc.signalingState === "closed") {
          this.log.warn("could not createOffer with closed peer connection");
          return;
        }
        this.log.debug("starting to negotiate");
        const r = this.latestOfferId + 1;
        this.latestOfferId = r;
        const s = yield this.pc.createOffer(e);
        this.log.debug("original offer", {
          sdp: s.sdp
        });
        const a = xe.parse((t = s.sdp) !== null && t !== void 0 ? t : ""), o = this.hasAppliedVideoStartBitrate ? void 0 : vp(a.media, this.trackBitrates, this.connectionSetupTimeEstimateMs());
        let c = !1;
        a.media.forEach((u) => {
          $n(u), u.type === "audio" ? $a(u, ["all"], []) : u.type === "video" && this.trackBitrates.some((h) => {
            if (!h.cid)
              return !1;
            const f = Pd(u, h.cid, h.codec);
            return f === void 0 ? !1 : (f > 0 && (o !== void 0 && (c = bp(u, f, o) || c), _t(h.codec) && !qt() && (this.ddExtID = yp(u, a, this.ddExtID))), !0);
          });
        });
        const d = this.getPlaceholderMids();
        if (d.size > 0 && Xa(a.media, (u) => d.has(Mn(u.mid))), this.latestOfferId > r) {
          this.log.warn("latestOfferId mismatch", {
            latestOfferId: this.latestOfferId,
            offerId: r
          });
          return;
        }
        const l = xe.write(a);
        yield this.setMungedSDP(s, l), c && s.sdp === l && (this.hasAppliedVideoStartBitrate = !0, this.log.info("applied x-google-start-bitrate", {
          startBitrateKbps: o,
          connectionSetupTimeMs: this.connectionSetupTimeEstimateMs()
        })), this.onOffer(s, this.latestOfferId);
      } finally {
        n();
      }
    });
  }
  createAndSetAnswer() {
    return p(this, void 0, void 0, function* () {
      var e;
      const t = yield this.pc.createAnswer(), n = xe.parse((e = t.sdp) !== null && e !== void 0 ? e : "");
      return n.media.forEach((r) => {
        $n(r), r.type === "audio" && $a(r, this.remoteStereoMids, this.remoteNackMids);
      }), yield this.setMungedSDP(t, xe.write(n)), t;
    });
  }
  /**
   * Returns the mids of transceivers that carry no outgoing track on this
   * (publisher) connection: the pre-populated placeholders added by
   * `RTCEngine.applyInitialPublisherLayout`, plus any transceiver that was used
   * for a track and reverted on unpublish. Their codec fmtp is conformed to the
   * published tracks so a shared payload type stays consistent across the bundle.
   */
  getPlaceholderMids() {
    var e, t;
    return Cp((t = (e = this._pc) === null || e === void 0 ? void 0 : e.getTransceivers()) !== null && t !== void 0 ? t : []);
  }
  createDataChannel(e, t) {
    return this.pc.createDataChannel(e, t);
  }
  addTransceiver(e, t) {
    return this.pc.addTransceiver(e, t);
  }
  addTransceiverOfKind(e, t) {
    return this.pc.addTransceiver(e, t);
  }
  addTrack(e) {
    if (!this._pc)
      throw new $("PC closed, cannot add track");
    return this._pc.addTrack(e);
  }
  setTrackCodecBitrate(e) {
    this.trackBitrates.push(e);
  }
  /**
   * Record how long this peer connection took to set up. Called once, when the initial connect
   * succeeds; resumes and ICE restarts keep the estimator they have and never call this.
   */
  setConnectionSetupTime(e) {
    this.connectionSetupTimeMs = e;
  }
  /** Record when the connection attempt that built this peer connection began. */
  setConnectionStartedAt(e) {
    this.connectionStartedAt = e;
  }
  /** The measured setup time, or while still connecting, the time elapsed so far. */
  connectionSetupTimeEstimateMs() {
    if (this.connectionSetupTimeMs !== void 0)
      return this.connectionSetupTimeMs;
    if (this.connectionStartedAt !== void 0)
      return Math.round(performance.now() - this.connectionStartedAt);
  }
  setConfiguration(e) {
    var t;
    if (!this._pc)
      throw new $("PC closed, cannot configure");
    return (t = this._pc) === null || t === void 0 ? void 0 : t.setConfiguration(e);
  }
  canRemoveTrack() {
    var e;
    return !!(!((e = this._pc) === null || e === void 0) && e.removeTrack);
  }
  removeTrack(e) {
    var t;
    return (t = this._pc) === null || t === void 0 ? void 0 : t.removeTrack(e);
  }
  getConnectionState() {
    var e, t;
    return (t = (e = this._pc) === null || e === void 0 ? void 0 : e.connectionState) !== null && t !== void 0 ? t : "closed";
  }
  getICEConnectionState() {
    var e, t;
    return (t = (e = this._pc) === null || e === void 0 ? void 0 : e.iceConnectionState) !== null && t !== void 0 ? t : "closed";
  }
  getSignallingState() {
    var e, t;
    return (t = (e = this._pc) === null || e === void 0 ? void 0 : e.signalingState) !== null && t !== void 0 ? t : "closed";
  }
  getTransceivers() {
    var e, t;
    return (t = (e = this._pc) === null || e === void 0 ? void 0 : e.getTransceivers()) !== null && t !== void 0 ? t : [];
  }
  getSenders() {
    var e, t;
    return (t = (e = this._pc) === null || e === void 0 ? void 0 : e.getSenders()) !== null && t !== void 0 ? t : [];
  }
  getLocalDescription() {
    var e;
    return (e = this._pc) === null || e === void 0 ? void 0 : e.localDescription;
  }
  getRemoteDescription() {
    var e;
    return (e = this.pc) === null || e === void 0 ? void 0 : e.remoteDescription;
  }
  /** stats of the underlying connection, `undefined` when there is none */
  getStats() {
    var e;
    return (e = this._pc) === null || e === void 0 ? void 0 : e.getStats();
  }
  getMaxMessageSize() {
    var e, t;
    return (t = (e = this._pc) === null || e === void 0 ? void 0 : e.sctp) === null || t === void 0 ? void 0 : t.maxMessageSize;
  }
  getConnectedAddress() {
    return p(this, void 0, void 0, function* () {
      var e;
      if (!this._pc)
        return;
      let t = "";
      const n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
      if ((yield this._pc.getStats()).forEach((o) => {
        switch (o.type) {
          case "transport":
            t = o.selectedCandidatePairId;
            break;
          case "candidate-pair":
            t === "" && o.selected && (t = o.id), n.set(o.id, o);
            break;
          case "remote-candidate":
            r.set(o.id, "".concat(o.address, ":").concat(o.port));
            break;
        }
      }), t === "")
        return;
      const a = (e = n.get(t)) === null || e === void 0 ? void 0 : e.remoteCandidateId;
      if (a !== void 0)
        return r.get(a);
    });
  }
  setMungedSDP(e, t, n) {
    return p(this, void 0, void 0, function* () {
      var r, s;
      const a = e.sdp;
      if (t) {
        e.sdp = t;
        try {
          this.log.debug("setting munged ".concat(n ? "remote" : "local", " description")), n ? yield this.pc.setRemoteDescription(e) : yield this.pc.setLocalDescription(e);
          return;
        } catch (o) {
          this.log.warn("not able to set ".concat(e.type, ", falling back to unmodified sdp"), {
            error: o,
            mungedSdp: t,
            originalSdp: a
          }), e.sdp = a;
        }
      }
      try {
        n ? yield (r = this._pc) === null || r === void 0 ? void 0 : r.setRemoteDescription(e) : yield (s = this._pc) === null || s === void 0 ? void 0 : s.setLocalDescription(e);
      } catch (o) {
        let c = "unknown error";
        o instanceof Error ? c = o.message : typeof o == "string" && (c = o);
        const d = {
          error: c,
          sdp: e.sdp
        };
        throw t && t !== a && (d.mungedSdp = t), !n && this.pc.remoteDescription && (d.remoteSdp = this.pc.remoteDescription), this.log.error("unable to set ".concat(e.type), {
          fields: d
        }), new St(c);
      }
    });
  }
}
function yp(i, e, t) {
  var n, r;
  const s = kp(e, t);
  return s === void 0 ? t : (!((n = i.ext) === null || n === void 0) && n.some((a) => a.uri === Zt) || ((r = i.ext) !== null && r !== void 0 || (i.ext = []), i.ext.push({
    value: s,
    uri: Zt
  })), s);
}
function kp(i, e) {
  const t = Tp(i, Zt);
  return t !== void 0 ? Ya(i, t, Zt) ? void 0 : t : e !== 0 && !Ya(i, e, Zt) ? e : Sp(i);
}
function Tp(i, e) {
  var t;
  for (const n of i.media) {
    const r = (t = n.ext) === null || t === void 0 ? void 0 : t.find((s) => s.uri === e);
    if (r)
      return r.value;
  }
}
function Ya(i, e, t) {
  return i.media.some((n) => {
    var r;
    return (r = n.ext) === null || r === void 0 ? void 0 : r.some((s) => s.value === e && s.uri !== t);
  });
}
function Sp(i) {
  let e = 0;
  return i.media.forEach((t) => {
    var n;
    (n = t.ext) === null || n === void 0 || n.forEach((r) => {
      r.value > e && (e = r.value);
    });
  }), e + 1 === 15 ? 16 : e + 1;
}
function Rd(i, e) {
  return i.split(";").some((t) => t.trim() === e);
}
function $a(i, e, t) {
  const n = Mn(i.mid);
  let r = 0;
  i.rtp.some((s) => s.codec.toLowerCase() === "opus" ? (r = s.payload, !0) : !1), r > 0 && (i.rtcpFb || (i.rtcpFb = []), t.includes(n) && !i.rtcpFb.some((s) => s.payload === r && s.type === "nack") && i.rtcpFb.push({
    payload: r,
    type: "nack"
  }), (e.includes(n) || e.length === 1 && e[0] === "all") && i.fmtp.some((s) => s.payload === r ? (Rd(s.config, "stereo=1") || (s.config += ";stereo=1"), !0) : !1));
}
function Cp(i) {
  const e = /* @__PURE__ */ new Set();
  for (const t of i)
    t.mid && !t.sender.track && e.add(t.mid);
  return e;
}
function Xa(i, e) {
  var t, n;
  const r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Set();
  for (const a of i) {
    const o = e(a);
    for (const c of (t = a.fmtp) !== null && t !== void 0 ? t : [])
      o ? r.has(c.payload) || r.set(c.payload, c.config) : (r.set(c.payload, c.config), s.add(c.payload));
  }
  if (r.size !== 0) {
    for (const a of i)
      if (e(a))
        for (const o of (n = a.fmtp) !== null && n !== void 0 ? n : []) {
          const c = r.get(o.payload);
          c !== void 0 && o.config !== c && (o.config = c);
        }
  }
}
function wp(i, e, t, n, r) {
  return e === i ? !0 : i > 0 ? i === t : n === "stable" && !r;
}
function Ep(i) {
  var e;
  const t = [], n = [], r = xe.parse((e = i.sdp) !== null && e !== void 0 ? e : "");
  let s = 0;
  return r.media.forEach((a) => {
    var o;
    const c = Mn(a.mid);
    a.type === "audio" && (a.rtp.some((d) => d.codec.toLowerCase() === "opus" ? (s = d.payload, !0) : !1), !((o = a.rtcpFb) === null || o === void 0) && o.some((d) => d.payload === s && d.type === "nack") && n.push(c), a.fmtp.some((d) => d.payload === s ? (Rd(d.config, "sprop-stereo=1") && t.push(c), !0) : !1));
  }), {
    stereoMids: t,
    nackMids: n
  };
}
function $n(i) {
  if (i.connection) {
    const e = i.connection.ip.indexOf(":") >= 0;
    (i.connection.version === 4 && e || i.connection.version === 6 && !e) && (i.connection.ip = "0.0.0.0", i.connection.version = 4);
  }
}
function Mn(i) {
  return typeof i == "number" ? i.toFixed(0) : i;
}
const os = "vp8", _p = {
  audioPreset: zr.music,
  dtx: !0,
  red: !0,
  forceStereo: !1,
  simulcast: !0,
  screenShareEncoding: Os.h1080fps15.encoding,
  stopMicTrackOnMute: !1,
  videoCodec: os,
  backupCodec: !0,
  preConnectBuffer: !1
}, Id = {
  deviceId: {
    ideal: "default"
  },
  autoGainControl: !0,
  echoCancellation: !0,
  noiseSuppression: !0,
  voiceIsolation: !0
}, Md = {
  deviceId: {
    ideal: "default"
  },
  resolution: Fn.h720.resolution
}, Pp = {
  adaptiveStream: !1,
  dynacast: !1,
  stopLocalTrackOnUnpublish: !0,
  reconnectPolicy: new sh(),
  disconnectOnPageLeave: !0,
  webAudioMix: !1,
  singlePeerConnection: !0
}, Gs = {
  autoSubscribe: !0,
  disableIceLite: !1,
  maxRetries: 1,
  peerConnectionTimeout: 15e3,
  websocketTimeout: 15e3
};
var X;
(function(i) {
  i[i.NEW = 0] = "NEW", i[i.CONNECTING = 1] = "CONNECTING", i[i.CONNECTED = 2] = "CONNECTED", i[i.FAILED = 3] = "FAILED", i[i.CLOSING = 4] = "CLOSING", i[i.CLOSED = 5] = "CLOSED";
})(X || (X = {}));
class Za {
  get needsPublisher() {
    return this.isPublisherConnectionRequired;
  }
  get needsSubscriber() {
    return this.isSubscriberConnectionRequired;
  }
  get currentState() {
    return this.state;
  }
  get mode() {
    return this._mode;
  }
  constructor(e, t, n) {
    var r;
    this.peerConnectionTimeout = Gs.peerConnectionTimeout, this.log = V, this.iceLog = V, this.updateState = () => {
      var s, a;
      const o = this.state, c = this.requiredTransports.map((d) => d.getConnectionState());
      c.every((d) => d === "connected") ? this.state = X.CONNECTED : c.some((d) => d === "failed") ? this.state = X.FAILED : c.some((d) => d === "connecting") ? this.state = X.CONNECTING : c.every((d) => d === "closed") ? this.state = X.CLOSED : c.some((d) => d === "closed") ? this.state = X.CLOSING : c.every((d) => d === "new") && (this.state = X.NEW), o !== this.state && (this.log.debug("pc state change: from ".concat(X[o], " to ").concat(X[this.state])), (s = this.onStateChange) === null || s === void 0 || s.call(this, this.state, this.publisher.getConnectionState(), (a = this.subscriber) === null || a === void 0 ? void 0 : a.getConnectionState()));
    }, this.loggerOptions = t, this.log = me((r = t.loggerName) !== null && r !== void 0 ? r : ne.PCManager, () => this.logContext), this.iceLog = me(ne.ICE, () => this.logContext), this.isPublisherConnectionRequired = e !== "subscriber-primary", this.isSubscriberConnectionRequired = e === "subscriber-primary", this.publisher = new Qa(n, t), this._mode = e, e !== "publisher-only" && (this.subscriber = new Qa(n, t), this.subscriber.onConnectionStateChange = this.updateState, this.subscriber.onIceConnectionStateChange = this.updateState, this.subscriber.onSignalingStatechange = this.updateState, this.subscriber.onIceCandidate = (s) => {
      var a;
      (a = this.onIceCandidate) === null || a === void 0 || a.call(this, s, He.SUBSCRIBER);
    }, this.subscriber.onDataChannel = (s) => {
      var a;
      (a = this.onDataChannel) === null || a === void 0 || a.call(this, s);
    }, this.subscriber.onTrack = (s) => {
      var a;
      (a = this.onTrack) === null || a === void 0 || a.call(this, s);
    }), this.publisher.onConnectionStateChange = this.updateState, this.publisher.onIceConnectionStateChange = this.updateState, this.publisher.onSignalingStatechange = this.updateState, this.publisher.onIceCandidate = (s) => {
      var a;
      (a = this.onIceCandidate) === null || a === void 0 || a.call(this, s, He.PUBLISHER);
    }, this.publisher.onTrack = (s) => {
      var a;
      (a = this.onTrack) === null || a === void 0 || a.call(this, s);
    }, this.publisher.onOffer = (s, a) => {
      var o;
      (o = this.onPublisherOffer) === null || o === void 0 || o.call(this, s, a);
    }, this.state = X.NEW, this.connectionLock = new pe(), this.remoteOfferLock = new pe();
  }
  get logContext() {
    var e, t;
    return Object.assign({}, (t = (e = this.loggerOptions).loggerContextCb) === null || t === void 0 ? void 0 : t.call(e));
  }
  requirePublisher() {
    let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
    this.isPublisherConnectionRequired = e, this.updateState();
  }
  createAndSendPublisherOffer(e) {
    return this.publisher.createAndSendOffer(e);
  }
  setPublisherAnswer(e, t) {
    return this.publisher.setRemoteDescription(e, t);
  }
  removeTrack(e) {
    return this.publisher.removeTrack(e);
  }
  close() {
    return p(this, void 0, void 0, function* () {
      var e;
      if (this.publisher && this.publisher.getSignallingState() !== "closed") {
        const t = this.publisher;
        for (const n of t.getSenders())
          try {
            t.canRemoveTrack() && t.removeTrack(n);
          } catch (r) {
            this.log.warn("could not removeTrack", {
              error: r
            });
          }
      }
      yield Promise.all([this.publisher.close(), (e = this.subscriber) === null || e === void 0 ? void 0 : e.close()]), this.updateState();
    });
  }
  /**
   * Restarts ICE on the transports that need it. Only the publisher: the server restarts the
   * subscriber's ICE itself and follows with a fresh offer.
   *
   * The subscriber deliberately does NOT enter `restartingIce` here. Queueing its remote
   * candidates would guard against candidates for a new generation arriving before the offer
   * that introduces it, but the server does not send them in that order -- on a same-node
   * resume it buffers them until the offer has gone out, and on a reconnect that lands on
   * another node it withholds subscriber candidates until immediately before creating the
   * offer. Setting the flag only risks withholding candidates during the window that decides
   * whether the reconnect succeeded.
   */
  triggerIceRestart() {
    return p(this, void 0, void 0, function* () {
      this.iceLog.warn("triggering ICE restart"), this.needsPublisher && (yield this.createAndSendPublisherOffer({
        iceRestart: !0
      }));
    });
  }
  addIceCandidate(e, t) {
    return p(this, void 0, void 0, function* () {
      var n;
      this.iceLog.debug("adding remote ICE candidate", {
        target: t,
        candidate: e
      }), t === He.PUBLISHER ? yield this.publisher.addIceCandidate(e) : yield (n = this.subscriber) === null || n === void 0 ? void 0 : n.addIceCandidate(e);
    });
  }
  createSubscriberAnswerFromOffer(e, t) {
    return p(this, void 0, void 0, function* () {
      var n, r, s;
      this.log.debug("received server offer", {
        RTCSdpType: e.type,
        sdp: e.sdp,
        signalingState: (n = this.subscriber) === null || n === void 0 ? void 0 : n.getSignallingState().toString()
      });
      const a = yield this.remoteOfferLock.lock();
      try {
        return (yield (r = this.subscriber) === null || r === void 0 ? void 0 : r.setRemoteDescription(e, t)) ? yield (s = this.subscriber) === null || s === void 0 ? void 0 : s.createAndSetAnswer() : void 0;
      } finally {
        a();
      }
    });
  }
  updateConfiguration(e, t) {
    var n;
    this.log.debug("updating rtc configuration", {
      iceRestart: t
    }), this.publisher.setConfiguration(e), (n = this.subscriber) === null || n === void 0 || n.setConfiguration(e), t && this.triggerIceRestart();
  }
  ensurePCTransportConnection(e, t) {
    return p(this, void 0, void 0, function* () {
      var n;
      const r = yield this.connectionLock.lock();
      try {
        this.isPublisherConnectionRequired && this.publisher.getConnectionState() !== "connected" && this.publisher.getConnectionState() !== "connecting" && (this.log.debug("negotiation required, start negotiating"), this.publisher.negotiate().catch((s) => {
          this.log.error(s);
        })), yield Promise.all((n = this.requiredTransports) === null || n === void 0 ? void 0 : n.map((s) => this.ensureTransportConnected(s, e, t)));
      } finally {
        r();
      }
    });
  }
  negotiate(e) {
    return p(this, void 0, void 0, function* () {
      return new Ee((t, n) => {
        const r = this.publisher.latestOfferId;
        if (this.publisher.latestAcknowledgedOfferId > r) {
          this.log.debug("negotiation already handled in more recent acknowledged offer", this.logContext), t();
          return;
        }
        let s = !1;
        const a = () => {
          s || (s = !0, clearTimeout(d), this.publisher.off(bt.OfferAnswered, o), e.signal.removeEventListener("abort", c));
        }, o = (l) => {
          l > r && (a(), t());
        }, c = () => {
          a(), n(new St("negotiation aborted"));
        }, d = setTimeout(() => {
          a(), n(new St("negotiation timed out"));
        }, this.peerConnectionTimeout);
        e.signal.addEventListener("abort", c), this.publisher.on(bt.OfferAnswered, o), this.publisher.negotiate((l) => {
          a(), l instanceof Error ? n(l) : n(new Error(String(l)));
        });
      });
    });
  }
  addPublisherTransceiver(e, t) {
    return this.publisher.addTransceiver(e, t);
  }
  addPublisherTransceiverOfKind(e, t) {
    return this.publisher.addTransceiverOfKind(e, t);
  }
  getMidForReceiver(e) {
    const n = (this.subscriber ? this.subscriber.getTransceivers() : this.publisher.getTransceivers()).find((r) => r.receiver === e);
    return n == null ? void 0 : n.mid;
  }
  getMaxPublisherMessageSize() {
    return this.publisher.getMaxMessageSize();
  }
  addPublisherTrack(e) {
    return this.publisher.addTrack(e);
  }
  createPublisherDataChannel(e, t) {
    return this.publisher.createDataChannel(e, t);
  }
  /**
   * Returns the first required transport's address if no explicit target is specified
   */
  getConnectedAddress(e) {
    return e === He.PUBLISHER ? this.publisher.getConnectedAddress() : e === He.SUBSCRIBER ? this.publisher.getConnectedAddress() : this.requiredTransports[0].getConnectedAddress();
  }
  get requiredTransports() {
    const e = [];
    return this.isPublisherConnectionRequired && e.push(this.publisher), this.isSubscriberConnectionRequired && this.subscriber && e.push(this.subscriber), e;
  }
  ensureTransportConnected(e, t) {
    return p(this, arguments, void 0, function(n, r) {
      var s = this;
      let a = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : this.peerConnectionTimeout;
      return (function* () {
        if (n.getConnectionState() !== "connected")
          return new Promise((c, d) => p(s, void 0, void 0, function* () {
            const l = () => {
              this.log.warn("abort transport connection"), Q.clearTimeout(u), d(L.cancelled("room connection has been cancelled"));
            };
            r != null && r.signal.aborted && l(), r == null || r.signal.addEventListener("abort", l);
            const u = Q.setTimeout(() => {
              r == null || r.signal.removeEventListener("abort", l), d(L.internal("could not establish pc connection"));
            }, a);
            for (; this.state !== X.CONNECTED; )
              if (yield be(50), r != null && r.signal.aborted) {
                d(L.cancelled("room connection has been cancelled"));
                return;
              }
            Q.clearTimeout(u), r == null || r.signal.removeEventListener("abort", l), c();
          }));
      })();
    });
  }
}
class Ad {
  constructor(e) {
    this.bufferStatusLow = !0, this.headroomLock = new pe(), this.waiterAbortController = new AbortController(), this.kind = e.kind, this.lowWaterMark = e.lowWaterMark, this.highWaterMark = e.highWaterMark, this.isEngineClosed = e.isEngineClosed, this.onBufferStatusChanged = e.onBufferStatusChanged;
  }
  /** The currently attached RTCDataChannel handle, if any. */
  get channelHandle() {
    return this.handle;
  }
  /**
   * Attaches the channel handle this wrapper controls. Replacing an existing handle closes it and
   * rejects parked waiters — their events would never fire again on the abandoned object — and
   * installs a fresh controller. Wrappers outlive their handles: this is the one place handle
   * turnover happens, so a handle the wrapper lets go of is never left open, and stranding a
   * waiter is structurally impossible.
   */
  attach(e) {
    const t = this.handle;
    this.handle = e, t && t !== e && this.release(t, "data channel replaced");
  }
  /** Detaches and closes the handle on teardown, rejecting parked waiters. */
  detach() {
    let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "data channel torn down";
    const t = this.handle;
    this.handle = void 0, t && this.release(t, e);
  }
  /**
   * Closes a handle the wrapper no longer controls. `close()` moves it to `closing` synchronously,
   * so senders still holding it (queued on the headroom lock) fail the open check once they get
   * the lock. Parked waiters are aborted directly instead of relying on the `close` event, which
   * fires asynchronously, if at all (the spec lets `pc.close()` skip it). Strip any handlers that
   * must not observe the close before calling this.
   */
  release(e, t) {
    this.invalidateWaiters(t), e.close();
  }
  getChannel() {
    return this.handle;
  }
  /**
   * Whether the send buffer has room to accept more data (the send gate). Senders proceed while
   * this is true and block once it goes false. Callers resolve the handle (and decide what an
   * absent one means) before asking.
   */
  isBelowHighWaterMark(e) {
    return e.bufferedAmount <= this.highWaterMark;
  }
  /**
   * Whether the send buffer has drained to its low-water mark. Drives the engine's public
   * DCBufferStatusChanged event.
   */
  isBelowLowWaterMark(e) {
    return e.bufferedAmount <= e.bufferedAmountLowThreshold;
  }
  /**
   * Acquires the headroom lock, resolving with the unlock function. Batch senders (the resume
   * replay) hold it across all of their sends so no other sender can interleave, calling
   * {@link waitForHeadroomWithoutLock} per message to respect flow control within the batch.
   */
  lockHeadroom() {
    return this.headroomLock.lock();
  }
  /**
   * Resolves once the caller may send on `dc`: immediately while its send buffer is at or below
   * the high-water mark, otherwise once the buffer has drained to the low-water mark (the
   * `bufferedamountlow` event). Callers are serialized through the headroom lock so that, when
   * the buffer drains, they refill it one at a time (up to the high-water mark) rather than all
   * sending at once and overflowing the SCTP send buffer (see livekit/client-sdk-js#1995). The
   * checks run inside the lock so queued callers proceed in FIFO order.
   *
   * The caller passes the handle it resolved before queueing, and the wait is against that one
   * handle throughout: if it was replaced meanwhile, it has been closed, so the wait rejects
   * rather than letting the caller send on the replacement out of turn.
   */
  waitForHeadroomWithLock(e) {
    return p(this, void 0, void 0, function* () {
      const t = yield this.lockHeadroom();
      try {
        yield this.waitForHeadroomWithoutLock(e);
      } finally {
        t();
      }
    });
  }
  /** Core wait of {@link waitForHeadroomWithLock}. The caller must hold the headroom lock. */
  waitForHeadroomWithoutLock(e) {
    return p(this, void 0, void 0, function* () {
      if (this.isEngineClosed())
        throw new $("engine closed");
      if (e.readyState !== "open")
        throw new $("DataChannel ".concat(this.kind, " is ").concat(e.readyState));
      if (this.isBelowHighWaterMark(e))
        return;
      const t = this.waiterAbortController.signal;
      yield new Ee((n, r) => {
        const s = () => {
          c(), n();
        }, a = () => {
          c(), r(new $("DataChannel ".concat(this.kind, " closed while draining the buffer")));
        }, o = () => {
          c(), r(new $("DataChannel ".concat(this.kind, " was replaced or torn down while waiting for headroom")));
        }, c = () => {
          e.removeEventListener("bufferedamountlow", s), e.removeEventListener("close", a), t.removeEventListener("abort", o);
        };
        if (t.aborted) {
          o();
          return;
        }
        e.addEventListener("bufferedamountlow", s), e.addEventListener("close", a), t.addEventListener("abort", o);
      });
    });
  }
  /** Rejects all parked headroom waiters; the next waiter gets a fresh controller. */
  invalidateWaiters(e) {
    this.waiterAbortController.abort(e), this.waiterAbortController = new AbortController();
  }
  /**
   * Recomputes whether the buffer has drained to the low-water mark and, if that changed since the
   * last check, notifies the status listener. Two independent triggers land here: a send (which
   * raises the buffer) and the `bufferedamountlow` drain event (which lowers it) — the latter has
   * no send to hang the work off, which is why this is a shared entry point rather than a tail of
   * `send`.
   */
  refreshBufferStatus() {
    var e;
    const t = this.getChannel();
    if (!t)
      return;
    const n = this.isBelowLowWaterMark(t);
    n !== this.bufferStatusLow && (this.bufferStatusLow = n, (e = this.onBufferStatusChanged) === null || e === void 0 || e.call(this, n));
  }
}
class eo extends Ad {
  constructor(e) {
    super(e), this.statCurrentBytes = 0, this.statByterate = 0, this.dropCount = 0, this.bufferFullBehavior = e.bufferFullBehavior, this.shouldSkipSends = e.shouldSkipSends;
  }
  /** Sends prepared bytes with this channel's full-buffer policy (drop or wait). */
  send(e) {
    return p(this, void 0, void 0, function* () {
      const t = this.getChannel();
      if (t) {
        switch (this.bufferFullBehavior) {
          case "wait":
            if (!this.isBelowHighWaterMark(t))
              try {
                yield this.waitForHeadroomWithLock(t);
              } catch (n) {
                if (this.isEngineClosed())
                  throw n;
                return;
              }
            break;
          case "drop":
            if (!this.isBelowLowWaterMark(t)) {
              this.dropCount += 1, this.dropCount % 100 === 0 && V.warn("dropping lossy data channel messages, total dropped: ".concat(this.dropCount));
              return;
            }
        }
        if (this.statCurrentBytes += e.byteLength, !this.shouldSkipSends())
          try {
            t.send(e), this.refreshBufferStatus();
          } catch (n) {
            if (n instanceof TypeError)
              V.error(n);
            else
              throw n;
          }
      }
    });
  }
  /**
   * Starts the once-per-second adjustment of the channel's `bufferedAmountLowThreshold` to the
   * observed byterate, keeping the drop gate at roughly 100ms of buffered latency (clamped to
   * the watermarks). Restarts cleanly if already running.
   */
  startThresholdTuning() {
    this.stopThresholdTuning(), this.statInterval = Q.setInterval(() => {
      this.statByterate = this.statCurrentBytes, this.statCurrentBytes = 0;
      const e = this.getChannel();
      if (e) {
        const t = this.statByterate / 10;
        e.bufferedAmountLowThreshold = Math.min(Math.max(t, this.lowWaterMark), this.highWaterMark);
      }
    }, 1e3);
  }
  /** Stops the threshold tuning and resets the stats and drop counter. */
  stopThresholdTuning() {
    this.statByterate = 0, this.statCurrentBytes = 0, this.statInterval && (Q.clearInterval(this.statInterval), this.statInterval = void 0), this.dropCount = 0;
  }
}
class to {
  constructor() {
    this.buffer = [], this._totalSize = 0, this._sentSize = 0;
  }
  push(e) {
    this.buffer.push(e), this._totalSize += e.data.byteLength, e.sent && (this._sentSize += e.data.byteLength);
  }
  pop() {
    const e = this.buffer.shift();
    return e && (this._totalSize -= e.data.byteLength, e.sent && (this._sentSize -= e.data.byteLength)), e;
  }
  getAll() {
    return this.buffer.slice();
  }
  /** Every queued packet not yet handed to the channel, in sequence order. */
  getUnsent() {
    return this.buffer.filter((e) => !e.sent);
  }
  /** Marks a single queued packet as handed to the channel. */
  markSent(e) {
    e.sent || (e.sent = !0, this._sentSize += e.data.byteLength);
  }
  /**
   * Marks every queued packet as not-yet-sent. Used at the start of a resume replay: whatever is
   * still buffered was sent on the previous channel (or deferred) and must be re-handed to the
   * current one, so none of it counts as sent until the replay actually transmits it.
   */
  markAllUnsent() {
    for (const e of this.buffer)
      e.sent = !1;
    this._sentSize = 0;
  }
  popToSequence(e) {
    for (; this.buffer.length > 0 && this.buffer[0].sequence <= e; )
      this.pop();
  }
  alignBufferedAmount(e) {
    for (; this.buffer.length > 0; ) {
      const t = this.buffer[0];
      if (!t.sent || this._sentSize - t.data.byteLength <= e)
        break;
      this.pop();
    }
  }
  get length() {
    return this.buffer.length;
  }
}
class Rp extends Ad {
  constructor(e) {
    super(e), this.messageBuffer = new to(), this.sequence = 1, this.isDeferringSends = e.isDeferringSends;
  }
  /**
   * Claims the next packet sequence. The caller stamps it into the packet before serialization,
   * then passes it back to {@link send} so the replay buffer stays keyed by wire sequence.
   */
  nextSequence() {
    const e = this.sequence;
    return this.sequence += 1, e;
  }
  /**
   * Sends prepared bytes with reliable semantics. Resolves once the packet has either been handed
   * to the channel or queued for the resume replay; throws only when the engine is closed.
   */
  send(e, t) {
    return p(this, void 0, void 0, function* () {
      if (this.isDeferringSends()) {
        this.messageBuffer.push({
          data: e,
          sequence: t,
          sent: !1
        });
        return;
      }
      const n = this.getChannel();
      if (n) {
        try {
          yield this.waitForHeadroomWithLock(n);
        } catch (r) {
          if (this.isEngineClosed())
            throw r;
          this.messageBuffer.push({
            data: e,
            sequence: t,
            sent: !1
          });
          return;
        }
        if (this.isDeferringSends()) {
          this.messageBuffer.push({
            data: e,
            sequence: t,
            sent: !1
          });
          return;
        }
        this.messageBuffer.push({
          data: e,
          sequence: t,
          sent: !0
        }), n.send(e), this.refreshBufferStatus();
      }
    });
  }
  /**
   * Replays the buffered backlog after a resume: drops everything the server acked
   * (`lastMessageSeq`), then re-sends the rest in order. The headroom lock is held across the
   * whole replay — releasing it between messages would let a concurrent send (whose newer
   * sequence was already assigned before it queued on the lock) hit the wire mid-replay, and
   * receivers would then discard the remaining lower-sequence resent messages as duplicates.
   */
  replay(e) {
    return p(this, void 0, void 0, function* () {
      if (!this.getChannel())
        return;
      this.messageBuffer.popToSequence(e);
      const t = yield this.lockHeadroom();
      try {
        const n = this.getChannel();
        if (!n)
          throw new $("DataChannel not found, kind: ".concat(this.kind));
        this.messageBuffer.markAllUnsent();
        for (let r = this.messageBuffer.getUnsent(); r.length > 0; r = this.messageBuffer.getUnsent())
          for (const s of r)
            yield this.waitForHeadroomWithoutLock(n), n.send(s.data), this.messageBuffer.markSent(s);
      } finally {
        t();
      }
      this.refreshBufferStatus();
    });
  }
  /**
   * Before recomputing status, trim packets the transport has now delivered — a send or a drain
   * may have acked buffered packets, and the replay buffer is keyed off the channel's buffered
   * bytes.
   */
  refreshBufferStatus() {
    const e = this.channelHandle;
    e && this.messageBuffer.alignBufferedAmount(e.bufferedAmount), super.refreshBufferStatus();
  }
  /**
   * Drops all replay state and restarts sequencing. Only valid on a full reconnect, where the
   * session (and the receivers' sequence tracking) starts over.
   */
  reset() {
    this.messageBuffer = new to(), this.sequence = 1;
  }
}
var W;
(function(i) {
  i[i.RELIABLE = 0] = "RELIABLE", i[i.LOSSY = 1] = "LOSSY", i[i.DATA_TRACK_LOSSY = 2] = "DATA_TRACK_LOSSY";
})(W || (W = {}));
const Ip = 64 * 1024, Mp = 1024 * 1024, Ap = 8 * 1024, Dp = 256 * 1024;
function Op(i) {
  return i === W.RELIABLE ? Ip : Ap;
}
function Lp(i) {
  return i === W.RELIABLE ? Mp : Dp;
}
const no = "_lossy", io = "_reliable", ro = "_data_track";
function br(i) {
  i.onbufferedamountlow = null, i.onclose = null, i.onclosing = null, i.onerror = null, i.onmessage = null, i.onopen = null;
}
class xp {
  constructor(e) {
    this.opts = e;
    const t = (n) => ({
      kind: n,
      lowWaterMark: Op(n),
      highWaterMark: Lp(n),
      isEngineClosed: e.isEngineClosed,
      onBufferStatusChanged: (r) => e.onBufferStatusChanged(n, r)
    });
    this.reliable = new Rp(Object.assign(Object.assign({}, t(W.RELIABLE)), {
      isDeferringSends: e.isReconnecting
    })), this.lossy = new eo(Object.assign(Object.assign({}, t(W.LOSSY)), {
      // Classic lossy user data: a stale packet is worthless, so drop instead of queueing.
      bufferFullBehavior: "drop",
      shouldSkipSends: e.isReconnecting
    })), this.dataTrack = new eo(Object.assign(Object.assign({}, t(W.DATA_TRACK_LOSSY)), {
      // Data tracks backpressure the producer instead — it decides what to skip at frame
      // granularity rather than the engine dropping arbitrary chunks out of frames.
      bufferFullBehavior: "wait",
      shouldSkipSends: e.isReconnecting
    }));
  }
  /** The flow-control wrapper for `kind`. */
  channelFor(e) {
    switch (e) {
      case W.RELIABLE:
        return this.reliable;
      case W.LOSSY:
        return this.lossy;
      case W.DATA_TRACK_LOSSY:
        return this.dataTrack;
    }
  }
  /** The raw RTCDataChannel handle for `kind`, publisher side by default. */
  getHandle(e) {
    if (!(arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1))
      return this.channelFor(e).channelHandle;
    switch (e) {
      case W.RELIABLE:
        return this.reliableSub;
      case W.LOSSY:
        return this.lossySub;
      case W.DATA_TRACK_LOSSY:
        return this.dataTrackSub;
    }
  }
  get hasPublisherChannels() {
    return !!(this.reliable.channelHandle || this.lossy.channelHandle || this.dataTrack.channelHandle);
  }
  /**
   * Creates the three publisher data channels on the given transport, wires their handlers, and
   * attaches them to the wrappers — attaching closes any replaced channel objects and rejects the
   * waiters still parked on them.
   */
  createPublisherChannels(e) {
    for (const n of [this.lossy, this.reliable, this.dataTrack]) {
      const r = n.channelHandle;
      r && br(r);
    }
    const t = (n, r, s) => {
      r.onmessage = s, r.onerror = this.opts.onDataError, r.onclose = () => this.opts.onChannelClose(n.kind), r.bufferedAmountLowThreshold = n.lowWaterMark, r.onbufferedamountlow = () => n.refreshBufferStatus(), n.attach(r);
    };
    t(this.lossy, e.createPublisherDataChannel(no, {
      ordered: !1,
      maxRetransmits: 0
    }), this.opts.onDataMessage), t(this.reliable, e.createPublisherDataChannel(io, {
      ordered: !0
    }), this.opts.onDataMessage), t(this.dataTrack, e.createPublisherDataChannel(ro, {
      ordered: !1,
      maxRetransmits: 0
    }), this.opts.onDataTrackMessage), this.lossy.startThresholdTuning();
  }
  /**
   * Adopts a subscriber-side data channel by label, wiring the matching receive handler.
   * Returns false for labels this manager doesn't own.
   */
  adoptSubscriberChannel(e) {
    let t;
    if (e.label === io)
      this.reliableSub = e, t = this.opts.onDataMessage;
    else if (e.label === no)
      this.lossySub = e, t = this.opts.onDataMessage;
    else if (e.label === ro)
      this.dataTrackSub = e, t = this.opts.onDataTrackMessage;
    else
      return !1;
    return e.onmessage = t, !0;
  }
  /**
   * Tears down all channels for a peer-connection cleanup: strips handlers, closes the handles,
   * and resets the reliable session state. Detaching the publisher handles closes them and
   * rejects parked waiters (the spec allows `pc.close()` to transition channels to 'closed'
   * without firing events, so waiting for browser close events is not an option).
   */
  teardown() {
    const e = [this.lossy, this.reliable, this.dataTrack], t = [this.lossySub, this.reliableSub, this.dataTrackSub];
    for (const n of e) {
      const r = n.channelHandle;
      r && br(r), n.detach("peer connections cleaned up");
    }
    for (const n of t)
      n && (br(n), n.close());
    this.lossySub = void 0, this.reliableSub = void 0, this.dataTrackSub = void 0, this.reliable.reset();
  }
}
const zs = typeof MediaRecorder < "u";
class Np {
  constructor() {
    throw new Error("MediaRecorder is not available in this environment");
  }
}
const Up = zs ? MediaRecorder : Np;
class Fp extends Up {
  constructor(e, t) {
    if (!zs)
      throw new Error("MediaRecorder is not available in this environment");
    super(new MediaStream([e.mediaStreamTrack]), t);
    let n, r;
    const s = () => r === void 0, a = () => {
      this.removeEventListener("dataavailable", n), this.removeEventListener("stop", a), this.removeEventListener("error", o), r == null || r.close(), r = void 0;
    }, o = (c) => {
      r == null || r.error(c), this.removeEventListener("dataavailable", n), this.removeEventListener("stop", a), this.removeEventListener("error", o), r = void 0;
    };
    this.byteStream = new ReadableStream({
      start: (c) => {
        r = c, n = (d) => p(this, void 0, void 0, function* () {
          let l;
          if (d.data.arrayBuffer) {
            const u = yield d.data.arrayBuffer();
            l = new Uint8Array(u);
          } else if (d.data.byteArray)
            l = d.data.byteArray;
          else
            throw new Error("no data available!");
          s() || c.enqueue(l);
        }), this.addEventListener("dataavailable", n);
      },
      cancel: () => {
        a();
      }
    }), this.addEventListener("stop", a), this.addEventListener("error", o);
  }
}
function Bp() {
  return zs;
}
const qp = 1e3, jp = 1e4;
class Dd extends w {
  /** @internal */
  get sender() {
    return this._sender;
  }
  /** @internal */
  set sender(e) {
    this._sender = e;
  }
  get constraints() {
    return this._constraints;
  }
  get hasPreConnectBuffer() {
    return !!this.localTrackRecorder;
  }
  /**
   *
   * @param mediaTrack
   * @param kind
   * @param constraints MediaTrackConstraints that are being used when restarting or reacquiring tracks
   * @param userProvidedTrack Signals to the SDK whether or not the mediaTrack should be managed (i.e. released and reacquired) internally by the SDK
   */
  constructor(e, t, n) {
    let r = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1, s = arguments.length > 4 ? arguments[4] : void 0;
    super(e, t, s), this.manuallyStopped = !1, this.pendingDeviceChange = !1, this._isUpstreamPaused = !1, this.handleTrackMuteEvent = () => this.debouncedTrackMuteHandler().catch(() => this.log.debug("track mute bounce got cancelled by an unmute event", this.logContext)), this.debouncedTrackMuteHandler = Us(() => p(this, void 0, void 0, function* () {
      yield this.pauseUpstream();
    }), 5e3), this.handleTrackUnmuteEvent = () => p(this, void 0, void 0, function* () {
      this.debouncedTrackMuteHandler.cancel("unmute"), yield this.resumeUpstream();
    }), this.handleEnded = () => {
      this.isInBackground && (this.reacquireTrack = !0), this._mediaStreamTrack.removeEventListener("mute", this.handleTrackMuteEvent), this._mediaStreamTrack.removeEventListener("unmute", this.handleTrackUnmuteEvent), this.emit(I.Ended, this);
    }, this.reacquireTrack = !1, this.providedByUser = r, this.muteLock = new pe(), this.pauseUpstreamLock = new pe(), this.trackChangeLock = new pe(), this.trackChangeLock.lock().then((a) => p(this, void 0, void 0, function* () {
      try {
        yield this.setMediaStreamTrack(e, !0);
      } finally {
        a();
      }
    })), this._constraints = e.getConstraints(), n && (this._constraints = n);
  }
  get id() {
    return this._mediaStreamTrack.id;
  }
  get dimensions() {
    if (this.kind !== w.Kind.Video)
      return;
    const e = this._mediaStreamTrack.getSettings(), t = e.width, n = e.height;
    if (t && n)
      return {
        width: t,
        height: n
      };
  }
  get isUpstreamPaused() {
    return this._isUpstreamPaused;
  }
  get isUserProvided() {
    return this.providedByUser;
  }
  get isStopped() {
    return this.manuallyStopped;
  }
  get mediaStreamTrack() {
    var e, t;
    return (t = (e = this.processor) === null || e === void 0 ? void 0 : e.processedTrack) !== null && t !== void 0 ? t : this._mediaStreamTrack;
  }
  get isLocal() {
    return !0;
  }
  /**
   * @internal
   * returns mediaStreamTrack settings of the capturing mediastreamtrack source - ignoring processors
   */
  getSourceTrackSettings() {
    return this._mediaStreamTrack.getSettings();
  }
  setMediaStreamTrack(e, t, n) {
    return p(this, void 0, void 0, function* () {
      var r;
      if (e === this._mediaStreamTrack && !t)
        return;
      this._mediaStreamTrack && (this.attachedElements.forEach((a) => {
        Xt(this._mediaStreamTrack, a);
      }), this.debouncedTrackMuteHandler.cancel("new-track"), this._mediaStreamTrack.removeEventListener("ended", this.handleEnded), this._mediaStreamTrack.removeEventListener("mute", this.handleTrackMuteEvent), this._mediaStreamTrack.removeEventListener("unmute", this.handleTrackUnmuteEvent)), this.mediaStream = new MediaStream([e]), e && (e.addEventListener("ended", this.handleEnded), e.addEventListener("mute", this.handleTrackMuteEvent), e.addEventListener("unmute", this.handleTrackUnmuteEvent), this._constraints = e.getConstraints());
      let s;
      if (this.processor && e) {
        if (this.log.debug("restarting processor", this.logContext), this.kind === "unknown")
          throw TypeError("cannot set processor on track of unknown kind");
        this.processorElement && (Jt(e, this.processorElement), this.processorElement.muted = !0), yield this.processor.restart({
          track: e,
          kind: this.kind,
          element: this.processorElement,
          // audio processors need the context they were initialised with in order to rebuild
          // their graph, omitting it here would leave them without one
          audioContext: this.audioContext,
          localTrack: this
        }), s = this.processor.processedTrack;
      }
      this.sender && ((r = this.sender.transport) === null || r === void 0 ? void 0 : r.state) !== "closed" && (yield this.sender.replaceTrack(s ?? e)), !this.providedByUser && this._mediaStreamTrack !== e && this._mediaStreamTrack.stop(), this._mediaStreamTrack = e, e && (this._mediaStreamTrack.enabled = n ? !0 : !this.isMuted, yield this.resumeUpstream(), this.attachedElements.forEach((a) => {
        Jt(s ?? e, a);
      })), yield this.onMediaStreamTrackChanged();
    });
  }
  /**
   * Hook invoked after the underlying MediaStreamTrack has been swapped and the processor has
   * been restarted around it, so `processor.processedTrack` already holds the new track.
   * Unlike `onSenderTrackSwapped` this also fires on the restart and unmute paths.
   */
  onMediaStreamTrackChanged() {
    return p(this, void 0, void 0, function* () {
    });
  }
  waitForDimensions() {
    return p(this, arguments, void 0, function() {
      var e = this;
      let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : qp;
      return (function* () {
        if (e.kind === w.Kind.Audio)
          throw new Error("cannot get dimensions for audio tracks");
        const n = Date.now();
        for (Qh() && (yield Bh(e._mediaStreamTrack, t, e.attachedElements)); ; ) {
          const r = e.dimensions;
          if (r)
            return r;
          if (Date.now() - n >= t)
            break;
          yield be(50);
        }
        throw new dt("unable to get track dimensions after timeout");
      })();
    });
  }
  setDeviceId(e) {
    return p(this, void 0, void 0, function* () {
      return this._constraints.deviceId === e && this._mediaStreamTrack.getSettings().deviceId === tn(e) && this._mediaStreamTrack.readyState === "live" ? !0 : (this._constraints.deviceId = e, this.isMuted ? (this.pendingDeviceChange = !0, !0) : (yield this.restartTrack(), tn(e) === this._mediaStreamTrack.getSettings().deviceId));
    });
  }
  /**
   * @returns DeviceID of the device that is currently being used for this track
   */
  getDeviceId() {
    return p(this, arguments, void 0, function() {
      var e = this;
      let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
      return (function* () {
        if (e.source === w.Source.ScreenShare)
          return;
        const n = e._mediaStreamTrack.getSettings(), r = n.deviceId, s = n.groupId, a = e.kind === w.Kind.Audio ? "audioinput" : "videoinput";
        return t ? fe.getInstance().normalizeDeviceId(a, r, s) : r;
      })();
    });
  }
  mute() {
    return p(this, void 0, void 0, function* () {
      return this.setTrackMuted(!0), this;
    });
  }
  unmute() {
    return p(this, void 0, void 0, function* () {
      return this.setTrackMuted(!1), this;
    });
  }
  replaceTrack(e, t) {
    return p(this, void 0, void 0, function* () {
      const n = yield this.trackChangeLock.lock();
      try {
        if (!this.sender)
          throw new dt("unable to replace an unpublished track");
        let r, s;
        typeof t == "boolean" ? r = t : t !== void 0 && (r = t.userProvidedTrack, s = t.stopProcessor), this.providedByUser = r ?? !0, this.log.debug("replace MediaStreamTrack", this.logContext), yield this.setMediaStreamTrack(e), s && this.processor && (yield this.internalStopProcessor());
      } finally {
        n();
      }
      return yield this.onSenderTrackSwapped(), this;
    });
  }
  /**
   * Hook invoked after the MediaStreamTrack on the sender has been swapped
   * (via replaceTrack, setProcessor, or stopProcessor). Fires outside the
   * trackChangeLock so subclasses can do asynchronous work such as polling
   * for new dimensions without blocking other track operations.
   */
  onSenderTrackSwapped() {
    return p(this, void 0, void 0, function* () {
    });
  }
  restart(e, t) {
    return p(this, void 0, void 0, function* () {
      this.manuallyStopped = !1;
      const n = yield this.trackChangeLock.lock();
      try {
        e || (e = this._constraints);
        const r = e, s = r.deviceId, a = r.facingMode, o = ah(e, ["deviceId", "facingMode"]);
        this.log.debug("restarting track with constraints", Object.assign(Object.assign({}, this.logContext), {
          constraints: e
        }));
        const c = {
          audio: !1,
          video: !1
        };
        this.kind === w.Kind.Video ? c.video = s || a ? {
          deviceId: s,
          facingMode: a
        } : !0 : c.audio = s ? Object.assign({
          deviceId: s
        }, o) : !0, this.attachedElements.forEach((u) => {
          Xt(this.mediaStreamTrack, u);
        }), this._mediaStreamTrack.removeEventListener("ended", this.handleEnded), this._mediaStreamTrack.stop();
        let d;
        try {
          d = yield navigator.mediaDevices.getUserMedia(c);
        } catch (u) {
          throw rf(u), u;
        }
        const l = d.getTracks()[0];
        try {
          this.kind === w.Kind.Video && (yield l.applyConstraints(o)), l.addEventListener("ended", this.handleEnded), this.log.debug("re-acquired MediaStreamTrack", this.logContext), yield this.setMediaStreamTrack(l, !1, t);
        } catch (u) {
          throw this._mediaStreamTrack !== l && l.stop(), u;
        }
        return this._constraints = e, this.pendingDeviceChange = !1, this.emit(I.Restarted, this), this;
      } finally {
        this.manuallyStopped && (this.log.warn("track was stopped during a restart, stopping restarted track", this.logContext), this.stop()), n();
      }
    });
  }
  setTrackMuted(e) {
    this.log.debug("setting ".concat(this.kind, " track ").concat(e ? "muted" : "unmuted"), this.logContext), !(this.isMuted === e && this._mediaStreamTrack.enabled !== e) && (this.isMuted = e, this._mediaStreamTrack.enabled = !e, this.emit(e ? I.Muted : I.Unmuted, this));
  }
  get needsReAcquisition() {
    return this._mediaStreamTrack.readyState !== "live" || this._mediaStreamTrack.muted || !this._mediaStreamTrack.enabled || this.reacquireTrack;
  }
  handleAppVisibilityChanged() {
    const e = Object.create(null, {
      handleAppVisibilityChanged: {
        get: () => super.handleAppVisibilityChanged
      }
    });
    return p(this, void 0, void 0, function* () {
      yield e.handleAppVisibilityChanged.call(this), pd() && (this.log.debug("visibility changed, is in Background: ".concat(this.isInBackground), this.logContext), !this.isInBackground && this.needsReAcquisition && !this.isUserProvided && !this.isMuted && (this.log.debug("track needs to be reacquired, restarting ".concat(this.source), this.logContext), yield this.restart(), this.reacquireTrack = !1));
    });
  }
  stop() {
    var e;
    this.manuallyStopped = !0, super.stop(), this._mediaStreamTrack.removeEventListener("ended", this.handleEnded), this._mediaStreamTrack.removeEventListener("mute", this.handleTrackMuteEvent), this._mediaStreamTrack.removeEventListener("unmute", this.handleTrackUnmuteEvent), (e = this.processor) === null || e === void 0 || e.destroy().catch((t) => {
      this.log.error("failed to destroy processor", Object.assign(Object.assign({}, this.logContext), {
        error: t
      }));
    }), this.processor = void 0;
  }
  /**
   * pauses publishing to the server without disabling the local MediaStreamTrack
   * this is used to display a user's own video locally while pausing publishing to
   * the server.
   * this API is unsupported on Safari < 12 due to a bug
   **/
  pauseUpstream() {
    return p(this, void 0, void 0, function* () {
      var e;
      const t = yield this.pauseUpstreamLock.lock();
      try {
        if (this._isUpstreamPaused === !0)
          return;
        if (!this.sender) {
          this.log.warn("unable to pause upstream for an unpublished track", this.logContext);
          return;
        }
        this._isUpstreamPaused = !0, this.emit(I.UpstreamPaused, this);
        const n = ke();
        if ((n == null ? void 0 : n.name) === "Safari" && Qe(n.version, "12.0") < 0)
          throw new Ds("pauseUpstream is not supported on Safari < 12.");
        ((e = this.sender.transport) === null || e === void 0 ? void 0 : e.state) !== "closed" && (yield this.sender.replaceTrack(null));
      } finally {
        t();
      }
    });
  }
  resumeUpstream() {
    return p(this, void 0, void 0, function* () {
      var e;
      const t = yield this.pauseUpstreamLock.lock();
      try {
        if (this._isUpstreamPaused === !1)
          return;
        if (!this.sender) {
          this.log.warn("unable to resume upstream for an unpublished track", this.logContext);
          return;
        }
        this._isUpstreamPaused = !1, this.emit(I.UpstreamResumed, this), ((e = this.sender.transport) === null || e === void 0 ? void 0 : e.state) !== "closed" && (yield this.sender.replaceTrack(this.mediaStreamTrack));
      } finally {
        t();
      }
    });
  }
  /**
   * Gets the RTCStatsReport for the LocalTrack's underlying RTCRtpSender
   * See https://developer.mozilla.org/en-US/docs/Web/API/RTCStatsReport
   *
   * @returns Promise<RTCStatsReport> | undefined
   */
  getRTCStatsReport() {
    return p(this, void 0, void 0, function* () {
      var e;
      return !((e = this.sender) === null || e === void 0) && e.getStats ? yield this.sender.getStats() : void 0;
    });
  }
  /**
   * Sets a processor on this track.
   * See https://github.com/livekit/track-processors-js for example usage
   *
   * The processor lives on the track, so stopping the track destroys it. Unpublishing and
   * disconnecting both stop the track by default, which means a processor has to be set again on
   * the track published after a reconnect. See {@link TrackProcessor} for the full lifecycle,
   * including what `stopLocalTrackOnUnpublish: false` changes.
   *
   * @param processor
   * @param showProcessedStreamLocally
   * @returns
   */
  setProcessor(e) {
    return p(this, arguments, void 0, function(t) {
      var n = this;
      let r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
      return (function* () {
        var s;
        const a = yield n.trackChangeLock.lock();
        try {
          n.log.debug("setting up processor", n.logContext);
          const o = document.createElement(n.kind), c = {
            kind: n.kind,
            track: n._mediaStreamTrack,
            element: o,
            audioContext: n.audioContext,
            localTrack: n
          };
          if (yield t.init(c), n.log.debug("processor initialized", n.logContext), n.processor && (yield n.internalStopProcessor()), n.kind === "unknown")
            throw TypeError("cannot set processor on track of unknown kind");
          if (Jt(n._mediaStreamTrack, o), o.muted = !0, o.play().catch((d) => {
            d instanceof DOMException && d.name === "AbortError" ? (n.log.warn("failed to play processor element, retrying", Object.assign(Object.assign({}, n.logContext), {
              error: d
            })), setTimeout(() => {
              o.play().catch((l) => {
                n.log.error("failed to play processor element", Object.assign(Object.assign({}, n.logContext), {
                  err: l
                }));
              });
            }, 100)) : n.log.error("failed to play processor element", Object.assign(Object.assign({}, n.logContext), {
              error: d
            }));
          }), n.processor = t, n.processorElement = o, n.processor.processedTrack) {
            for (const d of n.attachedElements)
              d !== n.processorElement && r && (Xt(n._mediaStreamTrack, d), Jt(n.processor.processedTrack, d));
            yield (s = n.sender) === null || s === void 0 ? void 0 : s.replaceTrack(n.processor.processedTrack);
          }
          n.emit(I.TrackProcessorUpdate, n.processor);
        } finally {
          a();
        }
        yield n.onSenderTrackSwapped();
      })();
    });
  }
  /**
   * Returns the processor currently set on this track, or `undefined` if there is none. A track
   * that was stopped by an unpublish or a disconnect has none. See {@link TrackProcessor}.
   */
  getProcessor() {
    return this.processor;
  }
  /**
   * Stops the track processor
   * See https://github.com/livekit/track-processors-js for example usage
   *
   * Only needed to remove a processor from a track that stays published. Unpublishing or
   * disconnecting already destroys it. See {@link TrackProcessor}.
   */
  stopProcessor() {
    return p(this, arguments, void 0, function() {
      var e = this;
      let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
      return (function* () {
        const n = yield e.trackChangeLock.lock();
        try {
          yield e.internalStopProcessor(t);
        } finally {
          n();
        }
        yield e.onSenderTrackSwapped();
      })();
    });
  }
  /**
   * @internal
   * This method assumes the caller has acquired a trackChangeLock already.
   * The public facing method for stopping the processor is `stopProcessor` and it wraps this method in the trackChangeLock.
   */
  internalStopProcessor() {
    return p(this, arguments, void 0, function() {
      var e = this;
      let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
      return (function* () {
        var n, r;
        e.processor && (e.log.debug("stopping processor", e.logContext), (n = e.processor.processedTrack) === null || n === void 0 || n.stop(), yield e.processor.destroy(), e.processor = void 0, t || ((r = e.processorElement) === null || r === void 0 || r.remove(), e.processorElement = void 0), yield e._mediaStreamTrack.applyConstraints(e._constraints), yield e.setMediaStreamTrack(e._mediaStreamTrack, !0), e.emit(I.TrackProcessorUpdate));
      })();
    });
  }
  /** @internal */
  startPreConnectBuffer() {
    let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 100;
    if (!Bp()) {
      this.log.warn("MediaRecorder is not available, cannot start preconnect buffer", this.logContext);
      return;
    }
    if (this.localTrackRecorder) {
      this.log.warn("preconnect buffer already started");
      return;
    } else {
      let t = "audio/webm;codecs=opus";
      MediaRecorder.isTypeSupported(t) || (t = "video/mp4"), this.localTrackRecorder = new Fp(this, {
        mimeType: t
      });
    }
    this.localTrackRecorder.start(e), this.autoStopPreConnectBuffer = setTimeout(() => {
      this.log.warn("preconnect buffer timed out, stopping recording automatically", this.logContext), this.stopPreConnectBuffer();
    }, jp);
  }
  /** @internal */
  stopPreConnectBuffer() {
    clearTimeout(this.autoStopPreConnectBuffer), this.localTrackRecorder && (this.localTrackRecorder.stop(), this.localTrackRecorder = void 0);
  }
  /** @internal */
  getPreConnectBuffer() {
    var e;
    return (e = this.localTrackRecorder) === null || e === void 0 ? void 0 : e.byteStream;
  }
  getPreConnectBufferMimeType() {
    var e;
    return (e = this.localTrackRecorder) === null || e === void 0 ? void 0 : e.mimeType;
  }
}
class wi extends Dd {
  /**
   * boolean indicating whether enhanced noise cancellation is currently being used on this track
   */
  get enhancedNoiseCancellation() {
    return this.isKrispNoiseFilterEnabled;
  }
  /**
   *
   * @param mediaTrack
   * @param constraints MediaTrackConstraints that are being used when restarting or reacquiring tracks
   * @param userProvidedTrack Signals to the SDK whether or not the mediaTrack should be managed (i.e. released and reacquired) internally by the SDK
   */
  constructor(e, t) {
    let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0, r = arguments.length > 3 ? arguments[3] : void 0, s = arguments.length > 4 ? arguments[4] : void 0;
    super(e, w.Kind.Audio, t, n, s), this.stopOnMute = !1, this.isKrispNoiseFilterEnabled = !1, this.monitorSender = () => p(this, void 0, void 0, function* () {
      if (!this.sender) {
        this._currentBitrate = 0;
        return;
      }
      let a;
      try {
        a = yield this.getSenderStats();
      } catch (o) {
        this.log.error("could not get audio sender stats", Object.assign(Object.assign({}, this.logContext), {
          error: o
        }));
        return;
      }
      a && this.prevStats && (this._currentBitrate = ji(a, this.prevStats)), this.prevStats = a;
    }), this.handleKrispNoiseFilterEnable = () => {
      this.isKrispNoiseFilterEnabled = !0, this.log.debug("Krisp noise filter enabled", this.logContext), this.emit(I.AudioTrackFeatureUpdate, this, ge.TF_ENHANCED_NOISE_CANCELLATION, !0);
    }, this.handleKrispNoiseFilterDisable = () => {
      this.isKrispNoiseFilterEnabled = !1, this.log.debug("Krisp noise filter disabled", this.logContext), this.emit(I.AudioTrackFeatureUpdate, this, ge.TF_ENHANCED_NOISE_CANCELLATION, !1);
    }, this.audioContext = r, this.checkForSilence();
  }
  mute() {
    const e = Object.create(null, {
      mute: {
        get: () => super.mute
      }
    });
    return p(this, void 0, void 0, function* () {
      const t = yield this.muteLock.lock();
      try {
        return this.isMuted ? (this.log.debug("Track already muted", this.logContext), this) : (this.source === w.Source.Microphone && this.stopOnMute && !this.isUserProvided && (this.log.debug("stopping mic track", this.logContext), this._mediaStreamTrack.stop()), yield e.mute.call(this), this);
      } finally {
        t();
      }
    });
  }
  unmute() {
    const e = Object.create(null, {
      unmute: {
        get: () => super.unmute
      }
    });
    return p(this, void 0, void 0, function* () {
      const t = yield this.muteLock.lock();
      try {
        return this.isMuted ? (this.source === w.Source.Microphone && (this.stopOnMute || this._mediaStreamTrack.readyState === "ended" || this.pendingDeviceChange) && !this.isUserProvided && (this.log.debug("reacquiring mic track", this.logContext), yield this.restart(void 0, !0)), yield e.unmute.call(this), this) : (this.log.debug("Track already unmuted", this.logContext), this);
      } finally {
        t();
      }
    });
  }
  restartTrack(e) {
    return p(this, void 0, void 0, function* () {
      let t;
      if (e) {
        const n = Ls({
          audio: e
        });
        typeof n.audio != "boolean" && (t = n.audio);
      }
      yield this.restart(t);
    });
  }
  applyConstraints(e) {
    return p(this, void 0, void 0, function* () {
      const t = yield this.trackChangeLock.lock();
      try {
        const n = yield this._mediaStreamTrack.applyConstraints(e);
        return this._constraints = Object.assign(Object.assign({}, this._constraints), e), n;
      } finally {
        t();
      }
    });
  }
  restart(e, t) {
    const n = Object.create(null, {
      restart: {
        get: () => super.restart
      }
    });
    return p(this, void 0, void 0, function* () {
      const r = yield n.restart.call(this, e, t);
      return this.checkForSilence(), r;
    });
  }
  /* @internal */
  startMonitor() {
    _e() && (this.monitorInterval || (this.monitorInterval = setInterval(() => {
      this.monitorSender();
    }, Fs)));
  }
  /**
   * registers the krisp feature listeners on the given processed track, moving them over from
   * a previously observed one. Passing `undefined` just removes the existing listeners.
   */
  observeProcessedTrack(e) {
    this.observedProcessedTrack !== e && (this.observedProcessedTrack && (this.observedProcessedTrack.removeEventListener("enable-lk-krisp-noise-filter", this.handleKrispNoiseFilterEnable), this.observedProcessedTrack.removeEventListener("disable-lk-krisp-noise-filter", this.handleKrispNoiseFilterDisable), this.observedProcessedTrack = void 0, this.isKrispNoiseFilterEnabled && this.handleKrispNoiseFilterDisable()), e && (e.addEventListener("enable-lk-krisp-noise-filter", this.handleKrispNoiseFilterEnable), e.addEventListener("disable-lk-krisp-noise-filter", this.handleKrispNoiseFilterDisable), this.observedProcessedTrack = e));
  }
  /**
   * Sets a processor on this track.
   *
   * The processor is destroyed when the track is stopped, and also when the audio context goes
   * away, so a disconnect ends it on both counts and it has to be set again after reconnecting.
   * See {@link TrackProcessor} for the full lifecycle.
   */
  setProcessor(e) {
    return p(this, void 0, void 0, function* () {
      var t;
      const n = yield this.trackChangeLock.lock();
      try {
        if (!Ue() && !this.audioContext)
          throw Error("Audio context needs to be set on LocalAudioTrack in order to enable processors");
        this.processor && (yield this.internalStopProcessor());
        const r = {
          kind: this.kind,
          track: this._mediaStreamTrack,
          // RN won't have or use AudioContext
          audioContext: this.audioContext,
          localTrack: this
        };
        this.log.debug("setting up audio processor ".concat(e.name), this.logContext), yield e.init(r), this.processor = e, this.processor.processedTrack && (yield (t = this.sender) === null || t === void 0 ? void 0 : t.replaceTrack(this.processor.processedTrack), this.observeProcessedTrack(this.processor.processedTrack)), this.emit(I.TrackProcessorUpdate, this.processor);
      } finally {
        n();
      }
    });
  }
  onMediaStreamTrackChanged() {
    return p(this, void 0, void 0, function* () {
      var e;
      this.observeProcessedTrack((e = this.processor) === null || e === void 0 ? void 0 : e.processedTrack);
    });
  }
  internalStopProcessor() {
    const e = Object.create(null, {
      internalStopProcessor: {
        get: () => super.internalStopProcessor
      }
    });
    return p(this, arguments, void 0, function() {
      var t = this;
      let n = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
      return (function* () {
        t.observeProcessedTrack(void 0), yield e.internalStopProcessor.call(t, n);
      })();
    });
  }
  stop() {
    this.observeProcessedTrack(void 0), super.stop();
  }
  /**
   * @internal
   * @experimental
   *
   * A processor's nodes (`AudioWorkletNode`, ...) can't move between contexts, so the processor
   * is rebuilt whenever the context changes and torn down when there is none left to run in.
   */
  setAudioContext(e) {
    return p(this, void 0, void 0, function* () {
      var t;
      if (this.audioContext === e)
        return;
      const n = yield this.trackChangeLock.lock();
      try {
        if (this.audioContext = e, !this.processor || Ue())
          return;
        if (!e) {
          this.log.debug("stopping audio processor, audio context has been removed", this.logContext), yield this.internalStopProcessor();
          return;
        }
        this.log.debug("restarting audio processor on new audio context", this.logContext), yield this.processor.restart({
          kind: this.kind,
          track: this._mediaStreamTrack,
          audioContext: e,
          localTrack: this
        }), this.processor.processedTrack && (yield (t = this.sender) === null || t === void 0 ? void 0 : t.replaceTrack(this.processor.processedTrack), this.observeProcessedTrack(this.processor.processedTrack)), this.emit(I.TrackProcessorUpdate, this.processor);
      } finally {
        n();
      }
    });
  }
  getSenderStats() {
    return p(this, void 0, void 0, function* () {
      var e;
      if (!(!((e = this.sender) === null || e === void 0) && e.getStats))
        return;
      const t = yield this.sender.getStats();
      let n;
      return t.forEach((r) => {
        if (r.type === "outbound-rtp") {
          n = {
            type: "audio",
            streamId: r.id,
            packetsSent: r.packetsSent,
            bytesSent: r.bytesSent,
            timestamp: r.timestamp
          };
          const s = t.get(r.remoteId);
          s && (n.packetsLost = s.packetsLost, n.jitter = s.jitter, n.roundTripTime = s.roundTripTime);
        }
      }), n;
    });
  }
  checkForSilence() {
    return p(this, void 0, void 0, function* () {
      const e = yield cd(this);
      return e && (this.isMuted || this.log.debug("silence detected on local audio track", this.logContext), this.emit(I.AudioSilenceDetected)), e;
    });
  }
}
function Vp(i, e, t) {
  switch (i.kind) {
    case "audio":
      return new wi(i, e, !1, void 0, t);
    case "video":
      return new _i(i, e, !1, t);
    default:
      throw new dt("unsupported track type: ".concat(i.kind));
  }
}
const Wp = Object.values(Fn), Hp = Object.values(Jr), Kp = Object.values(Os), Gp = [Fn.h180, Fn.h360], zp = [Jr.h180, Jr.h360], Jp = (i) => [{
  scaleResolutionDownBy: 2,
  fps: i.encoding.maxFramerate
}].map((t) => {
  var n, r;
  return new Y(Math.floor(i.width / t.scaleResolutionDownBy), Math.floor(i.height / t.scaleResolutionDownBy), Math.max(15e4, Math.floor(i.encoding.maxBitrate / (Math.pow(t.scaleResolutionDownBy, 2) * (((n = i.encoding.maxFramerate) !== null && n !== void 0 ? n : 30) / ((r = t.fps) !== null && r !== void 0 ? r : 30))))), t.fps, i.encoding.priority);
}), cs = ["q", "h", "f"];
function Ei(i, e, t, n) {
  var r, s;
  let a = n == null ? void 0 : n.videoEncoding;
  i && (a = n == null ? void 0 : n.screenShareEncoding);
  const o = n == null ? void 0 : n.simulcast, c = n == null ? void 0 : n.scalabilityMode, d = n == null ? void 0 : n.videoCodec, l = en(d, n);
  if (!a && !o && !c || !e || !t)
    return [{}];
  a || (a = Yp(i, e, t, d), V.debug("using video encoding", a));
  const u = a.maxFramerate, h = new Y(e, t, a.maxBitrate, a.maxFramerate, a.priority);
  if (c && _t(d) && !l) {
    const S = new Ld(c), R = [];
    if (S.spatial > 3)
      throw new Error("unsupported scalabilityMode: ".concat(c));
    const b = ke();
    if (hd()) {
      const T = S.suffix == "h" ? 2 : 3, C = $h(b);
      for (let M = 0; M < S.spatial; M += 1)
        R.push({
          rid: cs[2 - M],
          maxBitrate: a.maxBitrate / Math.pow(T, M),
          maxFramerate: h.encoding.maxFramerate,
          scaleResolutionDownBy: C ? Math.pow(2, M) : void 0
        });
      R[0].scalabilityMode = c;
    } else
      R.push({
        maxBitrate: a.maxBitrate,
        maxFramerate: h.encoding.maxFramerate,
        /* @ts-ignore */
        scalabilityMode: c
      });
    return h.encoding.priority && (R[0].priority = h.encoding.priority, R[0].networkPriority = h.encoding.priority), V.debug("using svc encoding", {
      encodings: R
    }), R;
  }
  if (!o)
    return [a];
  const f = (S) => (l && S.forEach((R) => {
    R.scalabilityMode = c;
  }), S);
  let g;
  i ? g = (r = ao(n == null ? void 0 : n.screenShareSimulcastLayers)) !== null && r !== void 0 ? r : so(i, h) : g = (s = ao(n == null ? void 0 : n.videoSimulcastLayers)) !== null && s !== void 0 ? s : so(i, h);
  let m;
  if (g.length > 0) {
    const S = g[0];
    if (g.length > 1) {
      var y = g, k = x(y, 2);
      m = k[1];
    }
    const R = Math.max(e, t);
    if (R >= 960 && m)
      return f(yr(e, t, [S, m, h], u));
    if (R >= 480)
      return f(yr(e, t, [S, h], u));
  }
  return f(yr(e, t, [h]));
}
function Qp(i, e, t) {
  var n, r;
  return _t(i) && !en(i, e) ? (r = (n = t[0]) === null || n === void 0 ? void 0 : n.maxBitrate) !== null && r !== void 0 ? r : 0 : t.reduce((s, a) => {
    var o;
    return s + ((o = a.maxBitrate) !== null && o !== void 0 ? o : 0);
  }, 0);
}
function Od(i, e, t) {
  var n, r, s, a;
  if (!t.backupCodec || t.backupCodec === !0 || t.backupCodec.codec === t.videoCodec)
    return;
  e !== t.backupCodec.codec && V.warn("requested a different codec than specified as backup", {
    serverRequested: e,
    backup: t.backupCodec.codec
  }), t.videoCodec = e, t.videoEncoding = t.backupCodec.encoding;
  const o = i.mediaStreamTrack.getSettings(), c = (n = o.width) !== null && n !== void 0 ? n : (r = i.dimensions) === null || r === void 0 ? void 0 : r.width, d = (s = o.height) !== null && s !== void 0 ? s : (a = i.dimensions) === null || a === void 0 ? void 0 : a.height;
  return i.source === w.Source.ScreenShare && t.simulcast && (t.simulcast = !1), Ei(i.source === w.Source.ScreenShare, c, d, t);
}
function Yp(i, e, t, n) {
  const r = $p(i, e, t);
  let s = r[0].encoding;
  const a = Math.max(e, t);
  for (let o = 0; o < r.length; o += 1) {
    const c = r[o];
    if (s = c.encoding, c.width >= a)
      break;
  }
  if (n)
    switch (n) {
      case "av1":
      case "h265":
        s = Object.assign({}, s), s.maxBitrate = s.maxBitrate * 0.7;
        break;
      case "vp9":
        s = Object.assign({}, s), s.maxBitrate = s.maxBitrate * 0.85;
        break;
    }
  return s;
}
function $p(i, e, t) {
  if (i)
    return Kp;
  const n = e > t ? e / t : t / e;
  return Math.abs(n - 16 / 9) < Math.abs(n - 4 / 3) ? Wp : Hp;
}
function so(i, e) {
  if (i)
    return Jp(e);
  const t = e.width, n = e.height, r = t > n ? t / n : n / t;
  return Math.abs(r - 16 / 9) < Math.abs(r - 4 / 3) ? Gp : zp;
}
function yr(i, e, t, n) {
  const r = [];
  if (t.forEach((s, a) => {
    if (a >= cs.length)
      return;
    const o = Math.min(i, e), d = {
      rid: cs[a],
      scaleResolutionDownBy: Math.max(1, o / Math.min(s.width, s.height)),
      maxBitrate: s.encoding.maxBitrate
    }, l = n && s.encoding.maxFramerate ? Math.min(n, s.encoding.maxFramerate) : s.encoding.maxFramerate;
    l && (d.maxFramerate = l);
    const u = ke(), h = (u == null ? void 0 : u.name) === "Firefox" && u.os !== "iOS" || a === 0;
    s.encoding.priority && h && (d.priority = s.encoding.priority, d.networkPriority = s.encoding.priority), r.push(d);
  }), Ue() && gd() === "ios") {
    let s;
    r.forEach((o) => {
      s ? o.maxFramerate && o.maxFramerate > s && (s = o.maxFramerate) : s = o.maxFramerate;
    });
    let a = !0;
    r.forEach((o) => {
      var c;
      o.maxFramerate != s && (a && (a = !1, V.info("Simulcast on iOS React-Native requires all encodings to share the same framerate.")), V.info('Setting framerate of encoding "'.concat((c = o.rid) !== null && c !== void 0 ? c : "", '" to ').concat(s)), o.maxFramerate = s);
    });
  }
  return r;
}
function ao(i) {
  if (i)
    return i.slice().sort((e, t) => {
      const n = e.encoding, r = t.encoding;
      return n.maxBitrate > r.maxBitrate ? 1 : n.maxBitrate < r.maxBitrate ? -1 : n.maxBitrate === r.maxBitrate && n.maxFramerate && r.maxFramerate ? n.maxFramerate > r.maxFramerate ? 1 : -1 : 0;
    });
}
class Ld {
  constructor(e) {
    const t = e.match(/^L(\d)T(\d)(h|_KEY|_KEY_SHIFT){0,1}$/);
    if (!t)
      throw new Error("invalid scalability mode");
    if (this.spatial = parseInt(t[1]), this.temporal = parseInt(t[2]), t.length > 3)
      switch (t[3]) {
        case "h":
        case "_KEY":
        case "_KEY_SHIFT":
          this.suffix = t[3];
      }
  }
  toString() {
    var e;
    return "L".concat(this.spatial, "T").concat(this.temporal).concat((e = this.suffix) !== null && e !== void 0 ? e : "");
  }
}
function Xp(i) {
  switch (i.source) {
    case w.Source.Camera:
      return "maintain-framerate";
    case w.Source.ScreenShare:
      return "maintain-resolution";
    default:
      return "balanced";
  }
}
const Zp = 5e3;
class _i extends Dd {
  get sender() {
    return this._sender;
  }
  set sender(e) {
    this._sender = e, this.degradationPreference && this.setDegradationPreference(this.degradationPreference);
  }
  /**
   *
   * @param mediaTrack
   * @param constraints MediaTrackConstraints that are being used when restarting or reacquiring tracks
   * @param userProvidedTrack Signals to the SDK whether or not the mediaTrack should be managed (i.e. released and reacquired) internally by the SDK
   */
  constructor(e, t) {
    let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0, r = arguments.length > 3 ? arguments[3] : void 0;
    super(e, w.Kind.Video, t, n, r), this.simulcastCodecs = /* @__PURE__ */ new Map(), this.degradationPreference = "balanced", this.isCpuConstrained = !1, this.optimizeForPerformance = !1, this.monitorSender = () => p(this, void 0, void 0, function* () {
      if (!this.sender) {
        this._currentBitrate = 0;
        return;
      }
      let s;
      try {
        s = yield this.getSenderStats();
      } catch (c) {
        this.log.error("could not get video sender stats", Object.assign(Object.assign({}, this.logContext), {
          error: c
        }));
        return;
      }
      const a = new Map(s.map((c) => [c.rid, c])), o = s.some((c) => c.qualityLimitationReason === "cpu");
      if (o !== this.isCpuConstrained && (this.isCpuConstrained = o, this.isCpuConstrained && this.emit(I.CpuConstrained)), this.prevStats) {
        let c = 0;
        a.forEach((d, l) => {
          var u;
          const h = (u = this.prevStats) === null || u === void 0 ? void 0 : u.get(l);
          c += ji(d, h);
        }), this._currentBitrate = c;
      }
      this.prevStats = a;
    }), this.senderLock = new pe();
  }
  get isSimulcast() {
    return !!(this.sender && this.sender.getParameters().encodings.length > 1);
  }
  /* @internal */
  startMonitor(e) {
    var t;
    if (this.signalClient = e, !_e())
      return;
    const n = (t = this.sender) === null || t === void 0 ? void 0 : t.getParameters();
    n && (this.encodings = n.encodings), !this.monitorInterval && (this.monitorInterval = setInterval(() => {
      this.monitorSender();
    }, Fs));
  }
  stop() {
    this._mediaStreamTrack.getConstraints(), this.simulcastCodecs.forEach((e) => {
      e.mediaStreamTrack.stop();
    }), super.stop();
  }
  pauseUpstream() {
    const e = Object.create(null, {
      pauseUpstream: {
        get: () => super.pauseUpstream
      }
    });
    return p(this, void 0, void 0, function* () {
      var t, n, r, s, a;
      yield e.pauseUpstream.call(this);
      try {
        for (var o = !0, c = Ne(this.simulcastCodecs.values()), d; d = yield c.next(), t = d.done, !t; o = !0)
          s = d.value, o = !1, yield (a = s.sender) === null || a === void 0 ? void 0 : a.replaceTrack(null);
      } catch (l) {
        n = {
          error: l
        };
      } finally {
        try {
          !o && !t && (r = c.return) && (yield r.call(c));
        } finally {
          if (n) throw n.error;
        }
      }
    });
  }
  resumeUpstream() {
    const e = Object.create(null, {
      resumeUpstream: {
        get: () => super.resumeUpstream
      }
    });
    return p(this, void 0, void 0, function* () {
      var t, n, r, s, a;
      yield e.resumeUpstream.call(this);
      try {
        for (var o = !0, c = Ne(this.simulcastCodecs.values()), d; d = yield c.next(), t = d.done, !t; o = !0) {
          s = d.value, o = !1;
          const l = s;
          yield (a = l.sender) === null || a === void 0 ? void 0 : a.replaceTrack(l.mediaStreamTrack);
        }
      } catch (l) {
        n = {
          error: l
        };
      } finally {
        try {
          !o && !t && (r = c.return) && (yield r.call(c));
        } finally {
          if (n) throw n.error;
        }
      }
    });
  }
  mute() {
    const e = Object.create(null, {
      mute: {
        get: () => super.mute
      }
    });
    return p(this, void 0, void 0, function* () {
      const t = yield this.muteLock.lock();
      try {
        return this.isMuted ? (this.log.debug("Track already muted", this.logContext), this) : (this.source === w.Source.Camera && !this.isUserProvided && (this.log.debug("stopping camera track", this.logContext), this._mediaStreamTrack.stop()), yield e.mute.call(this), this);
      } finally {
        t();
      }
    });
  }
  unmute() {
    const e = Object.create(null, {
      unmute: {
        get: () => super.unmute
      }
    });
    return p(this, void 0, void 0, function* () {
      const t = yield this.muteLock.lock();
      try {
        return this.isMuted ? (this.source === w.Source.Camera && !this.isUserProvided && (this.log.debug("reacquiring camera track", this.logContext), yield this.restart(void 0, !0)), yield e.unmute.call(this), this) : (this.log.debug("Track already unmuted", this.logContext), this);
      } finally {
        t();
      }
    });
  }
  setTrackMuted(e) {
    super.setTrackMuted(e);
    for (const t of this.simulcastCodecs.values())
      t.mediaStreamTrack.enabled = !e;
  }
  getSenderStats() {
    return p(this, void 0, void 0, function* () {
      var e;
      if (!(!((e = this.sender) === null || e === void 0) && e.getStats))
        return [];
      const t = [], n = yield this.sender.getStats();
      return n.forEach((r) => {
        var s;
        if (r.type === "outbound-rtp") {
          const a = {
            type: "video",
            streamId: r.id,
            frameHeight: r.frameHeight,
            frameWidth: r.frameWidth,
            framesPerSecond: r.framesPerSecond,
            framesSent: r.framesSent,
            firCount: r.firCount,
            pliCount: r.pliCount,
            nackCount: r.nackCount,
            packetsSent: r.packetsSent,
            bytesSent: r.bytesSent,
            qualityLimitationReason: r.qualityLimitationReason,
            qualityLimitationDurations: r.qualityLimitationDurations,
            qualityLimitationResolutionChanges: r.qualityLimitationResolutionChanges,
            rid: (s = r.rid) !== null && s !== void 0 ? s : r.id,
            retransmittedPacketsSent: r.retransmittedPacketsSent,
            targetBitrate: r.targetBitrate,
            timestamp: r.timestamp
          }, o = n.get(r.remoteId);
          o && (a.jitter = o.jitter, a.packetsLost = o.packetsLost, a.roundTripTime = o.roundTripTime), t.push(a);
        }
      }), t.sort((r, s) => {
        var a, o;
        return ((a = s.frameWidth) !== null && a !== void 0 ? a : 0) - ((o = r.frameWidth) !== null && o !== void 0 ? o : 0);
      }), t;
    });
  }
  /**
   * Whether `codec` is being published as SVC (a single stream carrying all spatial
   * layers) as opposed to rid based simulcast. VP9/AV1 are SVC unless the publisher
   * opted into simulcast, in which case each rid is an independent stream and the
   * layers can be enabled/disabled individually.
   */
  isSvcPublish(e) {
    return _t(e) && !en(e, this.publishOptions);
  }
  setPublishingQuality(e) {
    const t = [];
    for (let n = Oe.LOW; n <= Oe.HIGH; n += 1)
      t.push(new Rs({
        quality: n,
        enabled: n <= e
      }));
    this.log.debug("setting publishing quality. max quality ".concat(e), this.logContext), this.setPublishingLayers(this.isSvcPublish(this.codec), t);
  }
  restartTrack(e) {
    return p(this, void 0, void 0, function* () {
      var t, n, r, s, a;
      let o;
      if (e) {
        const u = Ls({
          video: e
        });
        typeof u.video != "boolean" && (o = u.video);
      }
      yield this.restart(o), this.isCpuConstrained = !1;
      try {
        for (var c = !0, d = Ne(this.simulcastCodecs.values()), l; l = yield d.next(), t = l.done, !t; c = !0) {
          s = l.value, c = !1;
          const u = s;
          u.sender && ((a = u.sender.transport) === null || a === void 0 ? void 0 : a.state) !== "closed" && (u.mediaStreamTrack = this.mediaStreamTrack.clone(), yield u.sender.replaceTrack(u.mediaStreamTrack));
        }
      } catch (u) {
        n = {
          error: u
        };
      } finally {
        try {
          !c && !t && (r = d.return) && (yield r.call(d));
        } finally {
          if (n) throw n.error;
        }
      }
      yield this.onSenderTrackSwapped();
    });
  }
  onSenderTrackSwapped() {
    return p(this, void 0, void 0, function* () {
      yield this.refreshSenderEncodings();
    });
  }
  /**
   * Recomputes encoding parameters for this track's senders based on the current
   * MediaStreamTrack dimensions and reapplies them via setParameters. This is a no-op
   * if the track hasn't been published yet or if the track is in performance-optimized
   * mode (which manages its own encodings).
   */
  refreshSenderEncodings() {
    return p(this, void 0, void 0, function* () {
      var e;
      if (!this.sender || !this.publishOptions || this.optimizeForPerformance)
        return;
      const t = yield this.senderLock.lock();
      try {
        let r;
        try {
          r = yield this.waitForDimensions();
        } catch (o) {
          this.log.warn("could not determine new track dimensions, skipping encoding recompute", Object.assign(Object.assign({}, this.logContext), {
            error: o
          }));
          return;
        }
        if (this.lastEncodedDimensions && this.lastEncodedDimensions.width === r.width && this.lastEncodedDimensions.height === r.height)
          return;
        const s = this.source === w.Source.ScreenShare, a = Ei(s, r.width, r.height, Object.assign({}, this.publishOptions));
        yield this.applyEncodingsToSender(this.sender, a), this.encodings = a, this.lastEncodedDimensions = r;
        for (const o of this.simulcastCodecs) {
          var n = x(o, 2);
          const c = n[0], d = n[1];
          if (!d.sender || ((e = d.sender.transport) === null || e === void 0 ? void 0 : e.state) === "closed" || !ad(c))
            continue;
          const l = Object.assign({}, this.publishOptions), u = Od(this, c, l);
          u && (yield this.applyEncodingsToSender(d.sender, u), d.encodings = u);
        }
      } catch (r) {
        this.log.warn("failed to apply recomputed encodings", Object.assign(Object.assign({}, this.logContext), {
          error: r
        }));
      } finally {
        t();
      }
    });
  }
  applyEncodingsToSender(e, t) {
    return p(this, void 0, void 0, function* () {
      const n = e.getParameters();
      !n.encodings || n.encodings.length !== t.length || (n.encodings.forEach((r, s) => {
        if (r.active === !1)
          return;
        const a = t[s];
        a.scaleResolutionDownBy !== void 0 && (r.scaleResolutionDownBy = a.scaleResolutionDownBy), a.maxBitrate !== void 0 && (r.maxBitrate = a.maxBitrate), a.maxFramerate !== void 0 && (r.maxFramerate = a.maxFramerate), a.priority !== void 0 && (r.priority = a.priority, r.networkPriority = a.priority);
      }), this.log.debug("updating sender encodings after track restart", Object.assign(Object.assign({}, this.logContext), {
        encodings: n.encodings
      })), yield e.setParameters(n));
    });
  }
  /**
   * Sets a processor on this track, and wires its processed track into the simulcast codecs.
   *
   * The processor is destroyed when the track is stopped, which unpublishing and disconnecting
   * both do by default, so it has to be set again after reconnecting. See {@link TrackProcessor}
   * for the full lifecycle.
   */
  setProcessor(e) {
    const t = Object.create(null, {
      setProcessor: {
        get: () => super.setProcessor
      }
    });
    return p(this, arguments, void 0, function(n) {
      var r = this;
      let s = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
      return (function* () {
        var a, o, c, d, l, u;
        if (yield t.setProcessor.call(r, n, s), !((l = r.processor) === null || l === void 0) && l.processedTrack)
          try {
            for (var h = !0, f = Ne(r.simulcastCodecs.values()), g; g = yield f.next(), a = g.done, !a; h = !0)
              d = g.value, h = !1, yield (u = d.sender) === null || u === void 0 ? void 0 : u.replaceTrack(r.processor.processedTrack);
          } catch (m) {
            o = {
              error: m
            };
          } finally {
            try {
              !h && !a && (c = f.return) && (yield c.call(f));
            } finally {
              if (o) throw o.error;
            }
          }
      })();
    });
  }
  setDegradationPreference(e) {
    return p(this, void 0, void 0, function* () {
      this.degradationPreference = e, yield this.applyDegradationPreference(this.sender);
      for (const t of this.simulcastCodecs.values())
        yield this.applyDegradationPreference(t.sender);
    });
  }
  /**
   * Degradation preference is a property of the sender, not of the track, so every sender
   * publishing this track needs it applied separately. A backup codec publishes over its
   * own sender, which would otherwise let the browser resolve a preference implicitly and
   * diverge from the primary encoder.
   *
   * Callers apply this sequentially rather than concurrently: `setParameters` is only valid
   * against the parameters most recently returned by `getParameters`, which is why this file
   * serializes other sender parameter updates through `senderLock`.
   */
  applyDegradationPreference(e) {
    return p(this, void 0, void 0, function* () {
      if (e)
        try {
          this.log.debug("setting degradationPreference to ".concat(this.degradationPreference), this.logContext);
          const t = e.getParameters();
          t.degradationPreference = this.degradationPreference, yield e.setParameters(t);
        } catch (t) {
          this.log.warn("failed to set degradationPreference", Object.assign({
            error: t
          }, this.logContext));
        }
    });
  }
  addSimulcastTrack(e, t) {
    if (this.simulcastCodecs.has(e)) {
      this.log.error("".concat(e, " already added, skipping adding simulcast codec"), this.logContext);
      return;
    }
    const n = {
      codec: e,
      mediaStreamTrack: this.mediaStreamTrack.clone(),
      sender: void 0,
      encodings: t
    };
    return this.simulcastCodecs.set(e, n), n;
  }
  setSimulcastTrackSender(e, t) {
    return p(this, void 0, void 0, function* () {
      const n = this.simulcastCodecs.get(e);
      n && (n.sender = t, yield this.applyDegradationPreference(t), setTimeout(() => {
        this.refreshSubscribedCodecs();
      }, Zp));
    });
  }
  /** @interal */
  refreshSubscribedCodecs() {
    return p(this, void 0, void 0, function* () {
      if (this.subscribedCodecs)
        return this.setPublishingCodecs(this.subscribedCodecs).catch((e) => this.log.warn("failed to refresh codec for track", Object.assign(Object.assign({}, this.logContext), {
          error: e
        })));
    });
  }
  /**
   * @internal
   * Sets codecs that should be publishing, returns new codecs that have not yet
   * been published
   */
  setPublishingCodecs(e) {
    return p(this, void 0, void 0, function* () {
      var t, n, r, s, a, o, c;
      if (this.log.debug("setting publishing codecs", Object.assign(Object.assign({}, this.logContext), {
        codecs: e,
        currentCodec: this.codec
      })), !this.codec && e.length > 0)
        return yield this.setPublishingLayers(this.isSvcPublish(e[0].codec), e[0].qualities), [];
      this.subscribedCodecs = e;
      const d = [];
      try {
        for (t = !0, n = Ne(e); r = yield n.next(), s = r.done, !s; t = !0) {
          c = r.value, t = !1;
          const l = c;
          if (!this.codec || this.codec === l.codec)
            yield this.setPublishingLayers(this.isSvcPublish(l.codec), l.qualities);
          else {
            const u = this.simulcastCodecs.get(l.codec);
            if (this.log.debug("try setPublishingCodec for ".concat(l.codec), Object.assign(Object.assign({}, this.logContext), {
              simulcastCodecInfo: u
            })), !u || !u.sender) {
              for (const h of l.qualities)
                if (h.enabled) {
                  d.push(l.codec);
                  break;
                }
            } else u.encodings && (this.log.debug("try setPublishingLayersForSender ".concat(l.codec), this.logContext), yield oo(u.sender, u.encodings, l.qualities, this.senderLock, this.isSvcPublish(l.codec), this.log, this.logContext));
          }
        }
      } catch (l) {
        a = {
          error: l
        };
      } finally {
        try {
          !t && !s && (o = n.return) && (yield o.call(n));
        } finally {
          if (a) throw a.error;
        }
      }
      return d;
    });
  }
  /**
   * @internal
   * Sets layers that should be publishing
   */
  setPublishingLayers(e, t) {
    return p(this, void 0, void 0, function* () {
      if (this.optimizeForPerformance) {
        this.log.info("skipping setPublishingLayers due to optimized publishing performance", Object.assign(Object.assign({}, this.logContext), {
          qualities: t
        }));
        return;
      }
      this.log.debug("setting publishing layers", Object.assign(Object.assign({}, this.logContext), {
        qualities: t
      })), !(!this.sender || !this.encodings) && (yield oo(this.sender, this.encodings, t, this.senderLock, e, this.log, this.logContext));
    });
  }
  /**
   * Designed for lower powered devices, reduces video publishing quality and disables simulcast.
   * @experimental
   */
  prioritizePerformance() {
    return p(this, void 0, void 0, function* () {
      if (!this.sender)
        throw new Error("sender not found");
      const e = yield this.senderLock.lock();
      try {
        this.optimizeForPerformance = !0;
        const t = this.sender.getParameters();
        t.encodings = t.encodings.map((n, r) => {
          var s;
          return Object.assign(Object.assign({}, n), {
            active: r === 0,
            scaleResolutionDownBy: Math.max(1, Math.ceil(((s = this.mediaStreamTrack.getSettings().height) !== null && s !== void 0 ? s : 360) / 360)),
            scalabilityMode: r === 0 && _t(this.codec) ? "L1T3" : void 0,
            maxFramerate: r === 0 ? 15 : 0,
            maxBitrate: r === 0 ? n.maxBitrate : 0
          });
        }), this.log.debug("setting performance optimised encodings", Object.assign(Object.assign({}, this.logContext), {
          encodings: t.encodings
        })), this.encodings = t.encodings, yield this.sender.setParameters(t);
      } catch (t) {
        this.log.error("failed to set performance optimised encodings", Object.assign(Object.assign({}, this.logContext), {
          error: t
        })), this.optimizeForPerformance = !1;
      } finally {
        e();
      }
    });
  }
  handleAppVisibilityChanged() {
    const e = Object.create(null, {
      handleAppVisibilityChanged: {
        get: () => super.handleAppVisibilityChanged
      }
    });
    return p(this, void 0, void 0, function* () {
      yield e.handleAppVisibilityChanged.call(this), pd() && this.isInBackground && this.source === w.Source.Camera && (this._mediaStreamTrack.enabled = !1);
    });
  }
}
function oo(i, e, t, n, r, s, a) {
  return p(this, void 0, void 0, function* () {
    const o = yield n.lock();
    s.debug("setPublishingLayersForSender", Object.assign(Object.assign({}, a), {
      sender: i,
      qualities: t,
      senderEncodings: e
    }));
    try {
      const c = i.getParameters(), d = c.encodings;
      if (!d)
        return;
      if (d.length !== e.length) {
        s.warn("cannot set publishing layers, encodings mismatch", Object.assign(Object.assign({}, a), {
          encodings: d,
          senderEncodings: e
        }));
        return;
      }
      let l = !1;
      !1 && d[0].scalabilityMode || (r && t.some((f) => f.enabled) && t.forEach((f) => f.enabled = !0), d.forEach((h, f) => {
        var g;
        let m = (g = h.rid) !== null && g !== void 0 ? g : "";
        m === "" && (m = "q");
        const y = xd(m), k = t.find((S) => S.quality === y);
        k && h.active !== k.enabled && (l = !0, h.active = k.enabled, s.debug("setting layer ".concat(k.quality, " to ").concat(h.active ? "enabled" : "disabled"), a), Bt() && (k.enabled ? (h.scaleResolutionDownBy = e[f].scaleResolutionDownBy, h.maxBitrate = e[f].maxBitrate, h.maxFrameRate = e[f].maxFrameRate) : (h.scaleResolutionDownBy = 4, h.maxBitrate = 10, h.maxFrameRate = 2)));
      })), l && (c.encodings = d, s.debug("setting encodings", Object.assign(Object.assign({}, a), {
        encodings: c.encodings
      })), yield i.setParameters(c));
    } finally {
      o();
    }
  });
}
function xd(i) {
  switch (i) {
    case "f":
      return Oe.HIGH;
    case "h":
      return Oe.MEDIUM;
    case "q":
      return Oe.LOW;
    default:
      return Oe.HIGH;
  }
}
function co(i, e, t, n) {
  if (!t)
    return [new kt({
      quality: Oe.HIGH,
      width: i,
      height: e,
      bitrate: 0,
      ssrc: 0
    })];
  if (n) {
    const r = t[0].scalabilityMode, s = new Ld(r), a = [], o = s.suffix == "h" ? 1.5 : 2, c = s.suffix == "h" ? 2 : 3;
    for (let d = 0; d < s.spatial; d += 1)
      a.push(new kt({
        quality: Math.min(Oe.HIGH, s.spatial - 1) - d,
        width: Math.ceil(i / Math.pow(o, d)),
        height: Math.ceil(e / Math.pow(o, d)),
        bitrate: t[0].maxBitrate ? Math.ceil(t[0].maxBitrate / Math.pow(c, d)) : 0,
        ssrc: 0
      }));
    return a;
  }
  return t.map((r) => {
    var s, a, o;
    const c = (s = r.scaleResolutionDownBy) !== null && s !== void 0 ? s : 1;
    let d = xd((a = r.rid) !== null && a !== void 0 ? a : "");
    return new kt({
      quality: d,
      width: Math.ceil(i / c),
      height: Math.ceil(e / c),
      bitrate: (o = r.maxBitrate) !== null && o !== void 0 ? o : 0,
      ssrc: 0
    });
  });
}
const em = 2 * 1e3, kr = "leave-reconnect", tm = 10 * 1e3, nm = 3e4, im = 3, rm = 3;
var Ae;
(function(i) {
  i[i.New = 0] = "New", i[i.Connected = 1] = "Connected", i[i.Disconnected = 2] = "Disconnected", i[i.Reconnecting = 3] = "Reconnecting", i[i.Closed = 4] = "Closed";
})(Ae || (Ae = {}));
const lo = 64e3;
class sm extends Me.EventEmitter {
  get isClosed() {
    return this._isClosed;
  }
  get isNewlyCreated() {
    return this._isNewlyCreated;
  }
  get pendingReconnect() {
    return !!this.reconnectTimeout;
  }
  get serverVersion() {
    var e, t, n;
    return ((t = (e = this.latestJoinResponse) === null || e === void 0 ? void 0 : e.serverInfo) === null || t === void 0 ? void 0 : t.version) || ((n = this.latestJoinResponse) === null || n === void 0 ? void 0 : n.serverVersion) || void 0;
  }
  get reliableChannel() {
    return this.dataChannels.reliable;
  }
  get lossyChannel() {
    return this.dataChannels.lossy;
  }
  get dataTrackChannel() {
    return this.dataChannels.dataTrack;
  }
  constructor(e) {
    var t;
    super(), this.options = e, this.rtcConfig = {}, this.peerConnectionTimeout = Gs.peerConnectionTimeout, this.fullReconnectOnNext = !1, this.latestRemoteOfferId = 0, this.subscriberPrimary = !1, this.pcState = Ae.New, this._isClosed = !0, this._isNewlyCreated = !0, this.pendingTrackResolvers = {}, this.reconnectAttempts = 0, this.reconnectStart = 0, this.attemptingReconnect = !1, this.joinAttempts = 0, this.maxJoinAttempts = 1, this.shouldFailNext = !1, this.shouldFailOnV1Path = !1, this.log = V, this.reliableReceivedState = new ap(nm), this.midToTrackId = {}, this.isWaitingForNetworkReconnect = !1, this.pendingNegotiationAborts = /* @__PURE__ */ new Set(), this.handleDataChannel = (r) => p(this, [r], void 0, function(s) {
      var a = this;
      let o = s.channel;
      return (function* () {
        o && a.dataChannels.adoptSubscriberChannel(o) && a.log.debug("on data channel ".concat(o.id, ", ").concat(o.label));
      })();
    }), this.handleDataMessage = (r) => p(this, void 0, void 0, function* () {
      var s, a, o, c;
      const d = yield this.dataProcessLock.lock();
      try {
        const l = yield this.decodeDataMessage(r);
        if (!l)
          return;
        const u = we.fromBinary(l);
        if (u.sequence > 0 && u.participantSid !== "") {
          const h = this.reliableReceivedState.get(u.participantSid);
          if (h && u.sequence <= h)
            return;
          this.reliableReceivedState.set(u.participantSid, u.sequence);
        }
        if (((s = u.value) === null || s === void 0 ? void 0 : s.case) === "speaker")
          this.emit(P.ActiveSpeakersUpdate, u.value.value.speakers);
        else if (((a = u.value) === null || a === void 0 ? void 0 : a.case) === "encryptedPacket") {
          if (!this.e2eeManager) {
            this.log.error("Received encrypted packet but E2EE not set up");
            return;
          }
          let h;
          try {
            h = yield this.e2eeManager.handleEncryptedData(u.value.value.encryptedValue, u.value.value.iv, u.participantIdentity, u.value.value.keyIndex);
          } catch (m) {
            this.log.debug("failed to decrypt data packet", {
              error: m,
              participantIdentity: u.participantIdentity
            });
            return;
          }
          const f = ec.fromBinary(h.payload), g = new we({
            value: f.value,
            participantIdentity: u.participantIdentity,
            participantSid: u.participantSid
          });
          ((o = g.value) === null || o === void 0 ? void 0 : o.case) === "user" && uo(g, g.value.value), this.emit(P.DataPacketReceived, g, u.value.value.encryptionType);
        } else
          ((c = u.value) === null || c === void 0 ? void 0 : c.case) === "user" && uo(u, u.value.value), this.emit(P.DataPacketReceived, u, G.NONE);
      } finally {
        d();
      }
    }), this.handleDataTrackMessage = (r) => p(this, void 0, void 0, function* () {
      const s = yield this.decodeDataMessage(r);
      s && this.emit("dataTrackPacketReceived", s);
    }), this.handleDataError = (r) => {
      if (this._isClosed)
        return;
      const a = r.currentTarget.maxRetransmits === 0 ? "lossy" : "reliable";
      if (typeof RTCErrorEvent < "u" && r instanceof RTCErrorEvent && r.error) {
        const o = r.error;
        this.log.error("DataChannel error on ".concat(a, ": ").concat(o.message), {
          error: o,
          errorDetail: o.errorDetail,
          sctpCauseCode: o.sctpCauseCode
        });
      } else
        this.log.error("Unknown DataChannel error on ".concat(a), {
          event: r
        });
    }, this.handleDataChannelClose = (r) => () => {
      var s;
      !this._isClosed && ((s = this.pcManager) === null || s === void 0 ? void 0 : s.publisher.getConnectionState()) === "connected" && this.log.error("publisher data channel '".concat(W[r], "' closed unexpectedly"), this.logContext);
    }, this.handleDisconnect = (r, s) => {
      if (this._isClosed)
        return;
      this.log.warn("".concat(r, " disconnected")), this.reconnectAttempts === 0 && (this.reconnectStart = Date.now());
      const a = (d) => {
        this.log.warn("could not recover connection after ".concat(this.reconnectAttempts, " attempts, ").concat(d, "ms. giving up")), this.emit(P.Disconnected), this.close("gave up reconnecting after ".concat(this.reconnectAttempts, " attempts, ").concat(d, "ms"));
      }, o = Date.now() - this.reconnectStart;
      let c = this.getNextRetryDelay({
        elapsedMs: o,
        retryCount: this.reconnectAttempts
      });
      if (c === null) {
        a(o);
        return;
      }
      if (r === kr && (c = this.getNextRetryDelay({
        elapsedMs: o,
        retryCount: 0
      }), c === null)) {
        a(o);
        return;
      }
      this.log.debug("reconnecting in ".concat(c, "ms")), this.clearReconnectTimeout(), this.token && this.emit(P.TokenRefreshed, this.token), this.reconnectTimeout = Q.setTimeout(() => this.attemptReconnect(s).finally(() => this.reconnectTimeout = void 0), c);
    }, this.waitForRestarted = () => new Promise((r, s) => {
      this.pcState === Ae.Connected && r();
      const a = () => {
        this.off(P.Disconnected, o), r();
      }, o = () => {
        this.off(P.Restarted, a), s();
      };
      this.once(P.Restarted, a), this.once(P.Disconnected, o);
    }), this.onRtpMapAvailable = (r) => {
      const s = /* @__PURE__ */ new Map();
      r.forEach((a) => {
        const o = a.codec.toLowerCase();
        bd(o) && s.set(a.payload, o);
      }), this.emit(P.RTPVideoMapUpdate, s);
    }, this.handleBrowserOnLine = () => p(this, void 0, void 0, function* () {
      !this.url || !(yield fetch(qn(this.url), {
        method: "HEAD"
      }).then((s) => s.ok).catch(() => !1)) || (this.log.info("detected network reconnected"), // in case the engine is currently reconnecting, attempt a reconnect immediately after the browser state has changed to 'onLine'
      (this.client.currentState === Ce.RECONNECTING || // also if the browser went offline before and the engine still thinks it's in a connected state, treat it as a network interruption that we haven't noticed yet
      this.isWaitingForNetworkReconnect && this.client.currentState === Ce.CONNECTED) && (this.clearReconnectTimeout(), this.attemptReconnect(rt.RR_SIGNAL_DISCONNECTED), this.isWaitingForNetworkReconnect = !1));
    }), this.handleBrowserOffline = () => p(this, void 0, void 0, function* () {
      if (this.url)
        try {
          yield Promise.race([
            fetch(qn(this.url), {
              method: "HEAD"
            }),
            // if there's no internet connection the fetch rejects immediately, so we only use a short timeout here
            be(4e3).then(() => Promise.reject())
          ]);
        } catch {
          window.navigator.onLine === !1 && (this.log.info("detected network interruption"), this.isWaitingForNetworkReconnect = !0);
        }
    }), this.log = me((t = e.loggerName) !== null && t !== void 0 ? t : ne.Engine, () => this.logContext), this.loggerOptions = {
      loggerName: e.loggerName,
      loggerContextCb: () => this.logContext
    }, this.client = new Ws(void 0, this.loggerOptions), this.client.signalLatency = this.options.expSignalLatency, this.reconnectPolicy = this.options.reconnectPolicy, this.closingLock = new pe(), this.dataProcessLock = new pe(), this.dataChannels = new xp({
      isEngineClosed: () => this.isClosed,
      isReconnecting: () => this.attemptingReconnect,
      onDataMessage: (r) => this.handleDataMessage(r),
      onDataTrackMessage: (r) => this.handleDataTrackMessage(r),
      onDataError: (r) => this.handleDataError(r),
      onChannelClose: (r) => this.handleDataChannelClose(r)(),
      onBufferStatusChanged: (r, s) => this.emit(P.DCBufferStatusChanged, s, r)
    }), this.client.onParticipantUpdate = (r) => this.emit(P.ParticipantUpdate, r), this.client.onConnectionQuality = (r) => {
      this.handleLocalConnectionQuality(r), this.emit(P.ConnectionQualityUpdate, r);
    }, this.client.onRoomUpdate = (r) => this.emit(P.RoomUpdate, r), this.client.onSubscriptionError = (r) => this.emit(P.SubscriptionError, r), this.client.onSubscriptionPermissionUpdate = (r) => this.emit(P.SubscriptionPermissionUpdate, r), this.client.onSpeakersChanged = (r) => this.emit(P.SpeakersChanged, r), this.client.onStreamStateUpdate = (r) => this.emit(P.StreamStateChanged, r), this.client.onRequestResponse = (r) => this.emit(P.SignalRequestResponse, r), this.client.onParticipantUpdate = (r) => this.emit(P.ParticipantUpdate, r), this.client.onJoined = (r) => this.emit(P.Joined, r);
    const n = () => {
      for (const r of Array.from(this.pendingNegotiationAborts))
        r();
    };
    this.on(P.Closing, n), this.on(P.Restarting, n);
  }
  /** @internal */
  get logContext() {
    var e, t, n, r, s, a;
    return {
      room: (t = (e = this.latestJoinResponse) === null || e === void 0 ? void 0 : e.room) === null || t === void 0 ? void 0 : t.name,
      roomID: (r = (n = this.latestJoinResponse) === null || n === void 0 ? void 0 : n.room) === null || r === void 0 ? void 0 : r.sid,
      participant: (a = (s = this.latestJoinResponse) === null || s === void 0 ? void 0 : s.participant) === null || a === void 0 ? void 0 : a.identity,
      participantID: this.participantSid
    };
  }
  join(e, t, n, r) {
    return p(this, arguments, void 0, function(s, a, o, c) {
      var d = this;
      let l = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : !1;
      return (function* () {
        var u, h, f, g;
        d._isNewlyCreated = !1, d.url = s, d.token = a, d.signalOpts = o, d.maxJoinAttempts = o.maxRetries;
        try {
          d.joinAttempts += 1, d.joinStartedAt = performance.now(), d.setupSignalClientCallbacks();
          const m = !l && mf();
          let y;
          if (m) {
            d.pcManager || (yield d.configure(), d.applyInitialPublisherLayout());
            const R = yield (u = d.pcManager) === null || u === void 0 ? void 0 : u.publisher.createInitialOffer();
            R && (y = Dt(R.offer, R.offerId));
          }
          if (c != null && c.aborted)
            throw L.cancelled("Connection aborted");
          if (!l && d.shouldFailOnV1Path)
            throw d.shouldFailOnV1Path = !1, L.serviceNotFound("Simulated v1 path failure", "v0-rtc");
          const k = yield d.client.join(s, a, o, c, l, y);
          if (c != null && c.aborted)
            throw d.log.info("join cancelled after the signal join response"), L.cancelled("Connection aborted");
          if (d._isClosed = !1, d.latestJoinResponse = k, d.participantSid = (h = k.participant) === null || h === void 0 ? void 0 : h.sid, d.subscriberPrimary = k.subscriberPrimary, m)
            (f = d.pcManager) === null || f === void 0 || f.updateConfiguration(d.makeRTCConfiguration(k));
          else {
            if (!d.pcManager) {
              if (yield d.configure(k, !l), c != null && c.aborted)
                throw d.log.info("join cancelled after configuring peer connections"), L.cancelled("Connection aborted");
              l || d.applyInitialPublisherLayout();
            }
            (!d.subscriberPrimary || k.fastPublish) && d.negotiate().catch((R) => {
              d.log.error(R);
            });
          }
          d.joinStartedAt !== void 0 && ((g = d.pcManager) === null || g === void 0 || g.publisher.setConnectionStartedAt(d.joinStartedAt)), d.registerOnLineListener(), d.clientConfiguration = k.clientConfiguration, d.emit(P.SignalConnected, k);
          let S = k.serverInfo;
          return S || (S = {
            version: k.serverVersion,
            region: k.serverRegion
          }), d.log.info("connected to Livekit Server ".concat(Object.entries(S).map((R) => {
            let b = x(R, 2), T = b[0], C = b[1];
            return "".concat(T, ": ").concat(C);
          }).join(", "))), {
            joinResponse: k,
            serverInfo: S
          };
        } catch (m) {
          if (m instanceof L) {
            if (m.reason === J.ServerUnreachable) {
              if (d.log.warn("Couldn't connect to server, attempt ".concat(d.joinAttempts, " of ").concat(d.maxJoinAttempts)), d.joinAttempts < d.maxJoinAttempts)
                return d.join(s, a, o, c, l);
            } else if (m.reason === J.ServiceNotFound)
              return d.log.warn("Initial connection failed: ".concat(m.message, " – Retrying")), d.pcManager && (d.pcManager.onStateChange = void 0, yield d.cleanupPeerConnections()), d.join(s, a, o, c, !0);
          }
          throw m;
        }
      })();
    });
  }
  /**
   * @param reason why the session is ending, recorded by the signal lifecycle. Worth passing
   * wherever the caller knows more than "someone called close" — the server's leave reason, or
   * having given up on reconnecting.
   */
  close(e) {
    return p(this, void 0, void 0, function* () {
      var t;
      (t = this.reconnectAbortController) === null || t === void 0 || t.abort(), this.reconnectAbortController = void 0;
      const n = yield this.closingLock.lock();
      if (this.isClosed) {
        n();
        return;
      }
      try {
        this._isClosed = !0, this.joinAttempts = 0, this.joinStartedAt = void 0, this.emit(P.Closing), this.removeAllListeners(), this.deregisterOnLineListener(), this.clearPendingReconnect(), this.clearLostQualityTimeout(), this.cleanupLossyDataStats(), yield this.cleanupPeerConnections(), yield this.cleanupClient(e);
      } finally {
        n();
      }
    });
  }
  cleanupPeerConnections() {
    return p(this, void 0, void 0, function* () {
      var e;
      this.dataChannels.teardown(), yield (e = this.pcManager) === null || e === void 0 ? void 0 : e.close(), this.pcManager = void 0, this.transportConnectingSince = void 0, this.reliableReceivedState.clear();
    });
  }
  cleanupLossyDataStats() {
    this.lossyChannel.stopThresholdTuning();
  }
  cleanupClient(e) {
    return p(this, void 0, void 0, function* () {
      yield this.client.close(!0, e), this.client.resetCallbacks();
      for (const t of Object.keys(this.pendingTrackResolvers))
        this.pendingTrackResolvers[t].reject();
      this.pendingTrackResolvers = {};
    });
  }
  addTrack(e) {
    if (this.pendingTrackResolvers[e.cid])
      throw new dt("a track with the same ID has already been published");
    return new Promise((t, n) => {
      const r = Q.setTimeout(() => {
        delete this.pendingTrackResolvers[e.cid], n(L.timeout("publication of local track timed out, no response from server"));
      }, 1e4);
      this.pendingTrackResolvers[e.cid] = {
        resolve: (s) => {
          Q.clearTimeout(r), t(s);
        },
        reject: () => {
          Q.clearTimeout(r), n(new Error("Cancelled publication by calling unpublish"));
        }
      }, this.client.sendAddTrack(e);
    });
  }
  /**
   * Removes sender from PeerConnection, returning true if it was removed successfully
   * and a negotiation is necessary
   * @param sender
   * @returns
   */
  removeTrack(e) {
    if (e.track && this.pendingTrackResolvers[e.track.id]) {
      const t = this.pendingTrackResolvers[e.track.id].reject;
      t && t(), delete this.pendingTrackResolvers[e.track.id];
    }
    try {
      return this.pcManager.removeTrack(e), !0;
    } catch (t) {
      this.log.warn("failed to remove track", {
        error: t
      });
    }
    return !1;
  }
  updateMuteStatus(e, t) {
    this.client.sendMuteTrack(e, t);
  }
  get dataSubscriberReadyState() {
    var e;
    return (e = this.dataChannelForKind(W.RELIABLE, !0)) === null || e === void 0 ? void 0 : e.readyState;
  }
  getConnectedServerAddress() {
    return p(this, void 0, void 0, function* () {
      var e;
      return (e = this.pcManager) === null || e === void 0 ? void 0 : e.getConnectedAddress();
    });
  }
  /* @internal */
  setRegionStrategy(e) {
    this.regionStrategy = e;
  }
  configure(e, t) {
    return p(this, void 0, void 0, function* () {
      var n;
      if (!(this.pcManager && this.pcManager.currentState !== X.NEW)) {
        if (e) {
          this.participantSid = (n = e.participant) === null || n === void 0 ? void 0 : n.sid;
          const r = this.makeRTCConfiguration(e);
          this.pcManager = new Za(t ? "publisher-only" : e.subscriberPrimary ? "subscriber-primary" : "publisher-primary", this.loggerOptions, r);
        } else {
          const r = this.makeRTCConfiguration();
          this.pcManager = new Za("publisher-only", this.loggerOptions, r);
        }
        this.emit(P.TransportsCreated, this.pcManager.publisher, this.pcManager.subscriber), this.pcManager.onIceCandidate = (r, s) => {
          this.client.sendIceCandidate(r, s);
        }, this.pcManager.onPublisherOffer = (r, s) => {
          this.client.sendOffer(r, s);
        }, this.pcManager.onDataChannel = this.handleDataChannel, this.pcManager.onStateChange = (r, s, a) => p(this, void 0, void 0, function* () {
          var o;
          if (this.log.debug("primary PC state changed ".concat(r)), r === X.CONNECTING ? this.transportConnectingSince = Date.now() : this.transportConnectingSince = void 0, ["closed", "disconnected", "failed"].includes(s) && (this.publisherConnectionPromise = void 0), r === X.CONNECTED) {
            if (this.joinStartedAt !== void 0) {
              const u = Math.round(performance.now() - this.joinStartedAt);
              this.joinStartedAt = void 0, this.log.info("connection setup took ".concat(u, " ms")), (o = this.pcManager) === null || o === void 0 || o.publisher.setConnectionSetupTime(u);
            }
            const l = this.pcState === Ae.New;
            this.pcState = Ae.Connected, l && this.emit(P.Connected, this.latestJoinResponse);
          } else r === X.FAILED && (this.pcState === Ae.Connected || this.pcState === Ae.Reconnecting) && (this.pcState = Ae.Disconnected, this.handleDisconnect("peerconnection failed", a === "failed" ? rt.RR_SUBSCRIBER_FAILED : rt.RR_PUBLISHER_FAILED));
          const c = this.client.isDisconnected || this.client.currentState === Ce.RECONNECTING, d = [X.FAILED, X.CLOSING, X.CLOSED].includes(r);
          c && d && !this._isClosed && this.emit(P.Offline);
        }), this.pcManager.onTrack = (r) => {
          r.streams.length !== 0 && this.emit(P.MediaTrackAdded, r.track, r.streams[0], r.receiver);
        };
      }
    });
  }
  setupSignalClientCallbacks() {
    this.client.onAnswer = (e, t, n) => p(this, void 0, void 0, function* () {
      this.pcManager && (this.log.debug("received server answer", {
        RTCSdpType: e.type,
        sdp: e.sdp,
        midToTrackId: n
      }), this.pcManager.mode === "publisher-only" && (this.midToTrackId = n), yield this.pcManager.setPublisherAnswer(e, t), this.emit(P.RequestSubscribedCodecRefresh));
    }), this.client.onTrickle = (e, t) => {
      this.pcManager && (this.log.debug("got ICE candidate from peer", {
        candidate: e,
        target: t
      }), this.pcManager.addIceCandidate(e, t));
    }, this.client.onOffer = (e, t, n) => p(this, void 0, void 0, function* () {
      if (this.latestRemoteOfferId = t, !this.pcManager)
        return;
      this.midToTrackId = n;
      const r = yield this.pcManager.createSubscriberAnswerFromOffer(e, t);
      r && this.client.sendAnswer(r, t);
    }), this.client.onLocalTrackPublished = (e) => {
      var t;
      if (this.log.debug("received trackPublishedResponse", {
        cid: e.cid,
        track: (t = e.track) === null || t === void 0 ? void 0 : t.sid
      }), !this.pendingTrackResolvers[e.cid]) {
        this.log.error("missing track resolver for ".concat(e.cid), {
          cid: e.cid
        });
        return;
      }
      const n = this.pendingTrackResolvers[e.cid].resolve;
      delete this.pendingTrackResolvers[e.cid], n(e.track);
    }, this.client.onLocalTrackUnpublished = (e) => {
      this.emit(P.LocalTrackUnpublished, e);
    }, this.client.onLocalTrackSubscribed = (e) => {
      this.emit(P.LocalTrackSubscribed, e);
    }, this.client.onTokenRefresh = (e) => {
      this.token = e, this.emit(P.TokenRefreshed, e);
    }, this.client.onRemoteMuteChanged = (e, t) => {
      this.emit(P.RemoteMute, e, t);
    }, this.client.onSubscribedQualityUpdate = (e) => {
      this.emit(P.SubscribedQualityUpdate, e);
    }, this.client.onRoomMoved = (e) => {
      var t;
      this.participantSid = (t = e.participant) === null || t === void 0 ? void 0 : t.sid, this.latestJoinResponse && (this.latestJoinResponse.room = e.room), this.emit(P.RoomMoved, e);
    }, this.client.onMediaSectionsRequirement = (e) => {
      this.addMediaSections(e.numAudios, e.numVideos), this.negotiate().catch((t) => {
        this.log.error(t);
      });
    }, this.client.onPublishDataTrackResponse = (e) => {
      this.emit(P.PublishDataTrackResponse, e);
    }, this.client.onUnPublishDataTrackResponse = (e) => {
      this.emit(P.UnPublishDataTrackResponse, e);
    }, this.client.onDataTrackSubscriberHandles = (e) => {
      this.emit(P.DataTrackSubscriberHandles, e);
    }, this.client.onClose = () => {
      this.handleDisconnect("signal", rt.RR_SIGNAL_DISCONNECTED);
    }, this.client.onLeave = (e) => {
      var t;
      switch (this.log.info("client leave request received (action=".concat(e == null ? void 0 : e.action, ")"), {
        reason: e == null ? void 0 : e.reason
      }), e.regions && (this.log.debug("updating regions"), this.emit(P.ServerRegionsReported, e.regions)), e.action) {
        case Yt.DISCONNECT:
          this.emit(P.Disconnected, e == null ? void 0 : e.reason), this.close("server leave: ".concat((t = De[e.reason]) !== null && t !== void 0 ? t : e.reason));
          break;
        case Yt.RECONNECT:
          this.fullReconnectOnNext = !0, this.handleDisconnect(kr);
          break;
        case Yt.RESUME:
          this.handleDisconnect(kr);
      }
    };
  }
  makeRTCConfiguration(e) {
    var t;
    const n = Object.assign({}, this.rtcConfig);
    if ((((t = this.signalOpts) === null || t === void 0 ? void 0 : t.e2eeEnabled) || this.frameMetadataWorker && !jn()) && Ns() && (this.log.debug("E2EE - setting up transports with insertable streams"), n.encodedInsertableStreams = !0), n.sdpSemantics = "unified-plan", n.continualGatheringPolicy = "gather_continually", !e)
      return n;
    if (e.iceServers && !n.iceServers) {
      const s = [];
      e.iceServers.forEach((a) => {
        const o = {
          urls: a.urls
        };
        a.username && (o.username = a.username), a.credential && (o.credential = a.credential), s.push(o);
      }), n.iceServers = s;
    }
    return e.clientConfiguration && e.clientConfiguration.forceRelay === Ln.ENABLED && (n.iceTransportPolicy = "relay"), n;
  }
  /**
   * Populate the publisher PC so its first offer carries the data channels + recvonly media
   * sections. Required for every V1 connection: Firefox only binds receive decoders for media
   * present in that first offer, and the offer-with-join path needs the sections to
   * build a meaningful initial offer. Must be called on a configured pcManager.
   */
  applyInitialPublisherLayout() {
    this.createDataChannels(), Ue() || this.addMediaSections(im, rm);
  }
  addMediaSections(e, t) {
    var n, r, s;
    const a = {
      direction: "recvonly"
    };
    for (let c = 0; c < e; c++)
      (n = this.pcManager) === null || n === void 0 || n.addPublisherTransceiverOfKind("audio", a);
    const o = ((r = this.pcManager) === null || r === void 0 ? void 0 : r.mode) === "publisher-only";
    for (let c = 0; c < t; c++) {
      const d = (s = this.pcManager) === null || s === void 0 ? void 0 : s.addPublisherTransceiverOfKind("video", a);
      if (o && d) {
        const l = Hh(d);
        this.log.debug("dependency descriptor negotiated for received video", {
          negotiated: l
        });
      }
    }
  }
  createDataChannels() {
    this.pcManager && (this.dataChannels.hasPublisherChannels && (this.publisherConnectionPromise = void 0), this.dataChannels.createPublisherChannels(this.pcManager));
  }
  /** Normalizes an incoming data-channel message into bytes, or logs and returns undefined. */
  decodeDataMessage(e) {
    return p(this, void 0, void 0, function* () {
      if (e.data instanceof ArrayBuffer)
        return new Uint8Array(e.data);
      if (e.data instanceof Blob)
        return new Uint8Array(yield e.data.arrayBuffer());
      this.log.error("unsupported data type", {
        data: e.data
      });
    });
  }
  createSender(e, t, n) {
    return p(this, void 0, void 0, function* () {
      let r;
      if ($r())
        r = yield this.createTransceiverRTCRtpSender(e, t, n);
      else if (Xr())
        this.log.warn("using add-track fallback"), r = yield this.createRTCRtpSender(e.mediaStreamTrack);
      else
        throw new $("Required webRTC APIs not supported on this device");
      return this.setupFrameMetadataSender(r, t), r;
    });
  }
  createSimulcastSender(e, t, n, r) {
    return p(this, void 0, void 0, function* () {
      let s;
      if ($r())
        s = yield this.createSimulcastTransceiverSender(e, t, n, r);
      else if (Xr())
        this.log.debug("using add-track fallback"), s = yield this.createRTCRtpSender(e.mediaStreamTrack);
      else
        throw new $("Cannot stream on this device");
      return s && this.setupFrameMetadataSender(s, n), s;
    });
  }
  get frameMetadataWorker() {
    var e, t;
    return (t = (e = this.options.frameMetadata) !== null && e !== void 0 ? e : this.options.packetTrailer) === null || t === void 0 ? void 0 : t.worker;
  }
  setupFrameMetadataSender(e) {
    let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    var n, r, s;
    const a = this.frameMetadataWorker;
    if (!a || !((n = this.signalOpts) === null || n === void 0) && n.e2eeEnabled)
      return;
    const o = (r = t.frameMetadata) !== null && r !== void 0 ? r : t.packetTrailer, c = Si(o);
    if (jn()) {
      c && (e.transform = new RTCRtpScriptTransform(a, {
        kind: "encode",
        packetTrailer: o
      }));
      return;
    }
    if (!Vn((s = this.options.frameMetadata) !== null && s !== void 0 ? s : this.options.packetTrailer) || !("createEncodedStreams" in e)) {
      c && this.log.warn("frame metadata transform not supported; skipping write", this.logContext);
      return;
    }
    const d = e.createEncodedStreams(), l = d.readable, u = d.writable;
    c ? a.postMessage({
      kind: "encode",
      data: {
        readableStream: l,
        writableStream: u,
        packetTrailer: o
      }
    }, [l, u]) : l.pipeTo(u);
  }
  createTransceiverRTCRtpSender(e, t, n) {
    return p(this, void 0, void 0, function* () {
      if (!this.pcManager)
        throw new $("publisher is closed");
      const r = [];
      e.mediaStream && r.push(e.mediaStream), ft(e) && (e.codec = t.videoCodec);
      const s = {
        direction: "sendonly",
        streams: r
      };
      return n && (s.sendEncodings = n), (yield this.pcManager.addPublisherTransceiver(e.mediaStreamTrack, s)).sender;
    });
  }
  createSimulcastTransceiverSender(e, t, n, r) {
    return p(this, void 0, void 0, function* () {
      if (!this.pcManager)
        throw new $("publisher is closed");
      const s = {
        direction: "sendonly"
      };
      r && (s.sendEncodings = r);
      const a = yield this.pcManager.addPublisherTransceiver(t.mediaStreamTrack, s);
      if (n.videoCodec)
        return yield e.setSimulcastTrackSender(n.videoCodec, a.sender), a.sender;
    });
  }
  createRTCRtpSender(e) {
    return p(this, void 0, void 0, function* () {
      if (!this.pcManager)
        throw new $("publisher is closed");
      return this.pcManager.addPublisherTrack(e);
    });
  }
  /**
   * A sustained local `LOST` while connected and publishing means the server isn't receiving
   * our media, so force a full reconnect; any non-`LOST` value cancels a pending trigger.
   */
  handleLocalConnectionQuality(e) {
    if (!this.participantSid)
      return;
    const t = e.updates.find((n) => n.participantSid === this.participantSid);
    t && (t.quality === Gt.LOST ? this.scheduleLostQualityReconnect() : this.clearLostQualityTimeout());
  }
  scheduleLostQualityReconnect() {
    this.lostQualityTimeout || (this.lostQualityTimeout = Q.setTimeout(() => {
      this.lostQualityTimeout = void 0, !(this._isClosed || this.pcState !== Ae.Connected || this.attemptingReconnect) && this.hasActivePublisherSenders() && (this.log.warn("local connection quality lost while publishing, triggering full reconnect", this.logContext), this.fullReconnectOnNext = !0, this.handleDisconnect("connection quality lost", rt.RR_PUBLISHER_FAILED));
    }, tm));
  }
  clearLostQualityTimeout() {
    this.lostQualityTimeout && (Q.clearTimeout(this.lostQualityTimeout), this.lostQualityTimeout = void 0);
  }
  /** Whether the publisher currently has any sender with a live track. */
  hasActivePublisherSenders() {
    var e, t;
    return (t = (e = this.pcManager) === null || e === void 0 ? void 0 : e.publisher.getSenders().some((n) => !!n.track && n.track.readyState === "live")) !== null && t !== void 0 ? t : !1;
  }
  /**
   * Forces a full reconnect while keeping the engine (and its saved credentials) alive. Used by
   * Room's connection-reconcile safety net when the transport silently died but we looked connected.
   * @internal
   */
  reconnect() {
    let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : rt.RR_UNKNOWN;
    this.fullReconnectOnNext = !0, this.handleDisconnect("reconcile", e);
  }
  attemptReconnect(e) {
    return p(this, void 0, void 0, function* () {
      var t, n, r;
      if (this._isClosed)
        return;
      if (this.attemptingReconnect) {
        this.log.warn("already attempting reconnect, returning early");
        return;
      }
      this.clearLostQualityTimeout(), (((t = this.clientConfiguration) === null || t === void 0 ? void 0 : t.resumeConnection) === Ln.DISABLED || // signaling state could change to closed due to hardware sleep
      // those connections cannot be resumed
      ((r = (n = this.pcManager) === null || n === void 0 ? void 0 : n.currentState) !== null && r !== void 0 ? r : X.NEW) === X.NEW) && (this.fullReconnectOnNext = !0);
      const s = this.fullReconnectOnNext;
      this.fullReconnectOnNext = !1;
      let a = !1;
      const o = new AbortController();
      this.reconnectAbortController = o;
      try {
        if (this.attemptingReconnect = !0, s ? yield this.restartConnection(o.signal) : yield this.resumeConnection(e), o.signal.aborted) {
          this.log.info("reconnect attempt cancelled, not marking it as succeeded");
          return;
        }
        this.clearPendingReconnect(), a = !0;
      } catch (c) {
        if (o.signal.aborted) {
          this.log.info("reconnect attempt cancelled, not retrying", {
            error: c
          });
          return;
        }
        this.reconnectAttempts += 1;
        let d = !0;
        c instanceof $ ? (this.log.debug("received unrecoverable error", {
          error: c
        }), d = !1) : (s || !(c instanceof Ht)) && (this.fullReconnectOnNext = !0), d ? this.handleDisconnect("reconnect", rt.RR_UNKNOWN) : (this.log.info("could not recover connection after ".concat(this.reconnectAttempts, " attempts, ").concat(Date.now() - this.reconnectStart, "ms. giving up")), this.emit(P.Disconnected), yield this.close("gave up reconnecting after ".concat(this.reconnectAttempts, " attempts, ").concat(Date.now() - this.reconnectStart, "ms")));
      } finally {
        this.reconnectAbortController === o && (this.reconnectAbortController = void 0), this.attemptingReconnect = !1, a && this.fullReconnectOnNext && !this._isClosed && (this.log.debug("full reconnect requested during in-progress attempt, dispatching"), this.handleDisconnect("reconnect"));
      }
    });
  }
  getNextRetryDelay(e) {
    try {
      return this.reconnectPolicy.nextRetryDelayInMs(e);
    } catch (t) {
      this.log.warn("encountered error in reconnect policy", {
        error: t
      });
    }
    return null;
  }
  restartConnection(e, t) {
    return p(this, void 0, void 0, function* () {
      var n, r, s;
      try {
        if (e.aborted) {
          this.log.info("full reconnect cancelled before starting", {
            regionUrl: t
          });
          return;
        }
        if (!this.url || !this.token)
          throw new $("could not reconnect, url or token not saved");
        if (this.log.info("reconnecting, attempt: ".concat(this.reconnectAttempts)), this.emit(P.Restarting), this.client.isDisconnected || (yield this.client.sendLeave()), yield this.cleanupPeerConnections(), yield this.cleanupClient(), e.aborted) {
          this.log.info("full reconnect cancelled after cleaning up the previous session", {
            regionUrl: t
          });
          return;
        }
        let a;
        try {
          if (!this.signalOpts)
            throw this.log.warn("attempted connection restart, without signal options present"), new Ht();
          a = (yield this.join(t ?? this.url, this.token, this.signalOpts, e, !this.options.singlePeerConnection)).joinResponse;
        } catch (o) {
          throw o instanceof L && o.reason === J.NotAllowed ? new $("could not reconnect, token might be expired") : new Ht();
        }
        if (e.aborted) {
          this.log.info("full reconnect cancelled after the signal join response", {
            regionUrl: t
          });
          return;
        }
        if (this.shouldFailNext)
          throw this.shouldFailNext = !1, new Error("simulated failure");
        if (this.client.setReconnected(), this.emit(P.SignalRestarted, a), yield this.waitForPCReconnected(), e.aborted) {
          this.log.info("full reconnect cancelled after peer connections reconnected", {
            regionUrl: t
          });
          return;
        }
        if (this.client.currentState !== Ce.CONNECTED)
          throw new Ht("Signal connection got severed during reconnect");
        (n = this.regionStrategy) === null || n === void 0 || n.resetAttempts(), this.emit(P.Restarted);
      } catch (a) {
        if (e.aborted) {
          this.log.info("full reconnect cancelled after a failed attempt", {
            regionUrl: t
          });
          return;
        }
        const o = yield (r = this.regionStrategy) === null || r === void 0 ? void 0 : r.getNextUrl(e);
        if (e.aborted) {
          this.log.info("full reconnect cancelled during region selection", {
            regionUrl: t
          });
          return;
        }
        if (o) {
          yield this.restartConnection(e, o);
          return;
        } else
          throw (s = this.regionStrategy) === null || s === void 0 || s.resetAttempts(), a;
      }
    });
  }
  resumeConnection(e) {
    return p(this, void 0, void 0, function* () {
      if (!this.url || !this.token)
        throw new $("could not reconnect, url or token not saved");
      if (!this.pcManager)
        throw new $("publisher and subscriber connections unset");
      this.log.info("resuming signal connection, attempt ".concat(this.reconnectAttempts)), this.emit(P.Resuming);
      let t;
      try {
        this.setupSignalClientCallbacks(), t = yield this.client.reconnect(this.url, this.token, this.participantSid, e);
      } catch (r) {
        let s = "";
        throw r instanceof Error && (s = r.message, this.log.error(r.message, {
          error: r
        })), r instanceof L && r.reason === J.NotAllowed ? new $("could not reconnect, token might be expired") : r instanceof L && r.reason === J.LeaveRequest ? r : new Ht(s);
      }
      if (this.emit(P.SignalResumed), t) {
        const r = this.makeRTCConfiguration(t);
        this.pcManager.updateConfiguration(r), this.latestJoinResponse && (this.latestJoinResponse.serverInfo = t.serverInfo);
      } else
        this.log.warn("Did not receive reconnect response");
      if (this.shouldFailNext)
        throw this.shouldFailNext = !1, new Error("simulated failure");
      if (yield this.pcManager.triggerIceRestart(), yield this.waitForPCReconnected(), this.client.currentState !== Ce.CONNECTED)
        throw new Ht("Signal connection got severed during reconnect");
      this.client.setReconnected();
      const n = this.dataChannelForKind(W.RELIABLE);
      (n == null ? void 0 : n.readyState) === "open" && n.id === null && this.createDataChannels(), t != null && t.lastMessageSeq && this.resendReliableMessagesForResume(t.lastMessageSeq).catch((r) => {
        this.log.warn("failed to resend reliable messages after resume", Object.assign(Object.assign({}, this.logContext), {
          error: r
        }));
      }), this.emit(P.Resumed);
    });
  }
  waitForPCInitialConnection(e, t) {
    return p(this, void 0, void 0, function* () {
      if (!this.pcManager)
        throw new $("PC manager is closed");
      yield this.pcManager.ensurePCTransportConnection(t, e);
    });
  }
  waitForPCReconnected() {
    return p(this, void 0, void 0, function* () {
      this.pcState = Ae.Reconnecting, this.log.debug("waiting for peer connection to reconnect");
      try {
        if (yield be(em), !this.pcManager)
          throw new $("PC manager is closed");
        yield this.pcManager.ensurePCTransportConnection(void 0, this.peerConnectionTimeout), this.pcState = Ae.Connected;
      } catch (e) {
        throw this.pcState = Ae.Disconnected, L.internal("could not establish PC connection, ".concat(e.message));
      }
    });
  }
  /** @internal */
  publishRpcAck(e, t) {
    return p(this, void 0, void 0, function* () {
      const n = new we({
        destinationIdentities: [e],
        kind: Tt.RELIABLE,
        value: {
          case: "rpcAck",
          value: new Li({
            requestId: t
          })
        }
      });
      yield this.sendDataPacket(n, W.RELIABLE);
    });
  }
  /* @internal */
  sendDataPacket(e, t) {
    return p(this, void 0, void 0, function* () {
      var n, r;
      if (yield this.ensurePublisherConnected(t), this.e2eeManager && this.e2eeManager.isDataChannelEncryptionEnabled) {
        const o = _f(e);
        if (o) {
          const c = yield this.e2eeManager.encryptData(o.toBinary());
          e.value = {
            case: "encryptedPacket",
            value: new Zo({
              encryptedValue: c.payload,
              iv: c.iv,
              keyIndex: c.keyIndex
            })
          };
        }
      }
      t === W.RELIABLE && (e.sequence = this.reliableChannel.nextSequence());
      const s = e.toBinary(), a = Math.min((r = (n = this.pcManager) === null || n === void 0 ? void 0 : n.getMaxPublisherMessageSize()) !== null && r !== void 0 ? r : lo, lo);
      if (typeof a < "u" && a !== 0 && s.byteLength > a)
        throw new Eh("cannot publish data packet larger than ".concat(a, " bytes (got ").concat(s.byteLength, ")"));
      t === W.RELIABLE ? yield this.reliableChannel.send(s, e.sequence) : yield this.lossyChannel.send(s);
    });
  }
  /**
   * Sends pre-serialized bytes on the data-track channel. This is the one send path that doesn't
   * go through {@link sendDataPacket} — Room's `packetAvailable` handler calls it directly with
   * bytes the data-track pipeline already serialized.
   *
   * @internal
   */
  sendDataTrackFrame(e) {
    return p(this, void 0, void 0, function* () {
      yield this.ensurePublisherConnected(W.DATA_TRACK_LOSSY), yield this.dataTrackChannel.send(e);
    });
  }
  resendReliableMessagesForResume(e) {
    return p(this, void 0, void 0, function* () {
      yield this.ensurePublisherConnected(W.RELIABLE), yield this.reliableChannel.replay(e);
    });
  }
  /** The flow-control gate for `kind` — see {@link FlowControlledDataChannel}. */
  flowControlFor(e) {
    return this.dataChannels.channelFor(e);
  }
  /**
   * Resolves once the caller may send on the `kind` channel — see
   * {@link FlowControlledDataChannel.waitForHeadroomWithLock}.
   */
  waitForBufferHeadroom(e) {
    return p(this, void 0, void 0, function* () {
      const t = this.dataChannelForKind(e);
      if (!t)
        throw new $("DataChannel not found, kind: ".concat(e));
      return this.flowControlFor(e).waitForHeadroomWithLock(t);
    });
  }
  /**
   * @internal
   */
  ensureDataTransportConnected(e) {
    return p(this, arguments, void 0, function(t) {
      var n = this;
      let r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : this.subscriberPrimary;
      return (function* () {
        var s;
        if (!n.pcManager)
          throw new $("PC manager is closed");
        const a = r ? n.pcManager.subscriber : n.pcManager.publisher, o = r ? "Subscriber" : "Publisher";
        if (!a)
          throw L.internal("".concat(o, " connection not set"));
        let c = !1;
        !r && !n.dataChannelForKind(t, r) && (n.createDataChannels(), c = !0), !c && !r && !n.pcManager.publisher.isICEConnected && n.pcManager.publisher.getICEConnectionState() !== "checking" && (c = !0), c && n.negotiate().catch((u) => {
          n.log.error(u);
        });
        const d = n.dataChannelForKind(t, r);
        if ((d == null ? void 0 : d.readyState) === "open")
          return;
        const l = (/* @__PURE__ */ new Date()).getTime() + n.peerConnectionTimeout;
        for (; (/* @__PURE__ */ new Date()).getTime() < l; ) {
          if (a.isICEConnected && ((s = n.dataChannelForKind(t, r)) === null || s === void 0 ? void 0 : s.readyState) === "open")
            return;
          yield be(50);
        }
        throw L.internal("could not establish ".concat(o, " connection, state: ").concat(a.getICEConnectionState()));
      })();
    });
  }
  ensurePublisherConnected(e) {
    return p(this, void 0, void 0, function* () {
      this.publisherConnectionPromise || (this.publisherConnectionPromise = this.ensureDataTransportConnected(e, !1)), yield this.publisherConnectionPromise;
    });
  }
  /* @internal */
  verifyTransport() {
    if (!this.pcManager)
      return !1;
    const e = this.pcManager.currentState;
    return ![X.CONNECTING, X.CONNECTED].includes(e) || !this.client.ws || this.client.ws.readyState === WebSocket.CLOSED ? !1 : e === X.CONNECTING && this.transportConnectingSince !== void 0 && Date.now() - this.transportConnectingSince > this.peerConnectionTimeout ? (this.log.warn("transport stuck in connecting state", this.logContext), !1) : !0;
  }
  /** @internal */
  negotiate() {
    return p(this, void 0, void 0, function* () {
      return new Ee((e, t) => p(this, void 0, void 0, function* () {
        if (!this.pcManager) {
          t(new St("PC manager is closed"));
          return;
        }
        this.pcManager.requirePublisher(), this.pcManager.publisher.getTransceivers().length == 0 && !this.dataChannels.hasPublisherChannels && this.createDataChannels();
        const n = new AbortController(), r = () => {
          n.abort(), this.log.debug("engine disconnected while negotiation was ongoing"), e();
        };
        this.isClosed && t(new St("cannot negotiate on closed engine")), this.pendingNegotiationAborts.add(r), this.pcManager.publisher.off(bt.RTPVideoPayloadTypes, this.onRtpMapAvailable), this.pcManager.publisher.once(bt.RTPVideoPayloadTypes, this.onRtpMapAvailable);
        try {
          yield this.pcManager.negotiate(n), e();
        } catch (s) {
          if (n.signal.aborted) {
            e();
            return;
          }
          s instanceof St && (this.fullReconnectOnNext = !0), this.handleDisconnect("negotiation", rt.RR_UNKNOWN), s instanceof Error ? t(s) : t(new Error(String(s)));
        } finally {
          this.pendingNegotiationAborts.delete(r);
        }
      }));
    });
  }
  dataChannelForKind(e, t) {
    return this.dataChannels.getHandle(e, t);
  }
  /** @internal */
  sendSyncState(e, t, n) {
    var r, s, a, o;
    if (!this.pcManager) {
      this.log.warn("sync state cannot be sent without peer connection setup");
      return;
    }
    const c = this.pcManager.publisher.getLocalDescription(), d = this.pcManager.publisher.getRemoteDescription(), l = (r = this.pcManager.subscriber) === null || r === void 0 ? void 0 : r.getRemoteDescription(), u = (s = this.pcManager.subscriber) === null || s === void 0 ? void 0 : s.getLocalDescription(), h = (o = (a = this.signalOpts) === null || a === void 0 ? void 0 : a.autoSubscribe) !== null && o !== void 0 ? o : !0, f = new Array(), g = new Array();
    e.forEach((m) => {
      m.isDesired !== h && f.push(m.trackSid), m.isEnabled || g.push(m.trackSid);
    }), this.client.sendSyncState(new Is({
      answer: this.pcManager.mode === "publisher-only" ? d ? Dt({
        sdp: d.sdp,
        type: d.type
      }) : void 0 : u ? Dt({
        sdp: u.sdp,
        type: u.type
      }) : void 0,
      offer: this.pcManager.mode === "publisher-only" ? c ? Dt({
        sdp: c.sdp,
        type: c.type
      }) : void 0 : l ? Dt({
        sdp: l.sdp,
        type: l.type
      }) : void 0,
      subscription: new Fi({
        trackSids: f,
        subscribe: !h,
        participantTracks: []
      }),
      publishTracks: Lh(t),
      dataChannels: this.dataChannelsInfo(),
      trackSidsDisabled: g,
      datachannelReceiveStates: this.reliableReceivedState.map((m, y) => new kc({
        publisherSid: y,
        lastSeq: m
      })),
      publishDataTracks: n.map((m) => new Ss({
        info: Ci.toProtobuf(m)
      }))
    }));
  }
  /* @internal */
  failNext() {
    this.shouldFailNext = !0;
  }
  /* @internal */
  failNextV1Path() {
    this.shouldFailOnV1Path = !0;
  }
  dataChannelsInfo() {
    const e = [], t = (n, r) => {
      (n == null ? void 0 : n.id) !== void 0 && n.id !== null && e.push(new Tc({
        label: n.label,
        id: n.id,
        target: r
      }));
    };
    return t(this.dataChannelForKind(W.LOSSY), He.PUBLISHER), t(this.dataChannelForKind(W.RELIABLE), He.PUBLISHER), t(this.dataChannelForKind(W.LOSSY, !0), He.SUBSCRIBER), t(this.dataChannelForKind(W.RELIABLE, !0), He.SUBSCRIBER), e;
  }
  clearReconnectTimeout() {
    this.reconnectTimeout && Q.clearTimeout(this.reconnectTimeout);
  }
  clearPendingReconnect() {
    this.clearReconnectTimeout(), this.reconnectAttempts = 0;
  }
  registerOnLineListener() {
    _e() && (window.addEventListener("online", this.handleBrowserOnLine), window.addEventListener("offline", this.handleBrowserOffline));
  }
  deregisterOnLineListener() {
    _e() && (window.removeEventListener("online", this.handleBrowserOnLine), window.removeEventListener("offline", this.handleBrowserOffline));
  }
  getTrackIdForReceiver(e) {
    var t;
    const n = (t = this.pcManager) === null || t === void 0 ? void 0 : t.getMidForReceiver(e);
    if (n) {
      const r = Object.entries(this.midToTrackId).find((s) => x(s, 1)[0] === n);
      if (r)
        return r[1];
    }
  }
}
function uo(i, e) {
  const t = i.participantIdentity ? i.participantIdentity : e.participantIdentity;
  i.participantIdentity = t, e.participantIdentity = t;
  const n = i.destinationIdentities.length !== 0 ? i.destinationIdentities : e.destinationIdentities;
  i.destinationIdentities = n, e.destinationIdentities = n;
}
const Xn = me(ne.Region), ds = 5e3, am = 3e4;
class H {
  static fetchRegionSettings(e, t, n) {
    return p(this, void 0, void 0, function* () {
      const r = yield H.fetchLock.lock();
      try {
        const s = yield fetch("".concat(om(e), "/regions"), {
          headers: {
            authorization: "Bearer ".concat(t)
          },
          signal: n
        });
        if (s.ok) {
          const a = ff(s.headers), o = a ? a * 1e3 : ds;
          return {
            regionSettings: yield s.json(),
            updatedAtInMs: Date.now(),
            maxAgeInMs: o
          };
        } else
          throw s.status === 401 ? L.notAllowed("Could not fetch region settings: ".concat(s.statusText), s.status) : L.internal("Could not fetch region settings: ".concat(s.statusText));
      } catch (s) {
        throw s instanceof L ? s : n != null && n.aborted ? L.cancelled("Region fetching was aborted") : L.serverUnreachable("Could not fetch region settings, ".concat(s instanceof Error ? "".concat(s.name, ": ").concat(s.message) : s));
      } finally {
        r();
      }
    });
  }
  static scheduleRefetch(e, t, n) {
    return p(this, void 0, void 0, function* () {
      const r = H.settingsTimeouts.get(e.hostname);
      clearTimeout(r), H.settingsTimeouts.set(e.hostname, setTimeout(() => p(this, void 0, void 0, function* () {
        try {
          const s = yield H.fetchRegionSettings(e, t);
          H.updateCachedRegionSettings(e, t, s);
        } catch (s) {
          if (s instanceof L && s.reason === J.NotAllowed) {
            Xn.debug("token is not valid, cancelling auto region refresh");
            return;
          }
          Xn.debug("auto refetching of region settings failed", {
            error: s
          }), H.scheduleRefetch(e, t, n);
        }
      }), n));
    });
  }
  static updateCachedRegionSettings(e, t, n) {
    H.cache.set(e.hostname, n), H.scheduleRefetch(e, t, n.maxAgeInMs);
  }
  static stopRefetch(e) {
    const t = H.settingsTimeouts.get(e);
    t && (clearTimeout(t), H.settingsTimeouts.delete(e));
  }
  static scheduleCleanup(e) {
    let t = H.connectionTrackers.get(e);
    t && (t.cleanupTimeout && clearTimeout(t.cleanupTimeout), t.cleanupTimeout = setTimeout(() => {
      const n = H.connectionTrackers.get(e);
      n && n.connectionCount === 0 && (Xn.debug("stopping region refetch after disconnect delay", {
        hostname: e
      }), H.stopRefetch(e)), n && (n.cleanupTimeout = void 0);
    }, am));
  }
  static cancelCleanup(e) {
    const t = H.connectionTrackers.get(e);
    t != null && t.cleanupTimeout && (clearTimeout(t.cleanupTimeout), t.cleanupTimeout = void 0);
  }
  notifyConnected() {
    const e = this.serverUrl.hostname;
    let t = H.connectionTrackers.get(e);
    t || (t = {
      connectionCount: 0
    }, H.connectionTrackers.set(e, t)), t.connectionCount++, H.cancelCleanup(e);
  }
  notifyDisconnected() {
    const e = this.serverUrl.hostname, t = H.connectionTrackers.get(e);
    t && (t.connectionCount = Math.max(0, t.connectionCount - 1), t.connectionCount === 0 && H.scheduleCleanup(e));
  }
  constructor(e, t) {
    this.attemptedRegions = [], this.serverUrl = new URL(e), this.token = t;
  }
  updateToken(e) {
    var t;
    this.token = e;
    const n = this.getServerUrl(), r = H.cache.get(n.hostname);
    H.scheduleRefetch(this.serverUrl, this.token, (t = r == null ? void 0 : r.maxAgeInMs) !== null && t !== void 0 ? t : ds);
  }
  isCloud() {
    return hn(this.serverUrl);
  }
  getServerUrl() {
    return this.serverUrl;
  }
  /** @internal */
  fetchRegionSettings(e) {
    return p(this, void 0, void 0, function* () {
      return H.fetchRegionSettings(this.serverUrl, this.token, e);
    });
  }
  getNextBestRegionUrl(e) {
    return p(this, void 0, void 0, function* () {
      if (!this.isCloud())
        throw Error("region availability is only supported for LiveKit Cloud domains");
      let t = H.cache.get(this.serverUrl.hostname);
      (!t || Date.now() - t.updatedAtInMs > t.maxAgeInMs) && (t = yield this.fetchRegionSettings(e), H.updateCachedRegionSettings(this.serverUrl, this.token, t));
      const n = t.regionSettings.regions.filter((r) => !this.attemptedRegions.find((s) => s.url === r.url));
      if (n.length > 0) {
        const r = n[0];
        return this.attemptedRegions.push(r), Xn.info("switching to region: ".concat(r.region), {
          region: r.region
        }), r.url;
      } else
        return null;
    });
  }
  resetAttempts() {
    this.attemptedRegions = [];
  }
  setServerReportedRegions(e) {
    H.updateCachedRegionSettings(this.serverUrl, this.token, e);
  }
}
H.cache = /* @__PURE__ */ new Map();
H.settingsTimeouts = /* @__PURE__ */ new Map();
H.connectionTrackers = /* @__PURE__ */ new Map();
H.fetchLock = new pe();
function om(i) {
  return "".concat(i.protocol.replace("ws", "http"), "//").concat(i.host, "/settings");
}
function Tr() {
  return new CompressionStream("deflate-raw");
}
function Nd() {
  return new DecompressionStream("deflate-raw");
}
function ho(i, e) {
  return p(this, void 0, void 0, function* () {
    const t = new DecompressionStream("deflate-raw"), n = t.writable.getWriter();
    return n.write(i).catch(() => {
    }), n.close().catch(() => {
    }), Ud(t.readable, e);
  });
}
function Ud(i, e) {
  return p(this, void 0, void 0, function* () {
    const t = i.getReader(), n = [];
    let r = 0;
    for (; ; ) {
      const o = yield t.read(), c = o.done, d = o.value;
      if (c)
        break;
      if (n.push(d), r += d.byteLength, typeof e == "number" && r > e)
        throw yield t.cancel(), new ce("Decompressed payload exceeds the maximum payload size of ".concat(e, " bytes"), te.PayloadTooLarge);
    }
    const s = new Uint8Array(r);
    let a = 0;
    for (const o of n)
      s.set(o, a), a += o.byteLength;
    return s;
  });
}
const Ot = 15e3, cm = 5e9;
class Fd {
  get info() {
    return this._info;
  }
  /** @internal */
  validateBytesReceived() {
    let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1;
    if (!(typeof this.totalByteSize != "number" || this.totalByteSize === 0)) {
      if (e && this.bytesReceived < this.totalByteSize)
        throw new ce("Not enough chunk(s) received - expected ".concat(this.totalByteSize, " bytes of data total, only received ").concat(this.bytesReceived, " bytes"), te.Incomplete);
      if (this.bytesReceived > this.totalByteSize)
        throw new ce("Extra chunk(s) received - expected ".concat(this.totalByteSize, " bytes of data total, received ").concat(this.bytesReceived, " bytes"), te.LengthExceeded);
    }
  }
  constructor(e, t, n) {
    this.reader = t, this.totalByteSize = n, this._info = e, this.bytesReceived = 0;
  }
  /**
   * Counts a chunk's bytes against `totalByteSize` and reports progress. Chunk ordering and
   * de-duplication happen upstream in the manager's `ensureOrderedChunks`, so every chunk reaching
   * here is new and in order.
   */
  handleChunkReceived(e) {
    var t;
    this.bytesReceived += e.content.byteLength, this.validateBytesReceived();
    const n = this.totalByteSize ? this.bytesReceived / this.totalByteSize : void 0;
    (t = this.onProgress) === null || t === void 0 || t.call(this, n);
  }
}
class fo extends Fd {
  [Symbol.asyncIterator]() {
    const e = this.reader.getReader();
    e.closed.catch(() => {
    });
    const t = () => {
      e.releaseLock(), this.signal = void 0;
    };
    return {
      next: () => p(this, void 0, void 0, function* () {
        var n;
        try {
          const r = this.signal;
          if (r != null && r.aborted)
            throw r.reason;
          const s = yield new Promise((a, o) => {
            if (r) {
              const c = () => o(r.reason);
              r.addEventListener("abort", c, {
                once: !0
              }), e.read().then(a, o).finally(() => {
                r.removeEventListener("abort", c);
              });
            } else
              e.read().then(a, o);
          });
          return s.done ? (this.validateBytesReceived(!0), typeof this.totalByteSize == "number" && ((n = this.onProgress) === null || n === void 0 || n.call(this, 1)), {
            done: !0,
            value: void 0
          }) : (this.handleChunkReceived(s.value), {
            done: !1,
            value: s.value.content
          });
        } catch (r) {
          throw t(), r;
        }
      }),
      // note: `return` runs only for premature exits, see:
      // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols#errors_during_iteration
      return() {
        return p(this, void 0, void 0, function* () {
          return t(), {
            done: !0,
            value: void 0
          };
        });
      }
    };
  }
  /**
   * Injects an AbortSignal, which if aborted, will terminate the currently active
   * stream iteration operation.
   *
   * Note that when using AbortSignal.timeout(...), the timeout applies across
   * the whole iteration operation, not just one individual chunk read.
   */
  withAbortSignal(e) {
    return this.signal = e, this;
  }
  readAll() {
    return p(this, arguments, void 0, function() {
      var e = this;
      let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
      return (function* () {
        var n, r, s, a;
        let o = /* @__PURE__ */ new Set();
        const c = t.signal ? e.withAbortSignal(t.signal) : e;
        try {
          for (var d = !0, l = Ne(c), u; u = yield l.next(), n = u.done, !n; d = !0) {
            a = u.value, d = !1;
            const h = a;
            o.add(h);
          }
        } catch (h) {
          r = {
            error: h
          };
        } finally {
          try {
            !d && !n && (s = l.return) && (yield s.call(l));
          } finally {
            if (r) throw r.error;
          }
        }
        return Array.from(o);
      })();
    });
  }
}
class po extends Fd {
  /**
   * Async iterator implementation to allow usage of `for await...of` syntax.
   * Yields each chunk's decoded text as it arrives - a delta, not the string accumulated so far.
   */
  [Symbol.asyncIterator]() {
    const e = this.reader.getReader();
    e.closed.catch(() => {
    });
    const t = new TextDecoder("utf-8"), n = this.signal, r = () => {
      e.releaseLock(), this.signal = void 0;
    };
    return {
      next: () => p(this, void 0, void 0, function* () {
        var s;
        try {
          if (n != null && n.aborted)
            throw n.reason;
          const a = yield new Promise((o, c) => {
            if (n) {
              const d = () => c(n.reason);
              n.addEventListener("abort", d, {
                once: !0
              }), e.read().then(o, c).finally(() => {
                n.removeEventListener("abort", d);
              });
            } else
              e.read().then(o, c);
          });
          if (a.done)
            return this.validateBytesReceived(!0), typeof this.totalByteSize == "number" && ((s = this.onProgress) === null || s === void 0 || s.call(this, 1)), {
              done: !0,
              value: void 0
            };
          {
            this.handleChunkReceived(a.value);
            let o;
            try {
              o = t.decode(a.value.content);
            } catch (c) {
              throw new ce("Cannot decode datastream chunk ".concat(a.value.chunkIndex, " as text: ").concat(c), te.DecodeFailed);
            }
            return {
              done: !1,
              value: o
            };
          }
        } catch (a) {
          throw r(), a;
        }
      }),
      // note: `return` runs only for premature exits, see:
      // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Iteration_protocols#errors_during_iteration
      return() {
        return p(this, void 0, void 0, function* () {
          return r(), {
            done: !0,
            value: void 0
          };
        });
      }
    };
  }
  /**
   * Injects an AbortSignal, which if aborted, will terminate the currently active
   * stream iteration operation.
   *
   * Note that when using AbortSignal.timeout(...), the timeout applies across
   * the whole iteration operation, not just one individual chunk read.
   */
  withAbortSignal(e) {
    return this.signal = e, this;
  }
  readAll() {
    return p(this, arguments, void 0, function() {
      var e = this;
      let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
      return (function* () {
        var n, r, s, a;
        let o = "";
        const c = t.signal ? e.withAbortSignal(t.signal) : e;
        try {
          for (var d = !0, l = Ne(c), u; u = yield l.next(), n = u.done, !n; d = !0)
            a = u.value, d = !1, o += a;
        } catch (h) {
          r = {
            error: h
          };
        } finally {
          try {
            !d && !n && (s = l.return) && (yield s.call(l));
          } finally {
            if (r) throw r.error;
          }
        }
        return o;
      })();
    });
  }
}
class dm {
  constructor() {
    let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : cm;
    this.log = V, this.byteStreamControllers = /* @__PURE__ */ new Map(), this.textStreamControllers = /* @__PURE__ */ new Map(), this.byteStreamHandlers = /* @__PURE__ */ new Map(), this.textStreamHandlers = /* @__PURE__ */ new Map(), this.isConnected = !1, this.bufferedPackets = [], this.maxPayloadByteLength = e;
  }
  setConnected(e) {
    this.isConnected = e, e && this.flushBufferedPackets();
  }
  flushBufferedPackets() {
    const e = this.bufferedPackets;
    this.bufferedPackets = [];
    for (const t of e) {
      const n = t.packet, r = t.encryptionType;
      this.handleDataStreamPacket(n, r);
    }
  }
  registerTextStreamHandler(e, t) {
    if (this.textStreamHandlers.has(e))
      throw new ce('A text stream handler for topic "'.concat(e, '" has already been set.'), te.HandlerAlreadyRegistered);
    this.textStreamHandlers.set(e, t);
  }
  unregisterTextStreamHandler(e) {
    this.textStreamHandlers.delete(e);
  }
  registerByteStreamHandler(e, t) {
    if (this.byteStreamHandlers.has(e))
      throw new ce('A byte stream handler for topic "'.concat(e, '" has already been set.'), te.HandlerAlreadyRegistered);
    this.byteStreamHandlers.set(e, t);
  }
  unregisterByteStreamHandler(e) {
    this.byteStreamHandlers.delete(e);
  }
  clearControllers() {
    const e = new ce("Room disconnected in the middle of receiving data", te.AbnormalEnd);
    for (const t of this.byteStreamControllers.values())
      t.controller.error(e);
    for (const t of this.textStreamControllers.values())
      t.controller.error(e);
    this.byteStreamControllers.clear(), this.textStreamControllers.clear(), this.bufferedPackets = [];
  }
  validateParticipantHasNoActiveDataStreams(e) {
    const t = Array.from(this.textStreamControllers.entries()).filter((a) => a[1].sendingParticipantIdentity === e), n = Array.from(this.byteStreamControllers.entries()).filter((a) => a[1].sendingParticipantIdentity === e);
    if (t.length > 0 || n.length > 0) {
      const a = new ce("Participant ".concat(e, " unexpectedly disconnected in the middle of sending data"), te.AbnormalEnd);
      for (const o of n) {
        var r = x(o, 2);
        const c = r[0];
        r[1].controller.error(a), this.byteStreamControllers.delete(c);
      }
      for (const o of t) {
        var s = x(o, 2);
        const c = s[0];
        s[1].controller.error(a), this.textStreamControllers.delete(c);
      }
    }
  }
  handleDataStreamPacket(e, t) {
    if (!this.isConnected) {
      this.bufferedPackets.push({
        packet: e,
        encryptionType: t
      });
      return;
    }
    switch (e.value.case) {
      case "streamHeader":
        return this.handleStreamHeader(e.value.value, e.participantIdentity, t);
      case "streamChunk":
        return this.handleStreamChunk(e.value.value, t);
      case "streamTrailer":
        return this.handleStreamTrailer(e.value.value, t);
      default:
        throw new Error('DataPacket of value "'.concat(e.value.case, '" is not data stream related!'));
    }
  }
  handleStreamHeader(e, t, n) {
    var r;
    switch (e.contentHeader.case) {
      case "byteHeader": {
        const s = this.byteStreamHandlers.get(e.topic);
        if (!s) {
          this.log.debug("ignoring incoming byte stream due to no handler for topic", e.topic);
          return;
        }
        let a;
        const o = {
          id: e.streamId,
          name: (r = e.contentHeader.value.name) !== null && r !== void 0 ? r : "unknown",
          mimeType: e.mimeType,
          size: e.totalLength ? Number(e.totalLength) : void 0,
          topic: e.topic,
          timestamp: Kt(e.timestamp),
          attributes: e.attributes,
          encryptionType: n
        };
        let c;
        switch (e.compression) {
          case Te.DEFLATE_RAW:
            if (!rn()) {
              V.warn("Data stream ".concat(e.streamId, " received with deflate-raw compression, but this browser does not support deflate-raw decompression. Dropping..."));
              return;
            }
            c = !0;
            break;
          case Te.NONE:
            c = !1;
            break;
          default:
            V.warn("Data stream ".concat(e.streamId, " received with unknown compression type ").concat(e.compression, ", dropping..."));
            return;
        }
        const d = e.inlineContent;
        if (typeof d < "u") {
          s(new fo(o, mo(e.streamId, c ? ho(d, this.maxPayloadByteLength) : d), Kt(e.totalLength)), {
            identity: t
          });
          return;
        }
        const l = new ReadableStream({
          start: (u) => {
            if (a = u, this.byteStreamControllers.has(e.streamId))
              throw new ce("A data stream read is already in progress for a stream with id ".concat(e.streamId, "."), te.AlreadyOpened);
            this.byteStreamControllers.set(e.streamId, {
              info: o,
              controller: a,
              startTime: Date.now(),
              sendingParticipantIdentity: t
            });
          }
        });
        s(new fo(
          o,
          c ? hm(l, e.streamId, this.maxPayloadByteLength) : l.pipeThrough(Pi(e.streamId)),
          // `totalLength` is the pre-compression size, and the reader counts decompressed bytes,
          // so it applies to both paths (mirrors text).
          Kt(e.totalLength)
        ), {
          identity: t
        });
        return;
      }
      case "textHeader": {
        const s = this.textStreamHandlers.get(e.topic);
        if (!s) {
          this.log.debug("ignoring incoming text stream due to no handler for topic", e.topic);
          return;
        }
        let a;
        const o = {
          id: e.streamId,
          mimeType: e.mimeType,
          size: e.totalLength ? Number(e.totalLength) : void 0,
          topic: e.topic,
          timestamp: Number(e.timestamp),
          attributes: e.attributes,
          encryptionType: n,
          attachedStreamIds: e.contentHeader.value.attachedStreamIds
        };
        let c;
        switch (e.compression) {
          case Te.DEFLATE_RAW:
            if (!rn()) {
              V.warn("Data stream ".concat(e.streamId, " received with deflate-raw compression, but this browser does not support deflate-raw decompression. Dropping..."));
              return;
            }
            c = !0;
            break;
          case Te.NONE:
            c = !1;
            break;
          default:
            V.warn("Data stream ".concat(e.streamId, " received with unknown compression type ").concat(e.compression, ", dropping..."));
            return;
        }
        const d = e.inlineContent;
        if (typeof d < "u") {
          const u = c ? ho(d, this.maxPayloadByteLength) : d;
          s(new po(o, mo(e.streamId, u), Kt(e.totalLength)), {
            identity: t
          });
          return;
        }
        const l = new ReadableStream({
          start: (u) => {
            if (a = u, this.textStreamControllers.has(e.streamId))
              throw new ce("A data stream read is already in progress for a stream with id ".concat(e.streamId, "."), te.AlreadyOpened);
            this.textStreamControllers.set(e.streamId, {
              info: o,
              controller: a,
              startTime: Date.now(),
              sendingParticipantIdentity: t
            });
          }
        });
        s(new po(
          o,
          c ? fm(l, e.streamId, this.maxPayloadByteLength) : l.pipeThrough(Pi(e.streamId)),
          // `totalLength` is the pre-compression size, and the reader sees decompressed bytes, so
          // it applies to both paths.
          Kt(e.totalLength)
        ), {
          identity: t
        });
        return;
      }
    }
  }
  handleStreamChunk(e, t) {
    const n = this.byteStreamControllers.get(e.streamId);
    n && (n.info.encryptionType !== t ? (n.controller.error(new ce("Encryption type mismatch for stream ".concat(e.streamId, ". Expected ").concat(t, ", got ").concat(n.info.encryptionType), te.EncryptionTypeMismatch)), this.byteStreamControllers.delete(e.streamId)) : n.controller.enqueue(e));
    const r = this.textStreamControllers.get(e.streamId);
    r && (r.info.encryptionType !== t ? (r.controller.error(new ce("Encryption type mismatch for stream ".concat(e.streamId, ". Expected ").concat(t, ", got ").concat(r.info.encryptionType), te.EncryptionTypeMismatch)), this.textStreamControllers.delete(e.streamId)) : r.controller.enqueue(e));
  }
  handleStreamTrailer(e, t) {
    const n = this.textStreamControllers.get(e.streamId);
    n && (n.info.encryptionType !== t ? n.controller.error(new ce("Encryption type mismatch for stream ".concat(e.streamId, ". Expected ").concat(t, ", got ").concat(n.info.encryptionType), te.EncryptionTypeMismatch)) : (n.info.attributes = Object.assign(Object.assign({}, n.info.attributes), e.attributes), e.reason ? n.controller.error(new ce("Data stream ".concat(e.streamId, " closed abnormally: ").concat(e.reason), te.AbnormalEnd)) : n.controller.close()), this.textStreamControllers.delete(e.streamId));
    const r = this.byteStreamControllers.get(e.streamId);
    r && (r.info.encryptionType !== t ? r.controller.error(new ce("Encryption type mismatch for stream ".concat(e.streamId, ". Expected ").concat(t, ", got ").concat(r.info.encryptionType), te.EncryptionTypeMismatch)) : (r.info.attributes = Object.assign(Object.assign({}, r.info.attributes), e.attributes), e.reason ? r.controller.error(new ce("Data stream ".concat(e.streamId, " closed abnormally: ").concat(e.reason), te.AbnormalEnd)) : r.controller.close()), this.byteStreamControllers.delete(e.streamId));
  }
}
function mo(i, e) {
  return new ReadableStream({
    start: (t) => p(this, void 0, void 0, function* () {
      const n = yield e;
      t.enqueue(new ut({
        streamId: i,
        chunkIndex: BigInt(0),
        content: n
      })), t.close();
    })
  });
}
function Pi(i) {
  let e = -1;
  return new TransformStream({
    transform: (t, n) => {
      const r = Kt(t.chunkIndex);
      if (r <= e) {
        V.warn("ignoring duplicate chunk ".concat(r, " ").concat(t.version > 0 ? "(version ".concat(t.version, ")") : "", " for data stream ").concat(i, " (last processed: ").concat(e, ")"));
        return;
      }
      if (r > e + 1)
        throw new ce("Missing chunk(s) ".concat(e + 1, "..").concat(r - 1, " for data stream ").concat(i, " - cannot reassemble payload"), te.Incomplete);
      e = r, t.content.length !== 0 && n.enqueue(t);
    }
  });
}
function Bd() {
  return new TransformStream({
    transform: (i, e) => {
      e.enqueue(i.content);
    }
  });
}
function lm(i) {
  let e = 0;
  return new TransformStream({
    transform: (t, n) => {
      t.byteLength > 0 && (n.enqueue(new ut({
        streamId: i,
        chunkIndex: Je(e),
        content: t
      })), e += 1);
    }
  });
}
function um(i) {
  const e = new TextDecoder("utf-8"), t = new TextEncoder();
  let n = 0;
  const r = (s) => {
    try {
      return s ? e.decode(s, {
        stream: !0
      }) : e.decode();
    } catch (a) {
      throw new ce("Cannot decode compressed data stream ".concat(i, " as text: ").concat(a), te.DecodeFailed);
    }
  };
  return new TransformStream({
    transform: (s, a) => {
      const o = r(s);
      o.length > 0 && (a.enqueue(new ut({
        streamId: i,
        chunkIndex: Je(n),
        content: t.encode(o)
      })), n += 1);
    },
    flush: (s) => {
      const a = r();
      a.length > 0 && (s.enqueue(new ut({
        streamId: i,
        chunkIndex: Je(n),
        content: t.encode(a)
      })), n += 1);
    }
  });
}
function hm(i, e, t) {
  return i.pipeThrough(Pi(e)).pipeThrough(Bd()).pipeThrough(Nd()).pipeThrough(qd(e, t)).pipeThrough(lm(e));
}
function fm(i, e, t) {
  return i.pipeThrough(Pi(e)).pipeThrough(Bd()).pipeThrough(Nd()).pipeThrough(qd(e, t)).pipeThrough(um(e));
}
function qd(i, e) {
  let t = 0;
  return new TransformStream({
    transform: (n, r) => {
      if (t += n.byteLength, t > e)
        throw new ce("Data stream ".concat(i, " exceeds the maximum payload size of ").concat(e, " bytes"), te.PayloadTooLarge);
      r.enqueue(n);
    }
  });
}
class jd {
  constructor(e, t, n) {
    this.writableStream = e, this.defaultWriter = e.getWriter(), this.onClose = n, this.info = t;
  }
  write(e) {
    return this.defaultWriter.write(e);
  }
  close() {
    return p(this, void 0, void 0, function* () {
      var e;
      yield this.defaultWriter.close(), this.defaultWriter.releaseLock(), (e = this.onClose) === null || e === void 0 || e.call(this);
    });
  }
}
class pm extends jd {
}
class mm extends jd {
}
function Sr(i, e, t) {
  var n;
  return new xi({
    streamId: i.id,
    mimeType: i.mimeType,
    topic: i.topic,
    timestamp: Je(i.timestamp),
    totalLength: Je(i.size),
    attributes: i.attributes,
    compression: (n = t == null ? void 0 : t.compression) !== null && n !== void 0 ? n : Te.NONE,
    inlineContent: t == null ? void 0 : t.inlineContent,
    contentHeader: {
      case: "textHeader",
      value: new uc({
        version: e == null ? void 0 : e.version,
        attachedStreamIds: i.attachedStreamIds,
        replyToStreamId: e == null ? void 0 : e.replyToStreamId,
        operationType: (e == null ? void 0 : e.type) === "update" ? Ar.UPDATE : Ar.CREATE
      })
    }
  });
}
function Zn(i, e) {
  var t;
  return new xi({
    streamId: i.id,
    mimeType: i.mimeType,
    topic: i.topic,
    timestamp: Je(i.timestamp),
    totalLength: Je(i.size),
    attributes: i.attributes,
    compression: (t = e == null ? void 0 : e.compression) !== null && t !== void 0 ? t : Te.NONE,
    inlineContent: e == null ? void 0 : e.inlineContent,
    contentHeader: {
      case: "byteHeader",
      value: new hc({
        name: i.name
      })
    }
  });
}
function It(i, e) {
  return new we({
    destinationIdentities: e,
    value: {
      case: "streamHeader",
      value: i
    }
  });
}
const gm = new TextEncoder();
class vm {
  constructor(e, t, n, r, s) {
    this.engine = e, this.log = t, this.getRemoteParticipantClientProtocol = n, this.getRemoteParticipantCapabilities = r, this.getAllRemoteParticipantIdentities = s;
  }
  setupEngine(e) {
    this.engine = e;
  }
  /** {@inheritDoc LocalParticipant.sendText} */
  sendText(e, t) {
    return p(this, void 0, void 0, function* () {
      var n, r, s, a, o;
      const c = crypto.randomUUID(), d = gm.encode(e), l = d.byteLength, u = (n = t == null ? void 0 : t.compress) !== null && n !== void 0 ? n : !0;
      let h = {
        id: c,
        mimeType: "text/plain",
        timestamp: Date.now(),
        topic: (r = t == null ? void 0 : t.topic) !== null && r !== void 0 ? r : "",
        size: l,
        // NOTE: size is always the pre-compression byte length
        attributes: t == null ? void 0 : t.attributes,
        encryptionType: !((s = this.engine.e2eeManager) === null || s === void 0) && s.isDataChannelEncryptionEnabled ? G.GCM : G.NONE
      }, g = u && rn() && this.allRecipientsSupportV2(t == null ? void 0 : t.destinationIdentities) && this.allRecipientsSupportCompression(t == null ? void 0 : t.destinationIdentities) ? Ri.fromStream(pi(d).pipeThrough(Tr())) : null;
      if ((!(t != null && t.attachments) || t.attachments.length === 0) && this.allRecipientsSupportV2(t == null ? void 0 : t.destinationIdentities)) {
        let b = d, T = Te.NONE;
        if (g) {
          const D = yield g.collect();
          D.byteLength < d.byteLength && (b = D, T = Te.DEFLATE_RAW);
        }
        const C = Sr(h, void 0, {
          compression: T,
          inlineContent: b
        }), M = It(C, t == null ? void 0 : t.destinationIdentities);
        if (M.toBinary().byteLength <= Ot)
          return yield this.engine.sendDataPacket(M, W.RELIABLE), (a = t == null ? void 0 : t.onProgress) === null || a === void 0 || a.call(t, 1), h;
      }
      const y = (o = t == null ? void 0 : t.attachments) === null || o === void 0 ? void 0 : o.map(() => crypto.randomUUID()), k = y ? y.length + 1 : 1, S = new Array(k).fill(0), R = (b, T) => {
        var C;
        S[T] = b, (C = t == null ? void 0 : t.onProgress) === null || C === void 0 || C.call(t, S.reduce((M, D) => M + D, 0) / k);
      };
      if (g) {
        h.attachedStreamIds = y;
        const b = Sr(h, void 0, {
          compression: Te.DEFLATE_RAW
        }), T = It(b, t == null ? void 0 : t.destinationIdentities);
        yield this.sendChunkedByteStream(T, c, t == null ? void 0 : t.destinationIdentities, g.stream().pipeThrough(Cr(d.length, (C) => R(C, 0)))), d.length === 0 && R(1, 0);
      } else {
        const b = yield this.streamText({
          streamId: c,
          totalSize: l,
          destinationIdentities: t == null ? void 0 : t.destinationIdentities,
          topic: t == null ? void 0 : t.topic,
          attachedStreamIds: y,
          attributes: t == null ? void 0 : t.attributes
        });
        yield b.write(e), R(1, 0), yield b.close(), h = b.info;
      }
      return t != null && t.attachments && y && (yield Promise.all(t.attachments.map((b, T) => p(this, void 0, void 0, function* () {
        return this._sendFile(y[T], b, {
          topic: t.topic,
          mimeType: b.type,
          destinationIdentities: t.destinationIdentities,
          compress: t.compress,
          onProgress: (C) => {
            R(C, T + 1);
          }
        });
      })))), h;
    });
  }
  /**
   * Sends a complete in-memory byte payload. Mirrors {@link sendText}'s semantics: when every
   * recipient supports data streams v2 the payload rides inline in a single header packet
   * (optionally deflate-raw compressed), otherwise it is sent as a (optionally compressed)
   * chunked byte stream. Unlike {@link sendFile}, the whole payload is already in memory, so the
   * inline single-packet fast path applies.
   */
  sendBytes(e, t) {
    return p(this, void 0, void 0, function* () {
      var n, r, s, a, o, c, d;
      const l = crypto.randomUUID(), u = t == null ? void 0 : t.destinationIdentities, h = (n = t == null ? void 0 : t.compress) !== null && n !== void 0 ? n : !0, f = {
        id: l,
        name: (r = t == null ? void 0 : t.name) !== null && r !== void 0 ? r : "unknown",
        mimeType: (s = t == null ? void 0 : t.mimeType) !== null && s !== void 0 ? s : "application/octet-stream",
        timestamp: Date.now(),
        topic: (a = t == null ? void 0 : t.topic) !== null && a !== void 0 ? a : "",
        size: e.byteLength,
        // NOTE: size is always the pre-compression byte length
        attributes: t == null ? void 0 : t.attributes,
        encryptionType: !((o = this.engine.e2eeManager) === null || o === void 0) && o.isDataChannelEncryptionEnabled ? G.GCM : G.NONE
      }, g = Cr(e.length, t == null ? void 0 : t.onProgress);
      let y = h && rn() && this.allRecipientsSupportV2(u) && this.allRecipientsSupportCompression(u) ? Ri.fromStream(pi(e).pipeThrough(g).pipeThrough(Tr())) : null;
      if (this.allRecipientsSupportV2(u)) {
        let b = e, T = Te.NONE;
        if (y) {
          const D = yield y.collect();
          D.byteLength < e.byteLength && (b = D, T = Te.DEFLATE_RAW);
        }
        const C = Zn(f, {
          compression: T,
          inlineContent: b
        }), M = It(C, u);
        if (M.toBinary().byteLength <= Ot)
          return yield this.engine.sendDataPacket(M, W.RELIABLE), (c = t == null ? void 0 : t.onProgress) === null || c === void 0 || c.call(t, 1), f;
      }
      const k = Zn(f, {
        compression: y ? Te.DEFLATE_RAW : Te.NONE
      }), S = It(k, u), R = y ? y.stream() : pi(e).pipeThrough(g);
      return yield this.sendChunkedByteStream(S, l, u, R), e.length === 0 && ((d = t == null ? void 0 : t.onProgress) === null || d === void 0 || d.call(t, 1)), f;
    });
  }
  /**
   * Returns true only if every recipient is known to support data streams v2 (single-packet inline
   * streams and compression). For a targeted send this checks the named destination identities; for
   * a broadcast (no explicit destinations) it checks every remote participant currently in the room.
   * An empty room (nobody to receive) is considered eligible.
   */
  allRecipientsSupportV2(e) {
    return (e && e.length > 0 ? e : this.getAllRemoteParticipantIdentities()).every((n) => this.getRemoteParticipantClientProtocol(n) >= sd);
  }
  /**
   * Returns true only if every recipient advertises the deflate-raw compression capability (so it
   * can decompress a compressed stream). Resolved the same way as {@link allRecipientsSupportV2}:
   * named destinations, or every remote participant for a broadcast; an empty room is eligible.
   */
  allRecipientsSupportCompression(e) {
    return (e && e.length > 0 ? e : this.getAllRemoteParticipantIdentities()).every((n) => this.getRemoteParticipantCapabilities(n).includes(Nn.CAP_COMPRESSION_DEFLATE_RAW));
  }
  /**
   * Shared chunked-stream send for `sendText`/`sendFile`: sends the prebuilt header packet, then
   * forwards `source` (optionally deflate-raw compressed) as `streamChunk` packets re-chunked to
   * the MTU budget with contiguous indices, then sends the trailer. The source is consumed
   * incrementally, so a `file.stream()` is never buffered in full. The platform compressor can't
   * flush mid-stream, so compression is only used when the whole payload is available as a stream
   * up front (not for incremental writers like `streamText`/`streamBytes`).
   */
  sendChunkedByteStream(e, t, n, r) {
    return p(this, void 0, void 0, function* () {
      var s, a, o, c;
      const d = this.engine;
      yield wr(d, e);
      let l = 0;
      try {
        for (var u = !0, h = Ne(hf(r, Ot)), f; f = yield h.next(), s = f.done, !s; u = !0) {
          c = f.value, u = !1;
          const g = c, m = new we({
            destinationIdentities: n,
            value: {
              case: "streamChunk",
              value: new ut({
                content: g,
                streamId: t,
                chunkIndex: Je(l)
              })
            }
          });
          yield d.sendDataPacket(m, W.RELIABLE), l += 1;
        }
      } catch (g) {
        a = {
          error: g
        };
      } finally {
        try {
          !u && !s && (o = h.return) && (yield o.call(h));
        } finally {
          if (a) throw a.error;
        }
      }
      yield Er(t, n, d);
    });
  }
  /**
   * @internal
   */
  streamText(e) {
    return p(this, void 0, void 0, function* () {
      var t, n, r;
      const s = (t = e == null ? void 0 : e.streamId) !== null && t !== void 0 ? t : crypto.randomUUID(), a = e == null ? void 0 : e.destinationIdentities, o = {
        id: s,
        mimeType: "text/plain",
        timestamp: Date.now(),
        topic: (n = e == null ? void 0 : e.topic) !== null && n !== void 0 ? n : "",
        size: e == null ? void 0 : e.totalSize,
        attributes: e == null ? void 0 : e.attributes,
        encryptionType: !((r = this.engine.e2eeManager) === null || r === void 0) && r.isDataChannelEncryptionEnabled ? G.GCM : G.NONE,
        attachedStreamIds: e == null ? void 0 : e.attachedStreamIds
      }, c = Sr(o, e), d = It(c, a);
      yield wr(this.engine, d);
      let l = 0;
      const u = this.engine, h = new WritableStream({
        write(m) {
          return p(this, void 0, void 0, function* () {
            for (const y of uf(m, Ot)) {
              const k = new ut({
                content: y,
                streamId: s,
                chunkIndex: Je(l)
              }), S = new we({
                destinationIdentities: a,
                value: {
                  case: "streamChunk",
                  value: k
                }
              });
              yield u.sendDataPacket(S, W.RELIABLE), l += 1;
            }
          });
        },
        close() {
          return p(this, void 0, void 0, function* () {
            yield Er(s, a, u);
          });
        },
        abort(m) {
          console.log("Sink error:", m);
        }
      });
      let f = () => p(this, void 0, void 0, function* () {
        yield g.close();
      });
      u.once(P.Closing, f);
      const g = new pm(h, o, () => this.engine.off(P.Closing, f));
      return g;
    });
  }
  sendFile(e, t) {
    return p(this, void 0, void 0, function* () {
      const n = crypto.randomUUID();
      return yield this._sendFile(n, e, t), {
        id: n
      };
    });
  }
  /**
   * Streams a file as a chunked byte stream, compressed (deflate-raw) when the runtime supports it
   * and every recipient is on data streams v2. The file is piped `file.stream()` →
   * (`CompressionStream`) → chunk packets via {@link sendChunkedByteStream}, so it is never fully
   * buffered in memory — unlike {@link sendBytes}, there is no inline single-packet fast path for
   * files (the compressed size can't be known up front without buffering the whole file).
   */
  _sendFile(e, t, n) {
    return p(this, void 0, void 0, function* () {
      var r, s, a, o, c;
      const d = n == null ? void 0 : n.destinationIdentities, l = ((r = n == null ? void 0 : n.compress) !== null && r !== void 0 ? r : !0) && rn() && this.allRecipientsSupportV2(d) && this.allRecipientsSupportCompression(d), u = {
        id: e,
        name: t.name,
        mimeType: (s = n == null ? void 0 : n.mimeType) !== null && s !== void 0 ? s : t.type,
        topic: (a = n == null ? void 0 : n.topic) !== null && a !== void 0 ? a : "",
        timestamp: Date.now(),
        size: t.size,
        encryptionType: !((o = this.engine.e2eeManager) === null || o === void 0) && o.isDataChannelEncryptionEnabled ? G.GCM : G.NONE
      }, h = Zn(u, {
        compression: l ? Te.DEFLATE_RAW : Te.NONE
      }), f = It(h, d), g = t.stream().pipeThrough(Cr(t.size, n == null ? void 0 : n.onProgress)), m = l ? g.pipeThrough(Tr()) : g;
      return yield this.sendChunkedByteStream(f, e, d, m), t.size === 0 && ((c = n == null ? void 0 : n.onProgress) === null || c === void 0 || c.call(n, 1)), u;
    });
  }
  streamBytes(e) {
    return p(this, void 0, void 0, function* () {
      var t, n, r, s, a;
      const o = (t = e == null ? void 0 : e.streamId) !== null && t !== void 0 ? t : crypto.randomUUID(), c = e == null ? void 0 : e.destinationIdentities, d = {
        id: o,
        mimeType: (n = e == null ? void 0 : e.mimeType) !== null && n !== void 0 ? n : "application/octet-stream",
        topic: (r = e == null ? void 0 : e.topic) !== null && r !== void 0 ? r : "",
        timestamp: Date.now(),
        attributes: e == null ? void 0 : e.attributes,
        size: e == null ? void 0 : e.totalSize,
        name: (s = e == null ? void 0 : e.name) !== null && s !== void 0 ? s : "unknown",
        encryptionType: !((a = this.engine.e2eeManager) === null || a === void 0) && a.isDataChannelEncryptionEnabled ? G.GCM : G.NONE
      }, l = Zn(d), u = It(l, c);
      yield wr(this.engine, u);
      let h = 0;
      const f = new pe(), g = this.engine, m = this.log, y = new WritableStream({
        write(S) {
          return p(this, void 0, void 0, function* () {
            const R = yield f.lock();
            let b = 0;
            try {
              for (; b < S.byteLength; ) {
                const T = S.slice(b, b + Ot), C = new we({
                  destinationIdentities: c,
                  value: {
                    case: "streamChunk",
                    value: new ut({
                      content: T,
                      streamId: o,
                      chunkIndex: Je(h)
                    })
                  }
                });
                yield g.sendDataPacket(C, W.RELIABLE), h += 1, b += T.byteLength;
              }
            } finally {
              R();
            }
          });
        },
        close() {
          return p(this, void 0, void 0, function* () {
            yield Er(o, c, g);
          });
        },
        abort(S) {
          m.error("Sink error:", S);
        }
      });
      return new mm(y, d);
    });
  }
}
class Ri {
  constructor(e) {
    this.state = e;
  }
  static fromStream(e) {
    return new Ri({
      type: "stream",
      stream: e
    });
  }
  /** Collect data from the stream into memory and return as a Uint8Array. */
  collect() {
    return p(this, void 0, void 0, function* () {
      switch (this.state.type) {
        case "stream":
          const e = yield Ud(this.state.stream);
          return this.state = {
            type: "collected",
            bytes: e
          }, e;
        case "collected":
          return this.state.bytes;
      }
    });
  }
  /** Pass wrapped stream through to downstream consumer. */
  stream() {
    switch (this.state.type) {
      case "stream":
        return this.state.stream;
      case "collected":
        return pi(this.state.bytes);
    }
  }
}
function Cr(i, e) {
  let t = 0;
  return new TransformStream({
    transform(n, r) {
      t += n.byteLength, e && typeof i == "number" && i > 0 && e(Math.min(t / i, 1)), r.enqueue(n);
    }
  });
}
function wr(i, e) {
  return p(this, void 0, void 0, function* () {
    if (e.toBinary().byteLength > Ot)
      throw new ce("data stream header exceeds the ".concat(Ot, "-byte limit; reduce attribute size"), te.HeaderTooLarge);
    yield i.sendDataPacket(e, W.RELIABLE);
  });
}
function Er(i, e, t) {
  return p(this, void 0, void 0, function* () {
    const n = new we({
      destinationIdentities: e,
      value: {
        case: "streamTrailer",
        value: new ks({
          streamId: i
        })
      }
    });
    yield t.sendDataPacket(n, W.RELIABLE);
  });
}
const re = 1, it = 2, go = 4, bm = 8, vo = 0, bo = 12, yo = 5, ym = 7, ko = 3, km = 3, To = 2, So = 1, Co = 0, wo = 3, ei = 2, Eo = 2, Tm = 1, Sm = 0;
var st;
(function(i) {
  i[i.TooShort = 0] = "TooShort", i[i.HeaderOverrun = 1] = "HeaderOverrun", i[i.MissingExtWords = 2] = "MissingExtWords", i[i.UnsupportedVersion = 3] = "UnsupportedVersion", i[i.InvalidHandle = 4] = "InvalidHandle", i[i.MalformedExt = 5] = "MalformedExt";
})(st || (st = {}));
class Se extends Fe {
  constructor(e, t, n) {
    super(19, e, n), this.name = "DataTrackDeserializeError", this.reason = t, this.reasonName = st[t];
  }
  static tooShort() {
    return new Se("Too short to contain a valid header", st.TooShort);
  }
  static headerOverrun() {
    return new Se("Header exceeds total packet length", st.HeaderOverrun);
  }
  static missingExtWords() {
    return new Se("Extension word indicator is missing", st.MissingExtWords);
  }
  static unsupportedVersion(e) {
    return new Se("Unsupported version ".concat(e), st.UnsupportedVersion);
  }
  static invalidHandle(e) {
    return new Se("invalid track handle: ".concat(e.message), st.InvalidHandle, {
      cause: e
    });
  }
  static malformedExt(e) {
    return new Se("Extension with tag ".concat(e, " is malformed"), st.MalformedExt);
  }
}
var An;
(function(i) {
  i[i.TooSmallForHeader = 0] = "TooSmallForHeader", i[i.TooSmallForPayload = 1] = "TooSmallForPayload";
})(An || (An = {}));
class Wn extends Fe {
  constructor(e, t, n) {
    super(19, e, n), this.name = "DataTrackSerializeError", this.reason = t, this.reasonName = An[t];
  }
  static tooSmallForHeader() {
    return new Wn("Buffer cannot fit header", An.TooSmallForHeader);
  }
  static tooSmallForPayload() {
    return new Wn("Buffer cannot fit payload", An.TooSmallForPayload);
  }
}
class Vi {
  /** Encodes the instance as binary and returns the data as a Uint8Array. */
  toBinary() {
    const e = this.toBinaryLengthBytes(), t = new ArrayBuffer(e), n = new DataView(t), r = this.toBinaryInto(n);
    if (e !== r)
      throw new Error("".concat(this.constructor.name, ".toBinary: written bytes (").concat(r, " bytes) not equal to allocated array buffer length (").concat(e, " bytes)."));
    return new Uint8Array(t);
  }
}
var pn;
(function(i) {
  i[i.UserTimestamp = 2] = "UserTimestamp", i[i.E2ee = 1] = "E2ee";
})(pn || (pn = {}));
class Vd extends Vi {
}
class Ke extends Vd {
  constructor(e) {
    super(), this.timestamp = e;
  }
  toBinaryLengthBytes() {
    return re + re + Ke.lengthBytes;
  }
  toBinaryInto(e) {
    let t = 0;
    e.setUint8(t, Ke.tag), t += re, e.setUint8(t, Ke.lengthBytes), t += re, e.setBigUint64(t, this.timestamp), t += bm;
    const n = this.toBinaryLengthBytes();
    if (t !== n)
      throw new Error("DataTrackUserTimestampExtension.toBinaryInto: Wrote ".concat(t, " bytes but expected length was ").concat(n, " bytes"));
    return t;
  }
  toJSON() {
    return {
      tag: Ke.tag,
      lengthBytes: Ke.lengthBytes,
      timestamp: this.timestamp
    };
  }
}
Ke.tag = pn.UserTimestamp;
Ke.lengthBytes = 8;
class Ge extends Vd {
  constructor(e, t) {
    super(), this.keyIndex = e, this.iv = t;
  }
  toBinaryLengthBytes() {
    return re + re + Ge.lengthBytes;
  }
  toBinaryInto(e) {
    let t = 0;
    e.setUint8(t, Ge.tag), t += re, e.setUint8(t, Ge.lengthBytes), t += re, e.setUint8(t, this.keyIndex), t += re;
    for (let r = 0; r < this.iv.length; r += 1)
      e.setUint8(t, this.iv[r]), t += re;
    const n = this.toBinaryLengthBytes();
    if (t !== n)
      throw new Error("DataTrackE2eeExtension.toBinaryInto: Wrote ".concat(t, " bytes but expected length was ").concat(n, " bytes"));
    return t;
  }
  toJSON() {
    return {
      tag: Ge.tag,
      lengthBytes: Ge.lengthBytes,
      keyIndex: this.keyIndex,
      iv: this.iv
    };
  }
}
Ge.tag = pn.E2ee;
Ge.lengthBytes = 13;
class cn extends Vi {
  constructor() {
    let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    super(), this.userTimestamp = e.userTimestamp, this.e2ee = e.e2ee;
  }
  toBinaryLengthBytes() {
    let e = 0;
    return this.userTimestamp && (e += this.userTimestamp.toBinaryLengthBytes()), this.e2ee && (e += this.e2ee.toBinaryLengthBytes()), e;
  }
  toBinaryInto(e) {
    let t = 0;
    if (this.e2ee) {
      const r = this.e2ee.toBinaryInto(e);
      t += r;
    }
    if (this.userTimestamp) {
      const r = this.userTimestamp.toBinaryInto(new DataView(e.buffer, e.byteOffset + t));
      t += r;
    }
    const n = this.toBinaryLengthBytes();
    if (t !== n)
      throw new Error("DataTrackExtensions.toBinaryInto: Wrote ".concat(t, " bytes but expected length was ").concat(n, " bytes"));
    return t;
  }
  static fromBinary(e) {
    const t = js(e);
    let n, r, s = 0;
    for (; t.byteLength - s >= re + re; ) {
      const a = t.getUint8(s);
      s += re;
      const o = t.getUint8(s);
      if (s += re, a !== Sm)
        switch (a) {
          case pn.UserTimestamp:
            if (t.byteLength - s < Ke.lengthBytes)
              throw Se.malformedExt(a);
            n = new Ke(t.getBigUint64(s)), s += o;
            break;
          case pn.E2ee:
            if (t.byteLength - s < Ge.lengthBytes)
              throw Se.malformedExt(a);
            const c = t.getUint8(s), d = new Uint8Array(12);
            for (let l = 0; l < d.length; l += 1) {
              let u = s;
              u += re, u += l * re, d[l] = t.getUint8(u);
            }
            r = new Ge(c, d), s += o;
            break;
          default:
            if (t.byteLength - s < o)
              throw Se.malformedExt(a);
            s += o;
            break;
        }
    }
    return [new cn({
      userTimestamp: n,
      e2ee: r
    }), t.byteLength];
  }
  toJSON() {
    var e, t, n, r;
    return {
      userTimestamp: (t = (e = this.userTimestamp) === null || e === void 0 ? void 0 : e.toJSON()) !== null && t !== void 0 ? t : null,
      e2ee: (r = (n = this.e2ee) === null || n === void 0 ? void 0 : n.toJSON()) !== null && r !== void 0 ? r : null
    };
  }
}
const Wd = {
  from(i) {
    return {
      payload: i.payload,
      extensions: new cn({
        userTimestamp: i.userTimestamp ? new Ke(i.userTimestamp) : void 0
      })
    };
  },
  /** Converts from a DataTrackFrameInternal -> DataTrackFrame. Some internal information is
   * discarded like e2ee encrption extension data. */
  lossyIntoFrame(i) {
    var e;
    return {
      payload: i.payload,
      userTimestamp: (e = i.extensions.userTimestamp) === null || e === void 0 ? void 0 : e.timestamp
    };
  }
}, Hd = Symbol.for("lk.track"), Kd = Symbol.for("lk.data-track");
class Gd {
  /** @internal */
  constructor(e, t, n) {
    this.trackSymbol = Hd, this.isLocal = !1, this.typeSymbol = Kd, this.info = e, this.manager = t, this.publisherIdentity = n.publisherIdentity;
  }
  /** Subscribes to the data track to receive frames.
   *
   * # Returns
   *
   * A stream that yields {@link DataTrackFrame}s as they arrive.
   *
   * # Multiple Subscriptions
   *
   * An application may call `subscribe` more than once to process frames in
   * multiple places. For example, one async task might plot values on a graph
   * while another writes them to a file.
   *
   * Internally, only the first call to `subscribe` communicates with the SFU and
   * allocates the resources required to receive frames. Additional subscriptions
   * reuse the same underlying pipeline and do not trigger additional signaling.
   *
   * Note that newly created subscriptions only receive frames published after
   * the initial subscription is established.
   */
  subscribe(e) {
    try {
      const t = this.manager.openSubscriptionStream(this.info.sid, e == null ? void 0 : e.signal, e == null ? void 0 : e.bufferSize), n = x(t, 2), r = n[0];
      return n[1].catch(() => {
      }), r;
    } catch (t) {
      throw t;
    }
  }
  /** Configure how incoming frames for this track are processed before they are handed out to
   * subscribers (the "pipeline"). These options apply to all current and future subscriptions
   * of this track, and may be set at any time. */
  setPipelineOptions(e) {
    this.manager.setPipelineOptions(this.info.sid, e);
  }
}
class Hn extends Vi {
  constructor(e) {
    var t;
    super(), this.marker = e.marker, this.trackHandle = e.trackHandle, this.sequence = e.sequence, this.frameNumber = e.frameNumber, this.timestamp = e.timestamp, this.extensions = (t = e.extensions) !== null && t !== void 0 ? t : new cn();
  }
  extensionsMetrics() {
    const e = this.extensions.toBinaryLengthBytes(), t = Math.ceil((ei + e) / 4), n = t * 4 - ei - e;
    return {
      lengthBytes: e,
      lengthWords: t,
      paddingLengthBytes: n
    };
  }
  toBinaryLengthBytes() {
    const e = this.extensionsMetrics(), t = e.lengthBytes, n = e.paddingLengthBytes;
    let r = bo;
    return t > 0 && (r += ei + t + n), r;
  }
  toBinaryInto(e) {
    if (e.byteLength < this.toBinaryLengthBytes())
      throw Wn.tooSmallForHeader();
    let t = vo << yo, n;
    switch (this.marker) {
      case Z.Inter:
        n = Co;
        break;
      case Z.Final:
        n = So;
        break;
      case Z.Start:
        n = To;
        break;
      case Z.Single:
        n = wo;
        break;
    }
    t |= n << ko;
    const r = this.extensionsMetrics(), s = r.lengthBytes, a = r.lengthWords, o = r.paddingLengthBytes;
    s > 0 && (t |= 1 << Eo);
    let c = 0;
    if (e.setUint8(c, t), c += re, e.setUint8(c, 0), c += re, e.setUint16(c, this.trackHandle), c += it, e.setUint16(c, this.sequence.value), c += it, e.setUint16(c, this.frameNumber.value), c += it, e.setUint32(c, this.timestamp.asTicks()), c += go, s > 0) {
      const l = a - 1;
      e.setUint16(c, l), c += it;
      const u = this.extensions.toBinaryInto(new DataView(e.buffer, e.byteOffset + c));
      c += u;
      for (let h = 0; h < o; h += 1)
        e.setUint8(c, 0), c += re;
    }
    const d = this.toBinaryLengthBytes();
    if (c !== d)
      throw new Error("DataTrackPacketHeader.toBinaryInto: Wrote ".concat(c, " bytes but expected length was ").concat(d, " bytes"));
    return d;
  }
  static fromBinary(e) {
    const t = js(e);
    if (t.byteLength < bo)
      throw Se.tooShort();
    let n = 0;
    const r = t.getUint8(n);
    n += re;
    const s = r >> yo & ym;
    if (s > vo)
      throw Se.unsupportedVersion(s);
    let a;
    switch (r >> ko & km) {
      case To:
        a = Z.Start;
        break;
      case So:
        a = Z.Final;
        break;
      case wo:
        a = Z.Single;
        break;
      case Co:
      default:
        a = Z.Inter;
        break;
    }
    const o = (r >> Eo & Tm) > 0;
    n += re;
    let c;
    try {
      c = Uf.fromNumber(t.getUint16(n));
    } catch (f) {
      throw f instanceof fn && (f.isReason(Ut.Reserved) || f.isReason(Ut.TooLarge)) ? Se.invalidHandle(f) : f;
    }
    n += it;
    const d = ze.u16(t.getUint16(n));
    n += it;
    const l = ze.u16(t.getUint16(n));
    n += it;
    const u = an.fromRtpTicks(t.getUint32(n));
    n += go;
    let h = new cn();
    if (o) {
      if (t.byteLength - n < it)
        throw Se.missingExtWords();
      let f = t.getUint16(n);
      n += it;
      let m = 4 * (f + 1) - ei;
      if (n + m > t.byteLength)
        throw Se.headerOverrun();
      let y = new DataView(t.buffer, t.byteOffset + n, m);
      const k = cn.fromBinary(y), S = x(k, 2), R = S[0], b = S[1];
      h = R, n += b;
    }
    return [new Hn({
      marker: a,
      trackHandle: c,
      sequence: d,
      frameNumber: l,
      timestamp: u,
      extensions: h
    }), n];
  }
  toJSON() {
    return {
      marker: this.marker,
      trackHandle: this.trackHandle,
      sequence: this.sequence.value,
      frameNumber: this.frameNumber.value,
      timestamp: this.timestamp.asTicks(),
      extensions: this.extensions.toJSON()
    };
  }
}
var Z;
(function(i) {
  i[i.Start = 0] = "Start", i[i.Inter = 1] = "Inter", i[i.Final = 2] = "Final", i[i.Single = 3] = "Single";
})(Z || (Z = {}));
class Wi extends Vi {
  constructor(e, t) {
    super(), this.header = e, this.payload = t;
  }
  toBinaryLengthBytes() {
    return this.header.toBinaryLengthBytes() + this.payload.byteLength;
  }
  toBinaryInto(e) {
    let t = 0;
    const n = this.header.toBinaryInto(e);
    if (t += n, e.byteLength - t < this.payload.byteLength)
      throw Wn.tooSmallForPayload();
    for (let s = 0; s < this.payload.length; s += 1)
      e.setUint8(t, this.payload[s]), t += re;
    const r = this.toBinaryLengthBytes();
    if (t !== r)
      throw new Error("DataTrackPacket.toBinaryInto: Wrote ".concat(t, " bytes but expected length was ").concat(r, " bytes"));
    return r;
  }
  static fromBinary(e) {
    const t = js(e), n = Hn.fromBinary(t), r = x(n, 2), s = r[0], a = r[1], o = t.buffer.slice(t.byteOffset + a, t.byteOffset + t.byteLength);
    return [new Wi(s, new Uint8Array(o)), t.byteLength];
  }
  toJSON() {
    return {
      header: this.header.toJSON(),
      payload: this.payload
    };
  }
}
const _r = me(ne.DataTracks);
class Ze extends Fe {
  constructor(e, t, n, r) {
    super(19, "Frame ".concat(n, " dropped: ").concat(e), r), this.name = "DataTrackDepacketizerDropError", this.reason = t, this.reasonName = Lt[t], this.frameNumber = n;
  }
  static interrupted(e, t) {
    return new Ze("Interrupted by the start of a new frame ".concat(t), Lt.Interrupted, e);
  }
  static unknownFrame(e) {
    return new Ze("Initial packet was never received.", Lt.UnknownFrame, e);
  }
  static bufferFull(e) {
    return new Ze("Reorder buffer is full.", Lt.BufferFull, e);
  }
  static incomplete(e, t, n) {
    return new Ze("Not all packets received before final packet. Received ".concat(t, " packets, expected ").concat(n, " packets."), Lt.Incomplete, e);
  }
}
var Lt;
(function(i) {
  i[i.Interrupted = 0] = "Interrupted", i[i.UnknownFrame = 1] = "UnknownFrame", i[i.BufferFull = 2] = "BufferFull", i[i.Incomplete = 3] = "Incomplete";
})(Lt || (Lt = {}));
class Hi {
  constructor() {
    this.partials = /* @__PURE__ */ new Map();
  }
  /** Should be repeatedly called with received {@link DataTrackPacket}s - intermediate calls
   * aggregate the packet's state internally, and return null.
   *
   * Once this method is called with the final packet to form a frame, a new {@link DataTrackFrameInternal}
   * is returned.*/
  push(e, t) {
    switch (e.header.marker) {
      case Z.Single:
        return this.frameFromSingle(e, t);
      case Z.Start:
        return this.beginPartial(e, t);
      case Z.Inter:
      case Z.Final:
        return this.pushToPartial(e);
    }
  }
  reset() {
    this.partials.clear();
  }
  peekOldestPartialFrameNumber() {
    const e = this.partials.keys().next();
    return e.done ? null : e.value;
  }
  frameFromSingle(e, t) {
    var n;
    if (e.header.marker !== Z.Single)
      throw new Error("Depacketizer.frameFromSingle: packet.header.marker was not FrameMarker.Single, found ".concat(e.header.marker, "."));
    const r = (n = t == null ? void 0 : t.maxPartialFrames) !== null && n !== void 0 ? n : 1;
    if (this.partials.size >= r) {
      const s = this.peekOldestPartialFrameNumber();
      if (typeof s != "number")
        throw new Error("Depacketizer.frameFromSingle: no oldest frame number found, but partials.size is ".concat(this.partials.size, "."));
      if (this.partials.delete(s), t != null && t.throwOnInterruption)
        throw Ze.interrupted(s, e.header.frameNumber.value);
      _r.warn("Data track frame ".concat(s, " was interrupted by single-packet frame ").concat(e.header.frameNumber.value, ", dropping."));
    }
    return {
      payload: e.payload,
      extensions: e.header.extensions
    };
  }
  /** Begin assembling a new packet. */
  beginPartial(e, t) {
    var n;
    if (e.header.marker !== Z.Start)
      throw new Error("Depacketizer.beginPartial: packet.header.marker was not FrameMarker.Start, found ".concat(e.header.marker, "."));
    const r = e.header.sequence, s = e.header.frameNumber.value, a = {
      startSequence: r,
      extensions: e.header.extensions,
      payloads: /* @__PURE__ */ new Map([[r.value, e.payload]])
    }, o = (n = t == null ? void 0 : t.maxPartialFrames) !== null && n !== void 0 ? n : 1;
    for (; this.partials.size >= o; ) {
      const c = this.peekOldestPartialFrameNumber();
      if (typeof c != "number")
        break;
      if (this.partials.delete(c), t != null && t.throwOnInterruption)
        throw Ze.interrupted(c, s);
      _r.warn("Data track partials full (max ".concat(o, "), evicted oldest frame ").concat(c, " to make room for new frame ").concat(s, "."));
    }
    return this.partials.set(s, a), null;
  }
  /** Push to the existing partial frame. */
  pushToPartial(e) {
    if (e.header.marker !== Z.Inter && e.header.marker !== Z.Final)
      throw new Error("Depacketizer.pushToPartial: packet.header.marker was not FrameMarker.Inter or FrameMarker.Final, found ".concat(e.header.marker, "."));
    const t = e.header.frameNumber.value, n = this.partials.get(t);
    if (!n)
      throw this.partials.delete(t), Ze.unknownFrame(t);
    if (n.payloads.size >= Hi.MAX_BUFFER_PACKETS)
      throw this.partials.delete(t), Ze.bufferFull(t);
    return n.payloads.has(e.header.sequence.value) && _r.warn("Data track frame ".concat(t, " received duplicate packet for sequence ").concat(e.header.sequence.value, ", so replacing with newly received packet.")), n.payloads.set(e.header.sequence.value, e.payload), e.header.marker === Z.Final ? this.finalize(t, n, e.header.sequence.value) : null;
  }
  /** Try to reassemble the complete frame. */
  finalize(e, t, n) {
    const r = t.payloads.size;
    let s = 0;
    for (const d of t.payloads.values())
      s += d.length;
    const a = new Uint8Array(s);
    let o = t.startSequence.clone(), c = 0;
    for (; ; ) {
      const d = t.payloads.get(o.value);
      if (!d)
        break;
      t.payloads.delete(o.value);
      const l = a.length - c;
      if (d.length > l)
        throw new Error("Depacketizer.finalize: Expected at least ".concat(d.length, " more bytes left in the payload buffer, only got ").concat(l, " bytes."));
      if (a.set(d, c), c += d.length, o.value != n) {
        o.increment();
        continue;
      }
      return this.partials.delete(e), {
        payload: a,
        extensions: t.extensions
      };
    }
    throw this.partials.delete(e), Ze.incomplete(e, r, n - t.startSequence.value + 1);
  }
}
Hi.MAX_BUFFER_PACKETS = 128;
var xt;
(function(i) {
  i[i.Unpublished = 0] = "Unpublished", i[i.Timeout = 1] = "Timeout", i[i.Disconnected = 2] = "Disconnected", i[i.Cancelled = 4] = "Cancelled";
})(xt || (xt = {}));
class Re extends Fe {
  constructor(e, t, n) {
    super(22, e, n), this.name = "DataTrackSubscribeError", this.reason = t, this.reasonName = xt[t];
  }
  static unpublished() {
    return new Re("The track has been unpublished and is no longer available", xt.Unpublished);
  }
  static timeout() {
    return new Re("Request to subscribe to data track timed-out", xt.Timeout);
  }
  static disconnected() {
    return new Re("Cannot subscribe to data track when disconnected", xt.Disconnected);
  }
  // NOTE: this was introduced by web / there isn't a corresponding case in the rust version.
  static cancelled() {
    return new Re("Subscription to data track cancelled by caller", xt.Cancelled);
  }
}
const Pr = me(ne.DataTracks);
class Cm {
  /**
   * Creates a new pipeline with the given options.
   */
  constructor(e) {
    var t, n;
    const r = e.e2eeManager !== null;
    if (e.info.usesE2ee !== r)
      throw new Error("IncomingDataTrackPipeline: DataTrackInfo.usesE2ee must match presence of decryptionProvider");
    const s = new Hi();
    this.publisherIdentity = e.publisherIdentity, this.e2eeManager = (t = e.e2eeManager) !== null && t !== void 0 ? t : null, this.depacketizer = s, this.options = (n = e.pipelineOptions) !== null && n !== void 0 ? n : {};
  }
  updateE2eeManager(e) {
    this.e2eeManager = e;
  }
  setOptions(e) {
    this.options = e;
  }
  processPacket(e) {
    return p(this, void 0, void 0, function* () {
      const t = this.depacketize(e);
      if (!t)
        return null;
      const n = yield this.decryptIfNeeded(t);
      return n || null;
    });
  }
  /**
   * Depacketize the given frame, log if a drop occurs.
   */
  depacketize(e) {
    let t;
    try {
      t = this.depacketizer.push(e, {
        throwOnInterruption: !1,
        maxPartialFrames: this.options.maxPartialFrames
      });
    } catch (n) {
      return Pr.warn("Data frame depacketize error: ".concat(n)), null;
    }
    return t;
  }
  /**
   * Decrypt the frame's payload if E2EE is enabled for this track.
   */
  decryptIfNeeded(e) {
    return p(this, void 0, void 0, function* () {
      var t, n;
      const r = this.e2eeManager;
      if (!r)
        return e;
      const s = (n = (t = e.extensions) === null || t === void 0 ? void 0 : t.e2ee) !== null && n !== void 0 ? n : null;
      if (!s)
        return Pr.error("Missing E2EE meta"), null;
      let a;
      try {
        a = yield r.handleEncryptedData(e.payload, s.iv, this.publisherIdentity, s.keyIndex);
      } catch (o) {
        return Pr.error("Error decrypting packet: ".concat(o)), null;
      }
      return e.payload = a.payload, e;
    });
  }
}
const oe = me(ne.DataTracks), wm = 1e4, Em = 16;
class _m extends Me.EventEmitter {
  constructor(e) {
    var t;
    super(), this.descriptors = /* @__PURE__ */ new Map(), this.subscriptionHandles = /* @__PURE__ */ new Map(), this.e2eeManager = (t = e == null ? void 0 : e.e2eeManager) !== null && t !== void 0 ? t : null;
  }
  /** @internal */
  updateE2eeManager(e) {
    this.e2eeManager = e;
    for (const t of this.descriptors.values())
      t.subscription.type === "active" && t.subscription.pipeline.updateE2eeManager(e);
  }
  /** @internal */
  setPipelineOptions(e, t) {
    const n = this.descriptors.get(e);
    if (!n) {
      oe.warn("Unknown track ".concat(e, ", cannot set pipeline options."));
      return;
    }
    n.pipelineOptions = t, n.subscription.type === "active" && n.subscription.pipeline.setOptions(t);
  }
  /** Allocates a ReadableStream which emits when a new {@link DataTrackFrame} is received from the
   * SFU. The SFU subscription is initiated lazily when the stream is created.
   *
   * @returns A tuple of the ReadableStream and a Promise that resolves once the SFU subscription
   * is fully established / the stream is ready to receive frames.
   *
   * @internal
   **/
  openSubscriptionStream(e, t) {
    let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Em, r = null;
    const s = new ye(), a = this.descriptors.get(e), o = () => {
      t == null || t.removeEventListener("abort", d);
    }, c = () => {
      if (o(), !r) {
        oe.warn("ReadableStream subscribed to ".concat(e, " was not started."));
        return;
      }
      if (!a || this.descriptors.get(a.info.sid) !== a) {
        oe.warn("Unknown track ".concat(e, ", skipping cancel..."));
        return;
      }
      if (a.subscription.type !== "active") {
        oe.warn("Subscription for track ".concat(e, " is not active, skipping cancel..."));
        return;
      }
      a.subscription.streamControllers.delete(r), a.subscription.streamControllers.size === 0 && this.unSubscribeRequest(a.info.sid);
    }, d = () => {
      var u;
      r && ((a == null ? void 0 : a.subscription.type) === "active" && a.subscription.streamControllers.delete(r), r.error(Re.cancelled()), (u = s.reject) === null || u === void 0 || u.call(s, Re.cancelled()), c());
    };
    return [new ReadableStream({
      start: (u) => {
        r = u, this.subscribeRequest(e, t).then(() => p(this, void 0, void 0, function* () {
          var h, f, g;
          if (!a || this.descriptors.get(a.info.sid) !== a) {
            oe.error("Unknown track ".concat(e));
            const m = Re.disconnected();
            u.error(m), (h = s.reject) === null || h === void 0 || h.call(s, m);
            return;
          }
          if (a.subscription.type !== "active") {
            oe.error("Subscription for track ".concat(e, " is not active"));
            const m = Re.disconnected();
            u.error(m), (f = s.reject) === null || f === void 0 || f.call(s, m);
            return;
          }
          if (t != null && t.aborted) {
            d();
            return;
          }
          t == null || t.addEventListener("abort", d), a.subscription.streamControllers.set(u, o), (g = s.resolve) === null || g === void 0 || g.call(s);
        })).catch((h) => {
          var f;
          u.error(h), (f = s.reject) === null || f === void 0 || f.call(s, h);
        });
      },
      cancel: () => {
        c();
      }
    }, new CountQueuingStrategy({
      highWaterMark: n
    })), s.promise];
  }
  /** Client requested to subscribe to a data track.
   *
   * This is sent when the user calls {@link RemoteDataTrack.subscribe}.
   *
   * Only the first request to subscribe to a given track incurs meaningful overhead; subsequent
   * requests simply attach an additional receiver to the broadcast channel, allowing them to consume
   * frames from the existing subscription pipeline.
   */
  subscribeRequest(e, t) {
    return p(this, void 0, void 0, function* () {
      const n = this.descriptors.get(e);
      if (!n)
        throw new Error("Cannot subscribe to unknown track");
      const r = (s, a, o) => p(this, void 0, void 0, function* () {
        if (s.subscription.type === "active")
          return;
        if (s.subscription.type !== "pending")
          throw new Error("Descriptor for track ".concat(e, " is not pending, found ").concat(s.subscription.type));
        const c = wd([a, o].filter((u) => typeof u < "u")), d = new ye();
        s.subscription.completionFuture.promise.then(() => {
          var u;
          return (u = d.resolve) === null || u === void 0 ? void 0 : u.call(d);
        }).catch((u) => {
          var h;
          return (h = d.reject) === null || h === void 0 ? void 0 : h.call(d, u);
        });
        const l = () => {
          var u;
          if (s.subscription.type === "pending") {
            if (s.subscription.pendingRequestCount -= 1, o != null && o.aborted) {
              s.subscription.cancel();
              return;
            }
            if (s.subscription.pendingRequestCount <= 0) {
              s.subscription.cancel();
              return;
            }
            (u = d.reject) === null || u === void 0 || u.call(d, Re.cancelled());
          }
        };
        c.aborted && l(), c.addEventListener("abort", l), yield d.promise, c.removeEventListener("abort", l);
      });
      switch (n.subscription.type) {
        case "none": {
          n.subscription = {
            type: "pending",
            completionFuture: new ye(),
            pendingRequestCount: 1,
            cancel: () => {
              var a, o;
              const c = n.subscription;
              n.subscription = {
                type: "none"
              }, this.emit("sfuUpdateSubscription", {
                sid: n.info.sid,
                subscribe: !1
              }), c.type === "pending" && ((o = (a = c.completionFuture).reject) === null || o === void 0 || o.call(a, s.aborted ? Re.timeout() : (
                // NOTE: the below cancelled case was introduced by web / there isn't a corresponding case in the rust version.
                Re.cancelled()
              )));
            }
          }, this.emit("sfuUpdateSubscription", {
            sid: e,
            subscribe: !0
          });
          const s = Vs(wm);
          yield r(n, t, s);
          return;
        }
        case "pending": {
          n.subscription.pendingRequestCount += 1, yield r(n, t);
          return;
        }
        case "active":
          return;
      }
    });
  }
  /**
   * Get information about all currently subscribed tracks.
   * @internal */
  querySubscribed() {
    return p(this, void 0, void 0, function* () {
      return Array.from(this.descriptors.values()).filter((t) => t.subscription.type === "active").map((t) => [t.info, t.publisherIdentity]);
    });
  }
  /** Client requested to unsubscribe from a data track. */
  unSubscribeRequest(e) {
    var t;
    const n = this.descriptors.get(e);
    if (!n)
      throw new Error("Cannot subscribe to unknown track");
    if (n.subscription.type !== "active") {
      oe.warn("Unexpected descriptor state in unSubscribeRequest, expected active, found ".concat((t = n.subscription) === null || t === void 0 ? void 0 : t.type));
      return;
    }
    this.closeStreamControllers(n.subscription.streamControllers, e);
    const r = n.subscription;
    n.subscription = {
      type: "none"
    }, this.subscriptionHandles.delete(r.subcriptionHandle), this.emit("sfuUpdateSubscription", {
      sid: e,
      subscribe: !1
    });
  }
  /** Detach abort-signal listeners and close all downstream stream controllers for an active
   * subscription. Used when the subscription is being torn down by the manager (unsubscribe,
   * unpublish, or shutdown). */
  closeStreamControllers(e, t) {
    for (const r of e) {
      var n = x(r, 2);
      const s = n[0], a = n[1];
      a();
      try {
        s.close();
      } catch (o) {
        oe.warn("Failed to close readable stream for track ".concat(t, ": ").concat(o));
      }
    }
  }
  /** SFU notification that track publications have changed.
   *
   * This event is produced from both {@link JoinResponse} and {@link ParticipantUpdate}
   * to provide a complete view of remote participants' track publications:
   *
   * - From a `JoinResponse`, it captures the initial set of tracks published when a participant joins.
   * - From a `ParticipantUpdate`, it captures subsequent changes (i.e., new tracks being
   *   published and existing tracks unpublished).
   */
  receiveSfuPublicationUpdates(e) {
    return p(this, void 0, void 0, function* () {
      if (e.size === 0)
        return;
      const t = /* @__PURE__ */ new Map();
      for (const s of e.entries()) {
        var n = x(s, 2);
        const a = n[0], o = n[1], c = /* @__PURE__ */ new Set();
        for (const d of o)
          c.add(d.sid), !this.descriptors.has(d.sid) && (this.handleSidReassigned(a, d) || (yield this.handleTrackPublished(a, d)));
        t.set(a, c);
      }
      for (const s of t.entries()) {
        var r = x(s, 2);
        const a = r[0], o = r[1];
        let d = Array.from(this.descriptors.entries()).filter((l) => {
          let u = x(l, 2);
          return u[0], u[1].publisherIdentity === a;
        }).map((l) => x(l, 1)[0]).filter((l) => !o.has(l));
        for (const l of d)
          this.handleTrackUnpublished(l);
      }
    });
  }
  /**
   * Get information about all currently remotely published tracks which could be subscribed to.
   * @internal */
  queryPublications() {
    return p(this, void 0, void 0, function* () {
      return Array.from(this.descriptors.values()).map((e) => e.info);
    });
  }
  handleTrackPublished(e, t) {
    return p(this, void 0, void 0, function* () {
      if (this.descriptors.has(t.sid)) {
        oe.error("Existing descriptor for track ".concat(t.sid));
        return;
      }
      let n = {
        info: t,
        publisherIdentity: e,
        subscription: {
          type: "none"
        },
        pipelineOptions: {}
      };
      this.descriptors.set(n.info.sid, n);
      const r = new Gd(n.info, this, {
        publisherIdentity: e
      });
      this.emit("trackPublished", {
        track: r
      });
    });
  }
  /**
   * Detects and handles SID reassignment, which occurs when the publisher
   * republishes its tracks after a full reconnect.
   *
   * Returns `true` if an SID reassignment occurred, `false` otherwise.
   */
  handleSidReassigned(e, t) {
    const n = Array.from(this.descriptors.entries()).find((u) => {
      let h = x(u, 2);
      h[0];
      let f = h[1];
      return f.publisherIdentity === e && f.info.pubHandle === t.pubHandle;
    });
    if (!n)
      return !1;
    const r = x(n, 2), s = r[0], a = r[1], o = a.info, c = o.name, d = o.usesE2ee;
    if (c !== t.name || d !== t.usesE2ee)
      return oe.warn("Info mismatch for ".concat(s, ", treating as new publication")), !1;
    const l = t.sid;
    if (oe.debug("SID reassigned: ".concat(s, " -> ").concat(l)), !this.descriptors.delete(s))
      return !1;
    switch (a.info.sid = l, a.subscription.type) {
      case "none":
        break;
      case "pending":
      case "active":
        this.emit("sfuUpdateSubscription", {
          sid: l,
          subscribe: !0
        });
        break;
    }
    return a.subscription.type === "active" && this.subscriptionHandles.set(a.subscription.subcriptionHandle, l), this.descriptors.set(l, a), !0;
  }
  handleTrackUnpublished(e) {
    const t = this.descriptors.get(e);
    if (!t) {
      oe.error("Unknown track ".concat(e));
      return;
    }
    this.descriptors.delete(e), t.subscription.type === "active" && (this.closeStreamControllers(t.subscription.streamControllers, e), this.subscriptionHandles.delete(t.subscription.subcriptionHandle)), this.emit("trackUnpublished", {
      sid: e,
      publisherIdentity: t.publisherIdentity
    });
  }
  /** SFU notification that handles have been assigned for requested subscriptions. */
  receivedSfuSubscriberHandles(e) {
    for (const n of e.entries()) {
      var t = x(n, 2);
      const r = t[0], s = t[1];
      this.registerSubscriberHandle(r, s);
    }
  }
  registerSubscriberHandle(e, t) {
    var n, r;
    const s = this.descriptors.get(t);
    if (!s) {
      oe.error("Unknown track ".concat(t));
      return;
    }
    switch (s.subscription.type) {
      case "none": {
        oe.warn("No subscription for ".concat(t));
        return;
      }
      case "active": {
        this.subscriptionHandles.delete(s.subscription.subcriptionHandle), s.subscription.subcriptionHandle = e, this.subscriptionHandles.set(e, t);
        return;
      }
      case "pending": {
        oe.debug("data track subscription activated", {
          sid: t,
          handle: e
        });
        const a = new Cm({
          info: s.info,
          publisherIdentity: s.publisherIdentity,
          e2eeManager: this.e2eeManager,
          pipelineOptions: s.pipelineOptions
        }), o = s.subscription;
        s.subscription = {
          type: "active",
          subcriptionHandle: e,
          pipeline: a,
          streamControllers: /* @__PURE__ */ new Map()
        }, this.subscriptionHandles.set(e, t), (r = (n = o.completionFuture).resolve) === null || r === void 0 || r.call(n);
      }
    }
  }
  /** Packet has been received over the transport. */
  packetReceived(e) {
    return p(this, void 0, void 0, function* () {
      let t;
      try {
        var n = Wi.fromBinary(e), r = x(n, 1);
        t = r[0];
      } catch (c) {
        oe.error("Failed to deserialize packet: ".concat(c));
        return;
      }
      const s = this.subscriptionHandles.get(t.header.trackHandle);
      if (!s) {
        oe.warn("Unknown subscriber handle ".concat(t.header.trackHandle));
        return;
      }
      const a = this.descriptors.get(s);
      if (!a) {
        oe.error("Missing descriptor for track ".concat(s));
        return;
      }
      if (a.subscription.type !== "active") {
        oe.warn("Received packet for track ".concat(s, " without active subscription"));
        return;
      }
      const o = yield a.subscription.pipeline.processPacket(t);
      if (o)
        for (const c of a.subscription.streamControllers.keys()) {
          if (c.desiredSize !== null && c.desiredSize <= 0) {
            oe.warn("Cannot send frame to subscribers: readable stream is full (desiredSize is ".concat(c.desiredSize, "). To increase this threshold, set a higher 'options.highWaterMark' when calling .subscribe()."));
            continue;
          }
          const d = Wd.lossyIntoFrame(o);
          c.enqueue(d);
        }
    });
  }
  /** Resend all subscription updates.
   *
   * This must be sent after a full reconnect to ensure the SFU knows which
   * tracks are subscribed to locally.
   */
  resendSubscriptionUpdates() {
    for (const t of this.descriptors) {
      var e = x(t, 2);
      const n = e[0];
      e[1].subscription.type !== "none" && this.emit("sfuUpdateSubscription", {
        sid: n,
        subscribe: !0
      });
    }
  }
  /** Called when a remote participant is disconnected so that any pending data tracks can be
   * cancelled. */
  handleRemoteParticipantDisconnected(e) {
    var t, n;
    for (const r of this.descriptors.values())
      if (r.publisherIdentity === e)
        switch (r.subscription.type) {
          case "none":
            break;
          case "pending":
            (n = (t = r.subscription.completionFuture).reject) === null || n === void 0 || n.call(t, Re.disconnected());
            break;
          case "active":
            this.unSubscribeRequest(r.info.sid);
            break;
        }
  }
  /** Resets the manager, ending any subscriptions, and getting it ready for the next room
   * connection.  */
  reset() {
    var e, t;
    for (const n of this.descriptors.values())
      this.emit("trackUnpublished", {
        sid: n.info.sid,
        publisherIdentity: n.publisherIdentity
      }), n.subscription.type === "pending" && ((t = (e = n.subscription.completionFuture).reject) === null || t === void 0 || t.call(e, Re.disconnected())), n.subscription.type === "active" && this.closeStreamControllers(n.subscription.streamControllers, n.info.sid);
    this.descriptors.clear(), this.subscriptionHandles.clear();
  }
}
class Ki extends Fe {
  constructor(e, t, n) {
    super(19, e, n), this.name = "DataTrackPacketizerError", this.reason = t, this.reasonName = Ii[t];
  }
  static mtuTooShort() {
    return new Ki("MTU is too short to send frame", Ii.MtuTooShort);
  }
}
var Ii;
(function(i) {
  i[i.MtuTooShort = 0] = "MtuTooShort";
})(Ii || (Ii = {}));
class Js {
  constructor(e, t) {
    this.sequence = ze.u16(0), this.frameNumber = ze.u16(0), this.clock = At.rtpStartingNow(an.rtpRandom()), this.handle = e, this.mtuSizeBytes = t;
  }
  /** @internal */
  static computeFrameMarker(e, t) {
    return t <= 1 ? Z.Single : e === 0 ? Z.Start : e === t - 1 ? Z.Final : Z.Inter;
  }
  /** Generates a series of packets for the specified {@link DataTrackFrameInternal}.
   *
   * NOTE: The return value of this function is a generator, so it can be lazily ran if desired,
   * or converted to an array with {@link Array.from}.
   */
  *packetize(e, t) {
    var n;
    const r = this.frameNumber.getThenIncrement(), s = {
      marker: Z.Inter,
      trackHandle: this.handle,
      sequence: ze.u16(0),
      frameNumber: r,
      timestamp: (n = t == null ? void 0 : t.now) !== null && n !== void 0 ? n : this.clock.now(),
      extensions: e.extensions
    }, a = new Hn(s).toBinaryLengthBytes();
    if (a >= this.mtuSizeBytes)
      throw Ki.mtuTooShort();
    const o = this.mtuSizeBytes - a, c = Math.ceil(e.payload.byteLength / o);
    for (let l = 0, u = 0; u < e.payload.byteLength; d = [l + 1, u + o], l = d[0], u = d[1], d) {
      var d;
      const h = this.sequence.getThenIncrement(), f = new Hn(Object.assign(Object.assign({}, s), {
        marker: Js.computeFrameMarker(l, c),
        sequence: h
      })), g = Math.min(
        // All but the last packet will be max length ...
        o,
        // ... and the last packet will be as long as it needs to be to finish out the buffer.
        e.payload.byteLength - u
      ), m = new Uint8Array(e.payload.buffer, e.payload.byteOffset + u, g);
      yield new Wi(f, m);
    }
  }
}
var je;
(function(i) {
  i[i.NotAllowed = 0] = "NotAllowed", i[i.DuplicateName = 1] = "DuplicateName", i[i.Timeout = 2] = "Timeout", i[i.LimitReached = 3] = "LimitReached", i[i.Disconnected = 4] = "Disconnected", i[i.Cancelled = 5] = "Cancelled", i[i.InvalidName = 6] = "InvalidName", i[i.Unknown = 7] = "Unknown";
})(je || (je = {}));
class he extends Fe {
  constructor(e, t, n) {
    super(21, e, n), this.name = "DataTrackPublishError", this.reason = t, this.reasonName = je[t], this.rawMessage = n == null ? void 0 : n.rawMessage;
  }
  static notAllowed(e) {
    return new he("Data track publishing unauthorized", je.NotAllowed, {
      rawMessage: e
    });
  }
  static duplicateName(e) {
    return new he("Track name already taken", je.DuplicateName, {
      rawMessage: e
    });
  }
  static invalidName(e) {
    return new he("Track name is invalid", je.InvalidName, {
      rawMessage: e
    });
  }
  static timeout() {
    return new he("Publish data track timed-out. Does the LiveKit server support data tracks?", je.Timeout);
  }
  static limitReached(e) {
    return new he("Data track publication limit reached", je.LimitReached, {
      rawMessage: e
    });
  }
  static unknown(e, t) {
    return new he("Received RequestResponse for publishDataTrack, but reason was unrecognised (".concat(e, ", ").concat(t, ")"), je.Unknown);
  }
  static disconnected() {
    return new he("Room disconnected", je.Disconnected);
  }
  // NOTE: this was introduced by web / there isn't a corresponding case in the rust version.
  static cancelled() {
    return new he("Publish data track cancelled by caller", je.Cancelled);
  }
}
var Dn;
(function(i) {
  i[i.TrackUnpublished = 0] = "TrackUnpublished", i[i.Dropped = 1] = "Dropped";
})(Dn || (Dn = {}));
class yt extends Fe {
  constructor(e, t, n) {
    super(22, e, n), this.name = "DataTrackPushFrameError", this.reason = t, this.reasonName = Dn[t];
  }
  static trackUnpublished() {
    return new yt("Track is no longer published", Dn.TrackUnpublished);
  }
  static dropped(e) {
    return new yt("Frame was dropped", Dn.Dropped, {
      cause: e
    });
  }
}
var On;
(function(i) {
  i[i.Packetizer = 0] = "Packetizer", i[i.Encryption = 1] = "Encryption";
})(On || (On = {}));
class Kn extends Fe {
  constructor(e, t, n) {
    super(21, e, n), this.name = "DataTrackOutgoingPipelineError", this.reason = t, this.reasonName = On[t];
  }
  static packetizer(e) {
    return new Kn("Error packetizing frame", On.Packetizer, {
      cause: e
    });
  }
  static encryption(e) {
    return new Kn("Error encrypting frame", On.Encryption, {
      cause: e
    });
  }
}
class Gi {
  /** @internal */
  constructor(e, t) {
    this.trackSymbol = Hd, this.isLocal = !0, this.typeSymbol = Kd, this.handle = null, this.log = V, this.flushedFuture = new ye(), this.isFlushed = !0, this.handleManagerReset = () => {
      var n, r;
      (r = (n = this.flushedFuture).resolve) === null || r === void 0 || r.call(n), this.manager.off("packetsFlushedChange", this.handleManagerPacketsFlushedChange), this.manager.off("reset", this.handleManagerReset);
    }, this.handleManagerPacketsFlushedChange = (n) => {
      var r, s;
      this.isFlushed = n.isFlushed, n.isFlushed && ((s = (r = this.flushedFuture).resolve) === null || s === void 0 || s.call(r), this.flushedFuture = new ye());
    }, this.options = e, this.manager = t, this.log = me(ne.DataTracks), this.manager.on("packetsFlushedChange", this.handleManagerPacketsFlushedChange), this.manager.on("reset", this.handleManagerReset);
  }
  /** @internal */
  static withExplicitHandle(e, t, n) {
    const r = new Gi(e, t);
    return r.handle = n, r;
  }
  /** Metrics about the data track publication. */
  get info() {
    const e = this.descriptor;
    if ((e == null ? void 0 : e.type) === "active")
      return e.info;
  }
  /** The raw descriptor from the manager containing the internal state for this local track. */
  get descriptor() {
    return this.handle ? this.manager.getDescriptor(this.handle) : null;
  }
  /**
   * Publish the track to the SFU. This must be done before calling {@link tryPush} for the first time.
   * @internal
   * */
  publish(e) {
    return p(this, void 0, void 0, function* () {
      try {
        this.handle = yield this.manager.publishRequest(this.options, e);
      } catch (t) {
        throw t;
      }
    });
  }
  isPublished() {
    var e;
    return ((e = this.descriptor) === null || e === void 0 ? void 0 : e.type) === "active" && this.descriptor.publishState !== "unpublished";
  }
  /** Try pushing a frame to subscribers of the track.
   *
   * Pushing a frame can fail for several reasons:
   *
   * - The track has been unpublished by the local participant or SFU
   * - The room is no longer connected
   */
  tryPush(e) {
    if (!this.handle)
      throw yt.trackUnpublished();
    const t = Wd.from(e);
    try {
      return this.manager.tryProcessAndSend(this.handle, t);
    } catch (n) {
      throw n;
    }
  }
  /**
   * When called, waits for all in flight packets to be sent before resolving.
   *
   * Use this to:
   *
   * 1. Send frames exactly in order:
   * ```ts
   * await track.tryPush(/* ... *\/);
   * await track.flush();
   * await track.tryPush(/* ... *\/);
   * await track.flush();
   * // ... etc ...
   * ```
   *
   * 2. Wait for frames to all be delivered before unpublishing a local data track:
   *
   * ```ts
   * await track.tryPush(/* ... *\/);
   * await track.tryPush(/* ... *\/);
   * await track.tryPush(/* ... *\/);
   * // ... etc ...
   * await track.flush();
   * await track.unpublish();
   * ```
   **/
  flush() {
    return p(this, void 0, void 0, function* () {
      if (!this.isFlushed)
        return this.flushedFuture.promise;
    });
  }
  /**
   * Unpublish the track from the SFU. Once this is called, any further calls to {@link tryPush}
   * will fail.
   * */
  unpublish() {
    return p(this, void 0, void 0, function* () {
      if (!this.handle) {
        V.warn('Data track "'.concat(this.options.name, '" is not published, so unpublishing has no effect.'));
        return;
      }
      try {
        yield this.manager.unpublishRequest(this.handle);
      } catch (e) {
        throw e;
      }
    });
  }
}
class zi {
  constructor(e) {
    this.e2eeManager = e.e2eeManager, this.packetizer = new Js(e.info.pubHandle, zi.TRANSPORT_MTU_BYTES);
  }
  updateE2eeManager(e) {
    this.e2eeManager = e;
  }
  processFrame(e) {
    return wc(this, arguments, function* () {
      const n = yield ht(this.encryptIfNeeded(e));
      try {
        yield ht(yield* oh(Ne(this.packetizer.packetize(n))));
      } catch (r) {
        throw r instanceof Ki ? Kn.packetizer(r) : r;
      }
    });
  }
  encryptIfNeeded(e) {
    return p(this, void 0, void 0, function* () {
      if (!this.e2eeManager)
        return e;
      let t;
      try {
        t = yield this.e2eeManager.encryptData(e.payload);
      } catch (n) {
        throw Kn.encryption(n);
      }
      return e.payload = t.payload, e.extensions.e2ee = new Ge(t.keyIndex, t.iv), e;
    });
  }
}
zi.TRANSPORT_MTU_BYTES = 16e3;
const Le = me(ne.DataTracks), _o = {
  pending() {
    return {
      type: "pending",
      completionFuture: new ye()
    };
  },
  active(i, e) {
    return {
      type: "active",
      info: i,
      publishState: "published",
      pipeline: new zi({
        info: i,
        e2eeManager: e
      }),
      unpublishingFuture: new ye()
    };
  }
}, Pm = 1e4;
class Qs extends Me.EventEmitter {
  constructor(e) {
    var t;
    super(), this.handleAllocator = new Ff(), this.descriptors = /* @__PURE__ */ new Map(), this.inFlightPacketCounter = /* @__PURE__ */ new Map(), this.e2eeManager = (t = e == null ? void 0 : e.e2eeManager) !== null && t !== void 0 ? t : null;
  }
  static withDescriptors(e) {
    const t = new Qs();
    return t.descriptors = e, t;
  }
  /** @internal */
  updateE2eeManager(e) {
    this.e2eeManager = e;
    for (const t of this.descriptors.values())
      t.type === "active" && t.pipeline.updateE2eeManager(e);
  }
  /**
   * Used by attached {@link LocalDataTrack} instances to query their associated descriptor info.
   * @internal
   */
  getDescriptor(e) {
    var t;
    return (t = this.descriptors.get(e)) !== null && t !== void 0 ? t : null;
  }
  /** Used by attached {@link LocalDataTrack} instances to broadcast data track packets to other
   * subscribers.
   * @internal
   */
  tryProcessAndSend(e, t) {
    return p(this, void 0, void 0, function* () {
      var n, r, s, a, o;
      const c = this.getDescriptor(e);
      if ((c == null ? void 0 : c.type) !== "active" || c.publishState === "unpublished")
        throw yt.trackUnpublished();
      if (c.publishState === "republishing")
        throw yt.dropped("Data track republishing");
      try {
        try {
          for (var d = !0, l = Ne(c.pipeline.processFrame(t)), u; u = yield l.next(), n = u.done, !n; d = !0) {
            a = u.value, d = !1;
            const h = a, f = (o = this.inFlightPacketCounter.get(e)) !== null && o !== void 0 ? o : 0;
            this.inFlightPacketCounter.set(e, f + 1), f === 0 && this.emit("packetsFlushedChange", {
              handle: e,
              isFlushed: !1
            }), this.emit("packetAvailable", {
              handle: e,
              bytes: h.toBinary()
            });
          }
        } catch (h) {
          r = {
            error: h
          };
        } finally {
          try {
            !d && !n && (s = l.return) && (yield s.call(l));
          } finally {
            if (r) throw r.error;
          }
        }
      } catch (h) {
        throw yt.dropped(h);
      }
    });
  }
  /** The client has sent a packet over the rtc data channel. This signal is used for determining
   * once all packets are sent and a data track has been "flushed".
   *
   * @internal */
  handlePacketSendComplete(e) {
    var t;
    let r = ((t = this.inFlightPacketCounter.get(e)) !== null && t !== void 0 ? t : 0) - 1;
    r < 0 && (Le.warn("OutgoingDataTrackManager.handlePacketSendComplete: inFlightPacketCounter was decremented below 0 (got ".concat(this.inFlightPacketCounter, " - resetting to 0. Were more packets send than were emitted?")), r = 0), this.inFlightPacketCounter.set(e, r), r === 0 && this.emit("packetsFlushedChange", {
      handle: e,
      isFlushed: !0
    });
  }
  /**
   * Client requested to publish a track.
   *
   * If the LiveKit server is too old and doesn't support data tracks, a
   * {@link DataTrackPublishError#timeout} will be thrown.
   *
   * @internal
   **/
  publishRequest(e, t) {
    return p(this, void 0, void 0, function* () {
      const n = this.handleAllocator.get();
      if (!n)
        throw he.limitReached();
      const r = Vs(Pm), s = t ? wd([t, r]) : r;
      if (this.descriptors.has(n))
        throw new Error("Descriptor for handle already exists");
      const a = _o.pending();
      this.descriptors.set(n, a);
      const o = () => {
        var c, d;
        const l = this.descriptors.get(n);
        if (!l) {
          Le.warn("No descriptor for ".concat(n));
          return;
        }
        this.descriptors.delete(n), this.emit("sfuUnpublishRequest", {
          handle: n
        }), l.type === "pending" && ((d = (c = l.completionFuture).reject) === null || d === void 0 || d.call(c, r.aborted ? he.timeout() : (
          // NOTE: the below cancelled case was introduced by web / there isn't a corresponding case in the rust version.
          he.cancelled()
        )));
      };
      return s.aborted ? (o(), a.completionFuture.promise.then(
        () => n
        /* no-op, makes typescript happy */
      )) : (s.addEventListener("abort", o), this.emit("sfuPublishRequest", {
        handle: n,
        name: e.name,
        usesE2ee: this.e2eeManager !== null
      }), yield a.completionFuture.promise, s.removeEventListener("abort", o), this.emit("trackPublished", {
        track: Gi.withExplicitHandle(e, this, n)
      }), n);
    });
  }
  /**
   * Get information about all currently published tracks.
   * @internal
   **/
  queryPublished() {
    return Array.from(this.descriptors.values()).filter((t) => t.type === "active").map((t) => t.info);
  }
  /**
   * Client request to unpublish a track.
   * @internal
   **/
  unpublishRequest(e) {
    return p(this, void 0, void 0, function* () {
      const t = this.descriptors.get(e);
      if (!t) {
        Le.warn("No descriptor for ".concat(e));
        return;
      }
      if (t.type !== "active") {
        Le.warn("Track ".concat(e, " not active"));
        return;
      }
      this.emit("sfuUnpublishRequest", {
        handle: e
      }), yield t.unpublishingFuture.promise, this.inFlightPacketCounter.delete(e), this.emit("trackUnpublished", {
        sid: t.info.sid
      });
    });
  }
  /**
   * SFU responded to a request to publish a data track.
   * @internal
   **/
  receivedSfuPublishResponse(e, t) {
    var n, r, s, a;
    const o = this.descriptors.get(e);
    if (!o) {
      Le.warn("No descriptor for ".concat(e));
      return;
    }
    switch (this.descriptors.delete(e), o.type) {
      case "pending": {
        if (t.type === "ok") {
          const c = t.data;
          Le.debug("SFU accepted publish request for handle ".concat(e), {
            sid: c.sid
          });
          const d = c.usesE2ee ? this.e2eeManager : null;
          this.descriptors.set(c.pubHandle, _o.active(c, d)), (r = (n = o.completionFuture).resolve) === null || r === void 0 || r.call(n);
        } else
          Le.debug("SFU rejected publish request for handle ".concat(e), {
            error: t.error
          }), (a = (s = o.completionFuture).reject) === null || a === void 0 || a.call(s, t.error);
        return;
      }
      case "active": {
        if (o.publishState !== "republishing") {
          Le.warn("Track ".concat(e, " already active"));
          return;
        }
        if (t.type === "error") {
          Le.warn("Republish failed for track ".concat(e));
          return;
        }
        Le.debug("Track ".concat(e, " republished")), o.info.sid = t.data.sid, o.publishState = "published", this.descriptors.set(o.info.pubHandle, o);
      }
    }
  }
  /**
   * SFU notification that a track has been unpublished.
   * @internal
   **/
  receivedSfuUnpublishResponse(e) {
    var t, n;
    const r = this.descriptors.get(e);
    if (!r) {
      Le.warn("No descriptor for ".concat(e));
      return;
    }
    if (this.descriptors.delete(e), r.type !== "active") {
      Le.warn("Track ".concat(e, " not active"));
      return;
    }
    r.publishState = "unpublished", (n = (t = r.unpublishingFuture).resolve) === null || n === void 0 || n.call(t);
  }
  /** Republish all tracks.
   *
   * This must be sent after a full reconnect in order for existing publications
   * to be recognized by the SFU. Each republished track will be assigned a new SID.
   * @internal
   */
  sfuWillRepublishTracks() {
    var e, t;
    for (const r of this.descriptors.entries()) {
      var n = x(r, 2);
      const s = n[0], a = n[1];
      switch (a.type) {
        case "pending":
          this.descriptors.delete(s), (t = (e = a.completionFuture).reject) === null || t === void 0 || t.call(e, he.disconnected());
          break;
        case "active":
          a.publishState = "republishing", this.emit("sfuPublishRequest", {
            handle: a.info.pubHandle,
            name: a.info.name,
            usesE2ee: a.info.usesE2ee
          });
      }
    }
  }
  /**
   * Reset's the state of the manager and all associated tracks. Run on room disconnect to get
   * the manager ready for the next room connection.
   * @internal
   **/
  reset() {
    return p(this, void 0, void 0, function* () {
      var e, t, n, r;
      this.handleAllocator.reset();
      for (const s of this.descriptors.values())
        switch (s.type) {
          case "pending":
            (t = (e = s.completionFuture).reject) === null || t === void 0 || t.call(e, he.disconnected());
            break;
          case "active":
            (r = (n = s.unpublishingFuture).resolve) === null || r === void 0 || r.call(n), yield this.unpublishRequest(s.info.pubHandle);
            break;
        }
      this.descriptors.clear(), this.inFlightPacketCounter.clear(), this.emit("reset");
    });
  }
}
class z extends Error {
  /**
   * Creates an error object with the given code and message, plus an optional data payload.
   *
   * If thrown in an RPC method handler, the error will be sent back to the caller.
   *
   * Error codes 1001-1999 are reserved for built-in errors (see RpcError.ErrorCode for their meanings).
   */
  constructor(e, t, n, r) {
    super(t), this.code = e, this.message = Po(t, z.MAX_MESSAGE_BYTES), this.data = n ? Po(n, z.MAX_DATA_BYTES) : void 0, typeof (r == null ? void 0 : r.cause) < "u" && (this.cause = r == null ? void 0 : r.cause);
  }
  /**
   * @internal
   */
  static fromProto(e) {
    return new z(e.code, e.message, e.data);
  }
  /**
   * @internal
   */
  toProto() {
    return new ic({
      code: this.code,
      message: this.message,
      data: this.data
    });
  }
  /**
   * Creates an error object from the code, with an auto-populated message.
   *
   * @internal
   */
  static builtIn(e, t, n) {
    return new z(z.ErrorCode[e], z.ErrorMessage[e], t, n);
  }
}
z.MAX_MESSAGE_BYTES = 256;
z.MAX_DATA_BYTES = 15360;
z.ErrorCode = {
  APPLICATION_ERROR: 1500,
  CONNECTION_TIMEOUT: 1501,
  RESPONSE_TIMEOUT: 1502,
  RECIPIENT_DISCONNECTED: 1503,
  RESPONSE_PAYLOAD_TOO_LARGE: 1504,
  SEND_FAILED: 1505,
  UNSUPPORTED_METHOD: 1400,
  RECIPIENT_NOT_FOUND: 1401,
  REQUEST_PAYLOAD_TOO_LARGE: 1402,
  UNSUPPORTED_SERVER: 1403,
  UNSUPPORTED_VERSION: 1404
};
z.ErrorMessage = {
  APPLICATION_ERROR: "Application error in method handler",
  CONNECTION_TIMEOUT: "Connection timeout",
  RESPONSE_TIMEOUT: "Response timeout",
  RECIPIENT_DISCONNECTED: "Recipient disconnected",
  RESPONSE_PAYLOAD_TOO_LARGE: "Response payload too large",
  SEND_FAILED: "Failed to send",
  UNSUPPORTED_METHOD: "Method not supported at destination",
  RECIPIENT_NOT_FOUND: "Recipient not found",
  REQUEST_PAYLOAD_TOO_LARGE: "Request payload too large",
  UNSUPPORTED_SERVER: "RPC not supported by server",
  UNSUPPORTED_VERSION: "Unsupported RPC version"
};
const zd = 15360, Jd = "lk.rpc_request", Qd = "lk.rpc_response";
var ve;
(function(i) {
  i.RPC_REQUEST_ID = "lk.rpc_request_id", i.RPC_REQUEST_METHOD = "lk.rpc_request_method", i.RPC_REQUEST_RESPONSE_TIMEOUT_MS = "lk.rpc_request_response_timeout_ms", i.RPC_REQUEST_VERSION = "lk.rpc_request_version";
})(ve || (ve = {}));
const Rm = 1, Yd = 2;
function Ys(i) {
  return new TextEncoder().encode(i).length;
}
function Po(i, e) {
  if (Ys(i) <= e)
    return i;
  let t = 0, n = i.length;
  const r = new TextEncoder();
  for (; t < n; ) {
    const a = Math.floor((t + n + 1) / 2);
    r.encode(i.slice(0, a)).length <= e ? t = a : n = a - 1;
  }
  const s = t > 0 ? i.charCodeAt(t - 1) : 0;
  return s >= 55296 && s <= 56319 && (t -= 1), i.slice(0, t);
}
class Im extends Me.EventEmitter {
  constructor(e, t, n, r) {
    super(), this.pendingAcks = /* @__PURE__ */ new Map(), this.pendingResponses = /* @__PURE__ */ new Map(), this.log = e, this.outgoingDataStreamManager = t, this.getRemoteParticipantClientProtocol = n, this.getServerVersion = r;
  }
  performRpc(e) {
    return p(this, arguments, void 0, function(t) {
      var n = this;
      let r = t.destinationIdentity, s = t.method, a = t.payload, o = t.responseTimeout, c = o === void 0 ? 15e3 : o;
      return (function* () {
        const u = n.getRemoteParticipantClientProtocol(r);
        if (Ys(a) > zd && u < Hr)
          throw z.builtIn("REQUEST_PAYLOAD_TOO_LARGE");
        const f = n.getServerVersion();
        if (f && Qe(f, "1.8.0") < 0)
          throw z.builtIn("UNSUPPORTED_SERVER");
        const g = Math.max(c, 8e3), m = crypto.randomUUID(), y = new ye();
        let k = null;
        const S = setTimeout(() => {
          var b;
          n.pendingAcks.delete(m), (b = y.reject) === null || b === void 0 || b.call(y, z.builtIn("CONNECTION_TIMEOUT")), n.pendingResponses.delete(m), k !== null && clearTimeout(k);
        }, 7e3);
        n.pendingAcks.set(m, {
          resolve: () => {
            clearTimeout(S);
          },
          participantIdentity: r
        }), n.pendingResponses.set(m, {
          completionFuture: y,
          participantIdentity: r
        });
        const R = y.promise.finally(() => {
          k !== null && clearTimeout(k), n.pendingAcks.has(m) && (n.log.warn("RPC response received before ack", m), n.pendingAcks.delete(m), clearTimeout(S));
        });
        R.catch(() => {
        });
        try {
          yield n.publishRpcRequest(r, m, s, a, g, u);
        } catch (b) {
          throw clearTimeout(S), n.pendingAcks.delete(m), n.pendingResponses.delete(m), b;
        }
        return n.pendingResponses.has(m) && (k = setTimeout(() => {
          var b;
          n.pendingResponses.delete(m), (b = y.reject) === null || b === void 0 || b.call(y, z.builtIn("RESPONSE_TIMEOUT"));
        }, c)), [m, R];
      })();
    });
  }
  publishRpcRequest(e, t, n, r, s, a) {
    return p(this, void 0, void 0, function* () {
      if (a >= Hr) {
        yield this.outgoingDataStreamManager.sendText(r, {
          topic: Jd,
          destinationIdentities: [e],
          attributes: {
            [ve.RPC_REQUEST_ID]: t,
            [ve.RPC_REQUEST_METHOD]: n,
            [ve.RPC_REQUEST_RESPONSE_TIMEOUT_MS]: "".concat(s),
            [ve.RPC_REQUEST_VERSION]: "".concat(Yd)
          }
        });
        return;
      }
      this.emit("sendDataPacket", {
        packet: new we({
          destinationIdentities: [e],
          kind: Tt.RELIABLE,
          value: {
            case: "rpcRequest",
            value: new bs({
              id: t,
              method: n,
              payload: r,
              responseTimeoutMs: s,
              version: Rm
            })
          }
        })
      });
    });
  }
  /**
   * Handle an incoming data stream containing an RPC response payload.
   * @internal
   */
  handleIncomingDataStream(e, t, n) {
    return p(this, void 0, void 0, function* () {
      const r = n[ve.RPC_REQUEST_ID];
      if (!r) {
        this.log.warn("RPC data stream malformed: ".concat(ve.RPC_REQUEST_ID, " not set."));
        return;
      }
      const s = this.pendingResponses.get(r);
      if (s && s.participantIdentity !== t) {
        this.log.warn("RPC response stream for ".concat(r, " arrived from unexpected sender ").concat(t, ", expected ").concat(s.participantIdentity, ". Ignoring."));
        return;
      }
      let a;
      try {
        a = yield e.readAll();
      } catch (o) {
        this.log.warn("Error reading RPC response payload: ".concat(o)), this.handleIncomingRpcResponseFailure(r, z.builtIn("APPLICATION_ERROR", "Error reading RPC response payload", {
          cause: o
        }));
        return;
      }
      this.handleIncomingRpcResponseSuccess(r, a);
    });
  }
  /** @internal */
  handleIncomingRpcResponseSuccess(e, t) {
    var n, r;
    const s = this.pendingResponses.get(e);
    s ? ((r = (n = s.completionFuture).resolve) === null || r === void 0 || r.call(n, t), this.pendingResponses.delete(e)) : this.log.error("Response received for unexpected RPC request", e);
  }
  /** @internal */
  handleIncomingRpcResponseFailure(e, t) {
    var n, r;
    const s = this.pendingResponses.get(e);
    s ? ((r = (n = s.completionFuture).reject) === null || r === void 0 || r.call(n, t), this.pendingResponses.delete(e)) : this.log.error("Response received for unexpected RPC request", e);
  }
  /** @internal */
  handleIncomingRpcAck(e) {
    const t = this.pendingAcks.get(e);
    t ? (t.resolve(), this.pendingAcks.delete(e)) : this.log.error("Ack received for unexpected RPC request: ".concat(e));
  }
  /** @internal */
  handleParticipantDisconnected(e) {
    var t;
    for (const a of this.pendingAcks) {
      var n = x(a, 2);
      const o = n[0];
      n[1].participantIdentity === e && this.pendingAcks.delete(o);
    }
    for (const a of this.pendingResponses) {
      var r = x(a, 2);
      const o = r[0];
      var s = r[1];
      const c = s.participantIdentity, d = s.completionFuture;
      c === e && ((t = d.reject) === null || t === void 0 || t.call(d, z.builtIn("RECIPIENT_DISCONNECTED")), this.pendingResponses.delete(o));
    }
  }
}
class Mm extends Me.EventEmitter {
  constructor(e, t, n) {
    super(), this.rpcHandlers = /* @__PURE__ */ new Map(), this.log = e, this.outgoingDataStreamManager = t, this.getRemoteParticipantClientProtocol = n;
  }
  registerRpcMethod(e, t) {
    if (this.rpcHandlers.has(e))
      throw Error("RPC handler already registered for method ".concat(e, ", unregisterRpcMethod before trying to register again"));
    this.rpcHandlers.set(e, t);
  }
  unregisterRpcMethod(e) {
    this.rpcHandlers.delete(e);
  }
  /**
   * Handle an incoming RPCRequest message containing a payload.
   * This handles "version 1" of rpc requests.
   * @internal
   */
  handleIncomingRpcRequest(e, t) {
    return p(this, void 0, void 0, function* () {
      var n;
      if (this.publishRpcAck(e, t.id), t.version !== 1) {
        this.publishRpcResponsePacket(e, t.id, null, z.builtIn("UNSUPPORTED_VERSION"));
        return;
      }
      const r = this.rpcHandlers.get(t.method);
      if (!r) {
        this.publishRpcResponsePacket(e, t.id, null, z.builtIn("UNSUPPORTED_METHOD"));
        return;
      }
      let s;
      try {
        s = yield r({
          requestId: t.id,
          callerIdentity: e,
          payload: t.payload,
          responseTimeout: t.responseTimeoutMs
        });
      } catch (a) {
        let o;
        a instanceof z ? o = a : (this.log.warn("Uncaught error returned by RPC handler for ".concat(t.method, ". Returning APPLICATION_ERROR instead."), a), o = z.builtIn("APPLICATION_ERROR", "Uncaught error: ".concat((n = a == null ? void 0 : a.message) !== null && n !== void 0 ? n : a), {
          cause: a
        })), this.publishRpcResponsePacket(e, t.id, null, o);
        return;
      }
      yield this.publishRpcResponse(e, t.id, s ?? "");
    });
  }
  /**
   * Handle an incoming data stream containing a RPC request payload.
   * This handles "version 2" of rpc requests.
   * @internal
   */
  handleIncomingDataStream(e, t, n) {
    return p(this, void 0, void 0, function* () {
      const r = n[ve.RPC_REQUEST_ID], s = n[ve.RPC_REQUEST_METHOD], a = parseInt(n[ve.RPC_REQUEST_RESPONSE_TIMEOUT_MS], 10), o = parseInt(n[ve.RPC_REQUEST_VERSION], 10);
      if (!r || !s || Number.isNaN(a) || Number.isNaN(o)) {
        this.log.warn("RPC data stream malformed: ".concat(ve.RPC_REQUEST_ID, " / ").concat(ve.RPC_REQUEST_METHOD, " / ").concat(ve.RPC_REQUEST_RESPONSE_TIMEOUT_MS, " / ").concat(ve.RPC_REQUEST_VERSION, " not set.")), this.publishRpcResponsePacket(t, r, null, z.builtIn("APPLICATION_ERROR", "RPC data stream malformed"));
        return;
      }
      if (this.publishRpcAck(t, r), o !== Yd) {
        this.publishRpcResponsePacket(t, r, null, z.builtIn("UNSUPPORTED_VERSION"));
        return;
      }
      let c;
      try {
        c = yield e.readAll();
      } catch (u) {
        this.log.warn("Error reading RPC request payload: ".concat(u)), this.publishRpcResponsePacket(t, r, null, z.builtIn("APPLICATION_ERROR", "Error reading RPC request payload", {
          cause: u
        }));
        return;
      }
      const d = this.rpcHandlers.get(s);
      if (!d) {
        this.publishRpcResponsePacket(t, r, null, z.builtIn("UNSUPPORTED_METHOD"));
        return;
      }
      let l;
      try {
        l = yield d({
          requestId: r,
          callerIdentity: t,
          payload: c,
          responseTimeout: a
        });
      } catch (u) {
        let h;
        u instanceof z ? h = u : (this.log.warn("Uncaught error returned by RPC handler for ".concat(s, ". Returning APPLICATION_ERROR instead."), u), h = z.builtIn("APPLICATION_ERROR")), this.publishRpcResponsePacket(t, r, null, h);
        return;
      }
      yield this.publishRpcResponse(t, r, l ?? "");
    });
  }
  publishRpcAck(e, t) {
    this.emit("sendDataPacket", {
      packet: new we({
        destinationIdentities: [e],
        kind: Tt.RELIABLE,
        value: {
          case: "rpcAck",
          value: new Li({
            requestId: t
          })
        }
      })
    });
  }
  publishRpcResponsePacket(e, t, n, r) {
    this.emit("sendDataPacket", {
      packet: new we({
        destinationIdentities: [e],
        kind: Tt.RELIABLE,
        value: {
          case: "rpcResponse",
          value: new ys({
            requestId: t,
            value: r ? {
              case: "error",
              value: r.toProto()
            } : {
              case: "payload",
              value: n ?? ""
            }
          })
        }
      })
    });
  }
  /**
   * Send a successful RPC response payload, choosing the transport based on
   * the caller's client protocol version.
   */
  publishRpcResponse(e, t, n) {
    return p(this, void 0, void 0, function* () {
      if (this.getRemoteParticipantClientProtocol(e) >= Hr) {
        yield this.outgoingDataStreamManager.sendText(n, {
          topic: Qd,
          destinationIdentities: [e],
          attributes: {
            [ve.RPC_REQUEST_ID]: t
          }
        });
        return;
      }
      if (Ys(n) > zd) {
        this.log.warn("RPC Response payload too large for request ".concat(t, ". To send larger responses, consider updating the sending client.")), this.publishRpcResponsePacket(e, t, null, z.builtIn("RESPONSE_PAYLOAD_TOO_LARGE"));
        return;
      }
      this.publishRpcResponsePacket(e, t, n, null);
    });
  }
}
class Am extends Sd {
  constructor(e, t, n, r, s, a) {
    super(e, t, w.Kind.Audio, n, a), this.connectedNodes = [], this.monitorReceiver = () => p(this, void 0, void 0, function* () {
      if (!this.receiver) {
        this._currentBitrate = 0;
        return;
      }
      const o = yield this.getReceiverStats();
      o && this.prevStats && this.receiver && (this._currentBitrate = ji(o, this.prevStats)), this.prevStats = o;
    }), this.audioContext = r, this.webAudioPluginNodes = [], s && (this.sinkId = s.deviceId);
  }
  /**
   * sets the volume for all attached audio elements
   */
  setVolume(e) {
    var t;
    if (this.audioContext)
      (t = this.gainNode) === null || t === void 0 || t.gain.setTargetAtTime(e, 0, 0.1);
    else
      for (const n of this.attachedElements)
        n.volume = e;
    Ue() && this._mediaStreamTrack._setVolume(e), this.elementVolume = e;
  }
  /**
   * gets the volume of attached audio elements (loudest)
   */
  getVolume() {
    if (this.elementVolume !== void 0)
      return this.elementVolume;
    if (Ue())
      return 1;
    let e = 0;
    return this.attachedElements.forEach((t) => {
      t.volume > e && (e = t.volume);
    }), e;
  }
  /**
   * calls setSinkId on all attached elements, if supported
   * @param deviceId audio output device
   */
  setSinkId(e) {
    return p(this, void 0, void 0, function* () {
      this.sinkId = e, yield Promise.all(this.attachedElements.map((t) => {
        if (Zr(t))
          return t.setSinkId(e);
      }));
    });
  }
  attach(e) {
    const t = !this.sourceNode;
    return e ? super.attach(e) : e = super.attach(), this.sinkId && Zr(e) && e.setSinkId(this.sinkId).catch((n) => {
      this.log.error("Failed to set sink id on remote audio track", n, this.logContext);
    }), this.audioContext && (e.volume = 0, e.muted = !0, t && (this.log.debug("using audio context mapping", this.logContext), this.connectWebAudio(this.audioContext, e))), this.elementVolume !== void 0 && this.setVolume(this.elementVolume), e;
  }
  detach(e) {
    let t;
    return e ? (t = super.detach(e), this.audioContext && (this.attachedElements.length > 0 ? this.connectWebAudio(this.audioContext, this.attachedElements[0]) : this.disconnectWebAudio())) : (t = super.detach(), this.disconnectWebAudio()), t;
  }
  /**
   * @internal
   * @experimental
   */
  setAudioContext(e) {
    var t;
    if (this.audioContext !== e)
      if (this.audioContext = e, e) {
        for (const n of this.attachedElements)
          n.volume = 0, n.muted = !0;
        this.attachedElements.length > 0 && this.connectWebAudio(e, this.attachedElements[0]);
      } else {
        this.disconnectWebAudio();
        for (const n of this.attachedElements)
          n.muted = !1, n.volume = (t = this.elementVolume) !== null && t !== void 0 ? t : 1;
      }
  }
  /**
   * @internal
   * @experimental
   * @param {AudioNode[]} nodes - An array of WebAudio nodes. These nodes should not be connected to each other when passed, as the sdk will take care of connecting them in the order of the array.
   */
  setWebAudioPlugins(e) {
    this.webAudioPluginNodes = e, this.attachedElements.length > 0 && this.audioContext && this.connectWebAudio(this.audioContext, this.attachedElements[0]);
  }
  connectWebAudio(e, t) {
    this.disconnectWebAudio(), this.sourceNode = e.createMediaStreamSource(t.srcObject);
    let n = this.sourceNode;
    this.connectedNodes = [this.sourceNode], this.webAudioPluginNodes.forEach((r) => {
      n.connect(r), n = r, this.connectedNodes.push(r);
    }), this.gainNode = e.createGain(), n.connect(this.gainNode), this.connectedNodes.push(this.gainNode), this.gainNode.connect(e.destination), this.elementVolume !== void 0 && this.gainNode.gain.setTargetAtTime(this.elementVolume, 0, 0.1), e.state !== "running" && e.resume().then(() => {
      e.state !== "running" && this.emit(I.AudioPlaybackFailed, new Error("Audio Context couldn't be started automatically"));
    }).catch((r) => {
      this.emit(I.AudioPlaybackFailed, r);
    });
  }
  disconnectWebAudio() {
    var e, t;
    for (let n = 0; n < this.connectedNodes.length - 1; n += 1)
      try {
        this.connectedNodes[n].disconnect(this.connectedNodes[n + 1]);
      } catch {
      }
    this.connectedNodes = [], (e = this.gainNode) === null || e === void 0 || e.disconnect(), (t = this.sourceNode) === null || t === void 0 || t.disconnect(), this.gainNode = void 0, this.sourceNode = void 0;
  }
  getReceiverStats() {
    return p(this, void 0, void 0, function* () {
      if (!this.receiver || !this.receiver.getStats)
        return;
      const e = yield this.receiver.getStats();
      let t;
      return e.forEach((n) => {
        n.type === "inbound-rtp" && (t = {
          type: "audio",
          streamId: n.id,
          timestamp: n.timestamp,
          jitter: n.jitter,
          bytesReceived: n.bytesReceived,
          concealedSamples: n.concealedSamples,
          concealmentEvents: n.concealmentEvents,
          silentConcealedSamples: n.silentConcealedSamples,
          silentConcealmentEvents: n.silentConcealmentEvents,
          totalAudioEnergy: n.totalAudioEnergy,
          totalSamplesDuration: n.totalSamplesDuration
        });
      }), t;
    });
  }
}
class at extends Me.EventEmitter {
  constructor(e, t, n, r) {
    var s;
    super(), this.metadataMuted = !1, this.encryption = G.NONE, this.log = V, this.handleMuted = () => {
      this.emit(I.Muted);
    }, this.handleUnmuted = () => {
      this.emit(I.Unmuted);
    }, this.log = me((s = r == null ? void 0 : r.loggerName) !== null && s !== void 0 ? s : ne.Publication), this.loggerContextCb = this.loggerContextCb, this.setMaxListeners(100), this.kind = e, this.trackSid = t, this.trackName = n, this.source = w.Source.Unknown;
  }
  /** @internal */
  setTrack(e) {
    this.track && (this.track.off(I.Muted, this.handleMuted), this.track.off(I.Unmuted, this.handleUnmuted)), this.track = e, e && (e.on(I.Muted, this.handleMuted), e.on(I.Unmuted, this.handleUnmuted));
  }
  get logContext() {
    var e;
    return Object.assign(Object.assign({}, (e = this.loggerContextCb) === null || e === void 0 ? void 0 : e.call(this)), j(this));
  }
  get isMuted() {
    return this.metadataMuted;
  }
  get isEnabled() {
    return !0;
  }
  get isSubscribed() {
    return this.track !== void 0;
  }
  get isEncrypted() {
    return this.encryption !== G.NONE;
  }
  /**
   * an [AudioTrack] if this publication holds an audio track
   */
  get audioTrack() {
    if (et(this.track))
      return this.track;
  }
  /**
   * an [VideoTrack] if this publication holds a video track
   */
  get videoTrack() {
    if (ft(this.track))
      return this.track;
  }
  /** @internal */
  updateInfo(e) {
    this.trackSid = e.sid, this.trackName = e.name, this.source = w.sourceFromProto(e.source), this.mimeType = e.mimeType, this.kind === w.Kind.Video && e.width > 0 && (this.dimensions = {
      width: e.width,
      height: e.height
    }, this.simulcasted = e.simulcast), this.encryption = e.encryption, this.trackInfo = e, this.log.debug("update publication info", Object.assign(Object.assign({}, this.logContext), {
      info: e
    }));
  }
}
(function(i) {
  (function(e) {
    e.Desired = "desired", e.Subscribed = "subscribed", e.Unsubscribed = "unsubscribed";
  })(i.SubscriptionStatus || (i.SubscriptionStatus = {})), (function(e) {
    e.Allowed = "allowed", e.NotAllowed = "not_allowed";
  })(i.PermissionStatus || (i.PermissionStatus = {}));
})(at || (at = {}));
class ls extends at {
  get isUpstreamPaused() {
    var e;
    return (e = this.track) === null || e === void 0 ? void 0 : e.isUpstreamPaused;
  }
  constructor(e, t, n, r) {
    super(e, t.sid, t.name, r), this.track = void 0, this.handleTrackEnded = () => {
      this.emit(I.Ended);
    }, this.handleCpuConstrained = () => {
      this.track && ft(this.track) && this.emit(I.CpuConstrained, this.track);
    }, this.updateInfo(t), this.setTrack(n);
  }
  setTrack(e) {
    this.track && (this.track.off(I.Ended, this.handleTrackEnded), this.track.off(I.CpuConstrained, this.handleCpuConstrained)), super.setTrack(e), e && (e.on(I.Ended, this.handleTrackEnded), e.on(I.CpuConstrained, this.handleCpuConstrained));
  }
  get isMuted() {
    return this.track ? this.track.isMuted : super.isMuted;
  }
  get audioTrack() {
    return super.audioTrack;
  }
  get videoTrack() {
    return super.videoTrack;
  }
  get isLocal() {
    return !0;
  }
  /**
   * Mute the track associated with this publication
   */
  mute() {
    return p(this, void 0, void 0, function* () {
      var e;
      return (e = this.track) === null || e === void 0 ? void 0 : e.mute();
    });
  }
  /**
   * Unmute track associated with this publication
   */
  unmute() {
    return p(this, void 0, void 0, function* () {
      var e;
      return (e = this.track) === null || e === void 0 ? void 0 : e.unmute();
    });
  }
  /**
   * Pauses the media stream track associated with this publication from being sent to the server
   * and signals "muted" event to other participants
   * Useful if you want to pause the stream without pausing the local media stream track
   */
  pauseUpstream() {
    return p(this, void 0, void 0, function* () {
      var e;
      yield (e = this.track) === null || e === void 0 ? void 0 : e.pauseUpstream();
    });
  }
  /**
   * Resumes sending the media stream track associated with this publication to the server after a call to [[pauseUpstream()]]
   * and signals "unmuted" event to other participants (unless the track is explicitly muted)
   */
  resumeUpstream() {
    return p(this, void 0, void 0, function* () {
      var e;
      yield (e = this.track) === null || e === void 0 ? void 0 : e.resumeUpstream();
    });
  }
  getTrackFeatures() {
    var e;
    if (et(this.track)) {
      const t = this.track.getSourceTrackSettings(), n = /* @__PURE__ */ new Set();
      return t.autoGainControl && n.add(ge.TF_AUTO_GAIN_CONTROL), t.echoCancellation && n.add(ge.TF_ECHO_CANCELLATION), t.noiseSuppression && n.add(ge.TF_NOISE_SUPPRESSION), t.channelCount && t.channelCount > 1 && n.add(ge.TF_STEREO), !((e = this.options) === null || e === void 0) && e.dtx || n.add(ge.TF_NO_DTX), this.track.enhancedNoiseCancellation && n.add(ge.TF_ENHANCED_NOISE_CANCELLATION), Array.from(n.values());
    } else return [];
  }
}
function Ji(i, e) {
  return p(this, void 0, void 0, function* () {
    i ?? (i = {});
    let t = !1;
    const n = ld(i), r = n.audioProcessor, s = n.videoProcessor, a = n.optionsWithoutProcessor;
    let o = a.audio, c = a.video;
    if (r && typeof a.audio == "object" && (a.audio.processor = r), s && typeof a.video == "object" && (a.video.processor = s), i.audio && typeof a.audio == "object" && typeof a.audio.deviceId == "string") {
      const h = a.audio.deviceId;
      a.audio.deviceId = {
        exact: h
      }, t = !0, o = Object.assign(Object.assign({}, a.audio), {
        deviceId: {
          ideal: h
        }
      });
    }
    if (a.video && typeof a.video == "object" && typeof a.video.deviceId == "string") {
      const h = a.video.deviceId;
      a.video.deviceId = {
        exact: h
      }, t = !0, c = Object.assign(Object.assign({}, a.video), {
        deviceId: {
          ideal: h
        }
      });
    }
    a.audio === !0 ? a.audio = {
      deviceId: "default"
    } : typeof a.audio == "object" && a.audio !== null && (a.audio = Object.assign(Object.assign({}, a.audio), {
      deviceId: a.audio.deviceId || "default"
    })), a.video === !0 ? a.video = {
      deviceId: "default"
    } : typeof a.video == "object" && !a.video.deviceId && (a.video.deviceId = "default");
    const d = od(a, Id, Md), l = Ls(d), u = navigator.mediaDevices.getUserMedia(l);
    a.audio && (fe.userMediaPromiseMap.set("audioinput", u), u.catch(() => fe.userMediaPromiseMap.delete("audioinput"))), a.video && (fe.userMediaPromiseMap.set("videoinput", u), u.catch(() => fe.userMediaPromiseMap.delete("videoinput")));
    try {
      const h = yield u;
      return yield Promise.all(h.getTracks().map((f) => p(this, void 0, void 0, function* () {
        const g = f.kind === "audio";
        let m;
        const y = g ? l.audio : l.video;
        typeof y != "boolean" && (m = y);
        const k = f.getSettings().deviceId;
        m != null && m.deviceId && tn(m.deviceId) !== k ? m.deviceId = k : m || (m = {
          deviceId: k
        });
        const S = Vp(f, m, e);
        return S.kind === w.Kind.Video ? S.source = w.Source.Camera : S.kind === w.Kind.Audio && (S.source = w.Source.Microphone), S.mediaStream = h, et(S) && r ? yield S.setProcessor(r) : ft(S) && s && (yield S.setProcessor(s)), S;
      })));
    } catch (h) {
      if (!t)
        throw h;
      return Ji(Object.assign(Object.assign({}, i), {
        audio: o,
        video: c
      }), e);
    }
  });
}
function Dm(i) {
  return p(this, void 0, void 0, function* () {
    return (yield Ji({
      audio: !1,
      video: !0
    }))[0];
  });
}
function Om(i) {
  return p(this, void 0, void 0, function* () {
    return (yield Ji({
      audio: !0,
      video: !1
    }))[0];
  });
}
var gt;
(function(i) {
  i.Excellent = "excellent", i.Good = "good", i.Poor = "poor", i.Lost = "lost", i.Unknown = "unknown";
})(gt || (gt = {}));
function Lm(i) {
  switch (i) {
    case Gt.EXCELLENT:
      return gt.Excellent;
    case Gt.GOOD:
      return gt.Good;
    case Gt.POOR:
      return gt.Poor;
    case Gt.LOST:
      return gt.Lost;
    default:
      return gt.Unknown;
  }
}
class $d extends Me.EventEmitter {
  get logContext() {
    var e, t;
    return Object.assign({}, (t = (e = this.loggerOptions) === null || e === void 0 ? void 0 : e.loggerContextCb) === null || t === void 0 ? void 0 : t.call(e));
  }
  get isEncrypted() {
    return this.trackPublications.size > 0 && Array.from(this.trackPublications.values()).every((e) => e.isEncrypted);
  }
  get isAgent() {
    var e;
    return ((e = this.permissions) === null || e === void 0 ? void 0 : e.agent) || this.kind === xn.AGENT;
  }
  get isActive() {
    var e;
    return ((e = this.participantInfo) === null || e === void 0 ? void 0 : e.state) === Qt.ACTIVE;
  }
  get kind() {
    return this._kind;
  }
  /** participant attributes, similar to metadata, but as a key/value map */
  get attributes() {
    return Object.freeze(Object.assign({}, this._attributes));
  }
  /** @internal */
  constructor(e, t, n, r, s, a) {
    let o = arguments.length > 6 && arguments[6] !== void 0 ? arguments[6] : xn.STANDARD;
    var c;
    super(), this.audioLevel = 0, this.isSpeaking = !1, this._connectionQuality = gt.Unknown, this.log = V, this.loggerOptions = a, this.log = me((c = a == null ? void 0 : a.loggerName) !== null && c !== void 0 ? c : ne.Participant, () => this.logContext), this.setMaxListeners(100), this.sid = e, this.identity = t, this.name = n, this.metadata = r, this.audioTrackPublications = /* @__PURE__ */ new Map(), this.videoTrackPublications = /* @__PURE__ */ new Map(), this.trackPublications = /* @__PURE__ */ new Map(), this._kind = o, this._attributes = s ?? {};
  }
  getTrackPublications() {
    return Array.from(this.trackPublications.values());
  }
  /**
   * Finds the first track that matches the source filter, for example, getting
   * the user's camera track with getTrackBySource(Track.Source.Camera).
   */
  getTrackPublication(e) {
    for (const n of this.trackPublications) {
      var t = x(n, 2);
      const r = t[1];
      if (r.source === e)
        return r;
    }
  }
  /**
   * Finds the first track that matches the track's name.
   */
  getTrackPublicationByName(e) {
    for (const n of this.trackPublications) {
      var t = x(n, 2);
      const r = t[1];
      if (r.trackName === e)
        return r;
    }
  }
  /**
   * Waits until the participant is active and ready to receive data messages
   * @returns a promise that resolves when the participant is active
   */
  waitUntilActive() {
    return this.isActive ? Promise.resolve() : this.activeFuture ? this.activeFuture.promise : (this.activeFuture = new ye(), this.once(A.Active, () => {
      var e, t;
      (t = (e = this.activeFuture) === null || e === void 0 ? void 0 : e.resolve) === null || t === void 0 || t.call(e), this.activeFuture = void 0;
    }), this.activeFuture.promise);
  }
  get connectionQuality() {
    return this._connectionQuality;
  }
  get isCameraEnabled() {
    var e;
    const t = this.getTrackPublication(w.Source.Camera);
    return !(!((e = t == null ? void 0 : t.isMuted) !== null && e !== void 0) || e);
  }
  get isMicrophoneEnabled() {
    var e;
    const t = this.getTrackPublication(w.Source.Microphone);
    return !(!((e = t == null ? void 0 : t.isMuted) !== null && e !== void 0) || e);
  }
  get isScreenShareEnabled() {
    return !!this.getTrackPublication(w.Source.ScreenShare);
  }
  get isLocal() {
    return !1;
  }
  /** when participant joined the room */
  get joinedAt() {
    return this.participantInfo ? new Date(Number.parseInt(this.participantInfo.joinedAt.toString()) * 1e3) : /* @__PURE__ */ new Date();
  }
  /** @internal */
  updateInfo(e) {
    var t;
    return this.participantInfo && this.participantInfo.sid === e.sid && this.participantInfo.version > e.version ? !1 : (this.identity = e.identity, this.sid = e.sid, this._setName(e.name), this._setMetadata(e.metadata), this._setAttributes(e.attributes), e.state === Qt.ACTIVE && ((t = this.participantInfo) === null || t === void 0 ? void 0 : t.state) !== Qt.ACTIVE && this.emit(A.Active), e.permission && this.setPermissions(e.permission), this.participantInfo = e, !0);
  }
  /**
   * Updates metadata from server
   **/
  _setMetadata(e) {
    const t = this.metadata !== e, n = this.metadata;
    this.metadata = e, t && this.emit(A.ParticipantMetadataChanged, n);
  }
  _setName(e) {
    const t = this.name !== e;
    this.name = e, t && this.emit(A.ParticipantNameChanged, e);
  }
  /**
   * Updates metadata from server
   **/
  _setAttributes(e) {
    const t = Nh(this.attributes, e);
    this._attributes = e, Object.keys(t).length > 0 && this.emit(A.AttributesChanged, t);
  }
  /** @internal */
  setPermissions(e) {
    var t, n, r, s, a, o;
    const c = this.permissions, d = e.canPublish !== ((t = this.permissions) === null || t === void 0 ? void 0 : t.canPublish) || e.canSubscribe !== ((n = this.permissions) === null || n === void 0 ? void 0 : n.canSubscribe) || e.canPublishData !== ((r = this.permissions) === null || r === void 0 ? void 0 : r.canPublishData) || e.hidden !== ((s = this.permissions) === null || s === void 0 ? void 0 : s.hidden) || e.recorder !== ((a = this.permissions) === null || a === void 0 ? void 0 : a.recorder) || e.canPublishSources.length !== this.permissions.canPublishSources.length || e.canPublishSources.some((l, u) => {
      var h;
      return l !== ((h = this.permissions) === null || h === void 0 ? void 0 : h.canPublishSources[u]);
    }) || e.canSubscribeMetrics !== ((o = this.permissions) === null || o === void 0 ? void 0 : o.canSubscribeMetrics);
    return this.permissions = e, d && this.emit(A.ParticipantPermissionsChanged, c), d;
  }
  /** @internal */
  setIsSpeaking(e) {
    e !== this.isSpeaking && (this.isSpeaking = e, e && (this.lastSpokeAt = /* @__PURE__ */ new Date()), this.emit(A.IsSpeakingChanged, e));
  }
  /** @internal */
  setConnectionQuality(e) {
    const t = this._connectionQuality;
    this._connectionQuality = Lm(e), t !== this._connectionQuality && this.emit(A.ConnectionQualityChanged, this._connectionQuality);
  }
  /**
   * @internal
   */
  setDisconnected() {
    var e, t;
    this.activeFuture && ((t = (e = this.activeFuture).reject) === null || t === void 0 || t.call(e, new Error("Participant disconnected")), this.activeFuture = void 0);
  }
  /**
   * @internal
   */
  setAudioContext(e) {
    return p(this, void 0, void 0, function* () {
      this.audioContext = e, yield Promise.all(Array.from(this.audioTrackPublications.values()).map((t) => t.track).filter(et).map((t) => t.setAudioContext(e)));
    });
  }
  addTrackPublication(e) {
    this.log.debug("adding track publication", {
      trackSid: e.trackSid,
      source: e.source,
      kind: e.kind
    }), e.on(I.Muted, () => {
      this.emit(A.TrackMuted, e);
    }), e.on(I.Unmuted, () => {
      this.emit(A.TrackUnmuted, e);
    });
    const t = e;
    switch (t.track && (t.track.sid = e.trackSid), this.trackPublications.set(e.trackSid, e), e.kind) {
      case w.Kind.Audio:
        this.audioTrackPublications.set(e.trackSid, e);
        break;
      case w.Kind.Video:
        this.videoTrackPublications.set(e.trackSid, e);
        break;
    }
  }
}
function xm(i) {
  var e, t, n;
  if (!i.participantSid && !i.participantIdentity)
    throw new Error("Invalid track permission, must provide at least one of participantIdentity and participantSid");
  return new bc({
    participantIdentity: (e = i.participantIdentity) !== null && e !== void 0 ? e : "",
    participantSid: (t = i.participantSid) !== null && t !== void 0 ? t : "",
    allTracks: (n = i.allowAll) !== null && n !== void 0 ? n : !1,
    trackSids: i.allowedTrackSids || []
  });
}
class Nm extends $d {
  /** @internal */
  constructor(e, t, n, r, s, a, o, c) {
    super(e, t, void 0, void 0, void 0, {
      loggerName: r.loggerName,
      loggerContextCb: () => this.engine.logContext
    }), this.pendingPublishing = /* @__PURE__ */ new Set(), this.pendingPublishPromises = /* @__PURE__ */ new Map(), this.participantTrackPermissions = [], this.allParticipantsAllowedToSubscribe = !0, this.encryptionType = G.NONE, this.e2eeStateMutex = new pe(), this.enabledPublishVideoCodecs = [], this.handleReconnecting = () => {
      this.reconnectFuture || (this.reconnectFuture = new ye());
    }, this.handleReconnected = () => {
      var d, l;
      (l = (d = this.reconnectFuture) === null || d === void 0 ? void 0 : d.resolve) === null || l === void 0 || l.call(d), this.reconnectFuture = void 0, this.updateTrackSubscriptionPermissions();
    }, this.handleClosing = () => {
      var d, l, u, h, f, g;
      this.reconnectFuture && (this.reconnectFuture.promise.catch((m) => this.log.warn(m.message)), (l = (d = this.reconnectFuture) === null || d === void 0 ? void 0 : d.reject) === null || l === void 0 || l.call(d, new Error("Got disconnected during reconnection attempt")), this.reconnectFuture = void 0), this.signalConnectedFuture && ((h = (u = this.signalConnectedFuture).reject) === null || h === void 0 || h.call(u, new Error("Got disconnected without signal connected")), this.signalConnectedFuture = void 0), (g = (f = this.activeAgentFuture) === null || f === void 0 ? void 0 : f.reject) === null || g === void 0 || g.call(f, new Error("Got disconnected without active agent present")), this.activeAgentFuture = void 0, this.firstActiveAgent = void 0;
    }, this.handleSignalConnected = (d) => {
      var l, u;
      d.participant && this.updateInfo(d.participant), this.signalConnectedFuture || (this.signalConnectedFuture = new ye()), (u = (l = this.signalConnectedFuture).resolve) === null || u === void 0 || u.call(l);
    }, this.handleSignalRequestResponse = (d) => {
      const l = d.requestId, u = d.reason, h = d.message, f = this.pendingSignalRequests.get(l);
      switch (f && (u !== Mt.OK && f.reject(new Pa(h, u)), this.pendingSignalRequests.delete(l)), d.request.case) {
        case "publishDataTrack": {
          let g;
          switch (d.reason) {
            case Mt.NOT_ALLOWED:
              g = he.notAllowed(d.message);
              break;
            case Mt.DUPLICATE_NAME:
              g = he.duplicateName(d.message);
              break;
            case Mt.INVALID_NAME:
              g = he.invalidName(d.message);
              break;
            case Mt.LIMIT_EXCEEDED:
              g = he.limitReached(d.message);
              break;
            default:
              g = he.unknown(d.reason, d.message);
              break;
          }
          this.roomOutgoingDataTrackManager.receivedSfuPublishResponse(d.request.value.pubHandle, {
            type: "error",
            error: g
          });
          break;
        }
      }
    }, this.updateTrackSubscriptionPermissions = () => {
      this.log.debug("updating track subscription permissions", {
        allParticipantsAllowed: this.allParticipantsAllowedToSubscribe,
        participantTrackPermissions: this.participantTrackPermissions
      }), this.engine.client.sendUpdateSubscriptionPermissions(this.allParticipantsAllowedToSubscribe, this.participantTrackPermissions.map((d) => xm(d)));
    }, this.onTrackUnmuted = (d) => {
      this.onTrackMuted(d, d.isUpstreamPaused);
    }, this.onTrackMuted = (d, l) => {
      if (l === void 0 && (l = !0), !d.sid) {
        this.log.error("could not update mute status for unpublished track", j(d));
        return;
      }
      this.engine.updateMuteStatus(d.sid, l);
    }, this.onTrackUpstreamPaused = (d) => {
      this.log.debug("upstream paused", j(d)), this.onTrackMuted(d, !0);
    }, this.onTrackUpstreamResumed = (d) => {
      this.log.debug("upstream resumed", j(d)), this.onTrackMuted(d, d.isMuted);
    }, this.onTrackFeatureUpdate = (d) => {
      const l = this.audioTrackPublications.get(d.sid);
      if (!l) {
        this.log.warn("Could not update local audio track settings, missing publication for track ".concat(d.sid));
        return;
      }
      this.engine.client.sendUpdateLocalAudioTrack(l.trackSid, l.getTrackFeatures());
    }, this.onTrackCpuConstrained = (d, l) => {
      this.log.debug("track cpu constrained", j(l)), this.emit(A.LocalTrackCpuConstrained, d, l);
    }, this.handleSubscribedQualityUpdate = (d) => p(this, void 0, void 0, function* () {
      var l, u, h, f, g;
      if (!(!((g = this.roomOptions) === null || g === void 0) && g.dynacast))
        return;
      const m = this.videoTrackPublications.get(d.trackSid);
      if (!m) {
        this.log.warn("received subscribed quality update for unknown track", {
          trackSid: d.trackSid
        });
        return;
      }
      if (!m.videoTrack)
        return;
      const y = yield m.videoTrack.setPublishingCodecs(d.subscribedCodecs);
      try {
        for (var k = !0, S = Ne(y), R; R = yield S.next(), l = R.done, !l; k = !0) {
          f = R.value, k = !1;
          const b = f;
          Ah(b) && (this.log.debug("publish ".concat(b, " for ").concat(m.videoTrack.sid), j(m)), yield this.publishAdditionalCodecForTrack(m.videoTrack, b, m.options));
        }
      } catch (b) {
        u = {
          error: b
        };
      } finally {
        try {
          !k && !l && (h = S.return) && (yield h.call(S));
        } finally {
          if (u) throw u.error;
        }
      }
    }), this.handleLocalTrackUnpublished = (d) => {
      const l = this.trackPublications.get(d.trackSid);
      if (!l) {
        this.log.warn("received unpublished event for unknown track", {
          trackSid: d.trackSid
        });
        return;
      }
      this.unpublishTrack(l.track);
    }, this.handleTrackEnded = (d) => p(this, void 0, void 0, function* () {
      if (d.source === w.Source.ScreenShare || d.source === w.Source.ScreenShareAudio)
        this.log.debug("unpublishing local track due to TrackEnded", j(d)), this.unpublishTrack(d);
      else if (d.isUserProvided)
        yield d.mute();
      else if ($e(d) || qe(d))
        try {
          if (_e())
            try {
              const l = yield navigator == null ? void 0 : navigator.permissions.query({
                // the permission query for camera and microphone currently not supported in Safari and Firefox
                // @ts-ignore
                name: d.source === w.Source.Camera ? "camera" : "microphone"
              });
              if (l && l.state === "denied")
                throw this.log.warn("user has revoked access to ".concat(d.source), j(d)), l.onchange = () => {
                  l.state !== "denied" && (d.isMuted || d.restartTrack(), l.onchange = null);
                }, new Error("GetUserMedia Permission denied");
            } catch {
            }
          d.isMuted || (this.log.debug("track ended, attempting to use a different device", j(d)), $e(d) ? yield this.restartOnDefaultAudioDevice(d) : yield d.restartTrack());
        } catch {
          this.log.warn("could not restart track, muting instead", j(d)), yield d.mute();
        }
    }), this.audioTrackPublications = /* @__PURE__ */ new Map(), this.videoTrackPublications = /* @__PURE__ */ new Map(), this.trackPublications = /* @__PURE__ */ new Map(), this.engine = n, this.roomOptions = r, this.setupEngine(n), this.activeDeviceMap = /* @__PURE__ */ new Map([["audioinput", "default"], ["videoinput", "default"], ["audiooutput", "default"]]), this.pendingSignalRequests = /* @__PURE__ */ new Map(), this.roomOutgoingDataStreamManager = s, this.roomOutgoingDataTrackManager = a, this.rpcClientManager = o, this.rpcServerManager = c;
  }
  get lastCameraError() {
    return this.cameraError;
  }
  get lastMicrophoneError() {
    return this.microphoneError;
  }
  get isE2EEEnabled() {
    return this.encryptionType !== G.NONE;
  }
  getTrackPublication(e) {
    const t = super.getTrackPublication(e);
    if (t)
      return t;
  }
  getTrackPublicationByName(e) {
    const t = super.getTrackPublicationByName(e);
    if (t)
      return t;
  }
  /**
   * @internal
   */
  setupEngine(e) {
    var t;
    this.engine = e, this.engine.on(P.RemoteMute, (n, r) => {
      const s = this.trackPublications.get(n);
      !s || !s.track || (r ? s.mute() : s.unmute());
    }), !((t = this.signalConnectedFuture) === null || t === void 0) && t.isResolved && (this.signalConnectedFuture = void 0), this.engine.on(P.Connected, this.handleReconnected).on(P.SignalConnected, this.handleSignalConnected).on(P.SignalRestarted, this.handleReconnected).on(P.SignalResumed, this.handleReconnected).on(P.Restarting, this.handleReconnecting).on(P.Resuming, this.handleReconnecting).on(P.LocalTrackUnpublished, this.handleLocalTrackUnpublished).on(P.SubscribedQualityUpdate, this.handleSubscribedQualityUpdate).on(P.Closing, this.handleClosing).on(P.SignalRequestResponse, this.handleSignalRequestResponse);
  }
  /**
   * Sets and updates the metadata of the local participant.
   * Note: this requires `canUpdateOwnMetadata` permission.
   * method will throw if the user doesn't have the required permissions
   * @param metadata
   */
  setMetadata(e) {
    return p(this, void 0, void 0, function* () {
      yield this.requestMetadataUpdate({
        metadata: e
      });
    });
  }
  /**
   * Sets and updates the name of the local participant.
   * Note: this requires `canUpdateOwnMetadata` permission.
   * method will throw if the user doesn't have the required permissions
   * @param metadata
   */
  setName(e) {
    return p(this, void 0, void 0, function* () {
      yield this.requestMetadataUpdate({
        name: e
      });
    });
  }
  /**
   * Set or update participant attributes. It will make updates only to keys that
   * are present in `attributes`, and will not override others.
   * Note: this requires `canUpdateOwnMetadata` permission.
   * @param attributes attributes to update
   */
  setAttributes(e) {
    return p(this, void 0, void 0, function* () {
      yield this.requestMetadataUpdate({
        attributes: e
      });
    });
  }
  requestMetadataUpdate(e) {
    return p(this, arguments, void 0, function(t) {
      var n = this;
      let r = t.metadata, s = t.name, a = t.attributes;
      return (function* () {
        return new Ee((o, c) => p(n, void 0, void 0, function* () {
          var d, l;
          try {
            let u = !1;
            const h = yield this.engine.client.sendUpdateLocalMetadata((d = r ?? this.metadata) !== null && d !== void 0 ? d : "", (l = s ?? this.name) !== null && l !== void 0 ? l : "", a), f = performance.now();
            for (this.pendingSignalRequests.set(h, {
              resolve: o,
              reject: (g) => {
                c(g), u = !0;
              },
              values: {
                name: s,
                metadata: r,
                attributes: a
              }
            }); performance.now() - f < 5e3 && !u; ) {
              if ((!s || this.name === s) && (!r || this.metadata === r) && (!a || Object.entries(a).every((g) => {
                let m = x(g, 2), y = m[0], k = m[1];
                return this.attributes[y] === k || k === "" && !this.attributes[y];
              }))) {
                this.pendingSignalRequests.delete(h), o();
                return;
              }
              yield be(50);
            }
            c(new Pa("Request to update local metadata timed out", "TimeoutError"));
          } catch (u) {
            u instanceof Error ? c(u) : c(new Error(String(u)));
          }
        }));
      })();
    });
  }
  /**
   * Enable or disable a participant's camera track.
   *
   * If a track has already published, it'll mute or unmute the track.
   * Resolves with a `LocalTrackPublication` instance if successful and `undefined` otherwise
   */
  setCameraEnabled(e, t, n) {
    return this.setTrackEnabled(w.Source.Camera, e, t, n);
  }
  /**
   * Enable or disable a participant's microphone track.
   *
   * If a track has already published, it'll mute or unmute the track.
   * Resolves with a `LocalTrackPublication` instance if successful and `undefined` otherwise
   */
  setMicrophoneEnabled(e, t, n) {
    return this.setTrackEnabled(w.Source.Microphone, e, t, n);
  }
  /**
   * Start or stop sharing a participant's screen
   * Resolves with a `LocalTrackPublication` instance if successful and `undefined` otherwise
   */
  setScreenShareEnabled(e, t, n) {
    return this.setTrackEnabled(w.Source.ScreenShare, e, t, n);
  }
  /** @internal */
  setE2EEEnabled(e) {
    return p(this, void 0, void 0, function* () {
      const t = yield this.e2eeStateMutex.lock();
      try {
        if (this.encryptionType = e ? G.GCM : G.NONE, yield Promise.all(this.pendingPublishPromises.values()), this.trackPublications.size === 0 || Array.from(this.trackPublications.values()).every((n) => n.isEncrypted === e))
          return;
        yield this.republishAllTracks(void 0, !1);
      } finally {
        t();
      }
    });
  }
  setTrackEnabled(e, t, n, r) {
    return p(this, void 0, void 0, function* () {
      var s, a;
      this.log.debug("setTrackEnabled", {
        source: e,
        enabled: t
      }), this.republishPromise && (yield this.republishPromise);
      let o = this.getTrackPublication(e);
      if (t)
        if (o)
          yield o.unmute();
        else {
          let u;
          if (this.pendingPublishing.has(e)) {
            const h = yield this.waitForPendingPublicationOfSource(e);
            return h || this.log.info("waiting for pending publication promise timed out", {
              source: e
            }), yield h == null ? void 0 : h.unmute(), h;
          }
          this.pendingPublishing.add(e);
          try {
            switch (e) {
              case w.Source.Camera:
                u = yield this.createTracks({
                  video: (s = n) !== null && s !== void 0 ? s : !0
                });
                break;
              case w.Source.Microphone:
                u = yield this.createTracks({
                  audio: (a = n) !== null && a !== void 0 ? a : !0
                });
                break;
              case w.Source.ScreenShare:
                u = yield this.createScreenTracks(Object.assign({}, n));
                break;
              default:
                throw new dt(e);
            }
          } catch (h) {
            throw u == null || u.forEach((f) => {
              f.stop();
            }), h instanceof Error && this.emit(A.MediaDevicesError, h, Yr(e)), this.pendingPublishing.delete(e), h;
          }
          for (const h of u) {
            const f = Object.assign(Object.assign({}, this.roomOptions.publishDefaults), n);
            e === w.Source.Microphone && et(h) && f.preConnectBuffer && (this.log.info("starting preconnect buffer for microphone"), h.startPreConnectBuffer());
          }
          try {
            const h = [];
            for (const g of u)
              this.log.info("publishing track", j(g)), h.push(this.publishTrack(g, r));
            const f = yield Promise.all(h);
            var c = x(f, 1);
            o = c[0];
          } catch (h) {
            throw u == null || u.forEach((f) => {
              f.stop();
            }), h;
          } finally {
            this.pendingPublishing.delete(e);
          }
        }
      else if (!(o != null && o.track) && this.pendingPublishing.has(e) && (o = yield this.waitForPendingPublicationOfSource(e), o || this.log.info("waiting for pending publication promise timed out", {
        source: e
      })), o && o.track)
        if (e === w.Source.ScreenShare) {
          const u = [this.unpublishTrack(o.track)], h = this.getTrackPublication(w.Source.ScreenShareAudio);
          h && h.track && u.push(this.unpublishTrack(h.track));
          var d = yield Promise.all(u), l = x(d, 1);
          o = l[0];
        } else
          yield o.mute();
      return o;
    });
  }
  /**
   * Publish both camera and microphone at the same time. This is useful for
   * displaying a single Permission Dialog box to the end user.
   */
  enableCameraAndMicrophone() {
    return p(this, void 0, void 0, function* () {
      if (!(this.pendingPublishing.has(w.Source.Camera) || this.pendingPublishing.has(w.Source.Microphone))) {
        this.pendingPublishing.add(w.Source.Camera), this.pendingPublishing.add(w.Source.Microphone);
        try {
          const e = yield this.createTracks({
            audio: !0,
            video: !0
          });
          yield Promise.all(e.map((t) => this.publishTrack(t)));
        } finally {
          this.pendingPublishing.delete(w.Source.Camera), this.pendingPublishing.delete(w.Source.Microphone);
        }
      }
    });
  }
  /**
   * Create local camera and/or microphone tracks
   * @param options
   * @returns
   */
  createTracks(e) {
    return p(this, void 0, void 0, function* () {
      var t, n;
      e ?? (e = {});
      const r = od(e, (t = this.roomOptions) === null || t === void 0 ? void 0 : t.audioCaptureDefaults, (n = this.roomOptions) === null || n === void 0 ? void 0 : n.videoCaptureDefaults);
      try {
        const s = yield Ji(r, {
          loggerName: this.roomOptions.loggerName,
          loggerContextCb: () => this.logContext
        });
        return yield Promise.all(s.map((o) => p(this, void 0, void 0, function* () {
          return et(o) && (this.microphoneError = void 0, yield o.setAudioContext(this.audioContext), o.source = w.Source.Microphone, this.emit(A.AudioStreamAcquired)), ft(o) && (this.cameraError = void 0, o.source = w.Source.Camera), o;
        })));
      } catch (s) {
        throw s instanceof Error && (e.audio && (this.microphoneError = s), e.video && (this.cameraError = s)), s;
      }
    });
  }
  /**
   * Creates a screen capture tracks with getDisplayMedia().
   * A LocalVideoTrack is always created and returned.
   * If { audio: true }, and the browser supports audio capture, a LocalAudioTrack is also created.
   */
  createScreenTracks(e) {
    return p(this, void 0, void 0, function* () {
      if (e === void 0 && (e = {}), navigator.mediaDevices.getDisplayMedia === void 0)
        throw new Ds("getDisplayMedia not supported");
      e.resolution === void 0 && !Yh() && (e.resolution = Os.h1080fps30.resolution);
      const t = Oh(e), n = yield navigator.mediaDevices.getDisplayMedia(t), r = n.getVideoTracks();
      if (r.length === 0)
        throw new dt("no video track found");
      const s = new _i(r[0], void 0, !1, {
        loggerName: this.roomOptions.loggerName,
        loggerContextCb: () => this.logContext
      });
      s.source = w.Source.ScreenShare, e.contentHint && (s.mediaStreamTrack.contentHint = e.contentHint);
      const a = [s];
      if (n.getAudioTracks().length > 0) {
        this.emit(A.AudioStreamAcquired);
        const o = new wi(n.getAudioTracks()[0], void 0, !1, this.audioContext, {
          loggerName: this.roomOptions.loggerName,
          loggerContextCb: () => this.logContext
        });
        o.source = w.Source.ScreenShareAudio, a.push(o);
      }
      return a;
    });
  }
  /**
   * Publish a new track to the room
   * @param track
   * @param options
   */
  publishTrack(e, t) {
    return p(this, void 0, void 0, function* () {
      return this.publishOrRepublishTrack(e, t);
    });
  }
  /**
   * Waits for the engine's next `Restarted` event. Unlike `engine.waitForRestarted`, this does
   * not short-circuit when `pcState === Connected` — at the point this is called (right after a
   * `NegotiationError`) the PC transport is still connected, but `fullReconnectOnNext` has been
   * set and `attemptReconnect` is queued via setTimeout. We need to wait for that restart to
   * actually complete (which clears `pendingTrackResolvers` via `cleanupClient`) before retrying.
   */
  waitForNextEngineRestart() {
    let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : 15e3;
    return new Promise((t, n) => {
      const r = () => {
        clearTimeout(o), this.engine.off(P.Restarted, s), this.engine.off(P.Closing, a);
      }, s = () => {
        r(), t();
      }, a = () => {
        r(), n(new Error("engine closed before restart completed"));
      }, o = setTimeout(() => {
        r(), n(new Error("timed out waiting for engine restart"));
      }, e);
      this.engine.once(P.Restarted, s), this.engine.once(P.Closing, a);
    });
  }
  publishOrRepublishTrack(e, t) {
    return p(this, arguments, void 0, function(n, r) {
      var s = this;
      let a = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1, o = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
      return (function* () {
        var c, d, l, u;
        $e(n) && (yield n.setAudioContext(s.audioContext)), yield (c = s.reconnectFuture) === null || c === void 0 ? void 0 : c.promise, s.republishPromise && !a && (yield s.republishPromise), nn(n) && s.pendingPublishPromises.has(n) && (yield s.pendingPublishPromises.get(n));
        let h;
        if (n instanceof MediaStreamTrack)
          h = n.getConstraints();
        else {
          h = n.constraints;
          let S;
          switch (n.source) {
            case w.Source.Microphone:
              S = "audioinput";
              break;
            case w.Source.Camera:
              S = "videoinput";
          }
          S && s.activeDeviceMap.has(S) && (h = Object.assign(Object.assign({}, h), {
            deviceId: s.activeDeviceMap.get(S)
          }));
        }
        if (n instanceof MediaStreamTrack)
          switch (n.kind) {
            case "audio":
              n = new wi(n, h, !0, s.audioContext, {
                loggerName: s.roomOptions.loggerName,
                loggerContextCb: () => s.logContext
              });
              break;
            case "video":
              n = new _i(n, h, !0, {
                loggerName: s.roomOptions.loggerName,
                loggerContextCb: () => s.logContext
              });
              break;
            default:
              throw new dt("unsupported MediaStreamTrack kind ".concat(n.kind));
          }
        else
          n.updateLoggerOptions({
            loggerName: s.roomOptions.loggerName,
            loggerContextCb: () => s.logContext
          });
        let f;
        if (s.trackPublications.forEach((S) => {
          S.track && S.track === n && (f = S);
        }), f)
          return s.log.warn("track has already been published, skipping", j(f)), f;
        const g = Object.assign(Object.assign({}, s.roomOptions.publishDefaults), r), m = "channelCount" in n.mediaStreamTrack.getSettings() && // @ts-ignore `channelCount` on getSettings() is currently only available for Safari, but is generally the best way to determine a stereo track https://developer.mozilla.org/en-US/docs/Web/API/MediaTrackSettings/channelCount
        n.mediaStreamTrack.getSettings().channelCount === 2 || n.mediaStreamTrack.getConstraints().channelCount === 2, y = (d = g.forceStereo) !== null && d !== void 0 ? d : m;
        y && (g.dtx === void 0 && s.log.debug("Opus DTX will be disabled for stereo tracks by default. Enable them explicitly to make it work.", j(n)), g.red === void 0 && s.log.debug("Opus RED will be disabled for stereo tracks by default. Enable them explicitly to make it work."), (l = g.dtx) !== null && l !== void 0 || (g.dtx = !1), (u = g.red) !== null && u !== void 0 || (g.red = !1)), !Xh() && s.roomOptions.e2ee && (s.log.info("End-to-end encryption is set up, simulcast publishing will be disabled on Safari versions and iOS browsers running iOS < v17.2"), g.simulcast = !1), g.source && (n.source = g.source);
        const k = new Promise((S, R) => p(s, void 0, void 0, function* () {
          try {
            if (this.engine.client.currentState !== Ce.CONNECTED) {
              this.log.debug("deferring track publication until signal is connected", {
                track: j(n)
              });
              let b = !1;
              const T = setTimeout(() => {
                b = !0, n.stop(), R(new _a("publishing rejected as engine not connected within timeout", 408));
              }, 15e3);
              if (yield this.waitUntilEngineConnected(), clearTimeout(T), b)
                return;
              const C = yield this.publish(n, g, y);
              S(C);
            } else
              try {
                const b = yield this.publish(n, g, y);
                S(b);
              } catch (b) {
                R(b);
              }
          } catch (b) {
            R(b);
          }
        }));
        s.pendingPublishPromises.set(n, k);
        try {
          return yield k;
        } catch (S) {
          if (!o && S instanceof St)
            return s.log.warn("negotiation due to track publish failed, retrying after reconnect", {
              error: S
            }), s.pendingPublishPromises.delete(n), yield s.waitForNextEngineRestart(), yield s.publishOrRepublishTrack(n, r, a, !0);
          throw S;
        } finally {
          s.pendingPublishPromises.delete(n);
        }
      })();
    });
  }
  waitUntilEngineConnected() {
    return this.signalConnectedFuture || (this.signalConnectedFuture = new ye()), this.signalConnectedFuture.promise;
  }
  hasPermissionsToPublish(e) {
    if (!this.permissions)
      return this.log.warn("no permissions present for publishing track", j(e)), !1;
    const t = this.permissions, n = t.canPublish, r = t.canPublishSources;
    return n && (r.length === 0 || r.map((s) => Uh(s)).includes(e.source)) ? !0 : (this.log.warn("insufficient permissions to publish", j(e)), !1);
  }
  publish(e, t, n) {
    return p(this, void 0, void 0, function* () {
      var r, s, a, o, c, d, l, u, h, f, g;
      if (!this.hasPermissionsToPublish(e))
        throw new _a("failed to publish track, insufficient permissions", 403);
      Array.from(this.trackPublications.values()).find((O) => nn(e) && O.source === e.source) && e.source !== w.Source.Unknown && this.log.info("publishing a second track with the same source: ".concat(e.source), j(e)), t.stopMicTrackOnMute && et(e) && (e.stopOnMute = !0), e.source === w.Source.ScreenShare && Bt() && (t.simulcast = !1), t.videoCodec === "av1" && !Vh() && (t.videoCodec = void 0), t.videoCodec === "vp9" && !Wh() && (t.videoCodec = void 0), t.videoCodec === void 0 && (t.videoCodec = os), this.enabledPublishVideoCodecs.length > 0 && (this.enabledPublishVideoCodecs.some((O) => t.videoCodec === Pn(O.mime)) || (t.videoCodec = Pn(this.enabledPublishVideoCodecs[0].mime)));
      const y = t.videoCodec;
      e.on(I.Muted, this.onTrackMuted), e.on(I.Unmuted, this.onTrackUnmuted), e.on(I.Ended, this.handleTrackEnded), e.on(I.UpstreamPaused, this.onTrackUpstreamPaused), e.on(I.UpstreamResumed, this.onTrackUpstreamResumed), e.on(I.AudioTrackFeatureUpdate, this.onTrackFeatureUpdate);
      const k = [], S = !(!((r = t.dtx) !== null && r !== void 0) || r), R = e.getSourceTrackSettings();
      R.autoGainControl && k.push(ge.TF_AUTO_GAIN_CONTROL), R.echoCancellation && k.push(ge.TF_ECHO_CANCELLATION), R.noiseSuppression && k.push(ge.TF_NOISE_SUPPRESSION), R.channelCount && R.channelCount > 1 && k.push(ge.TF_STEREO), S && k.push(ge.TF_NO_DTX), $e(e) && e.hasPreConnectBuffer && k.push(ge.TF_PRECONNECT_BUFFER);
      const b = this.normalizeRequestedFrameMetadataOptions(e, t), T = new Un({
        // get local track id for use during publishing
        cid: e.mediaStreamTrack.id,
        name: t.name,
        type: w.kindToProto(e.kind),
        muted: e.isMuted,
        source: w.sourceToProto(e.source),
        disableDtx: S,
        encryption: this.encryptionType,
        stereo: n,
        disableRed: this.isE2EEEnabled || !(!((s = t.red) !== null && s !== void 0) || s),
        stream: t == null ? void 0 : t.stream,
        backupCodecPolicy: t == null ? void 0 : t.backupCodecPolicy,
        audioFeatures: k,
        packetTrailerFeatures: b
      });
      let C;
      if (e.kind === w.Kind.Video) {
        let O;
        try {
          O = yield e.waitForDimensions();
        } catch {
          const q = (o = (a = this.roomOptions.videoCaptureDefaults) === null || a === void 0 ? void 0 : a.resolution) !== null && o !== void 0 ? o : Fn.h720.resolution;
          O = {
            width: q.width,
            height: q.height
          }, this.log.error("could not determine track dimensions, using defaults", Object.assign(Object.assign({}, j(e)), {
            dims: O
          }));
        }
        if (T.width = O.width, T.height = O.height, qe(e)) {
          en(y, t) && (hd() || !Gh((c = this.engine) === null || c === void 0 ? void 0 : c.serverVersion)) && (t.simulcast = !1, this.log.info("SVC simulcast is not supported, disabling simulcast.", j(e)));
          const B = en(y, t);
          _t(y) && !B && (e.source === w.Source.ScreenShare && (t.scalabilityMode = "L1T3", "contentHint" in e.mediaStreamTrack && (e.mediaStreamTrack.contentHint = "motion", this.log.debug("forcing contentHint to motion for screenshare with SVC codecs", j(e)))), t.scalabilityMode = (d = t.scalabilityMode) !== null && d !== void 0 ? d : "L3T3_KEY");
          const q = new Or({
            codec: y,
            cid: e.mediaStreamTrack.id
          });
          B && (q.videoLayerMode = gs.ONE_SPATIAL_LAYER_PER_STREAM), T.simulcastCodecs = [q], t.backupCodec === !0 && (t.backupCodec = {
            codec: os
          }), t.backupCodec && y !== t.backupCodec.codec && // TODO remove this once e2ee is supported for backup codecs
          T.encryption === G.NONE && (this.roomOptions.dynacast || (this.roomOptions.dynacast = !0), T.simulcastCodecs.push(new Or({
            codec: t.backupCodec.codec,
            cid: ""
          })));
        }
        C = Ei(e.source === w.Source.ScreenShare, T.width, T.height, t), T.layers = co(T.width, T.height, C, _t(t.videoCodec) && !en(t.videoCodec, t));
      } else e.kind === w.Kind.Audio && (C = [{
        maxBitrate: (l = t.audioPreset) === null || l === void 0 ? void 0 : l.maxBitrate,
        priority: (h = (u = t.audioPreset) === null || u === void 0 ? void 0 : u.priority) !== null && h !== void 0 ? h : "high",
        networkPriority: (g = (f = t.audioPreset) === null || f === void 0 ? void 0 : f.priority) !== null && g !== void 0 ? g : "high"
      }]);
      if (!this.engine || this.engine.isClosed)
        throw new $("cannot publish track when not connected");
      const M = () => p(this, void 0, void 0, function* () {
        var O, B;
        if (!this.engine.pcManager)
          throw new $("pcManager is not ready");
        if (e.sender = yield this.engine.createSender(e, t, C), qe(e) && (e.publishOptions = t), this.emit(A.LocalSenderCreated, e.sender, e), qe(e) && ((O = t.degradationPreference) !== null && O !== void 0 || (t.degradationPreference = Xp(e)), e.setDegradationPreference(t.degradationPreference)), C) {
          if (Bt() && e.kind === w.Kind.Audio) {
            let q;
            for (const le of this.engine.pcManager.publisher.getTransceivers())
              if (le.sender === e.sender) {
                q = le;
                break;
              }
            q && this.engine.pcManager.publisher.setTrackCodecBitrate({
              transceiver: q,
              codec: "opus",
              maxbr: !((B = C[0]) === null || B === void 0) && B.maxBitrate ? C[0].maxBitrate / 1e3 : 0
            });
          } else if (e.codec && bd(e.codec)) {
            const q = Qp(e.codec, t, C);
            q > 0 && this.engine.pcManager.publisher.setTrackCodecBitrate({
              cid: T.cid,
              codec: e.codec,
              maxbr: q / 1e3,
              isScreenShare: e.source === w.Source.ScreenShare
            });
          }
        }
        yield this.engine.negotiate();
      });
      let D;
      const F = new Promise((O, B) => p(this, void 0, void 0, function* () {
        var q;
        try {
          D = yield this.engine.addTrack(T), O(D);
        } catch (le) {
          if (e.sender && (!((q = this.engine.pcManager) === null || q === void 0) && q.publisher)) {
            try {
              this.engine.pcManager.publisher.removeTrack(e.sender);
            } catch (ae) {
              this.log.error(ae);
            }
            yield this.engine.negotiate().catch((ae) => {
              this.log.error("failed to negotiate after removing track due to failed add track request", Object.assign(Object.assign({}, j(e)), {
                error: ae
              }));
            });
          }
          B(le);
        }
      }));
      if (this.enabledPublishVideoCodecs.length > 0 && b.length === 0)
        D = (yield Promise.all([F, M()]))[0];
      else {
        D = yield F;
        let O;
        if (D.codecs.forEach((B) => {
          O === void 0 && (O = B.mimeType);
        }), O && e.kind === w.Kind.Video) {
          const B = Pn(O);
          B !== y && (this.log.debug("falling back to server selected codec", Object.assign(Object.assign({}, j(e)), {
            codec: B
          })), t.videoCodec = B, C = Ei(e.source === w.Source.ScreenShare, T.width, T.height, t));
        }
        yield M();
      }
      const U = new ls(e.kind, D, e, {
        loggerName: this.roomOptions.loggerName,
        loggerContextCb: () => this.logContext
      });
      if (U.on(I.CpuConstrained, (O) => this.onTrackCpuConstrained(O, U)), U.options = t, e.sid = D.sid, qe(e) && (e.publishOptions = t, T.width && T.height && (e.lastEncodedDimensions = {
        width: T.width,
        height: T.height
      })), this.log.debug("publishing ".concat(e.kind, " with encodings"), {
        encodings: C,
        trackInfo: D
      }), qe(e) ? e.startMonitor(this.engine.client) : $e(e) && e.startMonitor(), this.addTrackPublication(U), this.emit(A.LocalTrackPublished, U), $e(e) && D.audioFeatures.includes(ge.TF_PRECONNECT_BUFFER)) {
        const O = e.getPreConnectBuffer(), B = e.getPreConnectBufferMimeType();
        this.on(A.LocalTrackSubscribed, (q) => {
          if (q.trackSid === D.sid) {
            if (!e.hasPreConnectBuffer) {
              this.log.warn("subscribe event came to late, buffer already closed");
              return;
            }
            this.log.debug("finished recording preconnect buffer", j(e)), e.stopPreConnectBuffer();
          }
        }), O && new Promise((le, ae) => p(this, void 0, void 0, function* () {
          var nt, ue, Rt, gn, Vt, pt;
          try {
            this.log.debug("waiting for agent", j(e));
            const Yi = setTimeout(() => {
              ae(new Error("agent not active within 10 seconds"));
            }, 1e4), Zd = yield this.waitUntilActiveAgentPresent();
            clearTimeout(Yi), this.log.debug("sending preconnect buffer", j(e));
            const $s = yield this.streamBytes({
              name: "preconnect-buffer",
              mimeType: B,
              topic: "lk.agent.pre-connect-audio-buffer",
              destinationIdentities: [Zd.identity],
              attributes: {
                trackId: U.trackSid,
                sampleRate: String((Vt = R.sampleRate) !== null && Vt !== void 0 ? Vt : "48000"),
                channels: String((pt = R.channelCount) !== null && pt !== void 0 ? pt : "1")
              }
            });
            try {
              for (var Gn = !0, vn = Ne(O), Qi; Qi = yield vn.next(), nt = Qi.done, !nt; Gn = !0) {
                gn = Qi.value, Gn = !1;
                const $i = gn;
                yield $s.write($i);
              }
            } catch ($i) {
              ue = {
                error: $i
              };
            } finally {
              try {
                !Gn && !nt && (Rt = vn.return) && (yield Rt.call(vn));
              } finally {
                if (ue) throw ue.error;
              }
            }
            yield $s.close(), le();
          } catch (Yi) {
            ae(Yi);
          }
        })).then(() => {
          this.log.debug("preconnect buffer sent successfully", j(e));
        }).catch((le) => {
          this.log.error("error sending preconnect buffer", Object.assign(Object.assign({}, j(e)), {
            error: le
          }));
        });
      }
      return U;
    });
  }
  canPublishFrameMetadata() {
    var e;
    return !!(this.roomOptions.e2ee || this.roomOptions.encryption || Vn((e = this.roomOptions.frameMetadata) !== null && e !== void 0 ? e : this.roomOptions.packetTrailer));
  }
  normalizeRequestedFrameMetadataOptions(e, t) {
    var n;
    const r = (n = t.frameMetadata) !== null && n !== void 0 ? n : t.packetTrailer;
    if (e.kind !== w.Kind.Video || !Si(r))
      return t.frameMetadata = void 0, t.packetTrailer = void 0, [];
    if (!this.canPublishFrameMetadata())
      return this.log.warn("frame metadata transform not supported; not advertising features", Object.assign(Object.assign({}, this.logContext), j(e))), t.frameMetadata = void 0, t.packetTrailer = void 0, [];
    const s = Rf(r), a = If(s);
    return t.frameMetadata = a, t.packetTrailer = a, s;
  }
  get isLocal() {
    return !0;
  }
  /** @internal
   * publish additional codec to existing track
   */
  publishAdditionalCodecForTrack(e, t, n) {
    return p(this, void 0, void 0, function* () {
      var r;
      if (this.encryptionType !== G.NONE)
        return;
      let s;
      if (this.trackPublications.forEach((R) => {
        R.track && R.track === e && (s = R);
      }), !s)
        throw new dt("track is not published");
      if (!qe(e))
        throw new dt("track is not a video track");
      const a = Object.assign(Object.assign({}, (r = this.roomOptions) === null || r === void 0 ? void 0 : r.publishDefaults), n), o = Od(e, t, a);
      if (!o) {
        this.log.info("backup codec has been disabled, ignoring request to add additional codec for track", j(e));
        return;
      }
      const c = e.addSimulcastTrack(t, o);
      if (!c)
        return;
      const d = this.normalizeRequestedFrameMetadataOptions(e, a), l = e.mediaStreamTrack.getSettings(), u = l.width, h = l.height, f = u && h ? {
        width: u,
        height: h
      } : void 0;
      f || this.log.warn("could not determine track dimensions, publishing backup codec without layers", j(e));
      const g = f ? co(f.width, f.height, o) : [], m = new Un({
        cid: c.mediaStreamTrack.id,
        type: w.kindToProto(e.kind),
        muted: e.isMuted,
        source: w.sourceToProto(e.source),
        sid: e.sid,
        width: f == null ? void 0 : f.width,
        height: f == null ? void 0 : f.height,
        packetTrailerFeatures: d,
        layers: g,
        simulcastCodecs: [{
          codec: a.videoCodec,
          cid: c.mediaStreamTrack.id,
          layers: g
        }]
      });
      if (!this.engine || this.engine.isClosed)
        throw new $("cannot publish track when not connected");
      const y = () => p(this, void 0, void 0, function* () {
        yield this.engine.createSimulcastSender(e, c, a, o), yield this.engine.negotiate();
      }), S = (yield Promise.all([this.engine.addTrack(m), y()]))[0];
      this.log.debug("published ".concat(t, " for track ").concat(e.sid), {
        encodings: o,
        trackInfo: S
      });
    });
  }
  unpublishTrack(e, t) {
    return p(this, void 0, void 0, function* () {
      var n, r;
      if (nn(e)) {
        const l = this.pendingPublishPromises.get(e);
        l && (this.log.debug("awaiting publish promise before attempting to unpublish", j(e)), yield l);
      }
      const s = this.getPublicationForTrack(e), a = s ? j(s) : void 0;
      if (this.log.info("unpublishing track", a), !s || !s.track) {
        this.log.warn("track was not unpublished because no publication was found", a);
        return;
      }
      e = s.track, e.off(I.Muted, this.onTrackMuted), e.off(I.Unmuted, this.onTrackUnmuted), e.off(I.Ended, this.handleTrackEnded), e.off(I.UpstreamPaused, this.onTrackUpstreamPaused), e.off(I.UpstreamResumed, this.onTrackUpstreamResumed), e.off(I.AudioTrackFeatureUpdate, this.onTrackFeatureUpdate), t === void 0 && (t = (r = (n = this.roomOptions) === null || n === void 0 ? void 0 : n.stopLocalTrackOnUnpublish) !== null && r !== void 0 ? r : !0), t ? e.stop() : e.stopMonitor();
      let o = !1;
      const c = e.sender;
      if (e.sender = void 0, this.engine.pcManager && this.engine.pcManager.currentState < X.FAILED && c)
        try {
          for (const l of this.engine.pcManager.publisher.getTransceivers())
            l.sender === c && (l.direction = "inactive", o = !0);
          try {
            o = this.engine.removeTrack(c);
          } catch (l) {
            this.log.warn(l), o = !0;
          }
          if (qe(e)) {
            for (const l of e.simulcastCodecs) {
              var d = x(l, 2);
              const u = d[1];
              if (u.sender) {
                try {
                  o = this.engine.removeTrack(u.sender);
                } catch (h) {
                  this.log.warn(h), o = !0;
                }
                u.sender = void 0;
              }
            }
            e.simulcastCodecs.clear();
          }
        } catch (l) {
          this.log.warn("failed to unpublish track", Object.assign(Object.assign({}, a), {
            error: l
          }));
        }
      switch (this.trackPublications.delete(s.trackSid), s.kind) {
        case w.Kind.Audio:
          this.audioTrackPublications.delete(s.trackSid);
          break;
        case w.Kind.Video:
          this.videoTrackPublications.delete(s.trackSid);
          break;
      }
      return this.emit(A.LocalTrackUnpublished, s), s.setTrack(void 0), o && (yield this.engine.negotiate()), s;
    });
  }
  unpublishTracks(e) {
    return p(this, void 0, void 0, function* () {
      return (yield Promise.all(e.map((n) => this.unpublishTrack(n)))).filter((n) => !!n);
    });
  }
  republishAllTracks(e) {
    return p(this, arguments, void 0, function(t) {
      var n = this;
      let r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
      return (function* () {
        n.republishPromise && (yield n.republishPromise), n.republishPromise = new Ee((s, a) => p(n, void 0, void 0, function* () {
          try {
            const o = [];
            this.trackPublications.forEach((c) => {
              c.track && (t && (c.options = Object.assign(Object.assign({}, c.options), t)), o.push(c));
            }), yield Promise.all(o.map((c) => p(this, void 0, void 0, function* () {
              const d = c.track;
              yield this.unpublishTrack(d, !1), r && !d.isMuted && d.source !== w.Source.ScreenShare && d.source !== w.Source.ScreenShareAudio && ($e(d) || qe(d)) && !d.isUserProvided && (this.log.debug("restarting existing track", {
                track: c.trackSid
              }), yield d.restartTrack()), yield this.publishOrRepublishTrack(d, c.options, !0);
            }))), s();
          } catch (o) {
            o instanceof Error ? a(o) : a(new Error(String(o)));
          } finally {
            this.republishPromise = void 0;
          }
        })), yield n.republishPromise;
      })();
    });
  }
  /**
   * Publish a new data payload to the room. Data will be forwarded to each
   * participant in the room if the destination field in publishOptions is empty
   *
   * @param data Uint8Array of the payload. To send string data, use TextEncoder.encode
   * @param options optionally specify a `reliable`, `topic` and `destination`
   */
  publishData(e) {
    return p(this, arguments, void 0, function(t) {
      var n = this;
      let r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
      return (function* () {
        const s = r.reliable ? W.RELIABLE : W.LOSSY, a = r.reliable ? Tt.RELIABLE : Tt.LOSSY, o = r.destinationIdentities, c = r.topic;
        let d = new vs({
          participantIdentity: n.identity,
          payload: t,
          destinationIdentities: o,
          topic: c
        });
        const l = new we({
          kind: a,
          value: {
            case: "user",
            value: d
          }
        });
        yield n.engine.sendDataPacket(l, s);
      })();
    });
  }
  /**
   * Publish SIP DTMF message to the room.
   *
   * @param code DTMF code
   * @param digit DTMF digit
   */
  publishDtmf(e, t) {
    return p(this, void 0, void 0, function* () {
      const n = new we({
        kind: Tt.RELIABLE,
        value: {
          case: "sipDtmf",
          value: new nc({
            code: e,
            digit: t
          })
        }
      });
      yield this.engine.sendDataPacket(n, W.RELIABLE);
    });
  }
  /** @deprecated Consider migrating to {@link sendText} */
  sendChatMessage(e, t) {
    return p(this, void 0, void 0, function* () {
      const n = {
        id: crypto.randomUUID(),
        message: e,
        timestamp: Date.now(),
        attachedFiles: t == null ? void 0 : t.attachments
      }, r = new we({
        value: {
          case: "chatMessage",
          value: new yi(Object.assign(Object.assign({}, n), {
            timestamp: ee.parse(n.timestamp)
          }))
        }
      });
      return yield this.engine.sendDataPacket(r, W.RELIABLE), this.emit(A.ChatMessage, n), n;
    });
  }
  /** @deprecated Consider migrating to {@link sendText} */
  editChatMessage(e, t) {
    return p(this, void 0, void 0, function* () {
      const n = Object.assign(Object.assign({}, t), {
        message: e,
        editTimestamp: Date.now()
      }), r = new we({
        value: {
          case: "chatMessage",
          value: new yi(Object.assign(Object.assign({}, n), {
            timestamp: ee.parse(n.timestamp),
            editTimestamp: ee.parse(n.editTimestamp)
          }))
        }
      });
      return yield this.engine.sendDataPacket(r, W.RELIABLE), this.emit(A.ChatMessage, n), n;
    });
  }
  /**
   * Sends the given string to participants in the room via the data channel.
   * For longer messages, consider using {@link streamText} instead.
   *
   * @param text The text payload
   * @param options.topic Topic identifier used to route the stream to appropriate handlers.
   */
  sendText(e, t) {
    return p(this, void 0, void 0, function* () {
      return this.roomOutgoingDataStreamManager.sendText(e, t);
    });
  }
  /**
   * Creates a new TextStreamWriter which can be used to stream text incrementally
   * to participants in the room via the data channel.
   *
   * @param options.topic Topic identifier used to route the stream to appropriate handlers.
   *
   * @internal
   * @experimental CAUTION, might get removed in a minor release
   */
  streamText(e) {
    return p(this, void 0, void 0, function* () {
      return this.roomOutgoingDataStreamManager.streamText(e);
    });
  }
  /** Send a File to all participants in the room via the data channel.
   * @param file The File object payload
   * @param options.topic Topic identifier used to route the stream to appropriate handlers.
   * @param options.onProgress A callback function used to monitor the upload progress percentage.
   */
  sendFile(e, t) {
    return p(this, void 0, void 0, function* () {
      return this.roomOutgoingDataStreamManager.sendFile(e, t);
    });
  }
  /**
   * Sends the given bytes to participants in the room via the data channel.
   * For files, consider using {@link sendFile}; for longer/incremental payloads, {@link streamBytes}.
   *
   * @param bytes The byte payload
   * @param options.topic Topic identifier used to route the stream to appropriate handlers.
   */
  sendBytes(e, t) {
    return p(this, void 0, void 0, function* () {
      return this.roomOutgoingDataStreamManager.sendBytes(e, t);
    });
  }
  /**
   * Stream bytes incrementally to participants in the room via the data channel.
   * For sending files, consider using {@link sendFile} instead.
   *
   * @param options.topic Topic identifier used to route the stream to appropriate handlers.
   */
  streamBytes(e) {
    return p(this, void 0, void 0, function* () {
      return this.roomOutgoingDataStreamManager.streamBytes(e);
    });
  }
  /**
   * Initiate an RPC call to a remote participant
   * @param params - Parameters for initiating the RPC call, see {@link PerformRpcParams}
   * @returns A promise that resolves with the response payload or rejects with an error.
   * @throws Error on failure. Details in `message`.
   */
  performRpc(e) {
    return this.rpcClientManager.performRpc(e).then((t) => {
      let n = x(t, 2);
      return n[0], n[1];
    });
  }
  /**
   * @deprecated use `room.registerRpcMethod` instead
   */
  registerRpcMethod(e, t) {
    this.rpcServerManager.registerRpcMethod(e, t);
  }
  /**
   * @deprecated use `room.unregisterRpcMethod` instead
   */
  unregisterRpcMethod(e) {
    this.rpcServerManager.unregisterRpcMethod(e);
  }
  /**
   * Control who can subscribe to LocalParticipant's published tracks.
   *
   * By default, all participants can subscribe. This allows fine-grained control over
   * who is able to subscribe at a participant and track level.
   *
   * Note: if access is given at a track-level (i.e. both [allParticipantsAllowed] and
   * [ParticipantTrackPermission.allTracksAllowed] are false), any newer published tracks
   * will not grant permissions to any participants and will require a subsequent
   * permissions update to allow subscription.
   *
   * @param allParticipantsAllowed Allows all participants to subscribe all tracks.
   *  Takes precedence over [[participantTrackPermissions]] if set to true.
   *  By default this is set to true.
   * @param participantTrackPermissions Full list of individual permissions per
   *  participant/track. Any omitted participants will not receive any permissions.
   */
  setTrackSubscriptionPermissions(e) {
    let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [];
    this.participantTrackPermissions = t, this.allParticipantsAllowedToSubscribe = e, this.engine.client.isDisconnected || this.updateTrackSubscriptionPermissions();
  }
  /** @internal */
  setEnabledPublishCodecs(e) {
    this.enabledPublishVideoCodecs = e.filter((t) => t.mime.split("/")[0].toLowerCase() === "video");
  }
  /** @internal */
  updateInfo(e) {
    return super.updateInfo(e) ? (e.tracks.forEach((t) => {
      var n, r;
      const s = this.trackPublications.get(t.sid);
      if (s) {
        const a = s.isMuted || ((r = (n = s.track) === null || n === void 0 ? void 0 : n.isUpstreamPaused) !== null && r !== void 0 ? r : !1);
        a !== t.muted && (this.log.debug("updating server mute state after reconcile", Object.assign(Object.assign({}, j(s)), {
          mutedOnServer: a
        })), this.engine.client.sendMuteTrack(t.sid, a));
      }
    }), !0) : !1;
  }
  /** @internal */
  setActiveAgent(e) {
    var t, n, r, s;
    this.firstActiveAgent = e, e && !this.firstActiveAgent && (this.firstActiveAgent = e), e ? (n = (t = this.activeAgentFuture) === null || t === void 0 ? void 0 : t.resolve) === null || n === void 0 || n.call(t, e) : (s = (r = this.activeAgentFuture) === null || r === void 0 ? void 0 : r.reject) === null || s === void 0 || s.call(r, new Error("Agent disconnected")), this.activeAgentFuture = void 0;
  }
  waitUntilActiveAgentPresent() {
    return this.firstActiveAgent ? Promise.resolve(this.firstActiveAgent) : (this.activeAgentFuture || (this.activeAgentFuture = new ye()), this.activeAgentFuture.promise);
  }
  /**
   * @internal
   */
  restartOnDefaultAudioDevice(e) {
    return p(this, void 0, void 0, function* () {
      var t, n;
      try {
        fd() ? yield e.setDeviceId({
          exact: "default"
        }) : yield e.restartTrack();
      } catch (r) {
        if (!sf(r) || nf(r) || e.isStopped)
          throw r;
        this.log.debug("could not reacquire the audio device, retrying with an enumerated device", j(e));
        const s = yield fe.getInstance().getDevices("audioinput", !1);
        yield e.setDeviceId((n = (t = s == null ? void 0 : s[0]) === null || t === void 0 ? void 0 : t.deviceId) !== null && n !== void 0 ? n : "default");
      }
    });
  }
  getPublicationForTrack(e) {
    let t;
    return this.trackPublications.forEach((n) => {
      const r = n.track;
      r && (e instanceof MediaStreamTrack ? ($e(r) || qe(r)) && r.mediaStreamTrack === e && (t = n) : e === r && (t = n));
    }), t;
  }
  waitForPendingPublicationOfSource(e) {
    return p(this, void 0, void 0, function* () {
      const n = Date.now();
      for (; Date.now() < n + 1e4; ) {
        const r = Array.from(this.pendingPublishPromises.entries()).find((s) => x(s, 1)[0].source === e);
        if (r)
          return r[1];
        yield be(20);
      }
    });
  }
  /** Publishes a data track.
   *
   * Returns the published data track if successful. Use {@link LocalDataTrack#tryPush}
   * to send data frames on the track.
   */
  publishDataTrack(e) {
    return p(this, void 0, void 0, function* () {
      const t = new Gi(e, this.roomOutgoingDataTrackManager);
      return yield t.publish(), t;
    });
  }
}
class Ro extends DOMException {
  constructor(e, t) {
    super(e, "AbortError"), this.reason = t;
  }
}
class Um extends Map {
  constructor() {
    super(...arguments), this.pending = /* @__PURE__ */ new Map();
  }
  set(e, t) {
    var n, r;
    super.set(e, t);
    const s = (n = this.pending) === null || n === void 0 ? void 0 : n.get(e);
    if (s) {
      for (const a of s)
        a.isResolved || (r = a.resolve) === null || r === void 0 || r.call(a, t);
      this.pending.delete(e);
    }
    return this;
  }
  get [Symbol.toStringTag]() {
    return "DeferrableMap";
  }
  getDeferred(e, t) {
    return p(this, void 0, void 0, function* () {
      const n = this.get(e);
      if (typeof n < "u")
        return n;
      if (t != null && t.aborted)
        throw new Ro("The operation was aborted.", t.reason);
      const r = new ye(void 0, () => {
        const a = this.pending.get(e);
        if (!a)
          return;
        const o = a.indexOf(r);
        o !== -1 && a.splice(o, 1), a.length === 0 && this.pending.delete(e);
      }), s = this.pending.get(e);
      if (s ? s.push(r) : this.pending.set(e, [r]), t) {
        const a = () => {
          var o;
          r.isResolved || (o = r.reject) === null || o === void 0 || o.call(r, new Ro("The operation was aborted.", t.reason));
        };
        t.addEventListener("abort", a, {
          once: !0
        }), r.promise.finally(() => {
          t.removeEventListener("abort", a);
        });
      }
      return r.promise;
    });
  }
}
class Fm extends at {
  constructor(e, t, n, r) {
    super(e, t.sid, t.name, r), this.track = void 0, this.allowed = !0, this.requestedDisabled = void 0, this.visible = !0, this.handleEnded = (s) => {
      this.setTrack(void 0), this.emit(I.Ended, s);
    }, this.handleVisibilityChange = (s) => {
      this.log.debug("adaptivestream video visibility ".concat(this.trackSid, ", visible=").concat(s), this.logContext), this.visible = s, this.emitTrackUpdate();
    }, this.handleVideoDimensionsChange = (s) => {
      this.log.debug("adaptivestream video dimensions ".concat(s.width, "x").concat(s.height), this.logContext), this.videoDimensionsAdaptiveStream = s, this.emitTrackUpdate();
    }, this.subscribed = n, this.updateInfo(t);
  }
  /**
   * Subscribe or unsubscribe to this remote track
   * @param subscribed true to subscribe to a track, false to unsubscribe
   */
  setSubscribed(e) {
    const t = this.subscriptionStatus, n = this.permissionStatus;
    this.subscribed = e, e && (this.allowed = !0);
    const r = new Fi({
      trackSids: [this.trackSid],
      subscribe: this.subscribed,
      participantTracks: [new rc({
        // sending an empty participant id since TrackPublication doesn't keep it
        // this is filled in by the participant that receives this message
        participantSid: "",
        trackSids: [this.trackSid]
      })]
    });
    this.emit(I.UpdateSubscription, r), this.emitSubscriptionUpdateIfChanged(t), this.emitPermissionUpdateIfChanged(n);
  }
  get subscriptionStatus() {
    return this.subscribed === !1 ? at.SubscriptionStatus.Unsubscribed : super.isSubscribed ? at.SubscriptionStatus.Subscribed : at.SubscriptionStatus.Desired;
  }
  get permissionStatus() {
    return this.allowed ? at.PermissionStatus.Allowed : at.PermissionStatus.NotAllowed;
  }
  /**
   * Returns true if track is subscribed, and ready for playback
   */
  get isSubscribed() {
    return this.subscribed === !1 ? !1 : super.isSubscribed;
  }
  // returns client's desire to subscribe to a track, also true if autoSubscribe is enabled
  get isDesired() {
    return this.subscribed !== !1;
  }
  get isEnabled() {
    return this.requestedDisabled !== void 0 ? !this.requestedDisabled : this.isAdaptiveStream ? this.visible : !0;
  }
  get isLocal() {
    return !1;
  }
  /**
   * disable server from sending down data for this track. this is useful when
   * the participant is off screen, you may disable streaming down their video
   * to reduce bandwidth requirements
   * @param enabled
   */
  setEnabled(e) {
    !this.isManualOperationAllowed() || this.requestedDisabled === !e || (this.requestedDisabled = !e, this.emitTrackUpdate());
  }
  /**
   * for tracks that support simulcasting, adjust subscribed quality
   *
   * This indicates the highest quality the client can accept. if network
   * bandwidth does not allow, server will automatically reduce quality to
   * optimize for uninterrupted video
   */
  setVideoQuality(e) {
    !this.isManualOperationAllowed() || this.requestedMaxQuality === e || (this.requestedMaxQuality = e, this.requestedVideoDimensions = void 0, this.emitTrackUpdate());
  }
  /**
   * Explicitly set the video dimensions for this track.
   *
   * This will take precedence over adaptive stream dimensions.
   *
   * @param dimensions The video dimensions to set.
   */
  setVideoDimensions(e) {
    var t, n;
    this.isManualOperationAllowed() && (((t = this.requestedVideoDimensions) === null || t === void 0 ? void 0 : t.width) === e.width && ((n = this.requestedVideoDimensions) === null || n === void 0 ? void 0 : n.height) === e.height || (dr(this.track) && (this.requestedVideoDimensions = e), this.requestedMaxQuality = void 0, this.emitTrackUpdate()));
  }
  setVideoFPS(e) {
    this.isManualOperationAllowed() && dr(this.track) && this.fps !== e && (this.fps = e, this.emitTrackUpdate());
  }
  get videoQuality() {
    var e;
    return (e = this.requestedMaxQuality) !== null && e !== void 0 ? e : Oe.HIGH;
  }
  /** @internal */
  setTrack(e) {
    const t = this.subscriptionStatus, n = this.permissionStatus, r = this.track;
    r !== e && (r && (r.off(I.VideoDimensionsChanged, this.handleVideoDimensionsChange), r.off(I.VisibilityChanged, this.handleVisibilityChange), r.off(I.Ended, this.handleEnded), r.detach(), r.stopMonitor(), this.emit(I.Unsubscribed, r)), super.setTrack(e), e && (e.sid = this.trackSid, e.on(I.VideoDimensionsChanged, this.handleVideoDimensionsChange), e.on(I.VisibilityChanged, this.handleVisibilityChange), e.on(I.Ended, this.handleEnded), this.emit(I.Subscribed, e)), this.emitPermissionUpdateIfChanged(n), this.emitSubscriptionUpdateIfChanged(t));
  }
  /** @internal */
  setAllowed(e) {
    const t = this.subscriptionStatus, n = this.permissionStatus;
    this.allowed = e, this.emitPermissionUpdateIfChanged(n), this.emitSubscriptionUpdateIfChanged(t);
  }
  /** @internal */
  setSubscriptionError(e) {
    this.emit(I.SubscriptionFailed, e);
  }
  /** @internal */
  updateInfo(e) {
    super.updateInfo(e);
    const t = this.metadataMuted;
    this.metadataMuted = e.muted, this.track ? this.track.setMuted(e.muted) : t !== e.muted && this.emit(e.muted ? I.Muted : I.Unmuted);
  }
  emitSubscriptionUpdateIfChanged(e) {
    const t = this.subscriptionStatus;
    e !== t && this.emit(I.SubscriptionStatusChanged, t, e);
  }
  emitPermissionUpdateIfChanged(e) {
    this.permissionStatus !== e && this.emit(I.SubscriptionPermissionChanged, this.permissionStatus, e);
  }
  isManualOperationAllowed() {
    return this.isDesired ? !0 : (this.log.warn("cannot update track settings when not subscribed", this.logContext), !1);
  }
  get isAdaptiveStream() {
    return dr(this.track) && this.track.isAdaptiveStream;
  }
  /* @internal */
  emitTrackUpdate() {
    const e = new pc({
      trackSids: [this.trackSid],
      disabled: !this.isEnabled,
      fps: this.fps
    });
    if (this.kind === w.Kind.Video) {
      let t = this.requestedVideoDimensions;
      if (this.videoDimensionsAdaptiveStream !== void 0)
        if (t)
          Ia(this.videoDimensionsAdaptiveStream, t) && (this.log.debug("using adaptive stream dimensions instead of requested", Object.assign(Object.assign({}, this.logContext), this.videoDimensionsAdaptiveStream)), t = this.videoDimensionsAdaptiveStream);
        else if (this.requestedMaxQuality !== void 0 && this.trackInfo) {
          const n = Fh(this.trackInfo, this.requestedMaxQuality);
          n && Ia(this.videoDimensionsAdaptiveStream, n) && (this.log.debug("using adaptive stream dimensions instead of max quality layer", Object.assign(Object.assign({}, this.logContext), this.videoDimensionsAdaptiveStream)), t = this.videoDimensionsAdaptiveStream);
        } else
          this.log.debug("using adaptive stream dimensions", Object.assign(Object.assign({}, this.logContext), this.videoDimensionsAdaptiveStream)), t = this.videoDimensionsAdaptiveStream;
      t ? (e.width = Math.ceil(t.width), e.height = Math.ceil(t.height)) : this.requestedMaxQuality !== void 0 ? (this.log.debug("using requested max quality", Object.assign(Object.assign({}, this.logContext), {
        quality: this.requestedMaxQuality
      })), e.quality = this.requestedMaxQuality) : (this.log.debug("using default quality", Object.assign(Object.assign({}, this.logContext), {
        quality: Oe.HIGH
      })), e.quality = Oe.HIGH);
    }
    this.emit(I.UpdateSettings, e);
  }
}
class Mi extends $d {
  /** @internal */
  static fromParticipantInfo(e, t, n, r) {
    return new Mi(e, t.sid, t.identity, t.name, t.metadata, t.attributes, n, t.kind, t.dataTracks.map((s) => {
      const a = Ci.from(s);
      return new Gd(a, r, {
        publisherIdentity: t.identity
      });
    }), t.clientProtocol, t.capabilities);
  }
  get logContext() {
    return Object.assign(Object.assign({}, super.logContext), {
      remoteParticipantID: this.sid,
      remoteParticipant: this.identity
    });
  }
  /** @internal */
  constructor(e, t, n, r, s, a, o) {
    let c = arguments.length > 7 && arguments[7] !== void 0 ? arguments[7] : xn.STANDARD, d = arguments.length > 8 && arguments[8] !== void 0 ? arguments[8] : [], l = arguments.length > 9 && arguments[9] !== void 0 ? arguments[9] : rd, u = arguments.length > 10 && arguments[10] !== void 0 ? arguments[10] : [];
    super(t, n || "", r, s, a, o, c), this.signalClient = e, this.trackPublications = /* @__PURE__ */ new Map(), this.audioTrackPublications = /* @__PURE__ */ new Map(), this.videoTrackPublications = /* @__PURE__ */ new Map(), this.dataTracks = new Um(d.map((h) => [h.info.name, h])), this.volumeMap = /* @__PURE__ */ new Map(), this.clientProtocol = l, this.capabilities = u;
  }
  addTrackPublication(e) {
    super.addTrackPublication(e), e.on(I.UpdateSettings, (t) => {
      this.log.debug("send update settings", Object.assign(Object.assign(Object.assign({}, this.logContext), j(e)), {
        settings: t
      })), this.signalClient.sendUpdateTrackSettings(t);
    }), e.on(I.UpdateSubscription, (t) => {
      t.participantTracks.forEach((n) => {
        n.participantSid = this.sid;
      }), this.signalClient.sendUpdateSubscription(t);
    }), e.on(I.SubscriptionPermissionChanged, (t) => {
      this.emit(A.TrackSubscriptionPermissionChanged, e, t);
    }), e.on(I.SubscriptionStatusChanged, (t) => {
      this.emit(A.TrackSubscriptionStatusChanged, e, t);
    }), e.on(I.Subscribed, (t) => {
      this.emit(A.TrackSubscribed, t, e);
    }), e.on(I.Unsubscribed, (t) => {
      this.emit(A.TrackUnsubscribed, t, e);
    }), e.on(I.SubscriptionFailed, (t) => {
      this.emit(A.TrackSubscriptionFailed, e.trackSid, t);
    });
  }
  getTrackPublication(e) {
    const t = super.getTrackPublication(e);
    if (t)
      return t;
  }
  getTrackPublicationByName(e) {
    const t = super.getTrackPublicationByName(e);
    if (t)
      return t;
  }
  /**
   * sets the volume on the participant's audio track
   * by default, this affects the microphone publication
   * a different source can be passed in as a second argument
   * if no track exists the volume will be applied when the microphone track is added
   */
  setVolume(e) {
    let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : w.Source.Microphone;
    this.volumeMap.set(t, e);
    const n = this.getTrackPublication(t);
    n && n.track && n.track.setVolume(e);
  }
  /**
   * gets the volume on the participant's microphone track
   */
  getVolume() {
    let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : w.Source.Microphone;
    const t = this.getTrackPublication(e);
    return t && t.track ? t.track.getVolume() : this.volumeMap.get(e);
  }
  /** @internal */
  addSubscribedMediaTrack(e, t, n, r, s, a) {
    let o = this.getTrackPublicationBySid(t);
    if (o || t.startsWith("TR") || this.trackPublications.forEach((l) => {
      !o && e.kind === l.kind.toString() && (o = l);
    }), !o) {
      if (a === 0) {
        this.log.error("could not find published track", Object.assign(Object.assign({}, this.logContext), {
          trackSid: t
        })), this.emit(A.TrackSubscriptionFailed, t);
        return;
      }
      a === void 0 && (a = 20), setTimeout(() => {
        this.addSubscribedMediaTrack(e, t, n, r, s, a - 1);
      }, 150);
      return;
    }
    if (e.readyState === "ended") {
      this.log.error("unable to subscribe because MediaStreamTrack is ended. Do not call MediaStreamTrack.stop()", Object.assign(Object.assign({}, this.logContext), j(o))), this.emit(A.TrackSubscriptionFailed, t);
      return;
    }
    const c = e.kind === "video";
    let d;
    return c ? d = new Bs(e, t, r, s) : d = new Am(e, t, r, this.audioContext, this.audioOutput), d.source = o.source, d.isMuted = o.isMuted, d.setMediaStream(n), d.start(), o.setTrack(d), this.volumeMap.has(o.source) && is(d) && et(d) && d.setVolume(this.volumeMap.get(o.source)), o;
  }
  /** @internal */
  get hasMetadata() {
    return !!this.participantInfo;
  }
  /**
   * @internal
   */
  getTrackPublicationBySid(e) {
    return this.trackPublications.get(e);
  }
  /** @internal */
  updateInfo(e) {
    if (!super.updateInfo(e))
      return !1;
    const t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
    return e.tracks.forEach((r) => {
      var s, a;
      let o = this.getTrackPublicationBySid(r.sid);
      if (o)
        o.updateInfo(r);
      else {
        const c = w.kindFromProto(r.type);
        if (!c)
          return;
        o = new Fm(c, r, (s = this.signalClient.connectOptions) === null || s === void 0 ? void 0 : s.autoSubscribe, {
          loggerContextCb: () => this.logContext,
          loggerName: (a = this.loggerOptions) === null || a === void 0 ? void 0 : a.loggerName
        }), o.updateInfo(r), n.set(r.sid, o);
        const d = Array.from(this.trackPublications.values()).find((l) => l.source === (o == null ? void 0 : o.source));
        d && o.source !== w.Source.Unknown && this.log.debug("received a second track publication for ".concat(this.identity, " with the same source: ").concat(o.source), Object.assign(Object.assign({}, this.logContext), {
          oldTrack: j(d),
          newTrack: j(o)
        })), this.addTrackPublication(o);
      }
      t.set(r.sid, o);
    }), this.trackPublications.forEach((r) => {
      t.has(r.trackSid) || (this.log.trace("detected removed track on remote participant, unpublishing", Object.assign(Object.assign({}, this.logContext), j(r))), this.unpublishTrack(r.trackSid, !0));
    }), n.forEach((r) => {
      this.emit(A.TrackPublished, r);
    }), !0;
  }
  /** @internal */
  unpublishTrack(e, t) {
    const n = this.trackPublications.get(e);
    if (!n)
      return;
    const r = n.track;
    switch (r && (r.stop(), n.setTrack(void 0)), this.trackPublications.delete(e), n.kind) {
      case w.Kind.Audio:
        this.audioTrackPublications.delete(e);
        break;
      case w.Kind.Video:
        this.videoTrackPublications.delete(e);
        break;
    }
    t && this.emit(A.TrackUnpublished, n);
  }
  /**
   * @internal
   */
  setAudioOutput(e) {
    return p(this, void 0, void 0, function* () {
      this.audioOutput = e;
      const t = [];
      this.audioTrackPublications.forEach((n) => {
        var r;
        et(n.track) && is(n.track) && t.push(n.track.setSinkId((r = e.deviceId) !== null && r !== void 0 ? r : "default"));
      }), yield Promise.all(t);
    });
  }
  /** @internal */
  addRemoteDataTrack(e) {
    this.dataTracks.set(e.info.name, e);
  }
  /** @internal */
  removeRemoteDataTrack(e) {
    for (const n of this.dataTracks.entries()) {
      var t = x(n, 2);
      const r = t[0], s = t[1];
      e === s.info.sid && this.dataTracks.delete(r);
    }
  }
  /** @internal */
  emit(e) {
    for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), r = 1; r < t; r++)
      n[r - 1] = arguments[r];
    return this.log.trace("participant event", Object.assign(Object.assign({}, this.logContext), {
      event: e,
      args: n
    })), super.emit(e, ...n);
  }
}
var K;
(function(i) {
  i.Disconnected = "disconnected", i.Connecting = "connecting", i.Connected = "connected", i.Reconnecting = "reconnecting", i.SignalReconnecting = "signalReconnecting";
})(K || (K = {}));
const Bm = 4 * 1e3, qm = 30 * 1e3, jm = "livekit-dummy-audio-el";
let ti;
function Vm() {
  const i = document.createElement("audio");
  i.id = jm, i.autoplay = !0, i.hidden = !0;
  const e = vd();
  e.enabled = !0;
  const t = new MediaStream([e]);
  return i.srcObject = t, document.body.append(i), {
    element: i,
    stream: t,
    track: e,
    refCount: 0
  };
}
class mn extends Me.EventEmitter {
  get hasE2EESetup() {
    return this.e2eeManager !== void 0;
  }
  /**
   * Creates a new Room, the primary construct for a LiveKit session.
   * @param options
   */
  constructor(e) {
    var t, n, r, s, a, o, c, d;
    if (super(), t = this, this.state = K.Disconnected, this.activeSpeakers = [], this.isE2EEEnabled = !1, this.audioEnabled = !0, this.ownsAudioContext = !1, this.audioContextReleased = !1, this.audioContextMutex = new pe(), this.acquiredEmptyAudioTracks = /* @__PURE__ */ new Set(), this.e2eeStateMutex = new pe(), this.isVideoPlaybackBlocked = !1, this.log = V, this.statsLog = V, this.bufferedEvents = [], this.isResuming = !1, this.pendingTrackAddedCallbacks = /* @__PURE__ */ new Map(), this.connect = (l, u, h) => p(this, void 0, void 0, function* () {
      var f;
      if (!zh())
        throw Ue() ? Error("WebRTC isn't detected, have you called registerGlobals?") : Error("LiveKit doesn't seem to be supported on this browser. Try to update your browser and make sure no browser extensions are disabling webRTC.");
      const g = yield this.disconnectLock.lock();
      if (this.state === K.Connected)
        return this.log.info("already connected to room ".concat(this.name)), g(), Promise.resolve();
      if (this.connectFuture)
        return g(), this.connectFuture.promise;
      this.setAndEmitConnectionState(K.Connecting), ((f = this.regionUrlProvider) === null || f === void 0 ? void 0 : f.getServerUrl().toString()) !== Td(l) && (this.regionUrl = void 0, this.regionUrlProvider = void 0), hn(new URL(l)) && (this.regionUrlProvider === void 0 ? this.regionUrlProvider = new H(l, u) : this.regionUrlProvider.updateToken(u), this.regionUrlProvider.fetchRegionSettings().then((k) => {
        var S;
        (S = this.regionUrlProvider) === null || S === void 0 || S.setServerReportedRegions(k);
      }).catch((k) => {
        this.log.warn("could not fetch region settings", {
          error: k
        });
      }));
      const m = (k, S, R) => p(this, void 0, void 0, function* () {
        var b, T;
        this.abortController && this.abortController.abort();
        const C = new AbortController();
        this.abortController = C, g == null || g();
        try {
          if (yield sn.getInstance().getBackOffPromise(l), C.signal.aborted)
            throw L.cancelled("Connection attempt aborted");
          yield this.attemptConnection(R ?? l, u, h, C), this.abortController = void 0, k();
        } catch (M) {
          if (this.regionUrlProvider && M instanceof L && Ch(M)) {
            let D = null;
            try {
              this.log.debug("Fetching next region"), D = yield this.regionUrlProvider.getNextBestRegionUrl((b = this.abortController) === null || b === void 0 ? void 0 : b.signal);
            } catch (F) {
              if (F instanceof L && (F.status === 401 || F.reason === J.Cancelled)) {
                this.handleDisconnect(this.options.stopLocalTrackOnUnpublish), S(F);
                return;
              }
            }
            // making sure we only register failed attempts on things we actually care about
            [J.InternalError, J.ServerUnreachable, J.Timeout].includes(M.reason) && (this.log.debug("Adding failed connection attempt to back off"), sn.getInstance().addFailedConnectionAttempt(l)), D && !(!((T = this.abortController) === null || T === void 0) && T.signal.aborted) ? (this.log.info("Initial connection failed with ConnectionError: ".concat(M.message, ". Retrying with another region: ").concat(D)), this.recreateEngine(!0), yield m(k, S, D)) : (this.handleDisconnect(this.options.stopLocalTrackOnUnpublish, xa(M)), S(M));
          } else {
            let D = De.UNKNOWN_REASON;
            M instanceof L && (D = xa(M)), this.handleDisconnect(this.options.stopLocalTrackOnUnpublish, D), S(M);
          }
        }
      }), y = this.regionUrl;
      return this.regionUrl = void 0, this.connectFuture = new ye((k, S) => {
        m(k, S, y);
      }, () => {
        this.clearConnectionFutures();
      }), this.connectFuture.promise;
    }), this.connectSignal = (l, u, h, f, g, m) => p(this, void 0, void 0, function* () {
      const y = yield h.join(l, u, {
        autoSubscribe: f.autoSubscribe,
        adaptiveStream: typeof g.adaptiveStream == "object" ? !0 : g.adaptiveStream,
        disableIceLite: f.disableIceLite,
        subscriberAllowPause: f.subscriberAllowPause,
        clientInfoCapabilities: this.getClientInfoCapabilities(g),
        maxRetries: f.maxRetries,
        e2eeEnabled: !!this.e2eeManager,
        websocketTimeout: f.websocketTimeout
      }, m.signal, !g.singlePeerConnection), k = y.joinResponse, S = y.serverInfo;
      if (this.serverInfo = S, !S.version)
        throw new wh("unknown server version");
      return S.version === "0.15.1" && this.options.dynacast && (this.log.debug("disabling dynacast due to server version"), g.dynacast = !1), k;
    }), this.applyJoinResponse = (l) => {
      const u = l.participant;
      if (this.localParticipant.sid = u.sid, this.localParticipant.identity = u.identity, this.localParticipant.setEnabledPublishCodecs(l.enabledPublishCodecs), this.e2eeManager)
        try {
          this.e2eeManager.setSifTrailer(l.sifTrailer);
        } catch (h) {
          this.log.error(h instanceof Error ? h.message : "Could not set SifTrailer", {
            error: h
          });
        }
      this.handleParticipantUpdates([u, ...l.otherParticipants]), l.room && this.handleRoomUpdate(l.room);
    }, this.attemptConnection = (l, u, h, f) => p(this, void 0, void 0, function* () {
      var g, m;
      this.state === K.Reconnecting || this.isResuming || !((g = this.engine) === null || g === void 0) && g.pendingReconnect ? (this.log.info("Reconnection attempt replaced by new connection attempt"), this.recreateEngine(!0)) : this.maybeCreateEngine(), !((m = this.regionUrlProvider) === null || m === void 0) && m.isCloud() && this.engine.setRegionStrategy(this.createRegionStrategy()), this.acquireAudioContext(!0).catch((y) => this.log.warn("Could not acquire audio context", Object.assign(Object.assign({}, this.logContext), {
        error: y
      }))), this.connOptions = Object.assign(Object.assign({}, Gs), h), this.connOptions.rtcConfig && (this.engine.rtcConfig = this.connOptions.rtcConfig), this.connOptions.peerConnectionTimeout && (this.engine.peerConnectionTimeout = this.connOptions.peerConnectionTimeout);
      try {
        const y = yield this.connectSignal(l, u, this.engine, this.connOptions, this.options, f);
        this.applyJoinResponse(y), this.setupLocalParticipantEvents(), this.emit(_.SignalConnected);
      } catch (y) {
        yield this.engine.close(), this.recreateEngine();
        const k = f.signal.aborted ? L.cancelled("Signal connection aborted") : L.serverUnreachable("could not establish signal connection");
        throw y instanceof Error && (k.message = "".concat(k.message, ": ").concat(y.message)), y instanceof L && (k.reason = y.reason, k.status = y.status), this.log.debug("error trying to establish signal connection", {
          error: y
        }), k;
      }
      if (f.signal.aborted)
        throw yield this.engine.close(), this.recreateEngine(), L.cancelled("Connection attempt aborted");
      try {
        yield this.engine.waitForPCInitialConnection(this.connOptions.peerConnectionTimeout, f);
      } catch (y) {
        throw yield this.engine.close(), this.recreateEngine(), y;
      }
      _e() && this.options.disconnectOnPageLeave && (window.addEventListener("pagehide", this.onPageLeave), window.addEventListener("beforeunload", this.onPageLeave)), _e() && window.addEventListener("freeze", this.onPageLeave), this.setAndEmitConnectionState(K.Connected), this.emit(_.Connected), sn.getInstance().resetFailedConnectionAttempts(l), this.registerConnectionReconcile(), this.regionUrlProvider && this.regionUrlProvider.notifyConnected();
    }), this.disconnect = function() {
      for (var l = arguments.length, u = new Array(l), h = 0; h < l; h++)
        u[h] = arguments[h];
      return p(t, [...u], void 0, function() {
        var f = this;
        let g = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0;
        return (function* () {
          var m, y, k;
          const S = yield f.disconnectLock.lock();
          try {
            if (f.state === K.Disconnected) {
              f.log.debug("already disconnected");
              return;
            }
            if (f.log.info("disconnect from room"), f.state === K.Connecting || f.state === K.Reconnecting || f.isResuming) {
              const R = "Abort connection attempt due to user initiated disconnect";
              f.log.warn(R), (m = f.abortController) === null || m === void 0 || m.abort(R), (k = (y = f.connectFuture) === null || y === void 0 ? void 0 : y.reject) === null || k === void 0 || k.call(y, L.cancelled("Client initiated disconnect")), f.connectFuture = void 0;
            }
            f.engine && (f.engine.client.isDisconnected || (yield f.engine.client.sendLeave()), yield f.engine.close()), f.handleDisconnect(g, De.CLIENT_INITIATED), f.engine = void 0;
          } finally {
            S();
          }
        })();
      });
    }, this.onPageLeave = () => p(this, void 0, void 0, function* () {
      this.log.info("Page leave detected, disconnecting"), yield this.disconnect();
    }), this.startAudio = () => p(this, void 0, void 0, function* () {
      const l = [], u = ke();
      u && u.os === "iOS" && !this.audioContextReleased && l.push(this.acquireDummyAudioElement()), this.remoteParticipants.forEach((h) => {
        h.audioTrackPublications.forEach((f) => {
          f.track && f.track.attachedElements.forEach((g) => {
            l.push(g);
          });
        });
      });
      try {
        yield Promise.all([
          // once the audio context has been released as part of a disconnect there is nothing left
          // to unlock, and creating a new context here would leak it as no disconnect will follow
          ...this.audioContextReleased ? [] : [this.acquireAudioContext()],
          ...l.map((h) => (this.options.webAudioMix || (h.muted = !1), h.play()))
        ]), this.handleAudioPlaybackStarted();
      } catch (h) {
        throw this.handleAudioPlaybackFailed(h), h;
      }
    }), this.startVideo = () => p(this, void 0, void 0, function* () {
      const l = [];
      for (const u of this.remoteParticipants.values())
        u.videoTrackPublications.forEach((h) => {
          var f;
          (f = h.track) === null || f === void 0 || f.attachedElements.forEach((g) => {
            l.includes(g) || l.push(g);
          });
        });
      yield Promise.all(l.map((u) => u.play())).then(() => {
        this.handleVideoPlaybackStarted();
      }).catch((u) => {
        u.name === "NotAllowedError" ? this.handleVideoPlaybackFailed() : this.log.warn("Resuming video playback failed, make sure you call `startVideo` directly in a user gesture handler");
      });
    }), this.handleRestarting = () => {
      this.clearConnectionReconcile(), this.isResuming = !1;
      for (const l of this.remoteParticipants.values())
        this.handleParticipantDisconnected(l.identity, l);
      this.setAndEmitConnectionState(K.Reconnecting) && this.emit(_.Reconnecting);
    }, this.handleRestarted = () => {
      this.outgoingDataTrackManager.sfuWillRepublishTracks(), this.incomingDataTrackManager.resendSubscriptionUpdates();
    }, this.handleSignalRestarted = (l) => p(this, void 0, void 0, function* () {
      this.log.debug("signal reconnected to server, region ".concat(l.serverRegion), {
        region: l.serverRegion
      }), this.bufferedEvents = [], this.applyJoinResponse(l);
      try {
        yield this.localParticipant.republishAllTracks(void 0, !0);
      } catch (u) {
        this.log.error("error trying to re-publish tracks after reconnection", {
          error: u
        });
      }
      try {
        yield this.engine.waitForRestarted(), this.log.debug("fully reconnected to server", {
          region: l.serverRegion
        });
      } catch {
        return;
      }
      this.setAndEmitConnectionState(K.Connected), this.emit(_.Reconnected), this.registerConnectionReconcile(), this.emitBufferedEvents();
    }), this.handleParticipantUpdates = (l) => {
      var u;
      for (const f of l) {
        if (f.identity === this.localParticipant.identity) {
          this.localParticipant.updateInfo(f);
          continue;
        }
        f.identity === "" && (f.identity = (u = this.sidToIdentity.get(f.sid)) !== null && u !== void 0 ? u : "");
        let g = this.remoteParticipants.get(f.identity);
        f.state === Qt.DISCONNECTED ? this.handleParticipantDisconnected(f.identity, g, f.disconnectReason === De.UNKNOWN_REASON ? void 0 : f.disconnectReason) : this.getOrCreateParticipant(f.identity, f);
      }
      const h = new Map(l.filter((f) => f.identity !== this.localParticipant.identity).map((f) => [f.identity, f.dataTracks.map((g) => Ci.from(g))]));
      this.incomingDataTrackManager.receiveSfuPublicationUpdates(h);
    }, this.handleActiveSpeakersUpdate = (l) => {
      const u = [], h = {};
      l.forEach((f) => {
        if (h[f.sid] = !0, f.sid === this.localParticipant.sid)
          this.localParticipant.audioLevel = f.level, this.localParticipant.setIsSpeaking(!0), u.push(this.localParticipant);
        else {
          const g = this.getRemoteParticipantBySid(f.sid);
          g && (g.audioLevel = f.level, g.setIsSpeaking(!0), u.push(g));
        }
      }), h[this.localParticipant.sid] || (this.localParticipant.audioLevel = 0, this.localParticipant.setIsSpeaking(!1)), this.remoteParticipants.forEach((f) => {
        h[f.sid] || (f.audioLevel = 0, f.setIsSpeaking(!1));
      }), this.activeSpeakers = u, this.emitWhenConnected(_.ActiveSpeakersChanged, u);
    }, this.handleSpeakersChanged = (l) => {
      const u = /* @__PURE__ */ new Map();
      this.activeSpeakers.forEach((f) => {
        const g = this.remoteParticipants.get(f.identity);
        g && g.sid !== f.sid || u.set(f.sid, f);
      }), l.forEach((f) => {
        let g = this.getRemoteParticipantBySid(f.sid);
        f.sid === this.localParticipant.sid && (g = this.localParticipant), g && (g.audioLevel = f.level, g.setIsSpeaking(f.active), f.active ? u.set(f.sid, g) : u.delete(f.sid));
      });
      const h = Array.from(u.values());
      h.sort((f, g) => g.audioLevel - f.audioLevel), this.activeSpeakers = h, this.emitWhenConnected(_.ActiveSpeakersChanged, h);
    }, this.handleStreamStateUpdate = (l) => {
      l.streamStates.forEach((u) => {
        const h = this.getRemoteParticipantBySid(u.participantSid);
        if (!h)
          return;
        const f = h.getTrackPublicationBySid(u.trackSid);
        if (!f || !f.track)
          return;
        const g = w.streamStateFromProto(u.state), m = f.track.streamState;
        f.track.setStreamState(g), g !== m && (h.emit(A.TrackStreamStateChanged, f, f.track.streamState), this.emitWhenConnected(_.TrackStreamStateChanged, f, f.track.streamState, h));
      });
    }, this.handleSubscriptionPermissionUpdate = (l) => {
      const u = this.getRemoteParticipantBySid(l.participantSid);
      if (!u)
        return;
      const h = u.getTrackPublicationBySid(l.trackSid);
      h && h.setAllowed(l.allowed);
    }, this.handleSubscriptionError = (l) => {
      this.cancelPendingTrackAdded(l.trackSid);
      const u = Array.from(this.remoteParticipants.values()).find((f) => f.trackPublications.has(l.trackSid));
      if (!u)
        return;
      const h = u.getTrackPublicationBySid(l.trackSid);
      h && h.setSubscriptionError(l.err);
    }, this.handleDataPacket = (l, u) => {
      const h = this.remoteParticipants.get(l.participantIdentity);
      if (l.value.case === "user")
        this.handleUserPacket(h, l.value.value, l.kind, u, l.participantIdentity);
      else if (l.value.case === "transcription")
        this.handleTranscription(h, l.value.value);
      else if (l.value.case === "sipDtmf")
        this.handleSipDtmf(h, l.value.value);
      else if (l.value.case === "chatMessage")
        this.handleChatMessage(h, l.value.value);
      else if (l.value.case === "metrics")
        this.handleMetrics(l.value.value, h);
      else if (l.value.case === "streamHeader" || l.value.case === "streamChunk" || l.value.case === "streamTrailer")
        this.handleDataStream(l, u);
      else if (l.value.case === "rpcRequest") {
        const f = l.value.value;
        this.rpcServerManager.handleIncomingRpcRequest(l.participantIdentity, f);
      } else if (l.value.case === "rpcResponse") {
        const f = l.value.value;
        switch (f.value.case) {
          case "payload":
            this.rpcClientManager.handleIncomingRpcResponseSuccess(f.requestId, f.value.value);
            break;
          case "error":
            this.rpcClientManager.handleIncomingRpcResponseFailure(f.requestId, z.fromProto(f.value.value));
            break;
          default:
            this.log.warn("Unknown rpcResponse.value.case: ".concat(f.value.case), this.logContext);
            break;
        }
      } else l.value.case === "rpcAck" && this.rpcClientManager.handleIncomingRpcAck(l.value.value.requestId);
    }, this.handleUserPacket = (l, u, h, f, g) => {
      this.emit(_.DataReceived, u.payload, l, h, u.topic, f, g), l == null || l.emit(A.DataReceived, u.payload, h, f);
    }, this.handleSipDtmf = (l, u) => {
      this.emit(_.SipDTMFReceived, u, l), l == null || l.emit(A.SipDTMFReceived, u);
    }, this.handleTranscription = (l, u) => {
      const h = u.transcribedParticipantIdentity === this.localParticipant.identity ? this.localParticipant : this.getParticipantByIdentity(u.transcribedParticipantIdentity), f = h == null ? void 0 : h.trackPublications.get(u.trackId), g = of(u, this.transcriptionReceivedTimes);
      f == null || f.emit(I.TranscriptionReceived, g), h == null || h.emit(A.TranscriptionReceived, g, f), this.emit(_.TranscriptionReceived, g, h, f);
    }, this.handleChatMessage = (l, u) => {
      const h = cf(u);
      this.emit(_.ChatMessage, h, l);
    }, this.handleMetrics = (l, u) => {
      this.emit(_.MetricsReceived, l, u);
    }, this.handleDataStream = (l, u) => {
      this.incomingDataStreamManager.handleDataStreamPacket(l, u);
    }, this.bufferedSegments = /* @__PURE__ */ new Map(), this.handleAudioPlaybackStarted = () => {
      this.canPlaybackAudio || (this.audioEnabled = !0, this.emit(_.AudioPlaybackStatusChanged, !0));
    }, this.handleAudioPlaybackFailed = (l) => {
      this.log.warn("could not playback audio", {
        error: l
      }), this.canPlaybackAudio && (this.audioEnabled = !1, this.emit(_.AudioPlaybackStatusChanged, !1));
    }, this.handleVideoPlaybackStarted = () => {
      this.isVideoPlaybackBlocked && (this.isVideoPlaybackBlocked = !1, this.emit(_.VideoPlaybackStatusChanged, !0));
    }, this.handleVideoPlaybackFailed = () => {
      this.isVideoPlaybackBlocked || (this.isVideoPlaybackBlocked = !0, this.emit(_.VideoPlaybackStatusChanged, !1));
    }, this.handleDeviceChange = () => p(this, void 0, void 0, function* () {
      var l;
      ((l = ke()) === null || l === void 0 ? void 0 : l.os) !== "iOS" && (yield this.selectDefaultDevices()), this.emit(_.MediaDevicesChanged);
    }), this.handleRoomUpdate = (l) => {
      const u = this.roomInfo;
      this.roomInfo = l, u && u.metadata !== l.metadata && this.emitWhenConnected(_.RoomMetadataChanged, l.metadata), (u == null ? void 0 : u.activeRecording) !== l.activeRecording && this.emitWhenConnected(_.RecordingStatusChanged, l.activeRecording);
    }, this.handleConnectionQualityUpdate = (l) => {
      l.updates.forEach((u) => {
        if (u.participantSid === this.localParticipant.sid) {
          this.localParticipant.setConnectionQuality(u.quality);
          return;
        }
        const h = this.getRemoteParticipantBySid(u.participantSid);
        h && h.setConnectionQuality(u.quality);
      });
    }, this.getRemoteParticipantClientProtocol = (l) => {
      var u, h;
      return (h = (u = this.remoteParticipants.get(l)) === null || u === void 0 ? void 0 : u.clientProtocol) !== null && h !== void 0 ? h : rd;
    }, this.getRemoteParticipantCapabilities = (l) => {
      var u, h;
      return (h = (u = this.remoteParticipants.get(l)) === null || u === void 0 ? void 0 : u.capabilities) !== null && h !== void 0 ? h : [];
    }, this.getAllRemoteParticipantIdentities = () => Array.from(this.remoteParticipants.keys()), this.logWebRTCStats = () => p(this, void 0, void 0, function* () {
      var l, u, h, f;
      const g = (l = this.engine) === null || l === void 0 ? void 0 : l.pcManager;
      if (g)
        try {
          const m = yield Promise.all([g.publisher.getStats(), (u = g.subscriber) === null || u === void 0 ? void 0 : u.getStats()]), y = x(m, 2), k = y[0], S = y[1], R = k && Gr(k), b = S && Gr(S);
          this.statsLog.info("webrtc stats", {
            publisher: R == null ? void 0 : R.connection,
            subscriber: b == null ? void 0 : b.connection,
            inbound: [...(h = R == null ? void 0 : R.inbound) !== null && h !== void 0 ? h : [], ...(f = b == null ? void 0 : b.inbound) !== null && f !== void 0 ? f : []],
            outbound: R == null ? void 0 : R.outbound
          });
        } catch (m) {
          this.statsLog.debug("could not collect webrtc stats", {
            error: m
          });
        }
    }), this.onLocalParticipantMetadataChanged = (l) => {
      this.emit(_.ParticipantMetadataChanged, l, this.localParticipant);
    }, this.onLocalParticipantNameChanged = (l) => {
      this.emit(_.ParticipantNameChanged, l, this.localParticipant);
    }, this.onLocalAttributesChanged = (l) => {
      this.emit(_.ParticipantAttributesChanged, l, this.localParticipant);
    }, this.onLocalTrackMuted = (l) => {
      this.emit(_.TrackMuted, l, this.localParticipant);
    }, this.onLocalTrackUnmuted = (l) => {
      this.emit(_.TrackUnmuted, l, this.localParticipant);
    }, this.onTrackProcessorUpdate = (l) => {
      var u;
      (u = l == null ? void 0 : l.onPublish) === null || u === void 0 || u.call(l, this);
    }, this.onLocalTrackPublished = (l) => p(this, void 0, void 0, function* () {
      var u, h, f, g, m, y;
      (u = l.track) === null || u === void 0 || u.on(I.TrackProcessorUpdate, this.onTrackProcessorUpdate), (h = l.track) === null || h === void 0 || h.on(I.Restarted, this.onLocalTrackRestarted), (m = (g = (f = l.track) === null || f === void 0 ? void 0 : f.getProcessor()) === null || g === void 0 ? void 0 : g.onPublish) === null || m === void 0 || m.call(g, this), this.emit(_.LocalTrackPublished, l, this.localParticipant), $e(l.track) && (yield l.track.checkForSilence()) && this.emit(_.LocalAudioSilenceDetected, l);
      const k = yield (y = l.track) === null || y === void 0 ? void 0 : y.getDeviceId(!1), S = Yr(l.source);
      S && k && k !== this.localParticipant.activeDeviceMap.get(S) && (this.localParticipant.activeDeviceMap.set(S, k), this.emit(_.ActiveDeviceChanged, S, k));
    }), this.onLocalTrackUnpublished = (l) => {
      var u, h;
      (u = l.track) === null || u === void 0 || u.off(I.TrackProcessorUpdate, this.onTrackProcessorUpdate), (h = l.track) === null || h === void 0 || h.off(I.Restarted, this.onLocalTrackRestarted), this.emit(_.LocalTrackUnpublished, l, this.localParticipant);
    }, this.onLocalTrackRestarted = (l) => p(this, void 0, void 0, function* () {
      const u = yield l.getDeviceId(!1), h = Yr(l.source);
      h && u && u !== this.localParticipant.activeDeviceMap.get(h) && (this.log.debug("local track restarted, setting ".concat(h, " ").concat(u, " active")), this.localParticipant.activeDeviceMap.set(h, u), this.emit(_.ActiveDeviceChanged, h, u));
    }), this.onLocalConnectionQualityChanged = (l) => {
      this.emit(_.ConnectionQualityChanged, l, this.localParticipant);
    }, this.onMediaDevicesError = (l, u) => {
      this.emit(_.MediaDevicesError, l, u);
    }, this.onLocalParticipantPermissionsChanged = (l) => {
      this.emit(_.ParticipantPermissionsChanged, l, this.localParticipant);
    }, this.onLocalChatMessageSent = (l) => {
      this.emit(_.ChatMessage, l, this.localParticipant);
    }, this.setMaxListeners(100), this.remoteParticipants = /* @__PURE__ */ new Map(), this.sidToIdentity = /* @__PURE__ */ new Map(), this.options = Object.assign(Object.assign({}, Pp), e), this.log = me((n = this.options.loggerName) !== null && n !== void 0 ? n : ne.Room, () => this.logContext), this.statsLog = me(ne.Stats, () => this.logContext), this.transcriptionReceivedTimes = /* @__PURE__ */ new Map(), this.options.audioCaptureDefaults = Object.assign(Object.assign({}, Id), e == null ? void 0 : e.audioCaptureDefaults), this.options.videoCaptureDefaults = Object.assign(Object.assign({}, Md), e == null ? void 0 : e.videoCaptureDefaults), this.options.publishDefaults = Object.assign(Object.assign({}, _p), e == null ? void 0 : e.publishDefaults), this.maybeCreateEngine(), this.incomingDataStreamManager = new dm((r = this.options.dataStream) === null || r === void 0 ? void 0 : r.maxPayloadByteLength), this.outgoingDataStreamManager = new vm(this.engine, this.log, this.getRemoteParticipantClientProtocol, this.getRemoteParticipantCapabilities, this.getAllRemoteParticipantIdentities), this.incomingDataTrackManager = new _m({
      e2eeManager: this.e2eeManager
    }), this.incomingDataTrackManager.on("sfuUpdateSubscription", (l) => {
      this.engine.client.sendUpdateDataSubscription(l.sid, l.subscribe);
    }).on("trackPublished", (l) => {
      var u;
      l.track.publisherIdentity !== this.localParticipant.identity && (this.emit(_.DataTrackPublished, l.track), (u = this.remoteParticipants.get(l.track.publisherIdentity)) === null || u === void 0 || u.addRemoteDataTrack(l.track));
    }).on("trackUnpublished", (l) => {
      var u;
      l.publisherIdentity !== this.localParticipant.identity && (this.emit(_.DataTrackUnpublished, l.sid), (u = this.remoteParticipants.get(l.publisherIdentity)) === null || u === void 0 || u.removeRemoteDataTrack(l.sid));
    }), this.outgoingDataTrackManager = new Qs({
      e2eeManager: this.e2eeManager
    }), this.outgoingDataTrackManager.on("sfuPublishRequest", (l) => {
      this.engine.client.sendPublishDataTrackRequest(l.handle, l.name, l.usesE2ee);
    }).on("sfuUnpublishRequest", (l) => {
      this.engine.client.sendUnPublishDataTrackRequest(l.handle);
    }).on("trackPublished", (l) => {
      this.emit(_.LocalDataTrackPublished, l.track);
    }).on("trackUnpublished", (l) => {
      this.emit(_.LocalDataTrackUnpublished, l.sid);
    }).on("packetAvailable", (l) => {
      let u = l.handle, h = l.bytes;
      this.engine.sendDataTrackFrame(h).finally(() => this.outgoingDataTrackManager.handlePacketSendComplete(u));
    }), this.registerRpcDataStreamHandler(), this.rpcClientManager = new Im(this.log, this.outgoingDataStreamManager, this.getRemoteParticipantClientProtocol, () => {
      var l;
      return (l = this.engine) === null || l === void 0 ? void 0 : l.serverVersion;
    }), this.rpcClientManager.on("sendDataPacket", (l) => {
      let u = l.packet;
      var h;
      (h = this.engine) === null || h === void 0 || h.sendDataPacket(u, W.RELIABLE);
    }), this.rpcServerManager = new Mm(this.log, this.outgoingDataStreamManager, this.getRemoteParticipantClientProtocol), this.rpcServerManager.on("sendDataPacket", (l) => {
      let u = l.packet;
      var h;
      (h = this.engine) === null || h === void 0 || h.sendDataPacket(u, W.RELIABLE);
    }), this.disconnectLock = new pe(), this.localParticipant = new Nm("", "", this.engine, this.options, this.outgoingDataStreamManager, this.outgoingDataTrackManager, this.rpcClientManager, this.rpcServerManager), this.setupFrameMetadata(), (this.options.e2ee || this.options.encryption) && this.setupE2EE(), this.engine.e2eeManager = this.e2eeManager, this.incomingDataTrackManager.updateE2eeManager((s = this.e2eeManager) !== null && s !== void 0 ? s : null), this.outgoingDataTrackManager.updateE2eeManager((a = this.e2eeManager) !== null && a !== void 0 ? a : null), this.options.videoCaptureDefaults.deviceId && this.localParticipant.activeDeviceMap.set("videoinput", tn(this.options.videoCaptureDefaults.deviceId)), this.options.audioCaptureDefaults.deviceId && this.localParticipant.activeDeviceMap.set("audioinput", tn(this.options.audioCaptureDefaults.deviceId)), !((o = this.options.audioOutput) === null || o === void 0) && o.deviceId && this.switchActiveDevice("audiooutput", tn(this.options.audioOutput.deviceId)).catch((l) => this.log.warn("Could not set audio output: ".concat(l.message))), _e()) {
      const l = new AbortController();
      let u;
      if (mn.cleanupRegistry) {
        const h = new WeakRef(this);
        u = () => {
          const f = h.deref();
          f && f.handleDeviceChange();
        }, mn.cleanupRegistry.register(this, () => {
          l.abort();
        });
      } else
        u = this.handleDeviceChange;
      (d = (c = navigator.mediaDevices) === null || c === void 0 ? void 0 : c.addEventListener) === null || d === void 0 || d.call(c, "devicechange", u, {
        signal: l.signal
      });
    }
  }
  registerTextStreamHandler(e, t) {
    return this.incomingDataStreamManager.registerTextStreamHandler(e, t);
  }
  unregisterTextStreamHandler(e) {
    return this.incomingDataStreamManager.unregisterTextStreamHandler(e);
  }
  registerByteStreamHandler(e, t) {
    return this.incomingDataStreamManager.registerByteStreamHandler(e, t);
  }
  unregisterByteStreamHandler(e) {
    return this.incomingDataStreamManager.unregisterByteStreamHandler(e);
  }
  /**
   * Establishes the participant as a receiver for calls of the specified RPC method.
   *
   * @param method - The name of the indicated RPC method
   * @param handler - Will be invoked when an RPC request for this method is received
   * @returns A promise that resolves when the method is successfully registered
   * @throws {Error} If a handler for this method is already registered (must call unregisterRpcMethod first)
   *
   * @example
   * ```typescript
   * room.localParticipant?.registerRpcMethod(
   *   'greet',
   *   async (data: RpcInvocationData) => {
   *     console.log(`Received greeting from ${data.callerIdentity}: ${data.payload}`);
   *     return `Hello, ${data.callerIdentity}!`;
   *   }
   * );
   * ```
   *
   * The handler should return a Promise that resolves to a string.
   * If unable to respond within `responseTimeout`, the request will result in an error on the caller's side.
   *
   * You may throw errors of type `RpcError` with a string `message` in the handler,
   * and they will be received on the caller's side with the message intact.
   * Other errors thrown in your handler will not be transmitted as-is, and will instead arrive to the caller as `1500` ("Application Error").
   */
  registerRpcMethod(e, t) {
    this.rpcServerManager.registerRpcMethod(e, t);
  }
  /**
   * Unregisters a previously registered RPC method.
   *
   * @param method - The name of the RPC method to unregister
   */
  unregisterRpcMethod(e) {
    this.rpcServerManager.unregisterRpcMethod(e);
  }
  /**
   * @experimental
   */
  setE2EEEnabled(e) {
    return p(this, void 0, void 0, function* () {
      const t = yield this.e2eeStateMutex.lock();
      try {
        if (this.e2eeManager)
          this.isE2EEEnabled !== e && (yield this.localParticipant.setE2EEEnabled(e), this.localParticipant.identity !== "" && this.e2eeManager.setParticipantCryptorEnabled(e, this.localParticipant.identity));
        else
          throw Error("e2ee not configured, please set e2ee settings within the room options");
      } finally {
        t();
      }
    });
  }
  setupE2EE() {
    var e, t;
    const n = !!this.options.encryption, r = this.options.encryption || this.options.e2ee;
    r && ("e2eeManager" in r ? (this.e2eeManager = r.e2eeManager, this.e2eeManager.isDataChannelEncryptionEnabled = n) : this.e2eeManager = new Nt(r, n), this.e2eeManager.on(vt.ParticipantEncryptionStatusChanged, (s, a) => {
      lf(a) && (this.isE2EEEnabled = s), this.emit(_.ParticipantEncryptionStatusChanged, s, a);
    }), this.e2eeManager.on(vt.EncryptionError, (s, a) => {
      const o = a ? this.getParticipantByIdentity(a) : void 0;
      this.emit(_.EncryptionError, s, o);
    }), (e = this.e2eeManager) === null || e === void 0 || e.setup(this), (t = this.e2eeManager) === null || t === void 0 || t.setupEngine(this.engine));
  }
  setupFrameMetadata() {
    var e;
    const t = (e = this.options.frameMetadata) !== null && e !== void 0 ? e : this.options.packetTrailer;
    this.frameMetadataManager = new Lf(t), this.frameMetadataManager.setup(this);
  }
  get logContext() {
    var e, t, n;
    return {
      room: this.name,
      roomID: (e = this.roomInfo) === null || e === void 0 ? void 0 : e.sid,
      participant: (t = this.localParticipant) === null || t === void 0 ? void 0 : t.identity,
      participantID: (n = this.localParticipant) === null || n === void 0 ? void 0 : n.sid
    };
  }
  /**
   * if the current room has a participant with `recorder: true` in its JWT grant
   **/
  get isRecording() {
    var e, t;
    return (t = (e = this.roomInfo) === null || e === void 0 ? void 0 : e.activeRecording) !== null && t !== void 0 ? t : !1;
  }
  /**
   * server assigned unique room id.
   * returns once a sid has been issued by the server.
   */
  getSid() {
    return this.state === K.Disconnected ? Ee.resolve("") : this.roomInfo && this.roomInfo.sid !== "" ? Ee.resolve(this.roomInfo.sid) : new Ee((e, t) => {
      const n = (r) => {
        r.sid !== "" && (this.engine.off(P.RoomUpdate, n), e(r.sid));
      };
      this.engine.on(P.RoomUpdate, n), this.once(_.Disconnected, () => {
        this.engine.off(P.RoomUpdate, n), t(new $("Room disconnected before room server id was available"));
      });
    });
  }
  /** user assigned name, derived from JWT token */
  get name() {
    var e, t;
    return (t = (e = this.roomInfo) === null || e === void 0 ? void 0 : e.name) !== null && t !== void 0 ? t : "";
  }
  /** room metadata */
  get metadata() {
    var e;
    return (e = this.roomInfo) === null || e === void 0 ? void 0 : e.metadata;
  }
  get numParticipants() {
    var e, t;
    return (t = (e = this.roomInfo) === null || e === void 0 ? void 0 : e.numParticipants) !== null && t !== void 0 ? t : 0;
  }
  get numPublishers() {
    var e, t;
    return (t = (e = this.roomInfo) === null || e === void 0 ? void 0 : e.numPublishers) !== null && t !== void 0 ? t : 0;
  }
  maybeCreateEngine() {
    this.engine && (this.engine.isNewlyCreated || !this.engine.isClosed) || (this.engine = new sm(this.options), this.engine.e2eeManager = this.e2eeManager, this.engine.on(P.ParticipantUpdate, this.handleParticipantUpdates).on(P.RoomUpdate, this.handleRoomUpdate).on(P.SpeakersChanged, this.handleSpeakersChanged).on(P.StreamStateChanged, this.handleStreamStateUpdate).on(P.ConnectionQualityUpdate, this.handleConnectionQualityUpdate).on(P.SubscriptionError, this.handleSubscriptionError).on(P.SubscriptionPermissionUpdate, this.handleSubscriptionPermissionUpdate).on(P.MediaTrackAdded, (e, t, n) => {
      this.onTrackAdded(e, t, n);
    }).on(P.Disconnected, (e) => {
      this.handleDisconnect(this.options.stopLocalTrackOnUnpublish, e);
    }).on(P.ActiveSpeakersUpdate, this.handleActiveSpeakersUpdate).on(P.DataPacketReceived, this.handleDataPacket).on(P.Resuming, () => {
      this.clearConnectionReconcile(), this.isResuming = !0, this.log.debug("Resuming signal connection"), this.setAndEmitConnectionState(K.SignalReconnecting) && this.emit(_.SignalReconnecting);
    }).on(P.Resumed, () => {
      this.registerConnectionReconcile(), this.isResuming = !1, this.log.debug("Resumed signal connection"), this.updateSubscriptions(), this.setAndEmitConnectionState(K.Connected) && this.emit(_.Reconnected), this.emitBufferedEvents();
    }).on(P.SignalResumed, () => {
      (this.state === K.Reconnecting || this.isResuming) && this.sendSyncState(), this.emitBufferedEvents();
    }).on(P.Restarting, this.handleRestarting).on(P.Restarted, this.handleRestarted).on(P.SignalRestarted, this.handleSignalRestarted).on(P.Offline, () => {
      this.setAndEmitConnectionState(K.Reconnecting) && this.emit(_.Reconnecting);
    }).on(P.DCBufferStatusChanged, (e, t) => {
      this.emit(_.DCBufferStatusChanged, e, t);
    }).on(P.LocalTrackSubscribed, (e) => {
      this.handleLocalTrackSubscribed(e);
    }).on(P.RoomMoved, (e) => {
      this.log.debug("room moved", e), e.room && this.handleRoomUpdate(e.room), this.remoteParticipants.forEach((t, n) => {
        this.handleParticipantDisconnected(n, t);
      }), this.emit(_.Moved, e.room.name), e.participant ? this.handleParticipantUpdates([e.participant, ...e.otherParticipants]) : this.handleParticipantUpdates(e.otherParticipants);
    }).on(P.PublishDataTrackResponse, (e) => {
      if (!e.info) {
        this.log.warn("received PublishDataTrackResponse, but event.info was ".concat(e.info, ", so skipping."));
        return;
      }
      this.outgoingDataTrackManager.receivedSfuPublishResponse(e.info.pubHandle, {
        type: "ok",
        data: {
          sid: e.info.sid,
          pubHandle: e.info.pubHandle,
          name: e.info.name,
          usesE2ee: e.info.encryption !== G.NONE
        }
      });
    }).on(P.UnPublishDataTrackResponse, (e) => {
      if (!e.info) {
        this.log.warn("received UnPublishDataTrackResponse, but event.info was ".concat(e.info, ", so skipping."));
        return;
      }
      this.outgoingDataTrackManager.receivedSfuUnpublishResponse(e.info.pubHandle);
    }).on(P.DataTrackSubscriberHandles, (e) => {
      const t = new Map(Object.entries(e.subHandles).map((n) => {
        let r = x(n, 2), s = r[0], a = r[1];
        return [parseInt(s, 10), a.trackSid];
      }));
      this.incomingDataTrackManager.receivedSfuSubscriberHandles(t);
    }).on(P.DataTrackPacketReceived, (e) => {
      try {
        this.incomingDataTrackManager.packetReceived(e);
      } catch (t) {
        throw t;
      }
    }).on(P.Joined, (e) => {
      const t = new Map(e.otherParticipants.map((n) => [n.identity, n.dataTracks.map((r) => Ci.from(r))]));
      this.incomingDataTrackManager.receiveSfuPublicationUpdates(t);
    }).on(P.TokenRefreshed, (e) => {
      var t;
      (t = this.regionUrlProvider) === null || t === void 0 || t.updateToken(e);
    }).on(P.ServerRegionsReported, (e) => {
      var t;
      (t = this.regionUrlProvider) === null || t === void 0 || t.setServerReportedRegions({
        regionSettings: e,
        updatedAtInMs: Date.now(),
        maxAgeInMs: ds
      });
    }).on(P.RequestSubscribedCodecRefresh, () => {
      for (const e of this.localParticipant.videoTrackPublications.values())
        qe(e.track) && e.track.refreshSubscribedCodecs();
    }), this.localParticipant && this.localParticipant.setupEngine(this.engine), this.e2eeManager && this.e2eeManager.setupEngine(this.engine), this.outgoingDataStreamManager && this.outgoingDataStreamManager.setupEngine(this.engine));
  }
  createRegionStrategy() {
    return {
      getNextUrl: (e) => p(this, void 0, void 0, function* () {
        return this.regionUrlProvider ? this.regionUrlProvider.getNextBestRegionUrl(e) : null;
      }),
      resetAttempts: () => {
        var e;
        return (e = this.regionUrlProvider) === null || e === void 0 ? void 0 : e.resetAttempts();
      }
    };
  }
  /**
   * getLocalDevices abstracts navigator.mediaDevices.enumerateDevices.
   * In particular, it requests device permissions by default if needed
   * and makes sure the returned device does not consist of dummy devices
   * @param kind
   * @returns a list of available local devices
   */
  static getLocalDevices(e) {
    let t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !0;
    return fe.getInstance().getDevices(e, t);
  }
  /**
   * prepareConnection should be called as soon as the page is loaded, in order
   * to speed up the connection attempt. This function will
   * - perform DNS resolution and pre-warm the DNS cache
   * - establish TLS connection and cache TLS keys
   *
   * With LiveKit Cloud, it will also determine the best edge data center for
   * the current client to connect to if a token is provided.
   */
  prepareConnection(e, t) {
    return p(this, void 0, void 0, function* () {
      if (this.state === K.Disconnected) {
        this.log.debug("prepareConnection to ".concat(e));
        try {
          if (hn(new URL(e)) && t) {
            this.regionUrlProvider = new H(e, t);
            const n = yield this.regionUrlProvider.getNextBestRegionUrl();
            n && this.state === K.Disconnected && (this.regionUrl = n, yield fetch(qn(n), {
              method: "HEAD"
            }), this.log.debug("prepared connection to ".concat(n)));
          } else
            yield fetch(qn(e), {
              method: "HEAD"
            });
        } catch (n) {
          this.log.warn("could not prepare connection", {
            error: n
          });
        }
      }
    });
  }
  /**
   * retrieves a participant by identity
   * @param identity
   * @returns
   */
  getParticipantByIdentity(e) {
    return this.localParticipant.identity === e ? this.localParticipant : this.remoteParticipants.get(e);
  }
  clearConnectionFutures() {
    this.connectFuture = void 0;
  }
  /**
   * @internal for testing
   */
  simulateScenario(e, t) {
    return p(this, void 0, void 0, function* () {
      let n = () => p(this, void 0, void 0, function* () {
      }), r;
      switch (e) {
        case "signal-reconnect":
          const s = typeof t == "number" ? t : 0;
          yield this.engine.client.handleOnClose("simulate disconnect", void 0, s);
          break;
        case "fail-on-v1-path":
          this.engine.failNextV1Path();
          break;
        case "speaker":
          r = new Ye({
            scenario: {
              case: "speakerUpdate",
              value: 3
            }
          });
          break;
        case "node-failure":
          r = new Ye({
            scenario: {
              case: "nodeFailure",
              value: !0
            }
          });
          break;
        case "server-leave":
          r = new Ye({
            scenario: {
              case: "serverLeave",
              value: !0
            }
          });
          break;
        case "migration":
          r = new Ye({
            scenario: {
              case: "migration",
              value: !0
            }
          });
          break;
        case "resume-reconnect":
          this.engine.failNext(), yield this.engine.client.handleOnClose("simulate resume-disconnect");
          break;
        case "disconnect-signal-on-resume":
          n = () => p(this, void 0, void 0, function* () {
            yield this.engine.client.handleOnClose("simulate resume-disconnect");
          }), r = new Ye({
            scenario: {
              case: "disconnectSignalOnResume",
              value: !0
            }
          });
          break;
        case "disconnect-signal-on-resume-no-messages":
          n = () => p(this, void 0, void 0, function* () {
            yield this.engine.client.handleOnClose("simulate resume-disconnect");
          }), r = new Ye({
            scenario: {
              case: "disconnectSignalOnResumeNoMessages",
              value: !0
            }
          });
          break;
        case "full-reconnect":
          this.engine.fullReconnectOnNext = !0, yield this.engine.client.handleOnClose("simulate full-reconnect");
          break;
        case "force-tcp":
        case "force-tls":
          r = new Ye({
            scenario: {
              case: "switchCandidateProtocol",
              value: e === "force-tls" ? 2 : 1
            }
          }), n = () => p(this, void 0, void 0, function* () {
            const a = this.engine.client.onLeave;
            a && a(new Bi({
              reason: De.CLIENT_INITIATED,
              action: Yt.RECONNECT
            }));
          });
          break;
        case "subscriber-bandwidth":
          if (t === void 0 || typeof t != "number")
            throw new Error("subscriber-bandwidth requires a number as argument");
          r = new Ye({
            scenario: {
              case: "subscriberBandwidth",
              value: Je(t)
            }
          });
          break;
        case "leave-full-reconnect":
          r = new Ye({
            scenario: {
              case: "leaveRequestFullReconnect",
              value: !0
            }
          });
      }
      r && (yield this.engine.client.sendSimulateScenario(r), yield n());
    });
  }
  /**
   * iOS blocks audio element playback if
   * - user is not publishing audio themselves and
   * - no other audio source is playing
   *
   * as a workaround, we create an audio element with an empty track, so that
   * silent audio is always playing
   *
   * The element is shared with any other room on the page and handed back on disconnect, so it
   * outlives whichever room happened to create it.
   */
  acquireDummyAudioElement() {
    ti || (ti = Vm());
    const e = ti;
    if (this.releaseDummyAudioElement)
      return e.element;
    e.refCount += 1;
    const t = () => {
      e.element.srcObject = document.hidden ? null : e.stream, document.hidden || (this.log.debug("page visible again, triggering startAudio to resume playback and update playback status"), this.startAudio().catch((n) => this.log.warn("Could not restart audio on page becoming visible", Object.assign(Object.assign({}, this.logContext), {
        error: n
      }))));
    };
    return document.addEventListener("visibilitychange", t), this.releaseDummyAudioElement = () => {
      this.releaseDummyAudioElement = void 0, document.removeEventListener("visibilitychange", t), e.refCount -= 1, !(e.refCount > 0) && (e.element.srcObject = null, e.element.remove(), ti = void 0, La(e.track).catch((n) => this.log.warn("Could not release the dummy audio element track", Object.assign(Object.assign({}, this.logContext), {
        error: n
      }))));
    }, e.element;
  }
  /**
   * Obtains a silent audio track from the shared source and keeps track of it, so that it can be
   * handed back on disconnect and the shared `AudioContext` behind it can be closed again.
   */
  acquireEmptyAudioStreamTrack() {
    const e = vd();
    return this.acquiredEmptyAudioTracks.add(e), e;
  }
  releaseAcquiredEmptyAudioTrack(e) {
    this.acquiredEmptyAudioTracks.delete(e) && La(e).catch((t) => this.log.warn("Could not release empty audio stream track", Object.assign(Object.assign({}, this.logContext), {
      error: t
    })));
  }
  releaseAcquiredEmptyAudioTracks() {
    for (const e of this.acquiredEmptyAudioTracks)
      this.releaseAcquiredEmptyAudioTrack(e);
  }
  /**
   * Returns true if audio playback is enabled
   */
  get canPlaybackAudio() {
    return this.audioEnabled;
  }
  /**
   * Returns true if video playback is enabled
   */
  get canPlaybackVideo() {
    return !this.isVideoPlaybackBlocked;
  }
  getActiveDevice(e) {
    return this.localParticipant.activeDeviceMap.get(e);
  }
  /**
   * Switches all active devices used in this room to the given device.
   *
   * Note: setting AudioOutput is not supported on some browsers. See [setSinkId](https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/setSinkId#browser_compatibility)
   *
   * @param kind use `videoinput` for camera track,
   *  `audioinput` for microphone track,
   *  `audiooutput` to set speaker for all incoming audio tracks
   * @param deviceId
   */
  switchActiveDevice(e, t) {
    return p(this, arguments, void 0, function(n, r) {
      var s = this;
      let a = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
      return (function* () {
        var o, c, d, l, u, h, f;
        let g = !0, m = !1;
        const y = a ? {
          exact: r
        } : r;
        if (n === "audioinput") {
          m = s.localParticipant.audioTrackPublications.size === 0;
          const k = (o = s.getActiveDevice(n)) !== null && o !== void 0 ? o : s.options.audioCaptureDefaults.deviceId;
          s.options.audioCaptureDefaults.deviceId = y;
          const S = Array.from(s.localParticipant.audioTrackPublications.values()).filter((b) => b.source === w.Source.Microphone);
          try {
            g = (yield Promise.all(S.map((b) => {
              var T;
              return (T = b.audioTrack) === null || T === void 0 ? void 0 : T.setDeviceId(y);
            }))).every((b) => b === !0);
          } catch (b) {
            throw s.options.audioCaptureDefaults.deviceId = k, b;
          }
          const R = S.some((b) => {
            var T, C;
            return (C = (T = b.track) === null || T === void 0 ? void 0 : T.isMuted) !== null && C !== void 0 ? C : !1;
          });
          g && R && (m = !0);
        } else if (n === "videoinput") {
          m = s.localParticipant.videoTrackPublications.size === 0;
          const k = (c = s.getActiveDevice(n)) !== null && c !== void 0 ? c : s.options.videoCaptureDefaults.deviceId;
          s.options.videoCaptureDefaults.deviceId = y;
          const S = Array.from(s.localParticipant.videoTrackPublications.values()).filter((b) => b.source === w.Source.Camera);
          try {
            g = (yield Promise.all(S.map((b) => {
              var T;
              return (T = b.videoTrack) === null || T === void 0 ? void 0 : T.setDeviceId(y);
            }))).every((b) => b === !0);
          } catch (b) {
            throw s.options.videoCaptureDefaults.deviceId = k, b;
          }
          const R = S.some((b) => {
            var T, C;
            return (C = (T = b.track) === null || T === void 0 ? void 0 : T.isMuted) !== null && C !== void 0 ? C : !1;
          });
          g && R && (m = !0);
        } else if (n === "audiooutput") {
          if (m = !0, !Zr() && !s.options.webAudioMix || s.options.webAudioMix && s.audioContext && !("setSinkId" in s.audioContext))
            throw new Error("cannot switch audio output, the current browser does not support it");
          s.options.webAudioMix && (r = (d = yield fe.getInstance().normalizeDeviceId("audiooutput", r)) !== null && d !== void 0 ? d : ""), (l = (f = s.options).audioOutput) !== null && l !== void 0 || (f.audioOutput = {});
          const k = (u = s.getActiveDevice(n)) !== null && u !== void 0 ? u : s.options.audioOutput.deviceId;
          s.options.audioOutput.deviceId = r;
          try {
            s.options.webAudioMix && ((h = s.audioContext) === null || h === void 0 || h.setSinkId(r)), yield Promise.all(Array.from(s.remoteParticipants.values()).map((S) => S.setAudioOutput({
              deviceId: r
            })));
          } catch (S) {
            throw s.options.audioOutput.deviceId = k, S;
          }
        }
        return m && (s.localParticipant.activeDeviceMap.set(n, r), s.emit(_.ActiveDeviceChanged, n, r)), g;
      })();
    });
  }
  setupLocalParticipantEvents() {
    this.localParticipant.on(A.ParticipantMetadataChanged, this.onLocalParticipantMetadataChanged).on(A.ParticipantNameChanged, this.onLocalParticipantNameChanged).on(A.AttributesChanged, this.onLocalAttributesChanged).on(A.TrackMuted, this.onLocalTrackMuted).on(A.TrackUnmuted, this.onLocalTrackUnmuted).on(A.LocalTrackPublished, this.onLocalTrackPublished).on(A.LocalTrackUnpublished, this.onLocalTrackUnpublished).on(A.ConnectionQualityChanged, this.onLocalConnectionQualityChanged).on(A.MediaDevicesError, this.onMediaDevicesError).on(A.AudioStreamAcquired, this.startAudio).on(A.ChatMessage, this.onLocalChatMessageSent).on(A.ParticipantPermissionsChanged, this.onLocalParticipantPermissionsChanged);
  }
  recreateEngine(e) {
    const t = this.engine;
    e && t && !t.client.isDisconnected ? t.client.sendLeave().finally(() => t.close()) : t == null || t.close(), this.engine = void 0, this.isResuming = !1, this.remoteParticipants.clear(), this.sidToIdentity.clear(), this.bufferedEvents = [], this.maybeCreateEngine();
  }
  onTrackAdded(e, t, n) {
    var r, s;
    if ([K.Connecting, K.Reconnecting].includes(this.state)) {
      const f = Na(e, t);
      this.log.debug("deferring on track for later", {
        mediaTrackId: e.id,
        mediaStreamId: t.id,
        tracksInStream: t.getTracks().map((y) => y.id)
      });
      const g = () => {
        m(), this.onTrackAdded(e, t, n);
      }, m = () => {
        if (this.off(_.Reconnected, g), this.off(_.Connected, g), this.off(_.Disconnected, m), f) {
          const y = this.pendingTrackAddedCallbacks.get(f);
          y == null || y.delete(m), (y == null ? void 0 : y.size) === 0 && this.pendingTrackAddedCallbacks.delete(f);
        }
      };
      if (this.once(_.Reconnected, g), this.once(_.Connected, g), this.once(_.Disconnected, m), f) {
        const y = (r = this.pendingTrackAddedCallbacks.get(f)) !== null && r !== void 0 ? r : /* @__PURE__ */ new Set();
        y.add(m), this.pendingTrackAddedCallbacks.set(f, y);
      }
      return;
    }
    if (this.state === K.Disconnected) {
      this.log.warn("skipping incoming track after Room disconnected");
      return;
    }
    if (e.readyState === "ended") {
      this.log.debug("skipping incoming track as it already ended");
      return;
    }
    const a = ud(t.id), o = a[0], c = a[1];
    let d = (s = Na(e, t)) !== null && s !== void 0 ? s : e.id;
    if (o === this.localParticipant.sid) {
      this.log.warn("tried to create RemoteParticipant for local participant");
      return;
    }
    const l = Array.from(this.remoteParticipants.values()).find((f) => f.sid === o);
    if (!l) {
      o.startsWith("PA") && this.log.error("Tried to add a track for a participant, that's not present. Sid: ".concat(o));
      return;
    }
    if (!d.startsWith("TR")) {
      const f = this.engine.getTrackIdForReceiver(n);
      if (!f) {
        this.log.error("Tried to add a track whose 'sid' could not be found for a participant, that's not present. Sid: ".concat(o));
        return;
      }
      d = f;
    }
    d.startsWith("TR") || this.log.warn("Tried to add a track whose 'sid' could not be determined for a participant, that's not present. Sid: ".concat(o, ", streamId: ").concat(c, ", trackId: ").concat(d), {
      remoteParticipantID: o,
      streamId: c,
      trackId: d
    });
    let u;
    this.options.adaptiveStream && (typeof this.options.adaptiveStream == "object" ? u = this.options.adaptiveStream : u = {});
    const h = l.addSubscribedMediaTrack(e, d, t, n, u);
    h != null && h.isEncrypted && !this.e2eeManager && this.emit(_.EncryptionError, new Error("Encrypted ".concat(h.source, " track received from participant ").concat(l.sid, ", but room does not have encryption enabled!")));
  }
  cancelPendingTrackAdded(e) {
    var t;
    (t = this.pendingTrackAddedCallbacks.get(e)) === null || t === void 0 || t.forEach((n) => n());
  }
  handleLocalTrackSubscribed(e) {
    const t = () => this.localParticipant.getTrackPublications().find((c) => c.trackSid === e), n = t();
    if (n) {
      this.emitLocalTrackSubscribed(n);
      return;
    }
    this.log.debug("deferring LocalTrackSubscribed, publication not yet available", {
      subscribedSid: e
    });
    const r = 1e4;
    let s;
    const a = (c) => {
      c.trackSid === e && (o(), this.emitLocalTrackSubscribed(c));
    }, o = () => {
      clearTimeout(s), this.localParticipant.off(A.LocalTrackPublished, a), this.off(_.Disconnected, o);
    };
    this.localParticipant.on(A.LocalTrackPublished, a), this.once(_.Disconnected, o), s = setTimeout(() => {
      o();
      const c = t();
      c ? this.emitLocalTrackSubscribed(c) : this.log.warn("could not find local track publication for LocalTrackSubscribed event after timeout", {
        subscribedSid: e
      });
    }, r);
  }
  emitLocalTrackSubscribed(e) {
    this.localParticipant.emit(A.LocalTrackSubscribed, e), this.emitWhenConnected(_.LocalTrackSubscribed, e, this.localParticipant);
  }
  handleDisconnect() {
    let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0, t = arguments.length > 1 ? arguments[1] : void 0;
    var n, r, s;
    if (this.clearConnectionReconcile(), this.isResuming = !1, this.bufferedEvents = [], this.transcriptionReceivedTimes.clear(), this.incomingDataStreamManager.clearControllers(), this.incomingDataTrackManager.reset(), this.outgoingDataTrackManager.reset(), this.state !== K.Disconnected) {
      this.regionUrl = void 0, this.regionUrlProvider && this.regionUrlProvider.notifyDisconnected();
      try {
        const a = e ? [] : Array.from(this.localParticipant.audioTrackPublications.values()).map((o) => o.track).filter($e);
        this.remoteParticipants.forEach((o) => {
          o.trackPublications.forEach((c) => {
            o.unpublishTrack(c.trackSid);
          });
        }), this.localParticipant.trackPublications.forEach((o) => {
          var c, d, l;
          o.track && this.localParticipant.unpublishTrack(o.track, e), e ? ((c = o.track) === null || c === void 0 || c.detach(), (d = o.track) === null || d === void 0 || d.stop()) : (l = o.track) === null || l === void 0 || l.stopMonitor();
        }), this.localParticipant.off(A.ParticipantMetadataChanged, this.onLocalParticipantMetadataChanged).off(A.ParticipantNameChanged, this.onLocalParticipantNameChanged).off(A.AttributesChanged, this.onLocalAttributesChanged).off(A.TrackMuted, this.onLocalTrackMuted).off(A.TrackUnmuted, this.onLocalTrackUnmuted).off(A.LocalTrackPublished, this.onLocalTrackPublished).off(A.LocalTrackUnpublished, this.onLocalTrackUnpublished).off(A.ConnectionQualityChanged, this.onLocalConnectionQualityChanged).off(A.MediaDevicesError, this.onMediaDevicesError).off(A.AudioStreamAcquired, this.startAudio).off(A.ChatMessage, this.onLocalChatMessageSent).off(A.ParticipantPermissionsChanged, this.onLocalParticipantPermissionsChanged), this.localParticipant.trackPublications.clear(), this.localParticipant.videoTrackPublications.clear(), this.localParticipant.audioTrackPublications.clear(), this.remoteParticipants.clear(), this.sidToIdentity.clear(), this.activeSpeakers = [], (n = this.releaseDummyAudioElement) === null || n === void 0 || n.call(this), this.releaseAcquiredEmptyAudioTracks(), this.releaseAudioContext(a).catch((o) => this.log.warn("Could not release audio context", Object.assign(Object.assign({}, this.logContext), {
          error: o
        }))), _e() && (window.removeEventListener("beforeunload", this.onPageLeave), window.removeEventListener("pagehide", this.onPageLeave), window.removeEventListener("freeze", this.onPageLeave), (s = (r = navigator.mediaDevices) === null || r === void 0 ? void 0 : r.removeEventListener) === null || s === void 0 || s.call(r, "devicechange", this.handleDeviceChange));
      } finally {
        this.setAndEmitConnectionState(K.Disconnected), this.emit(_.Disconnected, t);
      }
    }
  }
  handleParticipantDisconnected(e, t, n) {
    this.remoteParticipants.delete(e), t && (this.incomingDataStreamManager.validateParticipantHasNoActiveDataStreams(e), this.incomingDataTrackManager.handleRemoteParticipantDisconnected(e), t.trackPublications.forEach((r) => {
      t.unpublishTrack(r.trackSid, !0);
    }), this.emit(_.ParticipantDisconnected, t, n), t.setDisconnected(), this.rpcClientManager.handleParticipantDisconnected(t.identity));
  }
  /**
   * attempt to select the default devices if the previously selected devices are no longer available after a device change event
   */
  selectDefaultDevices() {
    return p(this, void 0, void 0, function* () {
      var e, t, n;
      const r = fe.getInstance().previousDevices, s = yield fe.getInstance().getDevices(void 0, !1), a = ke();
      if ((a == null ? void 0 : a.name) === "Chrome" && a.os !== "iOS")
        for (let c of s) {
          const d = r.find((l) => l.deviceId === c.deviceId);
          d && d.label !== "" && d.kind === c.kind && d.label !== c.label && this.getActiveDevice(c.kind) === "default" && this.emit(_.ActiveDeviceChanged, c.kind, c.deviceId);
        }
      const o = ["audiooutput", "audioinput", "videoinput"];
      for (let c of o) {
        const d = Dh(c), l = this.localParticipant.getTrackPublication(d);
        if (l && (!((e = l.track) === null || e === void 0) && e.isUserProvided))
          continue;
        const u = s.filter((f) => f.kind === c), h = this.getActiveDevice(c);
        if (h === ((t = r.filter((f) => f.kind === c)[0]) === null || t === void 0 ? void 0 : t.deviceId) && u.length > 0 && ((n = u[0]) === null || n === void 0 ? void 0 : n.deviceId) !== h) {
          yield this.switchActiveDevice(c, u[0].deviceId);
          continue;
        }
        c === "audioinput" && !Bn() || c === "videoinput" || u.length > 0 && !u.find((f) => f.deviceId === this.getActiveDevice(c)) && // avoid switching audio output on safari without explicit user action as it leads to slowed down audio playback
        (c !== "audiooutput" || !Bn()) && (yield this.switchActiveDevice(c, u[0].deviceId));
      }
    });
  }
  /**
   * @param forConnect whether this acquisition belongs to a connect, which is the only caller
   * allowed to put a released room back on an audio context.
   */
  acquireAudioContext() {
    return p(this, arguments, void 0, function() {
      var e = this;
      let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1;
      return (function* () {
        var n, r;
        const s = yield e.audioContextMutex.lock();
        try {
          if (e.audioContextReleased && !t)
            return;
          e.audioContextReleased = !1;
          const a = typeof e.options.webAudioMix != "boolean" ? e.options.webAudioMix.audioContext : void 0;
          if (a ? yield e.setRoomAudioContext(a, !1) : (!e.audioContext || e.audioContext.state === "closed") && (yield e.setRoomAudioContext((n = dd()) !== null && n !== void 0 ? n : void 0, !0)), e.audioContext && e.audioContext.state === "suspended")
            try {
              yield Promise.race([e.audioContext.resume(), be(200)]);
            } catch (c) {
              e.log.warn("Could not resume audio context", {
                error: c
              });
            }
          const o = ((r = e.audioContext) === null || r === void 0 ? void 0 : r.state) === "running";
          o !== e.canPlaybackAudio && (e.audioEnabled = o, e.emit(_.AudioPlaybackStatusChanged, o));
        } finally {
          s();
        }
      })();
    });
  }
  /**
   * Points the room and its participants at `audioContext`, rebuilding the web audio graph of
   * every audio track in it. Closes the previous context if the SDK `owned` it.
   */
  setRoomAudioContext(e, t) {
    return p(this, void 0, void 0, function* () {
      const n = !!e && t;
      if (this.audioContext === e) {
        this.ownsAudioContext = n;
        return;
      }
      const r = this.ownsAudioContext ? this.audioContext : void 0;
      this.audioContext = e, this.ownsAudioContext = n;
      try {
        this.options.webAudioMix && (yield Promise.all(Array.from(this.remoteParticipants.values()).map((s) => s.setAudioContext(e)))), yield this.localParticipant.setAudioContext(e);
      } catch (s) {
        this.log.warn("Could not move audio tracks to the new audio context", Object.assign(Object.assign({}, this.logContext), {
          error: s
        }));
      } finally {
        if (r && r.state !== "closed")
          try {
            yield r.close();
          } catch (s) {
            this.log.warn("Could not close audio context", Object.assign(Object.assign({}, this.logContext), {
              error: s
            }));
          }
      }
    });
  }
  /**
   * Detaches the web audio graph the SDK built from the current audio context and closes that
   * context if the SDK created it. A context provided through `webAudioMix` is left untouched.
   */
  releaseAudioContext() {
    return p(this, arguments, void 0, function() {
      var e = this;
      let t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [];
      return (function* () {
        e.audioContextReleased = !0;
        const n = e.audioContext, r = yield e.audioContextMutex.lock();
        try {
          if (!e.audioContextReleased || e.audioContext !== n || !e.ownsAudioContext)
            return;
          try {
            yield Promise.all(t.map((s) => s.setAudioContext(void 0)));
          } catch (s) {
            e.log.warn("Could not detach retained audio tracks from the audio context", Object.assign(Object.assign({}, e.logContext), {
              error: s
            }));
          }
          yield e.setRoomAudioContext(void 0, !1);
        } finally {
          r();
        }
      })();
    });
  }
  createParticipant(e, t) {
    var n;
    let r;
    return t ? r = Mi.fromParticipantInfo(this.engine.client, t, {
      loggerContextCb: () => this.logContext,
      loggerName: this.options.loggerName
    }, this.incomingDataTrackManager) : r = new Mi(this.engine.client, "", e, void 0, void 0, void 0, {
      loggerContextCb: () => this.logContext,
      loggerName: this.options.loggerName
    }), this.options.webAudioMix && r.setAudioContext(this.audioContext).catch((s) => this.log.warn("Could not set audio context", Object.assign(Object.assign({}, this.logContext), {
      error: s
    }))), !((n = this.options.audioOutput) === null || n === void 0) && n.deviceId && r.setAudioOutput(this.options.audioOutput).catch((s) => this.log.warn("Could not set audio output: ".concat(s.message))), r;
  }
  getOrCreateParticipant(e, t) {
    if (this.remoteParticipants.has(e)) {
      const r = this.remoteParticipants.get(e);
      return t && r.updateInfo(t) && this.sidToIdentity.set(t.sid, t.identity), r;
    }
    const n = this.createParticipant(e, t);
    return this.remoteParticipants.set(e, n), this.sidToIdentity.set(t.sid, t.identity), this.emitWhenConnected(_.ParticipantConnected, n), n.on(A.TrackPublished, (r) => {
      this.emitWhenConnected(_.TrackPublished, r, n);
    }).on(A.TrackSubscribed, (r, s) => {
      r.kind === w.Kind.Audio ? (r.on(I.AudioPlaybackStarted, this.handleAudioPlaybackStarted), r.on(I.AudioPlaybackFailed, this.handleAudioPlaybackFailed)) : r.kind === w.Kind.Video && (r.on(I.VideoPlaybackFailed, this.handleVideoPlaybackFailed), r.on(I.VideoPlaybackStarted, this.handleVideoPlaybackStarted)), this.emitWhenConnected(_.TrackSubscribed, r, s, n);
    }).on(A.TrackUnpublished, (r) => {
      this.cancelPendingTrackAdded(r.trackSid), this.emit(_.TrackUnpublished, r, n);
    }).on(A.TrackUnsubscribed, (r, s) => {
      this.emit(_.TrackUnsubscribed, r, s, n);
    }).on(A.TrackMuted, (r) => {
      this.emitWhenConnected(_.TrackMuted, r, n);
    }).on(A.TrackUnmuted, (r) => {
      this.emitWhenConnected(_.TrackUnmuted, r, n);
    }).on(A.ParticipantMetadataChanged, (r) => {
      this.emitWhenConnected(_.ParticipantMetadataChanged, r, n);
    }).on(A.ParticipantNameChanged, (r) => {
      this.emitWhenConnected(_.ParticipantNameChanged, r, n);
    }).on(A.AttributesChanged, (r) => {
      this.emitWhenConnected(_.ParticipantAttributesChanged, r, n);
    }).on(A.ConnectionQualityChanged, (r) => {
      this.emitWhenConnected(_.ConnectionQualityChanged, r, n);
    }).on(A.ParticipantPermissionsChanged, (r) => {
      this.emitWhenConnected(_.ParticipantPermissionsChanged, r, n);
    }).on(A.TrackSubscriptionStatusChanged, (r, s) => {
      this.emitWhenConnected(_.TrackSubscriptionStatusChanged, r, s, n);
    }).on(A.TrackSubscriptionFailed, (r, s) => {
      this.emit(_.TrackSubscriptionFailed, r, n, s);
    }).on(A.TrackSubscriptionPermissionChanged, (r, s) => {
      this.emitWhenConnected(_.TrackSubscriptionPermissionChanged, r, s, n);
    }).on(A.Active, () => {
      this.emitWhenConnected(_.ParticipantActive, n), n.kind === xn.AGENT && this.localParticipant.setActiveAgent(n);
    }), t && n.updateInfo(t), n;
  }
  sendSyncState() {
    const e = Array.from(this.remoteParticipants.values()).reduce((r, s) => (r.push(...s.getTrackPublications()), r), []), t = this.localParticipant.getTrackPublications(), n = this.outgoingDataTrackManager.queryPublished();
    this.engine.sendSyncState(e, t, n);
  }
  /**
   * After resuming, we'll need to notify the server of the current
   * subscription settings.
   */
  updateSubscriptions() {
    for (const e of this.remoteParticipants.values())
      for (const t of e.videoTrackPublications.values())
        t.isSubscribed && df(t) && t.emitTrackUpdate();
  }
  getRemoteParticipantBySid(e) {
    const t = this.sidToIdentity.get(e);
    if (t)
      return this.remoteParticipants.get(t);
  }
  /** The client capabilities this SDK advertises to other participants in its `ClientInfo`. */
  getClientInfoCapabilities(e) {
    var t;
    const n = [];
    return (Vn((t = e.frameMetadata) !== null && t !== void 0 ? t : e.packetTrailer) || this.e2eeManager) && n.push(Nn.CAP_PACKET_TRAILER), rn() && n.push(Nn.CAP_COMPRESSION_DEFLATE_RAW), n;
  }
  registerRpcDataStreamHandler() {
    this.incomingDataStreamManager.registerTextStreamHandler(Jd, (e, t) => p(this, [e, t], void 0, function(n, r) {
      var s = this;
      let a = r.identity;
      return (function* () {
        var o;
        const c = (o = n.info.attributes) !== null && o !== void 0 ? o : {};
        yield s.rpcServerManager.handleIncomingDataStream(n, a, c);
      })();
    })), this.incomingDataStreamManager.registerTextStreamHandler(Qd, (e, t) => p(this, [e, t], void 0, function(n, r) {
      var s = this;
      let a = r.identity;
      return (function* () {
        var o;
        const c = (o = n.info.attributes) !== null && o !== void 0 ? o : {};
        yield s.rpcClientManager.handleIncomingDataStream(n, a, c);
      })();
    }));
  }
  setStatsLogging(e) {
    e ? this.statsLogInterval || (this.statsLogInterval = Q.setInterval(() => {
      this.logWebRTCStats();
    }, qm)) : this.statsLogInterval && (Q.clearInterval(this.statsLogInterval), this.statsLogInterval = void 0);
  }
  registerConnectionReconcile() {
    this.clearConnectionReconcile();
    let e = 0;
    this.connectionReconcileInterval = Q.setInterval(() => {
      // ensure we didn't tear it down
      !this.engine || // engine detected close, but Room missed it
      this.engine.isClosed || // transports failed without notifying engine
      !this.engine.verifyTransport() ? (e++, this.log.warn("detected connection state mismatch", {
        numFailures: e,
        engine: this.engine ? {
          closed: this.engine.isClosed,
          transportsConnectedOrConnecting: this.engine.verifyTransport()
        } : void 0
      }), e >= 3 && (this.clearConnectionReconcile(), this.engine && !this.engine.isClosed ? (this.log.warn("detected connection state mismatch, attempting full reconnect"), this.engine.reconnect()) : (this.recreateEngine(), this.handleDisconnect(this.options.stopLocalTrackOnUnpublish, De.STATE_MISMATCH)))) : e = 0;
    }, Bm);
  }
  clearConnectionReconcile() {
    this.connectionReconcileInterval && Q.clearInterval(this.connectionReconcileInterval);
  }
  setAndEmitConnectionState(e) {
    return e === this.state ? !1 : (this.log.info("connection state changed: ".concat(this.state, " -> ").concat(e)), this.state = e, this.incomingDataStreamManager.setConnected(e === K.Connected), this.setStatsLogging(e === K.Connected), this.emit(_.ConnectionStateChanged, this.state), !0);
  }
  emitBufferedEvents() {
    this.bufferedEvents.forEach((e) => {
      let t = x(e, 2), n = t[0], r = t[1];
      this.emit(n, ...r);
    }), this.bufferedEvents = [];
  }
  emitWhenConnected(e) {
    for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), r = 1; r < t; r++)
      n[r - 1] = arguments[r];
    if (this.state === K.Reconnecting || this.isResuming || !this.engine || this.engine.pendingReconnect)
      this.bufferedEvents.push([e, n]);
    else if (this.state === K.Connected)
      return this.emit(e, ...n);
    return !1;
  }
  /**
   * Allows to populate a room with simulated participants.
   * No actual connection to a server will be established, all state is
   * @experimental
   */
  simulateParticipants(e) {
    return p(this, void 0, void 0, function* () {
      var t, n, r, s;
      const a = Object.assign({
        audio: !0,
        video: !0,
        useRealTracks: !1
      }, e.publish), o = Object.assign({
        count: 9,
        audio: !1,
        video: !0,
        aspectRatios: [1.66, 1.7, 1.3]
      }, e.participants);
      if (this.handleDisconnect(), this.roomInfo = new Di({
        sid: "RM_SIMULATED",
        name: "simulated-room",
        emptyTimeout: 0,
        maxParticipants: 0,
        creationTime: ee.parse((/* @__PURE__ */ new Date()).getTime()),
        metadata: "",
        numParticipants: 1,
        numPublishers: 1,
        turnPassword: "",
        enabledCodecs: [],
        activeRecording: !1
      }), this.localParticipant.updateInfo(new Ft({
        identity: "simulated-local",
        name: "local-name"
      })), this.setupLocalParticipantEvents(), this.emit(_.SignalConnected), this.emit(_.Connected), this.setAndEmitConnectionState(K.Connected), a.video) {
        const c = new ls(w.Kind.Video, new zt({
          source: de.CAMERA,
          sid: Math.floor(Math.random() * 1e4).toString(),
          type: We.AUDIO,
          name: "video-dummy"
        }), new _i(a.useRealTracks && (!((t = window.navigator.mediaDevices) === null || t === void 0) && t.getUserMedia) ? (yield window.navigator.mediaDevices.getUserMedia({
          video: !0
        })).getVideoTracks()[0] : Oa(160 * ((n = o.aspectRatios[0]) !== null && n !== void 0 ? n : 1), 160, !0, !0), void 0, !1, {
          loggerName: this.options.loggerName,
          loggerContextCb: () => this.logContext
        }), {
          loggerName: this.options.loggerName,
          loggerContextCb: () => this.logContext
        });
        this.localParticipant.addTrackPublication(c), this.localParticipant.emit(A.LocalTrackPublished, c);
      }
      if (a.audio) {
        const c = new ls(w.Kind.Audio, new zt({
          source: de.MICROPHONE,
          sid: Math.floor(Math.random() * 1e4).toString(),
          type: We.AUDIO
        }), new wi(a.useRealTracks && (!((r = navigator.mediaDevices) === null || r === void 0) && r.getUserMedia) ? (yield navigator.mediaDevices.getUserMedia({
          audio: !0
        })).getAudioTracks()[0] : this.acquireEmptyAudioStreamTrack(), void 0, !1, this.audioContext, {
          loggerName: this.options.loggerName,
          loggerContextCb: () => this.logContext
        }), {
          loggerName: this.options.loggerName,
          loggerContextCb: () => this.logContext
        });
        this.localParticipant.addTrackPublication(c), this.localParticipant.emit(A.LocalTrackPublished, c);
      }
      for (let c = 0; c < o.count - 1; c += 1) {
        let d = new Ft({
          sid: Math.floor(Math.random() * 1e4).toString(),
          identity: "simulated-".concat(c),
          state: Qt.ACTIVE,
          tracks: [],
          joinedAt: ee.parse(Date.now())
        });
        const l = this.getOrCreateParticipant(d.identity, d);
        if (o.video) {
          const u = Oa(160 * ((s = o.aspectRatios[c % o.aspectRatios.length]) !== null && s !== void 0 ? s : 1), 160, !1, !0), h = new zt({
            source: de.CAMERA,
            sid: Math.floor(Math.random() * 1e4).toString(),
            type: We.AUDIO
          });
          l.addSubscribedMediaTrack(u, h.sid, new MediaStream([u]), new RTCRtpReceiver()), d.tracks = [...d.tracks, h];
        }
        if (o.audio) {
          const u = this.acquireEmptyAudioStreamTrack(), h = new zt({
            source: de.MICROPHONE,
            sid: Math.floor(Math.random() * 1e4).toString(),
            type: We.AUDIO
          });
          l.addSubscribedMediaTrack(u, h.sid, new MediaStream([u]), new RTCRtpReceiver()), d.tracks = [...d.tracks, h];
        }
        l.updateInfo(d);
      }
    });
  }
  // /** @internal */
  emit(e) {
    for (var t = arguments.length, n = new Array(t > 1 ? t - 1 : 0), r = 1; r < t; r++)
      n[r - 1] = arguments[r];
    if (e !== _.ActiveSpeakersChanged && e !== _.TranscriptionReceived) {
      const s = Xd(n).filter((a) => a !== void 0);
      (e === _.TrackSubscribed || e === _.TrackUnsubscribed) && this.log.trace("subscribe trace: ".concat(e), {
        event: e,
        args: s
      }), this.log.debug("room event ".concat(e), {
        event: e,
        args: s
      });
    }
    return super.emit(e, ...n);
  }
}
mn.cleanupRegistry = typeof FinalizationRegistry < "u" && typeof WeakRef < "u" && new FinalizationRegistry((i) => {
  i();
});
function Xd(i) {
  return i.map((e) => {
    if (e)
      return Array.isArray(e) ? Xd(e) : typeof e == "object" ? "logContext" in e ? e.logContext : void 0 : e;
  });
}
var Ve;
(function(i) {
  i[i.IDLE = 0] = "IDLE", i[i.RUNNING = 1] = "RUNNING", i[i.SKIPPED = 2] = "SKIPPED", i[i.SUCCESS = 3] = "SUCCESS", i[i.FAILED = 4] = "FAILED";
})(Ve || (Ve = {}));
class Pt extends Me.EventEmitter {
  constructor(e, t) {
    let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
    super(), this.status = Ve.IDLE, this.logs = [], this.options = {}, this.url = e, this.token = t, this.name = this.constructor.name, this.room = new mn(n.roomOptions), this.connectOptions = n.connectOptions, this.options = n;
  }
  run(e) {
    return p(this, void 0, void 0, function* () {
      if (this.status !== Ve.IDLE)
        throw Error("check is running already");
      this.setStatus(Ve.RUNNING);
      try {
        yield this.perform();
      } catch (t) {
        t instanceof Error && (this.options.errorsAsWarnings ? this.appendWarning(t.message) : this.appendError(t.message));
      }
      return yield this.disconnect(), yield new Promise((t) => setTimeout(t, 500)), this.status !== Ve.SKIPPED && this.setStatus(this.isSuccess() ? Ve.SUCCESS : Ve.FAILED), e && e(), this.getInfo();
    });
  }
  isSuccess() {
    return !this.logs.some((e) => e.level === "error");
  }
  connect(e) {
    return p(this, void 0, void 0, function* () {
      return this.room.state === K.Connected ? this.room : (e || (e = this.url), yield this.room.connect(e, this.token, this.connectOptions), this.room);
    });
  }
  disconnect() {
    return p(this, void 0, void 0, function* () {
      this.room && this.room.state !== K.Disconnected && (yield this.room.disconnect(), yield new Promise((e) => setTimeout(e, 500)));
    });
  }
  skip() {
    this.setStatus(Ve.SKIPPED);
  }
  switchProtocol(e) {
    return p(this, void 0, void 0, function* () {
      let t = !1, n = !1;
      if (this.room.on(_.Reconnecting, () => {
        t = !0;
      }), this.room.once(_.Reconnected, () => {
        n = !0;
      }), this.room.simulateScenario("force-".concat(e)), yield new Promise((s) => setTimeout(s, 1e3)), !t)
        return;
      const r = Date.now() + 1e4;
      for (; Date.now() < r; ) {
        if (n)
          return;
        yield be(100);
      }
      throw new Error("Could not reconnect using ".concat(e, " protocol after 10 seconds"));
    });
  }
  appendMessage(e) {
    this.logs.push({
      level: "info",
      message: e
    }), this.emit("update", this.getInfo());
  }
  appendWarning(e) {
    this.logs.push({
      level: "warning",
      message: e
    }), this.emit("update", this.getInfo());
  }
  appendError(e) {
    this.logs.push({
      level: "error",
      message: e
    }), this.emit("update", this.getInfo());
  }
  setStatus(e) {
    this.status = e, this.emit("update", this.getInfo());
  }
  get engine() {
    var e;
    return (e = this.room) === null || e === void 0 ? void 0 : e.engine;
  }
  getInfo() {
    return {
      logs: this.logs,
      name: this.name,
      status: this.status,
      description: this.description
    };
  }
}
class Wm extends Pt {
  get description() {
    return "Cloud regions";
  }
  perform() {
    return p(this, void 0, void 0, function* () {
      const e = new H(this.url, this.token);
      if (!e.isCloud()) {
        this.skip();
        return;
      }
      const t = [], n = /* @__PURE__ */ new Set();
      for (let s = 0; s < 3; s++) {
        const a = yield e.getNextBestRegionUrl();
        if (!a)
          break;
        if (n.has(a))
          continue;
        n.add(a);
        const o = yield this.checkCloudRegion(a);
        this.appendMessage("".concat(o.region, " RTT: ").concat(o.rtt, "ms, duration: ").concat(o.duration, "ms")), t.push(o);
      }
      t.sort((s, a) => (s.duration - a.duration) * 0.5 + (s.rtt - a.rtt) * 0.5);
      const r = t[0];
      this.bestStats = r, this.appendMessage("best Cloud region: ".concat(r.region));
    });
  }
  getInfo() {
    const e = super.getInfo();
    return e.data = this.bestStats, e;
  }
  checkCloudRegion(e) {
    return p(this, void 0, void 0, function* () {
      var t, n;
      yield this.connect(e), this.options.protocol === "tcp" && (yield this.switchProtocol("tcp"));
      const r = (t = this.room.serverInfo) === null || t === void 0 ? void 0 : t.region;
      if (!r)
        throw new Error("Region not found");
      const s = yield this.room.localParticipant.streamText({
        topic: "test"
      }), a = 1e3, c = 1e6 / a, d = "A".repeat(a), l = Date.now();
      for (let g = 0; g < c; g++)
        yield s.write(d);
      yield s.close();
      const u = Date.now(), h = yield (n = this.room.engine.pcManager) === null || n === void 0 ? void 0 : n.publisher.getStats(), f = {
        region: r,
        rtt: 1e4,
        duration: u - l
      };
      return h == null || h.forEach((g) => {
        g.type === "candidate-pair" && g.nominated && (f.rtt = g.currentRoundTripTime * 1e3);
      }), yield this.disconnect(), f;
    });
  }
}
const Rr = 1e4;
class Hm extends Pt {
  get description() {
    return "Connection via UDP vs TCP";
  }
  perform() {
    return p(this, void 0, void 0, function* () {
      const e = yield this.checkConnectionProtocol("udp"), t = yield this.checkConnectionProtocol("tcp");
      this.bestStats = e, e.qualityLimitationDurations.bandwidth - t.qualityLimitationDurations.bandwidth > 0.5 || (e.packetsLost - t.packetsLost) / e.packetsSent > 0.01 ? (this.appendMessage("best connection quality via tcp"), this.bestStats = t) : this.appendMessage("best connection quality via udp");
      const n = this.bestStats;
      this.appendMessage("upstream bitrate: ".concat((n.bitrateTotal / n.count / 1e3 / 1e3).toFixed(2), " mbps")), this.appendMessage("RTT: ".concat((n.rttTotal / n.count * 1e3).toFixed(2), " ms")), this.appendMessage("jitter: ".concat((n.jitterTotal / n.count * 1e3).toFixed(2), " ms")), n.packetsLost > 0 && this.appendWarning("packets lost: ".concat((n.packetsLost / n.packetsSent * 100).toFixed(2), "%")), n.qualityLimitationDurations.bandwidth > 1 && this.appendWarning("bandwidth limited ".concat((n.qualityLimitationDurations.bandwidth / (Rr / 1e3) * 100).toFixed(2), "%")), n.qualityLimitationDurations.cpu > 0 && this.appendWarning("cpu limited ".concat((n.qualityLimitationDurations.cpu / (Rr / 1e3) * 100).toFixed(2), "%"));
    });
  }
  getInfo() {
    const e = super.getInfo();
    return e.data = this.bestStats, e;
  }
  checkConnectionProtocol(e) {
    return p(this, void 0, void 0, function* () {
      yield this.connect(), e === "tcp" ? yield this.switchProtocol("tcp") : yield this.switchProtocol("udp");
      const t = document.createElement("canvas");
      t.width = 1280, t.height = 720;
      const n = t.getContext("2d");
      if (!n)
        throw new Error("Could not get canvas context");
      let r = 0;
      const s = () => {
        r = (r + 1) % 360, n.fillStyle = "hsl(".concat(r, ", 100%, 50%)"), n.fillRect(0, 0, t.width, t.height), requestAnimationFrame(s);
      };
      s();
      const o = t.captureStream(30).getVideoTracks()[0], d = (yield this.room.localParticipant.publishTrack(o, {
        simulcast: !1,
        degradationPreference: "maintain-resolution",
        videoEncoding: {
          maxBitrate: 2e6
        }
      })).track, l = {
        protocol: e,
        packetsLost: 0,
        packetsSent: 0,
        qualityLimitationDurations: {},
        rttTotal: 0,
        jitterTotal: 0,
        bitrateTotal: 0,
        count: 0
      }, u = setInterval(() => p(this, void 0, void 0, function* () {
        const h = yield d.getRTCStatsReport();
        h == null || h.forEach((f) => {
          f.type === "outbound-rtp" ? (l.packetsSent = f.packetsSent, l.qualityLimitationDurations = f.qualityLimitationDurations, l.bitrateTotal += f.targetBitrate, l.count++) : f.type === "remote-inbound-rtp" && (l.packetsLost = f.packetsLost, l.rttTotal += f.roundTripTime, l.jitterTotal += f.jitter);
        });
      }), 1e3);
      return yield new Promise((h) => setTimeout(h, Rr)), clearInterval(u), o.stop(), t.remove(), yield this.disconnect(), l;
    });
  }
}
class Km extends Pt {
  get description() {
    return "Can publish audio";
  }
  perform() {
    return p(this, void 0, void 0, function* () {
      var e;
      const t = yield this.connect(), n = yield Om();
      if (yield cd(n, 1e3))
        throw new Error("unable to detect audio from microphone");
      this.appendMessage("detected audio from microphone"), t.localParticipant.publishTrack(n), yield new Promise((o) => setTimeout(o, 3e3));
      const s = yield (e = n.sender) === null || e === void 0 ? void 0 : e.getStats();
      if (!s)
        throw new Error("Could not get RTCStats");
      let a = 0;
      if (s.forEach((o) => {
        o.type === "outbound-rtp" && (o.kind === "audio" || !o.kind && o.mediaType === "audio") && (a = o.packetsSent);
      }), a === 0)
        throw new Error("Could not determine packets are sent");
      this.appendMessage("published ".concat(a, " audio packets"));
    });
  }
}
class Gm extends Pt {
  get description() {
    return "Can publish video";
  }
  perform() {
    return p(this, void 0, void 0, function* () {
      var e;
      const t = yield this.connect(), n = yield Dm();
      yield this.checkForVideo(n.mediaStreamTrack), t.localParticipant.publishTrack(n), yield new Promise((a) => setTimeout(a, 5e3));
      const r = yield (e = n.sender) === null || e === void 0 ? void 0 : e.getStats();
      if (!r)
        throw new Error("Could not get RTCStats");
      let s = 0;
      if (r.forEach((a) => {
        a.type === "outbound-rtp" && (a.kind === "video" || !a.kind && a.mediaType === "video") && (s += a.packetsSent);
      }), s === 0)
        throw new Error("Could not determine packets are sent");
      this.appendMessage("published ".concat(s, " video packets"));
    });
  }
  checkForVideo(e) {
    return p(this, void 0, void 0, function* () {
      const t = new MediaStream();
      t.addTrack(e.clone());
      const n = document.createElement("video");
      n.srcObject = t, n.muted = !0, n.autoplay = !0, n.playsInline = !0, n.setAttribute("playsinline", "true"), document.body.appendChild(n), yield new Promise((r) => {
        n.onplay = () => {
          setTimeout(() => {
            var s, a, o, c;
            const d = document.createElement("canvas"), l = e.getSettings(), u = (a = (s = l.width) !== null && s !== void 0 ? s : n.videoWidth) !== null && a !== void 0 ? a : 1280, h = (c = (o = l.height) !== null && o !== void 0 ? o : n.videoHeight) !== null && c !== void 0 ? c : 720;
            d.width = u, d.height = h;
            const f = d.getContext("2d");
            f.drawImage(n, 0, 0);
            const m = f.getImageData(0, 0, d.width, d.height).data;
            let y = !0;
            for (let k = 0; k < m.length; k += 4)
              if (m[k] !== 0 || m[k + 1] !== 0 || m[k + 2] !== 0) {
                y = !1;
                break;
              }
            y ? this.appendError("camera appears to be producing only black frames") : this.appendMessage("received video frames"), r();
          }, 1e3);
        }, n.play();
      }), t.getTracks().forEach((r) => r.stop()), n.remove();
    });
  }
}
class zm extends Pt {
  get description() {
    return "Resuming connection after interruption";
  }
  perform() {
    return p(this, void 0, void 0, function* () {
      var e;
      const t = yield this.connect();
      let n = !1, r = !1, s;
      const a = new Promise((d) => {
        setTimeout(d, 5e3), s = d;
      }), o = () => {
        n = !0;
      };
      t.on(_.SignalReconnecting, o).on(_.Reconnecting, o).on(_.Reconnected, () => {
        r = !0, s(!0);
      }), (e = t.engine.client.ws) === null || e === void 0 || e.close();
      const c = t.engine.client.onClose;
      if (c && c(""), yield a, n) {
        if (!r || t.state !== K.Connected)
          throw this.appendWarning("reconnection is only possible in Redis-based configurations"), new Error("Not able to reconnect");
      } else throw new Error("Did not attempt to reconnect");
    });
  }
}
class Jm extends Pt {
  get description() {
    return "Can connect via TURN";
  }
  perform() {
    return p(this, void 0, void 0, function* () {
      var e, t, n;
      hn(new URL(this.url)) && (this.appendMessage("Using region specific url"), this.url = (e = yield new H(this.url, this.token).getNextBestRegionUrl()) !== null && e !== void 0 ? e : this.url);
      const r = new Ws(), s = yield r.join(this.url, this.token, {
        autoSubscribe: !0,
        maxRetries: 0,
        e2eeEnabled: !1,
        websocketTimeout: 15e3
      }, void 0, !0);
      let a = !1, o = !1, c = !1;
      for (let d of s.iceServers)
        for (let l of d.urls)
          l.startsWith("turn:") ? (o = !0, c = !0) : l.startsWith("turns:") && (o = !0, c = !0, a = !0), l.startsWith("stun:") && (c = !0);
      c ? o && !a && this.appendWarning("TURN is configured server side, but TURN/TLS is unavailable.") : this.appendWarning("No STUN servers configured on server side."), yield r.close(), !((n = (t = this.connectOptions) === null || t === void 0 ? void 0 : t.rtcConfig) === null || n === void 0) && n.iceServers || o ? yield this.room.connect(this.url, this.token, {
        rtcConfig: {
          iceTransportPolicy: "relay"
        }
      }) : (this.appendWarning("No TURN servers configured."), this.skip(), yield new Promise((d) => setTimeout(d, 0)));
    });
  }
}
class Qm extends Pt {
  get description() {
    return "Establishing WebRTC connection";
  }
  perform() {
    return p(this, void 0, void 0, function* () {
      let e = !1, t = !1;
      this.room.on(_.SignalConnected, () => {
        var n;
        const r = this.room.engine.client.onTrickle;
        this.room.engine.client.onTrickle = (s, a) => {
          if (s.candidate) {
            const o = new RTCIceCandidate(s);
            let c = "".concat(o.protocol, " ").concat(o.address, ":").concat(o.port, " ").concat(o.type);
            o.address && (Ym(o.address) ? c += " (private)" : o.protocol === "tcp" && o.tcpType === "passive" ? (e = !0, c += " (passive)") : o.protocol === "udp" && (t = !0)), this.appendMessage(c);
          }
          r && r(s, a);
        }, !((n = this.room.engine.pcManager) === null || n === void 0) && n.subscriber && (this.room.engine.pcManager.subscriber.onIceCandidateError = (s) => {
          s instanceof RTCPeerConnectionIceErrorEvent && this.appendWarning("error with ICE candidate: ".concat(s.errorCode, " ").concat(s.errorText, " ").concat(s.url));
        });
      });
      try {
        yield this.connect(), V.info("now the room is connected");
      } catch (n) {
        throw this.appendWarning("ports need to be open on firewall in order to connect."), n;
      }
      e || this.appendWarning("Server is not configured for ICE/TCP"), t || this.appendWarning("No public IPv4 UDP candidates were found. Your server is likely not configured correctly");
    });
  }
}
function Ym(i) {
  const e = i.split(".");
  if (e.length === 4) {
    if (e[0] === "10")
      return !0;
    if (e[0] === "192" && e[1] === "168")
      return !0;
    if (e[0] === "172") {
      const t = parseInt(e[1], 10);
      if (t >= 16 && t <= 31)
        return !0;
    }
  }
  return !1;
}
class $m extends Pt {
  get description() {
    return "Connecting to signal connection via WebSocket";
  }
  perform() {
    return p(this, void 0, void 0, function* () {
      var e, t, n;
      (this.url.startsWith("ws:") || this.url.startsWith("http:")) && this.appendWarning("Server is insecure, clients may block connections to it");
      let r = new Ws(), s;
      try {
        s = yield r.join(this.url, this.token, {
          autoSubscribe: !0,
          maxRetries: 0,
          e2eeEnabled: !1,
          websocketTimeout: 15e3
        }, void 0, !0);
      } catch (a) {
        if (hn(new URL(this.url))) {
          this.appendMessage("Initial connection failed with error ".concat(a.message, ". Retrying with region fallback"));
          const c = yield new H(this.url, this.token).getNextBestRegionUrl();
          c && (s = yield r.join(c, this.token, {
            autoSubscribe: !0,
            maxRetries: 0,
            e2eeEnabled: !1,
            websocketTimeout: 15e3
          }, void 0, !0), this.appendMessage("Fallback to region worked. To avoid initial connections failing, ensure you're calling room.prepareConnection() ahead of time"));
        }
      }
      s ? (this.appendMessage("Connected to server, version ".concat(s.serverVersion, ".")), ((e = s.serverInfo) === null || e === void 0 ? void 0 : e.edition) === ac.Cloud && (!((t = s.serverInfo) === null || t === void 0) && t.region) && this.appendMessage("LiveKit Cloud: ".concat((n = s.serverInfo) === null || n === void 0 ? void 0 : n.region))) : this.appendError("Websocket connection could not be established"), yield r.close();
    });
  }
}
class gg extends Me.EventEmitter {
  constructor(e, t) {
    let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {};
    super(), this.options = {}, this.checkResults = /* @__PURE__ */ new Map(), this.url = e, this.token = t, this.options = n;
  }
  getNextCheckId() {
    const e = this.checkResults.size;
    return this.checkResults.set(e, {
      logs: [],
      status: Ve.IDLE,
      name: "",
      description: ""
    }), e;
  }
  updateCheck(e, t) {
    this.checkResults.set(e, t), this.emit("checkUpdate", e, t);
  }
  isSuccess() {
    return Array.from(this.checkResults.values()).every((e) => e.status !== Ve.FAILED);
  }
  getResults() {
    return Array.from(this.checkResults.values());
  }
  createAndRunCheck(e) {
    return p(this, void 0, void 0, function* () {
      const t = this.getNextCheckId(), n = new e(this.url, this.token, this.options), r = (a) => {
        this.updateCheck(t, a);
      };
      n.on("update", r);
      const s = yield n.run();
      return n.off("update", r), s;
    });
  }
  checkWebsocket() {
    return p(this, void 0, void 0, function* () {
      return this.createAndRunCheck($m);
    });
  }
  checkWebRTC() {
    return p(this, void 0, void 0, function* () {
      return this.createAndRunCheck(Qm);
    });
  }
  checkTURN() {
    return p(this, void 0, void 0, function* () {
      return this.createAndRunCheck(Jm);
    });
  }
  checkReconnect() {
    return p(this, void 0, void 0, function* () {
      return this.createAndRunCheck(zm);
    });
  }
  checkPublishAudio() {
    return p(this, void 0, void 0, function* () {
      return this.createAndRunCheck(Km);
    });
  }
  checkPublishVideo() {
    return p(this, void 0, void 0, function* () {
      return this.createAndRunCheck(Gm);
    });
  }
  checkConnectionProtocol() {
    return p(this, void 0, void 0, function* () {
      const e = yield this.createAndRunCheck(Hm);
      if (e.data && "protocol" in e.data) {
        const t = e.data;
        this.options.protocol = t.protocol;
      }
      return e;
    });
  }
  checkCloudRegion() {
    return p(this, void 0, void 0, function* () {
      return this.createAndRunCheck(Wm);
    });
  }
}
new TextEncoder();
new TextDecoder();
new TextDecoder("utf-8", {
  fatal: !0
});
class Pe extends Error {
  constructor(e, t) {
    var n;
    super(e, t), N(this, "code", "ERR_JOSE_GENERIC"), this.name = this.constructor.name, (n = Error.captureStackTrace) === null || n === void 0 || n.call(Error, this, this.constructor);
  }
}
N(Pe, "code", "ERR_JOSE_GENERIC");
class Xm extends Pe {
  constructor(e, t) {
    let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "unspecified", r = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : "unspecified";
    super(e, {
      cause: {
        claim: n,
        reason: r,
        payload: t
      }
    }), N(this, "code", "ERR_JWT_CLAIM_VALIDATION_FAILED"), N(this, "claim", void 0), N(this, "reason", void 0), N(this, "payload", void 0), this.claim = n, this.reason = r, this.payload = t;
  }
}
N(Xm, "code", "ERR_JWT_CLAIM_VALIDATION_FAILED");
class Zm extends Pe {
  constructor(e, t) {
    let n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : "unspecified", r = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : "unspecified";
    super(e, {
      cause: {
        claim: n,
        reason: r,
        payload: t
      }
    }), N(this, "code", "ERR_JWT_EXPIRED"), N(this, "claim", void 0), N(this, "reason", void 0), N(this, "payload", void 0), this.claim = n, this.reason = r, this.payload = t;
  }
}
N(Zm, "code", "ERR_JWT_EXPIRED");
class eg extends Pe {
  constructor() {
    super(...arguments), N(this, "code", "ERR_JOSE_ALG_NOT_ALLOWED");
  }
}
N(eg, "code", "ERR_JOSE_ALG_NOT_ALLOWED");
class tg extends Pe {
  constructor() {
    super(...arguments), N(this, "code", "ERR_JOSE_NOT_SUPPORTED");
  }
}
N(tg, "code", "ERR_JOSE_NOT_SUPPORTED");
class ng extends Pe {
  constructor() {
    let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "decryption operation failed", t = arguments.length > 1 ? arguments[1] : void 0;
    super(e, t), N(this, "code", "ERR_JWE_DECRYPTION_FAILED");
  }
}
N(ng, "code", "ERR_JWE_DECRYPTION_FAILED");
class ig extends Pe {
  constructor() {
    super(...arguments), N(this, "code", "ERR_JWE_INVALID");
  }
}
N(ig, "code", "ERR_JWE_INVALID");
class rg extends Pe {
  constructor() {
    super(...arguments), N(this, "code", "ERR_JWS_INVALID");
  }
}
N(rg, "code", "ERR_JWS_INVALID");
class sg extends Pe {
  constructor() {
    super(...arguments), N(this, "code", "ERR_JWT_INVALID");
  }
}
N(sg, "code", "ERR_JWT_INVALID");
class ag extends Pe {
  constructor() {
    super(...arguments), N(this, "code", "ERR_JWK_INVALID");
  }
}
N(ag, "code", "ERR_JWK_INVALID");
class og extends Pe {
  constructor() {
    super(...arguments), N(this, "code", "ERR_JWKS_INVALID");
  }
}
N(og, "code", "ERR_JWKS_INVALID");
class cg extends Pe {
  constructor() {
    let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "no applicable key found in the JSON Web Key Set", t = arguments.length > 1 ? arguments[1] : void 0;
    super(e, t), N(this, "code", "ERR_JWKS_NO_MATCHING_KEY");
  }
}
N(cg, "code", "ERR_JWKS_NO_MATCHING_KEY");
class dg extends Pe {
  constructor() {
    let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "multiple matching keys found in the JSON Web Key Set", t = arguments.length > 1 ? arguments[1] : void 0;
    super(e, t), N(this, Symbol.asyncIterator, El(function* () {
    })), N(this, "code", "ERR_JWKS_MULTIPLE_MATCHING_KEYS");
  }
}
N(dg, "code", "ERR_JWKS_MULTIPLE_MATCHING_KEYS");
class lg extends Pe {
  constructor() {
    let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "request timed out", t = arguments.length > 1 ? arguments[1] : void 0;
    super(e, t), N(this, "code", "ERR_JWKS_TIMEOUT");
  }
}
N(lg, "code", "ERR_JWKS_TIMEOUT");
class ug extends Pe {
  constructor() {
    let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "signature verification failed", t = arguments.length > 1 ? arguments[1] : void 0;
    super(e, t), N(this, "code", "ERR_JWS_SIGNATURE_VERIFICATION_FAILED");
  }
}
N(ug, "code", "ERR_JWS_SIGNATURE_VERIFICATION_FAILED");
async function vg(i, e, t, n, r) {
  n("Connecting...");
  const s = await fetch(`${e}/api/voice/token`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...r ? { "X-CSRF-Token": r } : {}
    },
    body: JSON.stringify({ site_id: i })
  });
  if (!s.ok) {
    const l = await s.json().catch(() => ({}));
    throw new Error(l.error || "A voice call could not be started.");
  }
  const { url: a, token: o } = await s.json();
  if (!a || !o) throw new Error("The voice service returned an invalid session.");
  const c = new mn({ adaptiveStream: !0, dynacast: !0 }), d = document.createElement("audio");
  d.autoplay = !0, d.setAttribute("aria-label", "Voice assistant audio"), t.appendChild(d), c.on(_.TrackSubscribed, (l) => {
    l.kind === w.Kind.Audio && l.attach(d);
  }), c.on(_.Disconnected, () => n("Call ended"));
  try {
    await c.connect(a, o), await c.localParticipant.setMicrophoneEnabled(!0), n("Listening — speak naturally");
  } catch (l) {
    throw c.removeAllListeners(), await c.disconnect(), d.remove(), l;
  }
  return {
    stop: async () => {
      c.removeAllListeners(), await c.disconnect(), d.remove(), n("Call ended");
    }
  };
}
export {
  vg as startVoiceCall
};
