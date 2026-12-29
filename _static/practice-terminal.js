/* Small practice terminal and permission calculator for the lecture notes.
   The terminal imitates a few commands on a copy of the practice files in the
   browser. Nothing runs on a real computer. Type "reset" to start again. */
(function () {
  "use strict";
  var FILES = {"etc": {}, "home": {"student": {"linux-lab": {".hidden_note": "You found the hidden file. Names that start with a dot are hidden by default.\n", "README.txt": "Practice files for the Linux Basics course\n\nstructures/  small crystal structures in XYZ format\nresults/     output of a lattice-parameter scan for silicon\ndata/        a table of semiconductors and insulators\n\nThe files in results/ are synthetic. They imitate the output of a\nsimulation code so that you can practise on them. Do not use the\nenergies for research. The values in data/ are approximate.\n", "data": {"materials.csv": "formula,band_gap_eV,density_g_cm3,structure\nSi,1.12,2.33,diamond\nGe,0.66,5.32,diamond\nC,5.47,3.52,diamond\nGaAs,1.42,5.32,zincblende\nInP,1.34,4.81,zincblende\nCdTe,1.50,5.85,zincblende\nSiC,2.36,3.21,zincblende\nGaN,3.40,6.15,wurtzite\nAlN,6.20,3.26,wurtzite\nZnO,3.30,5.61,wurtzite\nCdS,2.42,4.82,wurtzite\nMgO,7.80,3.58,rocksalt\nNaCl,8.50,2.16,rocksalt\nTiO2,3.00,4.23,rutile\nSrTiO3,3.25,5.12,perovskite\n"}, "results": {"si_5.30.log": "Synthetic SCF output for teaching\nSystem: Si  Atoms: 8\nLattice parameter: 5.30 Angstrom\n\nSCF cycle  1  E = -42.95490 eV  dE = 3.30e-01\nSCF cycle  2  E = -43.22769 eV  dE = 5.74e-02\nSCF cycle  3  E = -43.27510 eV  dE = 9.97e-03\nSCF cycle  4  E = -43.28334 eV  dE = 1.73e-03\nSCF cycle  5  E = -43.28477 eV  dE = 3.01e-04\nSCF cycle  6  E = -43.28502 eV  dE = 5.23e-05\nSCF cycle  7  E = -43.28506 eV  dE = 9.09e-06\n\nTotal energy = -43.28507 eV\nStatus: CONVERGED\n", "si_5.35.log": "Synthetic SCF output for teaching\nSystem: Si  Atoms: 8\nLattice parameter: 5.35 Angstrom\n\nSCF cycle  1  E = -43.00127 eV  dE = 3.30e-01\nSCF cycle  2  E = -43.27406 eV  dE = 5.74e-02\nSCF cycle  3  E = -43.32147 eV  dE = 9.97e-03\nSCF cycle  4  E = -43.32970 eV  dE = 1.73e-03\nSCF cycle  5  E = -43.33114 eV  dE = 3.01e-04\nSCF cycle  6  E = -43.33138 eV  dE = 5.23e-05\nSCF cycle  7  E = -43.33143 eV  dE = 9.09e-06\n\nTotal energy = -43.33144 eV\nStatus: CONVERGED\n", "si_5.40.log": "Synthetic SCF output for teaching\nSystem: Si  Atoms: 8\nLattice parameter: 5.40 Angstrom\n\nSCF cycle  1  E = -43.02883 eV  dE = 3.30e-01\nSCF cycle  2  E = -43.30162 eV  dE = 5.74e-02\nSCF cycle  3  E = -43.34903 eV  dE = 9.97e-03\nSCF cycle  4  E = -43.35726 eV  dE = 1.73e-03\nSCF cycle  5  E = -43.35870 eV  dE = 3.01e-04\nSCF cycle  6  E = -43.35894 eV  dE = 5.23e-05\nSCF cycle  7  E = -43.35899 eV  dE = 9.09e-06\n\nTotal energy = -43.35900 eV\nStatus: CONVERGED\n", "si_5.45.log": "Synthetic SCF output for teaching\nSystem: Si  Atoms: 8\nLattice parameter: 5.45 Angstrom\n\nSCF cycle  1  E = -43.03954 eV  dE = 3.30e-01\nSCF cycle  2  E = -43.31233 eV  dE = 5.74e-02\nSCF cycle  3  E = -43.35974 eV  dE = 9.97e-03\nSCF cycle  4  E = -43.36797 eV  dE = 1.73e-03\nSCF cycle  5  E = -43.36941 eV  dE = 3.01e-04\nSCF cycle  6  E = -43.36966 eV  dE = 5.23e-05\nSCF cycle  7  E = -43.36970 eV  dE = 9.09e-06\n\nTotal energy = -43.36971 eV\nStatus: CONVERGED\n", "si_5.50.log": "Synthetic SCF output for teaching\nSystem: Si  Atoms: 8\nLattice parameter: 5.50 Angstrom\n\nSCF cycle  1  E = -43.03536 eV  dE = 3.30e-01\nSCF cycle  2  E = -43.30815 eV  dE = 5.74e-02\nSCF cycle  3  E = -43.35556 eV  dE = 9.97e-03\nSCF cycle  4  E = -43.36379 eV  dE = 1.73e-03\nSCF cycle  5  E = -43.36523 eV  dE = 3.01e-04\nSCF cycle  6  E = -43.36547 eV  dE = 5.23e-05\nSCF cycle  7  E = -43.36552 eV  dE = 9.09e-06\n\nTotal energy = -43.36553 eV\nStatus: CONVERGED\n", "si_5.55.log": "Synthetic SCF output for teaching\nSystem: Si  Atoms: 8\nLattice parameter: 5.55 Angstrom\n\nSCF cycle  1  E = -43.01824 eV  dE = 3.30e-01\nSCF cycle  2  E = -43.29104 eV  dE = 5.74e-02\nSCF cycle  3  E = -43.33844 eV  dE = 9.97e-03\nSCF cycle  4  E = -43.34668 eV  dE = 1.73e-03\nSCF cycle  5  E = -43.34811 eV  dE = 3.01e-04\nSCF cycle  6  E = -43.34836 eV  dE = 5.23e-05\nSCF cycle  7  E = -43.34840 eV  dE = 9.09e-06\n\nTotal energy = -43.34841 eV\nStatus: CONVERGED\n", "si_5.60.log": "Synthetic SCF output for teaching\nSystem: Si  Atoms: 8\nLattice parameter: 5.60 Angstrom\n\nSCF cycle  1  E = -42.10883 eV  dE = 1.21e+00\nSCF cycle  2  E = -42.54784 eV  dE = 7.72e-01\nSCF cycle  3  E = -42.82777 eV  dE = 4.93e-01\nSCF cycle  4  E = -43.00625 eV  dE = 3.14e-01\nSCF cycle  5  E = -43.12006 eV  dE = 2.00e-01\nSCF cycle  6  E = -43.19263 eV  dE = 1.28e-01\nSCF cycle  7  E = -43.23890 eV  dE = 8.14e-02\nSCF cycle  8  E = -43.26841 eV  dE = 5.19e-02\nSCF cycle  9  E = -43.28722 eV  dE = 3.31e-02\nSCF cycle 10  E = -43.29921 eV  dE = 2.11e-02\nSCF cycle 11  E = -43.30686 eV  dE = 1.35e-02\nSCF cycle 12  E = -43.31174 eV  dE = 8.58e-03\n\nTotal energy = -43.31174 eV\nWARNING: maximum number of SCF cycles reached\nStatus: NOT CONVERGED\n"}, "structures": {"GaAs.xyz": "8\nGallium arsenide, zinc blende structure, a = 5.653 Angstrom\nGa    0.0000    0.0000    0.0000\nGa    0.0000    2.8265    2.8265\nGa    2.8265    0.0000    2.8265\nGa    2.8265    2.8265    0.0000\nAs    1.4132    1.4132    1.4132\nAs    1.4132    4.2397    4.2397\nAs    4.2397    1.4132    4.2397\nAs    4.2397    4.2397    1.4132\n", "MgO.xyz": "8\nMagnesium oxide, rock salt structure, a = 4.212 Angstrom\nMg    0.0000    0.0000    0.0000\nMg    0.0000    2.1060    2.1060\nMg    2.1060    0.0000    2.1060\nMg    2.1060    2.1060    0.0000\nO     2.1060    0.0000    0.0000\nO     2.1060    2.1060    2.1060\nO     0.0000    0.0000    2.1060\nO     0.0000    2.1060    0.0000\n", "NaCl.xyz": "8\nSodium chloride, rock salt structure, a = 5.640 Angstrom\nNa    0.0000    0.0000    0.0000\nNa    0.0000    2.8200    2.8200\nNa    2.8200    0.0000    2.8200\nNa    2.8200    2.8200    0.0000\nCl    2.8200    0.0000    0.0000\nCl    2.8200    2.8200    2.8200\nCl    0.0000    0.0000    2.8200\nCl    0.0000    2.8200    0.0000\n", "Si.xyz": "8\nSilicon, diamond structure, a = 5.431 Angstrom\nSi    0.0000    0.0000    0.0000\nSi    0.0000    2.7155    2.7155\nSi    2.7155    0.0000    2.7155\nSi    2.7155    2.7155    0.0000\nSi    1.3578    1.3578    1.3578\nSi    1.3578    4.0732    4.0732\nSi    4.0732    1.3578    4.0732\nSi    4.0732    4.0732    1.3578\n"}}}}, "tmp": {}, "usr": {}, "var": {}};
  var HOME = "/home/student", LAB = HOME + "/linux-lab";

  /* ---------- file system ---------- */
  function parts(p) { return p.split("/").filter(Boolean); }
  function resolve(cwd, p) {
    if (p === "~" || p.indexOf("~/") === 0) p = HOME + p.slice(1);
    var out = p[0] === "/" ? [] : parts(cwd);
    parts(p).forEach(function (s) { if (s === "..") out.pop(); else if (s !== ".") out.push(s); });
    return "/" + out.join("/");
  }
  function has(o, k) { return Object.prototype.hasOwnProperty.call(o, k); }
  function node(fs, path) {
    var n = fs, s = parts(path);
    for (var i = 0; i < s.length; i++) {
      if (!isDir(n) || !has(n, s[i])) return undefined;
      n = n[s[i]];
    }
    return n;
  }
  function isDir(n) { return typeof n === "object"; }
  function base(p) { return parts(p).pop() || "/"; }
  function up(p) { return "/" + parts(p).slice(0, -1).join("/"); }
  function mine(p) { return p.indexOf(HOME + "/") === 0; }
  function copy(n) { return JSON.parse(JSON.stringify(n)); }
  function short(p) { return p === HOME || mine(p) ? "~" + p.slice(HOME.length) : p; }

  /* ---------- reading the command line ---------- */
  function tokenize(line) {
    var t = [], cur = null, glob = false, q = "", i, c;
    function end() { if (cur !== null) t.push({ v: cur, glob: glob }); cur = null; glob = false; }
    for (i = 0; i < line.length; i++) {
      c = line[i];
      if (q) { if (c === q) q = ""; else if (q === '"' && /^\$(USER|HOME)\b/.test(line.slice(i))) { cur += line[i + 1] === "U" ? "student" : HOME; i += 4; } else cur += c; }
      else if (c === "'" || c === '"') { q = c; if (cur === null) cur = ""; }
      else if (/\s/.test(c)) end();
      else if (c === "|") { end(); t.push({ op: "|" }); }
      else if (c === ">") { end(); if (line[i + 1] === ">") { i++; t.push({ op: ">>" }); } else t.push({ op: ">" }); }
      else if (c === "$" && /^\$(USER|HOME)\b/.test(line.slice(i))) { cur = (cur || "") + (line[i + 1] === "U" ? "student" : HOME); i += 4; }
      else { if (cur === null) cur = ""; if (/[*?[]/.test(c)) glob = true; cur += c; }
    }
    if (q) throw "The closing quote " + q + " is missing.";
    end();
    return t;
  }
  function expand(st, w) {
    if (!w.glob) return [w.v];
    var cut = w.v.lastIndexOf("/") + 1, dir = w.v.slice(0, cut), pat = w.v.slice(cut);
    var n = node(st.fs, resolve(st.cwd, dir || "."));
    if (!isDir(n)) return [w.v];
    var re = new RegExp("^" + pat.replace(/[.+^${}()|\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\?/g, ".") + "$");
    var hit = Object.keys(n).sort().filter(function (k) { return re.test(k) && (k[0] !== "." || pat[0] === "."); });
    return hit.length ? hit.map(function (k) { return dir + k; }) : [w.v];
  }
  function flags(args, valued) {
    var o = {}, names = [], m;
    for (var i = 0; i < args.length; i++) {
      var a = args[i];
      if (/^-./.test(a)) {
        for (var j = 1; j < a.length; j++) {
          if ((valued || "").indexOf(a[j]) >= 0) { o[a[j]] = a.slice(j + 1) || args[++i] || ""; break; }
          m = a[j]; o[m] = true;
        }
      } else names.push(a);
    }
    o.names = names;
    return o;
  }
  function lines(t) { return t === "" ? [] : t.replace(/\n$/, "").split("\n"); }
  function text(l) { return l.length ? l.join("\n") + "\n" : ""; }
  var NOFILE = ": No such file or directory";

  /* ---------- commands: each returns { out, err } ---------- */
  function read(st, cmd, names, stdin) {
    var r = { files: [], err: [] };
    if (!names.length) {
      if (stdin === null) throw cmd + " needs a file name here.";
      r.files.push({ name: "", text: stdin });
    }
    names.forEach(function (a) {
      var n = node(st.fs, resolve(st.cwd, a));
      if (n === undefined) r.err.push(cmd + ": " + a + NOFILE);
      else if (isDir(n)) r.err.push(cmd + ": " + a + ": Is a directory");
      else r.files.push({ name: a, text: n });
    });
    return r;
  }
  function put(st, path, value) { node(st.fs, up(path))[base(path)] = value; }
  function transfer(cmd, st, args) {
    var o = flags(args), n = o.names, err = [];
    if (!n.length) return { out: "", err: [cmd + ": missing file operand"] };
    if (n.length < 2) return { out: "", err: [cmd + ": missing destination file operand after '" + n[0] + "'"] };
    var dst = n.pop(), dp = resolve(st.cwd, dst), dn = node(st.fs, dp);
    if (n.length > 1 && !isDir(dn)) return { out: "", err: [cmd + ": target '" + dst + "'" + (dn === undefined ? NOFILE : ": Not a directory")] };
    n.forEach(function (a) {
      var sp = resolve(st.cwd, a), sn = node(st.fs, sp), to = isDir(dn) ? dp + "/" + base(sp) : dp;
      if (sn === undefined) { err.push(cmd + ": cannot stat '" + a + "'" + NOFILE); return; }
      if (cmd === "cp" && isDir(sn) && !o.r && !o.R && !o.a) { err.push("cp: -r not specified; omitting directory '" + a + "'"); return; }
      if (!isDir(node(st.fs, up(to)))) { err.push(cmd + ": cannot " + (cmd === "cp" ? "create regular file '" + dst + "'" : "move '" + a + "' to '" + dst + "'") + NOFILE); return; }
      if (!mine(to) || (cmd === "mv" && !mine(sp))) { err.push(cmd + ": '" + dst + "': Permission denied"); return; }
      if (/\/$/.test(dst) && !isDir(dn) && !isDir(sn)) { err.push(cmd + ": cannot " + (cmd === "cp" ? "create regular file '" + dst + "'" : "move '" + a + "' to '" + dst + "'") + ": Not a directory"); return; }
      if (to === sp) { err.push(cmd + ": '" + a + "' and '" + dst + "' are the same file"); return; }
      if (to.indexOf(sp + "/") === 0) { err.push(cmd + ": cannot put a directory into itself"); return; }
      put(st, to, copy(sn));
      if (cmd === "mv") delete node(st.fs, up(sp))[base(sp)];
    });
    return { out: "", err: err };
  }
  var CMD = {
    pwd: function (st) { return st.cwd + "\n"; },
    whoami: function () { return "student\n"; },
    echo: function (st, a) { return a.join(" ") + "\n"; },
    clear: function (st) { st.clear = true; return ""; },
    help: function (st) { return "This practice terminal knows:\n  " + st.set.help + "\n  Also: clear, reset (start again)\n"; },
    cd: function (st, a) {
      if (a.length > 1) return { out: "", err: ["bash: cd: too many arguments"] };
      var to = a[0] === "-" ? st.old : resolve(st.cwd, a[0] || "~"), n = node(st.fs, to);
      if (n === undefined) return { out: "", err: ["bash: cd: " + a[0] + NOFILE] };
      if (!isDir(n)) return { out: "", err: ["bash: cd: " + a[0] + ": Not a directory"] };
      st.old = st.cwd; st.cwd = to;
      return a[0] === "-" ? to + "\n" : "";
    },
    ls: function (st, args, stdin, piped) {
      args = args.filter(function (x) { return !/^--color/.test(x); });
      var o = flags(args), err = [], loose = {}, blocks = [], n = o.names.length ? o.names : ["."];
      Object.keys(o).forEach(function (k) { if (k.length === 1 && "la1hSRrt".indexOf(k) < 0) throw "This practice terminal knows only these options of ls: -l -a -h -S -R -r"; });
      if (o.t) throw "All files here have the same date, so -t has nothing to sort. Try it in the lab.";
      function size(c) { return isDir(c) ? 4096 : c.length; }
      function show(c) { var s = size(c); return !o.h || s < 1024 ? String(s) : (Math.ceil(s / 102.4) / 10).toFixed(1) + "K"; }
      function links(c) { return isDir(c) ? 2 + Object.keys(c).filter(function (k) { return isDir(c[k]); }).length : 1; }
      function list(m, names, total) {
        if (o.S) names = names.slice().sort(function (x, y) { return size(m[y]) - size(m[x]) || (x < y ? -1 : 1); });
        if (o.r) names = names.slice().reverse();
        if (!o.l) return names.join(o["1"] || piped ? "\n" : "  ");
        var w = Math.max.apply(null, [0].concat(names.map(function (k) { return show(m[k]).length; })));
        var sum = names.reduce(function (z, k) { return z + Math.ceil(size(m[k]) / 4096) * 4; }, 0);
        var wl = Math.max.apply(null, [0].concat(names.map(function (k) { return String(links(m[k])).length; })));
        return (total ? ["total " + sum + (o.h && sum ? (sum < 10 ? ".0K" : "K") : "")] : []).concat(names.map(function (k) {
          var c = m[k];
          return (isDir(c) ? "drwxr-xr-x " : "-rw-r--r-- ") + String(links(c)).padStart(wl) + " student student " + show(c).padStart(w) + " Dec 29 09:00 " + k;
        })).join("\n");
      }
      function dir(label, d, parent, head) {
        var m = {}, k = Object.keys(d).sort().filter(function (x) { return o.a || x[0] !== "."; });
        k.forEach(function (x) { m[x] = d[x]; });
        if (o.a) { m["."] = d; m[".."] = parent; k = [".", ".."].concat(k); }
        var body = list(m, k, true);
        blocks.push((head ? label + ":" + (body ? "\n" : "") : "") + body);
        if (o.R) Object.keys(d).sort().forEach(function (x) { if (isDir(d[x]) && (o.a || x[0] !== ".")) dir(label + "/" + x, d[x], d, true); });
      }
      var dirs = [];
      n = n.slice().sort();
      n.forEach(function (a) {
        var p = resolve(st.cwd, a), c = node(st.fs, p);
        if (c === undefined) err.push("ls: cannot access '" + a + "'" + NOFILE);
        else if (isDir(c)) dirs.push([a, c, node(st.fs, up(p))]); else loose[a] = c;
      });
      if (Object.keys(loose).length) blocks.push(list(loose, Object.keys(loose), false));
      dirs.forEach(function (d) { dir(d[0], d[1], d[2], n.length > 1 || o.R); });
      var s = blocks.join("\n\n");
      return { out: s ? s + "\n" : "", err: err };
    },
    cat: function (st, a, i) {
      var r = read(st, "cat", flags(a).names, i);
      return { out: r.files.map(function (f) { return f.text; }).join(""), err: r.err };
    },
    head: function (st, a, i) { return ends("head", st, a, i); },
    tail: function (st, a, i) { return ends("tail", st, a, i); },
    wc: function (st, a, i) {
      var o = flags(a), r = read(st, "wc", o.names, i), sum = 0;
      var l = r.files.map(function (f) {
        var c = lines(f.text).length; sum += c;
        return (o.l ? c : c + " " + (f.text.match(/\S+/g) || []).length + " " + f.text.length) + (f.name ? " " + f.name : "");
      });
      if (l.length > 1 && o.l) { var w = String(r.files.reduce(function (z, f) { return z + f.text.length; }, 0)).length; l = l.map(function (x) { return x.replace(/^\d+/, function (d) { return d.padStart(w); }); }); l.push(String(sum).padStart(w) + " total"); }
      return { out: text(l), err: r.err };
    },
    grep: function (st, a, i) {
      var o = flags(a), pat = o.names.shift(), re;
      if (pat === undefined) return { out: "", err: ["Usage: grep PATTERN FILE"] };
      try { re = new RegExp(pat, o.i ? "i" : ""); } catch (e) { throw "This pattern is not valid."; }
      var r = read(st, "grep", o.names, i), many = o.names.length > 1 && !o.h, out = [];
      r.files.forEach(function (f) {
        var hit = [];
        lines(f.text).forEach(function (l, k) { if (re.test(l) !== !!o.v) hit.push((many ? f.name + ":" : "") + (o.n ? k + 1 + ":" : "") + l); });
        if (o.l) { if (hit.length) out.push(f.name); }
        else if (o.c) out.push((many ? f.name + ":" : "") + hit.length);
        else out = out.concat(hit);
      });
      return { out: text(out), err: r.err };
    },
    sort: function (st, a, i) {
      var o = flags(a, "tk"), r = read(st, "sort", o.names, i), all = [];
      var k = /^(\d+)(?:,(\d+))?([nr]*)$/.exec(o.k || ""), num = o.n || (k && /n/.test(k[3])), rev = o.r || (k && /r/.test(k[3]));
      if (o.k && !k) throw "Write the column like this: -k2,2n";
      r.files.forEach(function (f) { all = all.concat(lines(f.text)); });
      function key(l) {
        if (!k) return l;
        var p = o.t ? l.split(o.t) : l.trim().split(/\s+/);
        return p.slice(k[1] - 1, k[2] ? +k[2] : undefined).join(o.t || " ");
      }
      function cmp(x, y) { return x < y ? -1 : x > y ? 1 : 0; }
      all.sort(function (x, y) {
        var u = key(x), v = key(y), c = num ? (parseFloat(u) || 0) - (parseFloat(v) || 0) : cmp(u, v);
        return c ? c * (rev ? -1 : 1) : cmp(x, y) * (o.r ? -1 : 1);
      });
      return { out: text(all), err: r.err };
    },
    uniq: function (st, a, i) {
      var o = flags(a), r = read(st, "uniq", o.names, i), g = [];
      r.files.forEach(function (f) { lines(f.text).forEach(function (l) { var e = g[g.length - 1]; if (e && e[1] === l) e[0]++; else g.push([1, l]); }); });
      return { out: text(g.map(function (e) { return o.c ? String(e[0]).padStart(7) + " " + e[1] : e[1]; })), err: r.err };
    },
    cut: function (st, a, i) {
      var o = flags(a, "df"), r = read(st, "cut", o.names, i), out = [];
      if (!/^\d+(,\d+)*$/.test(o.f || "")) throw "Tell cut which column you want, for example: cut -d, -f1";
      var d = o.d || "\t", f = o.f.split(",").map(Number).sort(function (x, y) { return x - y; });
      r.files.forEach(function (x) { lines(x.text).forEach(function (l) {
        var p = l.split(d); out.push(p.length < 2 ? l : f.filter(function (n) { return n <= p.length; }).map(function (n) { return p[n - 1]; }).join(d));
      }); });
      return { out: text(out), err: r.err };
    },
    cp: function (st, a) { return transfer("cp", st, a); },
    mv: function (st, a) { return transfer("mv", st, a); },
    mkdir: function (st, a) {
      var o = flags(a), err = [];
      if (!o.names.length) err.push("mkdir: missing operand");
      o.names.forEach(function (n) {
        var p = resolve(st.cwd, n);
        if (!mine(p)) { err.push("mkdir: cannot create directory ‘" + n + "’: Permission denied"); return; }
        if (o.p) {
          var c = "";
          for (var s = parts(p), i = 0; i < s.length; i++) {
            c += "/" + s[i];
            var q = node(st.fs, c);
            if (q === undefined) put(st, c, {}); else if (!isDir(q)) { err.push("mkdir: cannot create directory ‘" + n + "’: Not a directory"); return; }
          }
        } else if (node(st.fs, p) !== undefined) err.push("mkdir: cannot create directory ‘" + n + "’: File exists");
        else if (!isDir(node(st.fs, up(p)))) err.push("mkdir: cannot create directory ‘" + n + "’" + NOFILE);
        else put(st, p, {});
      });
      return { out: "", err: err };
    },
    touch: function (st, a) {
      var err = [];
      flags(a).names.forEach(function (n) {
        var p = resolve(st.cwd, n);
        if (!isDir(node(st.fs, up(p)))) err.push("touch: cannot touch '" + n + "'" + NOFILE);
        else if (!mine(p)) err.push("touch: cannot touch '" + n + "': Permission denied");
        else if (node(st.fs, p) === undefined) put(st, p, "");
      });
      return { out: "", err: err };
    },
    rm: function (st, a) {
      var o = flags(a), err = [];
      if (!o.names.length) err.push("rm: missing operand");
      o.names.forEach(function (n) {
        var p = resolve(st.cwd, n), t = node(st.fs, p);
        if (t === undefined) { if (!o.f) err.push("rm: cannot remove '" + n + "'" + NOFILE); }
        else if (isDir(t) && !o.r && !o.R) err.push("rm: cannot remove '" + n + "': Is a directory");
        else if (!mine(p)) err.push("rm: cannot remove '" + n + "': Permission denied");
        else if (st.cwd === p || st.cwd.indexOf(p + "/") === 0) err.push("You are inside this directory. Leave it first with: cd ..");
        else delete node(st.fs, up(p))[base(p)];
      });
      return { out: "", err: err };
    },
    rmdir: function (st, a) {
      var err = [];
      flags(a).names.forEach(function (n) {
        var p = resolve(st.cwd, n), t = node(st.fs, p);
        if (t === undefined) err.push("rmdir: failed to remove '" + n + "'" + NOFILE);
        else if (!isDir(t)) err.push("rmdir: failed to remove '" + n + "': Not a directory");
        else if (Object.keys(t).length) err.push("rmdir: failed to remove '" + n + "': Directory not empty");
        else if (!mine(p) || st.cwd === p) err.push("rmdir: failed to remove '" + n + "': Permission denied");
        else delete node(st.fs, up(p))[base(p)];
      });
      return { out: "", err: err };
    }
  };
  /* ---------- a small imitation of vi ---------- */
  CMD.vi = CMD.vim = function (st, a) {
    var names = flags(a).names;
    if (names.length !== 1) throw "Give vi one file name, for example: vi notes.txt";
    var p = resolve(st.cwd, names[0]), n = node(st.fs, p);
    if (isDir(n)) throw '"' + names[0] + '" is a directory';
    if (n === undefined && !isDir(node(st.fs, up(p)))) throw "The directory " + up(p) + " does not exist.";
    st.vi = { name: names[0], path: p, l: n ? lines(n) : [""], x: 0, y: 0, mode: "n", cmd: "", key: "", undo: [], clip: "", dirty: false,
      msg: '"' + names[0] + '"' + (n === undefined ? " [New]" : " " + lines(n).length + "L, " + n.length + "B") };
    if (!st.vi.l.length) st.vi.l = [""];
    return "";
  };
  function viKey(st, k) {
    var v = st.vi, L = v.l, ev = "";
    function clip() {
      v.y = Math.max(0, Math.min(v.l.length - 1, v.y));
      v.x = Math.max(0, Math.min(v.l[v.y].length - (v.mode === "i" ? 0 : 1), v.x));
    }
    function keep() { v.undo.push({ l: v.l.slice(), x: v.x, y: v.y }); v.dirty = true; }
    function insert() { v.mode = "i"; v.msg = ""; }
    function find() {
      if (!v.find) return;
      for (var i = 1; i <= L.length; i++) {
        var y = (v.y + i) % L.length, x = L[y].indexOf(v.find);
        if (x >= 0) { v.y = y; v.x = x; return; }
      }
      v.msg = "E486: Pattern not found: " + v.find;
    }
    if (v.mode === "i") {
      if (k === "Escape") { v.mode = "n"; v.x--; ev = "esc"; }
      else if (k === "Enter") { L.splice(v.y + 1, 0, L[v.y].slice(v.x)); L[v.y] = L[v.y].slice(0, v.x); v.y++; v.x = 0; }
      else if (k === "Backspace") {
        if (v.x) { L[v.y] = L[v.y].slice(0, v.x - 1) + L[v.y].slice(v.x); v.x--; }
        else if (v.y) { v.x = L[v.y - 1].length; L[v.y - 1] += L[v.y]; L.splice(v.y, 1); v.y--; }
      }
      else if (k === "Tab") { L[v.y] = L[v.y].slice(0, v.x) + "    " + L[v.y].slice(v.x); v.x += 4; }
      else if (k.length === 1) { L[v.y] = L[v.y].slice(0, v.x) + k + L[v.y].slice(v.x); v.x++; }
    } else if (v.mode === "c") {
      if (k === "Escape" || (k === "Backspace" && v.cmd.length === 1)) { v.mode = "n"; v.cmd = ""; }
      else if (k === "Backspace") v.cmd = v.cmd.slice(0, -1);
      else if (k.length === 1) v.cmd += k;
      else if (k === "Enter") {
        var c = v.cmd; v.mode = "n"; v.cmd = ""; v.msg = "";
        if (c[0] === "/") { v.find = c.slice(1) || v.find; find(); }
        else if (/^:\d+$/.test(c)) { v.y = c.slice(1) - 1; v.x = 0; }
        else if (/^:(w|wq|x)!?$/.test(c)) {
          if (!mine(v.path)) v.msg = "E212: Can't open file for writing";
          else {
            var s = v.l.join("\n") + "\n";
            if (v.l.length === 1 && v.l[0] === "") s = "";
            put(st, v.path, s); v.dirty = false; ev = "saved";
            v.msg = '"' + v.name + '" ' + lines(s).length + "L, " + s.length + "B written";
            if (c[1] !== "w" || c[2] === "q") { ev = "wq"; st.vi = null; }
          }
        }
        else if (c === ":q" && v.dirty) v.msg = "E37: No write since last change (add ! to override)";
        else if (/^:q!?$/.test(c)) { ev = v.dirty ? "forced" : "quit"; st.vi = null; }
        else if (c === ":set paste" || c === ":set nu" || c === ":set number") v.msg = "This practice vi ignores " + c;
        else if (c !== ":") v.msg = "E492: Not an editor command: " + c.slice(1);
      }
    } else {
      var two = v.key + k; v.key = ""; if (k !== "Escape") v.msg = "";
      if (two === "dd") { keep(); v.clip = L.splice(v.y, 1)[0]; if (!L.length) L.push(""); ev = "dd"; }
      else if (two === "dG") { keep(); v.clip = L.splice(v.y).join("\n"); if (!L.length) L.push(""); }
      else if (two === "yy") v.clip = L[v.y];
      else if (two === "gg") { v.y = 0; v.x = 0; }
      else if (/^[dyg]$/.test(k)) v.key = k;
      else if (k === "i") { keep(); insert(); ev = "insert"; }
      else if (k === "a") { keep(); insert(); v.x++; ev = "insert"; }
      else if (k === "A") { keep(); insert(); v.x = L[v.y].length; ev = "insert"; }
      else if (k === "I") { keep(); insert(); v.x = 0; ev = "insert"; }
      else if (k === "o" || k === "O") { keep(); if (k === "o") v.y++; L.splice(v.y, 0, ""); v.x = 0; insert(); ev = "insert"; }
      else if (k === "x") { if (L[v.y]) { keep(); L[v.y] = L[v.y].slice(0, v.x) + L[v.y].slice(v.x + 1); } }
      else if (k === "p") { if (v.clip) { keep(); Array.prototype.splice.apply(L, [v.y + 1, 0].concat(v.clip.split("\n"))); v.y++; v.x = 0; } }
      else if (k === "u") { var b = v.undo.pop(); if (b) { v.l = b.l; v.x = b.x; v.y = b.y; } else v.msg = "Already at oldest change"; }
      else if (k === "h" || k === "ArrowLeft" || k === "Backspace") v.x--;
      else if (k === "l" || k === "ArrowRight" || k === " ") v.x++;
      else if (k === "j" || k === "ArrowDown") v.y++;
      else if (k === "k" || k === "ArrowUp") v.y--;
      else if (k === "Enter") { v.y++; v.x = 0; }
      else if (k === "0" || k === "Home") v.x = 0;
      else if (k === "$" || k === "End") v.x = 1e9;
      else if (k === "G") { v.y = 1e9; v.x = 0; }
      else if (k === "n") find();
      else if (k === ":" || k === "/") { v.mode = "c"; v.cmd = k; }
      else if (k.length === 1 && k !== "\u001b") v.msg = "You are in normal mode. Press i to type text.";
    }
    if (v.mode === "i" && /^Arrow/.test(k)) { v.x += k === "ArrowRight" ? 1 : k === "ArrowLeft" ? -1 : 0; v.y += k === "ArrowDown" ? 1 : k === "ArrowUp" ? -1 : 0; }
    clip();
    return ev;
  }

  /* ---------- a very small imitation of PBS ---------- */
  var GOOD = "#!/bin/bash\n#PBS -N lattice\n#PBS -l select=1:ncpus=1:mem=1gb\n#PBS -l walltime=00:05:00\n#PBS -j oe\n\ncd \"$PBS_O_WORKDIR\"\n" +
    "echo \"Job started\"\nbash find_best.sh results > best.txt\necho \"Job finished\"\n";
  var JOBFILES = {
    "find_best.sh": "#!/bin/bash\n# Print the lattice parameter with the lowest energy\nawk '/Lattice parameter/ {a = $3} /Total energy/ {print a, $4}' $(grep -l \"Status: CONVERGED\" \"$1\"/*.log) | sort -k2,2n | head -n 1\n",
    "job.sh": GOOD,
    "broken.sh": GOOD.replace("lattice", "broken").replace('cd "$PBS_O_WORKDIR"\n', ""),
    "long.sh": "#!/bin/bash\n#PBS -N long\n#PBS -l select=1:ncpus=4:mem=8gb\n#PBS -l walltime=10:00:00\n#PBS -j oe\n\ncd \"$PBS_O_WORKDIR\"\nsleep 36000\n"
  };
  function tick(st) {
    if (!st.jobs) return;
    var now = Date.now();
    st.jobs = st.jobs.filter(function (j) {
      j.state = now - j.t < 4000 ? "Q" : "R";
      if (now - j.t < j.end) return true;
      var d = node(st.fs, j.dir), ok = /cd "\$PBS_O_WORKDIR"/.test(j.text);
      if (isDir(d)) {
        if (/find_best/.test(j.text)) {
          d[j.name + ".o" + j.id] = "Job started\n" + (ok ? "" : "bash: find_best.sh: No such file or directory\n") + "Job finished\n";
          if (ok) d["best.txt"] = "5.45 -43.36971\n";
        } else d[j.name + ".o" + j.id] = "";
      }
      return false;
    });
  }
  CMD.qsub = function (st, a) {
    if (!st.jobs) throw "qsub works only in Lecture 9.";
    var f = a[a.length - 1], t = f && node(st.fs, resolve(st.cwd, f));
    if (typeof t !== "string") return { out: "", err: ["qsub: script file " + (f || "") + NOFILE] };
    if (!/find_best|sleep/.test(t)) throw "This practice cluster runs only job.sh, broken.sh and long.sh.";
    var id = st.next++;
    st.jobs.push({ id: id, name: (/#PBS -N (\S+)/.exec(t) || [0, base(f)])[1], text: t, dir: st.cwd, t: Date.now(), end: /sleep/.test(t) ? 1e12 : 10000, state: "Q" });
    return id + ".server\n";
  };
  CMD.qstat = function (st) {
    if (!st.jobs) throw "qstat works only in Lecture 9.";
    if (!st.jobs.length) return "";
    return "Job ID       Name      User      S\n-----------  --------  --------  -\n" + st.jobs.map(function (j) {
      return (j.id + ".server").padEnd(13) + j.name.padEnd(10) + "student   " + j.state + "\n";
    }).join("");
  };
  CMD.qdel = function (st, a) {
    if (!st.jobs) throw "qdel works only in Lecture 9.";
    if (!a.length) return { out: "", err: ["Give qdel the number of a job. qstat shows it."] };
    var id = parseInt(a[0], 10), n = st.jobs.length;
    st.jobs = st.jobs.filter(function (j) { return j.id !== id; });
    if (st.jobs.length === n) return { out: "", err: ["qdel: Unknown Job Id " + a[0]] };
    st.deleted = true;
    return "";
  };
  function ends(cmd, st, args, stdin) {
    args = args.map(function (x) { return /^-\d+$/.test(x) ? "-n" + x.slice(1) : x; });
    var o = flags(args, "n"), v = o.n === undefined ? "10" : o.n;
    if (!/^\+?\d+$/.test(v)) throw cmd + " -n needs a number, for example: " + cmd + " -n 3";
    var r = read(st, cmd, o.names, stdin), n = +v;
    var out = r.files.map(function (f) {
      var l = lines(f.text);
      l = cmd === "head" ? l.slice(0, n) : v[0] === "+" ? l.slice(Math.max(0, n - 1)) : n ? l.slice(-n) : [];
      return (o.names.length > 1 ? "==> " + f.name + " <==\n" : "") + text(l);
    });
    return { out: out.join(o.names.length > 1 ? "\n" : ""), err: r.err };
  }
  function run(st, line) {
    var res = { out: "", err: [] };
    tick(st);
    try {
      var stages = [[]], target = null, mode = "", tk = tokenize(line);
      for (var i = 0; i < tk.length; i++) {
        if (tk[i].op === "|") stages.push([]);
        else if (tk[i].op) { mode = tk[i].op; target = tk[++i]; if (!target || target.op) throw "Write a file name after " + mode; }
        else stages[stages.length - 1].push(tk[i]);
      }
      if (!tk.length) return res;
      if (stages.some(function (s) { return !s.length; })) throw "A command is missing next to | or >";
      if (target) {
        var p = resolve(st.cwd, target.v), old = node(st.fs, p);
        if (!isDir(node(st.fs, up(p)))) throw "bash: " + target.v + NOFILE;
        if (isDir(old)) throw "bash: " + target.v + ": Is a directory";
        if (!mine(p)) throw "bash: " + target.v + ": Permission denied";
        if (mode === ">" || old === undefined) put(st, p, "");
      }
      var data = null;
      stages.forEach(function (s, k) {
        var w = [];
        s.forEach(function (t) { w = w.concat(expand(st, t)); });
        var name = w.shift(), piped = k < stages.length - 1 || !!target;
        if (!has(CMD, name)) {
          res.err.push(/^(awk|sed|file|man|history|date|hostname|sleep|less|nano|find|tar|du|df|chmod|sudo|python|python3|for)$/.test(name)
            ? name + " is a real command, but not part of this small practice terminal. Try it in the lab."
            : "bash: " + name + ": command not found");
          data = ""; return;
        }
        var r = CMD[name](st, w, data, piped);
        if (typeof r === "string") r = { out: r, err: [] };
        data = r.out; res.err = res.err.concat(r.err);
      });
      if (target) put(st, p, node(st.fs, p) + data); else res.out = data;
    } catch (e) {
      if (typeof e !== "string") throw e;
      res.err.push(e);
    }
    return res;
  }

  /* ---------- tasks. x: line, before, cwd, out, get(path below linux-lab) ---------- */
  function logs(d) { return isDir(d) ? Object.keys(d).filter(function (k) { return /\.log$/.test(k); }).length : -1; }
  var SETS = {
    first: { start: HOME, help: "whoami  echo  ls (options -l -a -h -S)  pwd  cd  cat", tasks: [
      ["Ask who you are: <code>whoami</code>", function (x) { return x.line === "whoami"; }],
      ["Let the computer say something: <code>echo Hello</code>", function (x) { return /^echo\s+\S/.test(x.line); }],
      ["List what is here: <code>ls</code>", function (x) { return /^ls$/.test(x.line); }],
      ["Add an argument: list what is in <code>linux-lab</code>.", function (x) { return /^ls\b/.test(x.line) && /README\.txt/.test(x.out); }],
      ["Add an option too: show the same list with details.", function (x) { return /^ls\b/.test(x.line) && /^total /.test(x.out) && /README\.txt/.test(x.out); }],
      ["Make a mistake: type <code>LS</code> in capital letters and read the answer.", function (x) { return /^LS\b/.test(x.line); }],
      ["Press the up arrow until an earlier command appears, and run it again.", function (x) { return x.again; }]
    ] },
    move: { start: HOME, help: "pwd  ls (options -l -a -h -S -R)  cd  cat  whoami  echo", tasks: [
      ["Print where you are.", function (x) { return x.line === "pwd"; }],
      ["List what is in this directory.", function (x) { return /^ls\b/.test(x.line) && /linux-lab/.test(x.out); }],
      ["Go into <code>linux-lab</code> and list its contents.", function (x) { return x.cwd === LAB && /^ls\b/.test(x.line) && /results/.test(x.out); }],
      ["Read the file <code>README.txt</code>.", function (x) { return /^cat\b/.test(x.line) && /Practice files/.test(x.out); }],
      ["A hidden file is here too. Find its name.", function (x) { return /^ls\b/.test(x.line) && /\.hidden_note/.test(x.out); }],
      ["Go into <code>results</code>.", function (x) { return x.cwd === LAB + "/results"; }],
      ["Which file is the largest? List with details, sorted by size.", function (x) { return /^ls\b.*-\w*S/.test(x.line) && /^total \S+\n\S+ .* si_5\.60\.log\n/.test(x.out); }],
      ["From there, go to <code>data</code> with one command. Use <code>..</code>", function (x) { return x.before === LAB + "/results" && x.cwd === LAB + "/data" && /\.\./.test(x.line); }],
      ["Go back home.", function (x) { return x.cwd === HOME && x.before !== HOME; }]
    ] },
    files: { start: LAB, help: "ls  cd  pwd  cat  head  tail  mkdir  rmdir  touch  echo (with > and >>)  cp  mv  rm  vi", tasks: [
      ["Show the last 2 lines of <code>results/si_5.40.log</code>.", function (x) { return /^tail\b/.test(x.line) && /^Total energy = -43\.35900 eV\nStatus: CONVERGED\n$/.test(x.out); }],
      ["Make <code>project/input</code> with one command. <code>project</code> does not exist yet.", function (x) { return isDir(x.get("project/input")); }],
      ["Copy <code>structures/Si.xyz</code> into <code>project/input</code>.", function (x) { return !!x.get("project/input/Si.xyz") && !!x.get("structures/Si.xyz"); }],
      ["Rename the copy to <code>silicon.xyz</code>. It stays in <code>project/input</code>.", function (x) { return !!x.get("project/input/silicon.xyz") && x.get("project/input/Si.xyz") === undefined; }],
      ["Use <code>echo</code> to write a line into a new file, <code>project/notes.txt</code>.", function (x) { return lines(x.get("project/notes.txt") || "").length >= 1; }],
      ["Add a second line to it without losing the first.", function (x) { return lines(x.get("project/notes.txt") || "").length >= 2; }],
      ["Copy all <code>.log</code> files from <code>results</code> into <code>project</code> with one command.", function (x) { return logs(x.get("project")) === 7 && logs(x.get("results")) === 7; }],
      ["Use <code>ls</code> to check which files in <code>project</code> match <code>si_5.5*.log</code>.", function (x) { return /^ls\b.*\*/.test(x.line) && /si_5\.50\.log\s+\S*si_5\.55\.log\n$/.test(x.out) && !/5\.4/.test(x.out); }],
      ["Now delete exactly those files.", function (x) { return logs(x.get("project")) === 5 && x.get("project/si_5.50.log") === undefined && x.get("project/si_5.55.log") === undefined; }],
      ["Delete the whole <code>project</code> directory.", function (x) { return x.get("project") === undefined && !!x.get("results"); }]
    ] },
    vi: { start: LAB, help: "vi  cat  ls  cd  pwd  rm", tasks: [
      ["Open a new file: <code>vi notes.txt</code>", function (x) { return x.ev === "open" && /notes\.txt$/.test(x.vi.path); }],
      ["Press <code>i</code>. Look at the bottom: <code>-- INSERT --</code>. Now type your name.", function (x) { return x.vi && x.vi.mode === "i" && x.vi.l.join("").length > 1; }],
      ["Press <code>Esc</code> to go back to normal mode.", function (x) { return x.ev === "esc"; }],
      ["Save and leave: type <code>:wq</code> and press Enter.", function (x) { return x.ev === "wq" && !!x.get("notes.txt"); }],
      ["Read your file with <code>cat</code>.", function (x) { return /^cat\b.*notes\.txt/.test(x.line) && !!x.out; }],
      ["Open it again. Press <code>o</code> to start a new line, type something, then save and leave.", function (x) { return x.ev === "wq" && lines(x.get("notes.txt") || "").length > 1; }],
      ["Open it once more. Delete a line with <code>dd</code>, then leave <b>without</b> saving: <code>:q!</code>", function (x) { return x.ev === "forced" && lines(x.get("notes.txt") || "").length > 1; }],
      ["Check with <code>cat</code> that nothing was lost.", function (x) { return /^cat\b.*notes\.txt/.test(x.line) && lines(x.out).length > 1; }]
    ] },
    text: { start: LAB, help: "grep  sort  uniq  cut  head  tail  wc  cat  ls  cd  and  |  >  >>", tasks: [
      ["Find the lines with <code>wurtzite</code> in <code>data/materials.csv</code>.", function (x) { return /^grep\b/.test(x.line) && lines(x.out).length === 4 && /GaN/.test(x.out) && /CdS/.test(x.out); }],
      ["Count how many materials are <code>zincblende</code>.", function (x) { return /zincblende/.test(x.line) && x.out.trim() === "4"; }],
      ["Show the <code>Status</code> line of every log file in <code>results</code>.", function (x) { return lines(x.out).length === 7 && lines(x.out).every(function (l) { return /Status/.test(l); }); }],
      ["Print only the name of the file that did <code>NOT</code> converge.", function (x) { return /^(results\/)?si_5\.60\.log\n$/.test(x.out) && /^grep\b/.test(x.line); }],
      ["Sort the table by band gap (column 2, as numbers).", function (x) { return /^sort\b/.test(x.line) && /\nMgO,.*\nNaCl,.*\n$/.test(x.out); }],
      ["Use a pipe to print only the wurtzite material with the smallest band gap.", function (x) { return /\|/.test(x.line) && x.out === "CdS,2.42,4.82,wurtzite\n"; }],
      ["Run it again, but save the result in <code>answer.txt</code>.", function (x) { return x.get("answer.txt") === "CdS,2.42,4.82,wurtzite\n"; }]
    ] },
    jobs: { start: LAB, jobs: true, help: "qsub  qstat  qdel  ls  cat  head  tail  cd  pwd", tasks: [
      ["Read the job script: <code>cat job.sh</code>. Find the line with <code>cd</code>.", function (x) { return /^cat\b.*job\.sh/.test(x.line); }],
      ["Submit it: <code>qsub job.sh</code>", function (x) { return /^qsub\b.*job\.sh/.test(x.line) && /^\d/.test(x.out); }],
      ["Look at it with <code>qstat</code> until the letter is <code>R</code>.", function (x) { return /^qstat\b/.test(x.line) && / R\n/.test(x.out); }],
      ["Wait until it is gone from <code>qstat</code>. Then read the result in <code>best.txt</code>.", function (x) { return /5\.45 /.test(x.out) && /best/.test(x.line); }],
      ["Now submit <code>broken.sh</code>, which has a mistake. When it is done, read its <code>.o</code> file.", function (x) { return /broken\.o/.test(x.line) && /No such file/.test(x.out); }],
      ["What is missing in <code>broken.sh</code>? Read it and compare it with <code>job.sh</code>.", function (x) { return /^cat\b.*broken\.sh/.test(x.line); }],
      ["Submit <code>long.sh</code>. It would run for ten hours. Delete it with <code>qdel</code> and its number.", function (x) { return x.deleted; }]
    ] }
  };

  /* ---------- screen ---------- */
  function complete(st, value) {
    var m = value.match(/^(.*[\s|>])?([^\s|>]*)$/), word = m[2];
    if (!m[1]) return value;
    var cut = word.lastIndexOf("/") + 1, dir = word.slice(0, cut), start = word.slice(cut);
    var n = node(st.fs, resolve(st.cwd, dir || "."));
    if (!isDir(n)) return value;
    var hits = Object.keys(n).filter(function (k) { return k.indexOf(start) === 0 && (start || k[0] !== "."); });
    if (!hits.length) return value;
    var common = hits.reduce(function (x, y) { while (y.indexOf(x) !== 0) x = x.slice(0, -1); return x; });
    return m[1] + dir + common + (hits.length === 1 ? (isDir(n[common]) ? "/" : " ") : "");
  }
  function build(root) {
    if (root.dataset.ready) return;
    root.dataset.ready = "1";
    var set = SETS[root.dataset.set || "move"], st, hist = [], pos = 0, done = 0;
    root.innerHTML = '<ol class="pt-tasks"></ol><div class="pt-screen"><div class="pt-out" aria-live="polite"></div>' +
      '<label class="pt-line"><span class="pt-prompt"></span><input type="text" aria-label="Type a command" ' +
      'autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></label></div>' +
      '<div class="pt-vi" tabindex="0" role="application" aria-label="Practice vi editor" hidden></div>';
    var ol = root.querySelector("ol"), out = root.querySelector(".pt-out"), inp = root.querySelector("input"),
        pr = root.querySelector(".pt-prompt"), scr = root.querySelector(".pt-screen");
    set.tasks.forEach(function (t) { var li = document.createElement("li"); li.innerHTML = t[0]; ol.appendChild(li); });
    function fresh() { st = { fs: copy(FILES), cwd: set.start, old: set.start, set: set }; done = 0; if (set.jobs) { var l = node(st.fs, LAB); Object.keys(JOBFILES).forEach(function (k) { l[k] = JOBFILES[k]; }); st.jobs = []; st.next = 1234; } }
    function prompt() { return "student@" + (set.jobs ? "server:" : "laptop:") + short(st.cwd) + "$ "; }
    function print(s, cls) { var e = document.createElement("div"); e.textContent = s; if (cls) e.className = cls; out.appendChild(e); }
    var ed = root.querySelector(".pt-vi");
    function check(x) {
      x.get = function (p) { return node(st.fs, LAB + "/" + p); };
      if (done < set.tasks.length && set.tasks[done][1](x)) {
        done++; mark();
        if (done === set.tasks.length) print("All tasks done. Well done!", "pt-ok");
      }
    }
    function draw() {
      var v = st.vi, rows = 11, top;
      if (!v) { ed.hidden = true; scr.hidden = false; pr.textContent = prompt(); scr.scrollTop = scr.scrollHeight; inp.focus({ preventScroll: true }); return; }
      top = v.top = Math.max(Math.min(v.top || 0, v.y), v.y - rows + 1);
      ed.textContent = "";
      for (var i = top; i < top + rows; i++) {
        var d = document.createElement("div"), s = v.l[i];
        if (s === undefined) { d.textContent = "~"; d.className = "pt-tilde"; }
        else if (i === v.y && v.mode !== "c") {
          var c = document.createElement("span"); c.className = v.mode === "i" ? "pt-bar" : "pt-block"; c.textContent = s[v.x] || " ";
          d.append(s.slice(0, v.x), c, s.slice(v.x + 1));
        } else d.textContent = s || " ";
        ed.appendChild(d);
      }
      var b = document.createElement("div"); b.className = "pt-status";
      b.textContent = v.mode === "c" ? v.cmd + "_" : v.mode === "i" ? "-- INSERT --" : v.msg || " ";
      ed.appendChild(b);
    }
    ed.addEventListener("keydown", function (e) {
      if (!st.vi || e.ctrlKey || e.metaKey || e.altKey) { if (e.ctrlKey && e.key === "[") e.preventDefault(); else { e.stopPropagation(); return; } }
      e.stopPropagation(); e.preventDefault();
      if (e.isComposing || e.key === "Process" || /[\u3131-\uD7A3]/.test(e.key)) { st.vi.msg = "Switch your keyboard to English."; draw(); return; }
      var ev = viKey(st, e.ctrlKey ? "Escape" : e.key);
      draw(); check({ line: "", out: "", ev: ev, vi: st.vi, cwd: st.cwd, before: st.cwd });
    });
    ed.addEventListener("paste", function (e) {
      if (!st.vi) return;
      e.preventDefault();
      if (st.vi.mode !== "i") st.vi.msg = "Press i first, then paste.";
      else (e.clipboardData.getData("text") || "").replace(/\r/g, "").split("").forEach(function (c) { viKey(st, c === "\n" ? "Enter" : c === "\t" ? "Tab" : c); });
      draw(); check({ line: "", out: "", ev: "", vi: st.vi, cwd: st.cwd, before: st.cwd });
    });
    function mark() { for (var i = 0; i < ol.children.length; i++) ol.children[i].className = i < done ? "pt-done" : i === done ? "pt-now" : ""; }
    function hello() { print("Type a command and press Enter. Type help to see what works here.", "pt-hint"); }
    fresh(); pr.textContent = prompt(); mark(); hello();
    scr.addEventListener("click", function () { if (!String(window.getSelection())) inp.focus({ preventScroll: true }); });
    inp.addEventListener("keydown", function (ev) {
      ev.stopPropagation();
      if (ev.isComposing) return;
      if (ev.key === "Enter") {
        ev.preventDefault();
        var line = inp.value.trim(), before = st.cwd;
        inp.value = "";
        if (line === "reset") { out.textContent = ""; fresh(); hello(); }
        else {
          print(prompt() + line);
          var r = run(st, line);
          if (st.clear) { out.textContent = ""; st.clear = false; }
          if (r.err.length) print(r.err.join("\n"), "pt-err");
          if (r.out) print(r.out.replace(/\n$/, ""), "pt-ans");
          if (line) check({ line: line, deleted: st.deleted, again: hist.indexOf(line) >= 0 && hist.length > 0, before: before, cwd: st.cwd, out: r.out, vi: st.vi, ev: st.vi ? "open" : "" });
          if (st.vi) { scr.hidden = true; ed.hidden = false; draw(); ed.focus({ preventScroll: true }); }
        }
        if (line) hist.push(line);
        pos = hist.length; mark(); pr.textContent = prompt(); scr.scrollTop = scr.scrollHeight;
      } else if (ev.key === "ArrowUp" || ev.key === "ArrowDown") {
        ev.preventDefault();
        pos = Math.max(0, Math.min(hist.length, pos + (ev.key === "ArrowUp" ? -1 : 1)));
        inp.value = hist[pos] || "";
      } else if (ev.key === "Tab" && !ev.shiftKey && inp.value) {
        ev.preventDefault(); inp.value = complete(st, inp.value);
      }
    });
  }

  /* ---------- permission calculator ---------- */
  function calc(root) {
    if (root.dataset.ready) return;
    root.dataset.ready = "1";
    var who = ["Owner", "Group", "Others"], what = [["r", "read", 4], ["w", "write", 2], ["x", "execute", 1]], on = [6, 4, 4];
    var h = '<table><thead><tr><th></th>' + what.map(function (w) { return "<th>" + w[1] + " (" + w[2] + ")</th>"; }).join("") + "</tr></thead><tbody>";
    who.forEach(function (n, i) {
      h += "<tr><th>" + n + "</th>" + what.map(function (w) {
        return '<td><input type="checkbox" data-i="' + i + '" data-v="' + w[2] + '" aria-label="' + n + " " + w[1] + '"' + (on[i] & w[2] ? " checked" : "") + "></td>";
      }).join("") + "</tr>";
    });
    root.innerHTML = h + '</tbody></table><p class="pc-out" aria-live="polite"></p>';
    function show() {
      var s = [0, 0, 0];
      root.querySelectorAll("input").forEach(function (c) { if (c.checked) s[c.dataset.i] += +c.dataset.v; });
      var l = s.map(function (v) { return what.map(function (w) { return v & w[2] ? w[0] : "-"; }).join(""); }).join("");
      root.querySelector(".pc-out").innerHTML = "<code>-" + l + "</code><br><code>chmod " + s.join("") + " file</code><br><code>chmod " + s.map(function (v, i) { return "ugo"[i] + "=" + what.map(function (w) { return v & w[2] ? w[0] : ""; }).join(""); }).join(",") + " file</code>";
    }
    root.addEventListener("change", show); show();
  }
  function init() {
    document.querySelectorAll(".practice-terminal").forEach(build);
    document.querySelectorAll(".permission-calculator").forEach(calc);
  }
  if (typeof document === "undefined") { module.exports = { run: run, FILES: FILES, HOME: HOME, copy: copy, SETS: SETS }; return; }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
