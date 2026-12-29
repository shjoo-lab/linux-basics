/* Small practice terminal for the lecture notes. It imitates a few commands on a
   copy of the practice files; nothing runs on a real computer. */
(function () {
  "use strict";
  var FS = {"home": {"student": {"linux-lab": {".hidden_note": "You found the hidden file. Names that start with a dot are hidden by default.\n", "README.txt": "Practice files for the Linux Basics course\n\nstructures/  small crystal structures in XYZ format\nresults/     output of a lattice-parameter scan for silicon\ndata/        a table of semiconductors and insulators\n\nThe files in results/ are synthetic. They imitate the output of a\nsimulation code so that you can practise on them. Do not use the\nenergies for research. The values in data/ are approximate.\n", "data": {"materials.csv": "formula,band_gap_eV,density_g_cm3,structure\nSi,1.12,2.33,diamond\nGe,0.66,5.32,diamond\nC,5.47,3.52,diamond\nGaAs,1.42,5.32,zincblende\nInP,1.34,4.81,zincblende\nCdTe,1.50,5.85,zincblende\nSiC,2.36,3.21,zincblende\nGaN,3.40,6.15,wurtzite\nAlN,6.20,3.26,wurtzite\nZnO,3.30,5.61,wurtzite\nCdS,2.42,4.82,wurtzite\nMgO,7.80,3.58,rocksalt\nNaCl,8.50,2.16,rocksalt\nTiO2,3.00,4.23,rutile\nSrTiO3,3.25,5.12,perovskite\n"}, "results": {"si_5.30.log": "Synthetic SCF output for teaching\nSystem: Si  Atoms: 8\nLattice parameter: 5.30 Angstrom\n\nSCF cycle  1  E = -42.95490 eV  dE = 3.30e-01\nSCF cycle  2  E = -43.22769 eV  dE = 5.74e-02\nSCF cycle  3  E = -43.27510 eV  dE = 9.97e-03\nSCF cycle  4  E = -43.28334 eV  dE = 1.73e-03\nSCF cycle  5  E = -43.28477 eV  dE = 3.01e-04\nSCF cycle  6  E = -43.28502 eV  dE = 5.23e-05\nSCF cycle  7  E = -43.28506 eV  dE = 9.09e-06\n\nTotal energy = -43.28507 eV\nStatus: CONVERGED\n", "si_5.35.log": "Synthetic SCF output for teaching\nSystem: Si  Atoms: 8\nLattice parameter: 5.35 Angstrom\n\nSCF cycle  1  E = -43.00127 eV  dE = 3.30e-01\nSCF cycle  2  E = -43.27406 eV  dE = 5.74e-02\nSCF cycle  3  E = -43.32147 eV  dE = 9.97e-03\nSCF cycle  4  E = -43.32970 eV  dE = 1.73e-03\nSCF cycle  5  E = -43.33114 eV  dE = 3.01e-04\nSCF cycle  6  E = -43.33138 eV  dE = 5.23e-05\nSCF cycle  7  E = -43.33143 eV  dE = 9.09e-06\n\nTotal energy = -43.33144 eV\nStatus: CONVERGED\n", "si_5.40.log": "Synthetic SCF output for teaching\nSystem: Si  Atoms: 8\nLattice parameter: 5.40 Angstrom\n\nSCF cycle  1  E = -43.02883 eV  dE = 3.30e-01\nSCF cycle  2  E = -43.30162 eV  dE = 5.74e-02\nSCF cycle  3  E = -43.34903 eV  dE = 9.97e-03\nSCF cycle  4  E = -43.35726 eV  dE = 1.73e-03\nSCF cycle  5  E = -43.35870 eV  dE = 3.01e-04\nSCF cycle  6  E = -43.35894 eV  dE = 5.23e-05\nSCF cycle  7  E = -43.35899 eV  dE = 9.09e-06\n\nTotal energy = -43.35900 eV\nStatus: CONVERGED\n", "si_5.45.log": "Synthetic SCF output for teaching\nSystem: Si  Atoms: 8\nLattice parameter: 5.45 Angstrom\n\nSCF cycle  1  E = -43.03954 eV  dE = 3.30e-01\nSCF cycle  2  E = -43.31233 eV  dE = 5.74e-02\nSCF cycle  3  E = -43.35974 eV  dE = 9.97e-03\nSCF cycle  4  E = -43.36797 eV  dE = 1.73e-03\nSCF cycle  5  E = -43.36941 eV  dE = 3.01e-04\nSCF cycle  6  E = -43.36966 eV  dE = 5.23e-05\nSCF cycle  7  E = -43.36970 eV  dE = 9.09e-06\n\nTotal energy = -43.36971 eV\nStatus: CONVERGED\n", "si_5.50.log": "Synthetic SCF output for teaching\nSystem: Si  Atoms: 8\nLattice parameter: 5.50 Angstrom\n\nSCF cycle  1  E = -43.03536 eV  dE = 3.30e-01\nSCF cycle  2  E = -43.30815 eV  dE = 5.74e-02\nSCF cycle  3  E = -43.35556 eV  dE = 9.97e-03\nSCF cycle  4  E = -43.36379 eV  dE = 1.73e-03\nSCF cycle  5  E = -43.36523 eV  dE = 3.01e-04\nSCF cycle  6  E = -43.36547 eV  dE = 5.23e-05\nSCF cycle  7  E = -43.36552 eV  dE = 9.09e-06\n\nTotal energy = -43.36553 eV\nStatus: CONVERGED\n", "si_5.55.log": "Synthetic SCF output for teaching\nSystem: Si  Atoms: 8\nLattice parameter: 5.55 Angstrom\n\nSCF cycle  1  E = -43.01824 eV  dE = 3.30e-01\nSCF cycle  2  E = -43.29104 eV  dE = 5.74e-02\nSCF cycle  3  E = -43.33844 eV  dE = 9.97e-03\nSCF cycle  4  E = -43.34668 eV  dE = 1.73e-03\nSCF cycle  5  E = -43.34811 eV  dE = 3.01e-04\nSCF cycle  6  E = -43.34836 eV  dE = 5.23e-05\nSCF cycle  7  E = -43.34840 eV  dE = 9.09e-06\n\nTotal energy = -43.34841 eV\nStatus: CONVERGED\n", "si_5.60.log": "Synthetic SCF output for teaching\nSystem: Si  Atoms: 8\nLattice parameter: 5.60 Angstrom\n\nSCF cycle  1  E = -42.10883 eV  dE = 1.21e+00\nSCF cycle  2  E = -42.54784 eV  dE = 7.72e-01\nSCF cycle  3  E = -42.82777 eV  dE = 4.93e-01\nSCF cycle  4  E = -43.00625 eV  dE = 3.14e-01\nSCF cycle  5  E = -43.12006 eV  dE = 2.00e-01\nSCF cycle  6  E = -43.19263 eV  dE = 1.28e-01\nSCF cycle  7  E = -43.23890 eV  dE = 8.14e-02\nSCF cycle  8  E = -43.26841 eV  dE = 5.19e-02\nSCF cycle  9  E = -43.28722 eV  dE = 3.31e-02\nSCF cycle 10  E = -43.29921 eV  dE = 2.11e-02\nSCF cycle 11  E = -43.30686 eV  dE = 1.35e-02\nSCF cycle 12  E = -43.31174 eV  dE = 8.58e-03\n\nTotal energy = -43.31174 eV\nWARNING: maximum number of SCF cycles reached\nStatus: NOT CONVERGED\n"}, "structures": {"GaAs.xyz": "8\nGallium arsenide, zinc blende structure, a = 5.653 Angstrom\nGa    0.0000    0.0000    0.0000\nGa    0.0000    2.8265    2.8265\nGa    2.8265    0.0000    2.8265\nGa    2.8265    2.8265    0.0000\nAs    1.4132    1.4132    1.4132\nAs    1.4132    4.2397    4.2397\nAs    4.2397    1.4132    4.2397\nAs    4.2397    4.2397    1.4132\n", "MgO.xyz": "8\nMagnesium oxide, rock salt structure, a = 4.212 Angstrom\nMg    0.0000    0.0000    0.0000\nMg    0.0000    2.1060    2.1060\nMg    2.1060    0.0000    2.1060\nMg    2.1060    2.1060    0.0000\nO     2.1060    0.0000    0.0000\nO     2.1060    2.1060    2.1060\nO     0.0000    0.0000    2.1060\nO     0.0000    2.1060    0.0000\n", "NaCl.xyz": "8\nSodium chloride, rock salt structure, a = 5.640 Angstrom\nNa    0.0000    0.0000    0.0000\nNa    0.0000    2.8200    2.8200\nNa    2.8200    0.0000    2.8200\nNa    2.8200    2.8200    0.0000\nCl    2.8200    0.0000    0.0000\nCl    2.8200    2.8200    2.8200\nCl    0.0000    0.0000    2.8200\nCl    0.0000    2.8200    0.0000\n", "Si.xyz": "8\nSilicon, diamond structure, a = 5.431 Angstrom\nSi    0.0000    0.0000    0.0000\nSi    0.0000    2.7155    2.7155\nSi    2.7155    0.0000    2.7155\nSi    2.7155    2.7155    0.0000\nSi    1.3578    1.3578    1.3578\nSi    1.3578    4.0732    4.0732\nSi    4.0732    1.3578    4.0732\nSi    4.0732    4.0732    1.3578\n"}}}}, "etc": {}, "tmp": {}, "usr": {}};
  var HOME = "/home/student";

  function parts(p) { return p.split("/").filter(Boolean); }
  function resolve(cwd, p) {
    if (p === "~" || p.indexOf("~/") === 0) p = HOME + p.slice(1);
    var out = p[0] === "/" ? [] : parts(cwd);
    parts(p).forEach(function (s) {
      if (s === "..") out.pop(); else if (s !== ".") out.push(s);
    });
    return "/" + out.join("/");
  }
  function node(path) {
    var n = FS, s = parts(path);
    for (var i = 0; i < s.length; i++) {
      if (typeof n !== "object" || !Object.prototype.hasOwnProperty.call(n, s[i])) return undefined;
      n = n[s[i]];
    }
    return n;
  }
  function isDir(n) { return typeof n === "object"; }
  function short(p) { return p === HOME || p.indexOf(HOME + "/") === 0 ? "~" + p.slice(HOME.length) : p; }

  function run(st, line) {
    var w = line.trim().split(/\s+/), cmd = w[0], args = w.slice(1);
    var opts = args.filter(function (a) { return /^-./.test(a); }).join("").replace(/-/g, "");
    var names = args.filter(function (a) { return !/^-./.test(a); });
    switch (cmd) {
      case "": return "";
      case "pwd": return st.cwd;
      case "whoami": return "student";
      case "echo": return args.join(" ").replace(/["']/g, "");
      case "clear": st.clear = true; return "";
      case "help": return "This practice terminal knows: pwd  ls  ls -l  ls -a  cd  cat  whoami  echo  clear";
      case "cd":
        if (args.length > 1) return "bash: cd: too many arguments";
        var to = args[0] === "-" ? st.old : resolve(st.cwd, args[0] || "~"), n = node(to);
        if (n === undefined) return "bash: cd: " + args[0] + ": No such file or directory";
        if (!isDir(n)) return "bash: cd: " + args[0] + ": Not a directory";
        st.old = st.cwd; st.cwd = to;
        return args[0] === "-" ? to : "";
      case "ls":
        var bad = opts.replace(/[la]/g, "");
        if (bad) return "This practice terminal knows only the options -l and -a.";
        if (!names.length) names = ["."];
        return names.map(function (a) {
          var p = resolve(st.cwd, a), t = node(p);
          if (t === undefined) return "ls: cannot access '" + a + "': No such file or directory";
          var list = isDir(t) ? Object.keys(t) : [a];
          if (opts.indexOf("a") < 0) list = list.filter(function (x) { return x[0] !== "." || !isDir(t); });
          else if (isDir(t)) list = [".", ".."].concat(list);
          if (opts.indexOf("l") >= 0) list = list.map(function (x) {
            var c = isDir(t) ? (x === "." || x === ".." ? {} : t[x]) : t, dd = isDir(c);
            return (dd ? "drwxr-xr-x" : "-rw-r--r--") + " student " + String(dd ? 4096 : c.length).padStart(5) + " " + x;
          });
          var body = list.join(opts.indexOf("l") >= 0 ? "\n" : "  ");
          return names.length > 1 && isDir(t) ? a + ":\n" + body : body;
        }).join("\n");
      case "cat":
        if (!names.length) return "Give cat the name of a file, for example: cat README.txt";
        return names.map(function (a) {
          var t = node(resolve(st.cwd, a));
          if (t === undefined) return "cat: " + a + ": No such file or directory";
          if (isDir(t)) return "cat: " + a + ": Is a directory";
          return t.replace(/\n$/, "");
        }).join("\n");
      default: return "bash: " + cmd + ": command not found";
    }
  }

  var LAB = HOME + "/linux-lab";
  var TASKS = [
    ["Print where you are.", function (l) { return /^pwd$/.test(l); }],
    ["List what is in this directory.", function (l, b, a, o) { return /^ls\b/.test(l) && o.indexOf("linux-lab") >= 0; }],
    ["Go into <code>linux-lab</code> and list its contents.", function (l, b, a, o) { return a === LAB && /^ls\b/.test(l) && o.indexOf("results") >= 0; }],
    ["Read the file <code>README.txt</code>.", function (l, b, a, o) { return /^cat\b/.test(l) && o.indexOf("Practice files") >= 0; }],
    ["Go into <code>results</code>.", function (l, b, a) { return a === LAB + "/results"; }],
    ["From there, go to <code>data</code> with one command. Use <code>..</code>", function (l, b, a) { return b === LAB + "/results" && a === LAB + "/data" && l.indexOf("..") >= 0; }],
    ["Go back home.", function (l, b, a) { return a === HOME && b !== HOME; }]
  ];

  function complete(st, value) {
    var m = value.match(/^(.*\s)?(\S*)$/), word = m[2];
    if (!m[1]) return value;
    var cut = word.lastIndexOf("/") + 1, dir = word.slice(0, cut), start = word.slice(cut);
    var n = node(resolve(st.cwd, dir || "."));
    if (!isDir(n)) return value;
    var hits = Object.keys(n).filter(function (k) { return k.indexOf(start) === 0 && (start || k[0] !== "."); });
    if (!hits.length) return value;
    var common = hits.reduce(function (x, y) { while (y.indexOf(x) !== 0) x = x.slice(0, -1); return x; });
    return m[1] + dir + common + (hits.length === 1 && isDir(n[common]) ? "/" : "");
  }

  function build(root) {
    var st = { cwd: HOME, old: HOME }, hist = [], pos = 0, done = 0;
    root.innerHTML = '<ol class="pt-tasks"></ol><div class="pt-screen"><div class="pt-out" aria-live="polite"></div>' +
      '<label class="pt-line"><span class="pt-prompt"></span><input type="text" aria-label="Type a command" ' +
      'autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></label></div>';
    var ol = root.querySelector("ol"), out = root.querySelector(".pt-out"), inp = root.querySelector("input"),
        pr = root.querySelector(".pt-prompt"), scr = root.querySelector(".pt-screen");
    TASKS.forEach(function (t) { var li = document.createElement("li"); li.innerHTML = t[0]; ol.appendChild(li); });
    function prompt() { return "student@laptop:" + short(st.cwd) + "$ "; }
    function print(text, cls) {
      var e = document.createElement("div"); e.textContent = text; if (cls) e.className = cls; out.appendChild(e);
    }
    function mark() { for (var i = 0; i < ol.children.length; i++) ol.children[i].className = i < done ? "pt-done" : i === done ? "pt-now" : ""; }
    pr.textContent = prompt(); mark();
    print("Type a command and press Enter. Type help to see what works here.", "pt-hint");
    scr.addEventListener("click", function () { if (!String(window.getSelection())) inp.focus({ preventScroll: true }); });
    inp.addEventListener("keydown", function (ev) {
      if (ev.isComposing) return;
      if (ev.key === "Enter") {
        var line = inp.value.trim(), before = st.cwd;
        print(prompt() + inp.value);
        var o = run(st, line);
        if (st.clear) { out.textContent = ""; st.clear = false; } else if (o) print(o, "pt-ans");
        if (line) hist.push(line); pos = hist.length;
        if (done < TASKS.length && TASKS[done][1](line, before, st.cwd, o)) {
          done++; mark();
          if (done === TASKS.length) print("All tasks done. You can now move around a Linux system.", "pt-ok");
        }
        inp.value = ""; pr.textContent = prompt(); scr.scrollTop = scr.scrollHeight; ev.preventDefault();
      } else if (ev.key === "ArrowUp" || ev.key === "ArrowDown") {
        pos = Math.max(0, Math.min(hist.length, pos + (ev.key === "ArrowUp" ? -1 : 1)));
        inp.value = hist[pos] || ""; ev.preventDefault();
      } else if (ev.key === "Tab" && !ev.shiftKey && inp.value) {
        inp.value = complete(st, inp.value); ev.preventDefault();
      }
      ev.stopPropagation();
    });
  }
  function init() { document.querySelectorAll(".practice-terminal").forEach(build); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
