/* كود مشترك بين كل صفحات الموقع */
(function () {
  var ok = !!(
    window.SUPABASE_URL &&
    window.SUPABASE_ANON_KEY &&
    window.SUPABASE_URL.indexOf("PASTE") === -1 &&
    window.SUPABASE_ANON_KEY.indexOf("PASTE") === -1
  );
  window.configOk = ok;
  window.db =
    ok && window.supabase
      ? window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY)
      : null;

  function reveal() {
    document.documentElement.style.visibility = "visible";
  }

  // الدخول بالاسم: بنحول الاسم لإيميل داخلي ثابت (مش بيتبعتله حاجة)
  window.nameToEmail = async function (name) {
    var norm = name.trim().replace(/\s+/g, " ").toLowerCase();
    var buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(norm));
    var hex = Array.prototype.map
      .call(new Uint8Array(buf), function (b) {
        return b.toString(16).padStart(2, "0");
      })
      .join("")
      .slice(0, 40);
    return "u" + hex + "@students.example.com";
  };

  // لو مفيش تسجيل دخول بيرجّعك لصفحة الدخول
  window.requireLogin = async function (opts) {
    opts = opts || {};
    if (!window.db) {
      location.replace("login.html");
      return null;
    }
    var s = await window.db.auth.getSession();
    var session = s.data && s.data.session;
    if (!session) {
      location.replace("login.html");
      return null;
    }
    // لو تحديث الصور لسه ما اتشغّلش في قاعدة البيانات، نرجع للأعمدة القديمة
    var p = await window.db
      .from("profiles")
      .select("full_name,is_admin,avatar_path,bio,is_blocked")
      .eq("id", session.user.id)
      .maybeSingle();
    if (p.error) {
      p = await window.db
        .from("profiles")
        .select("full_name,is_admin,avatar_path,bio")
        .eq("id", session.user.id)
        .maybeSingle();
    }
    if (p.error) {
      p = await window.db
        .from("profiles")
        .select("full_name,is_admin")
        .eq("id", session.user.id)
        .maybeSingle();
    }
    var profile = p.data || { full_name: "", is_admin: false };
    if (profile.is_blocked) {
      await window.db.auth.signOut();
      location.replace("login.html?blocked=1");
      return null;
    }
    if (opts.admin && !profile.is_admin) {
      location.replace("index.html");
      return null;
    }
    reveal();
    return { user: session.user, profile: profile };
  };

  // ---------- الصور الشخصية ----------
  var COLORS = ["#2f5bea", "#0e8f8a", "#c2410c", "#7c3aed", "#be185d", "#15803d", "#b45309", "#0369a1"];

  window.avatarColor = function (name) {
    var h = 0;
    var s = name || "";
    for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return COLORS[h % COLORS.length];
  };

  function paintInitial(el, name) {
    el.textContent = "";
    el.style.background = window.avatarColor(name);
    el.style.color = "#fff";
    var ch = Array.from((name || "").trim())[0] || "؟";
    el.textContent = ch;
  }

  // بيرسم الصورة أو أول حرف من الاسم جوه العنصر
  window.paintAvatar = function (el, name, url) {
    el.style.display = "flex";
    el.style.alignItems = "center";
    el.style.justifyContent = "center";
    el.style.overflow = "hidden";
    if (!url) return paintInitial(el, name);
    el.textContent = "";
    var img = document.createElement("img");
    img.alt = name || "";
    img.style.cssText = "width:100%;height:100%;object-fit:cover;display:block";
    img.onerror = function () { paintInitial(el, name); };
    img.src = url;
    el.style.background = "#e3e8f2";
    el.appendChild(img);
  };

  // بيجيب روابط مؤقتة (ساعة) لمجموعة صور مرة واحدة
  window.getAvatarUrls = async function (paths) {
    var map = {};
    var uniq = [];
    (paths || []).forEach(function (p) {
      if (p && uniq.indexOf(p) === -1) uniq.push(p);
    });
    if (!uniq.length || !window.db) return map;
    var r = await window.db.storage.from("avatars").createSignedUrls(uniq, 3600);
    if (r.error || !r.data) return map;
    r.data.forEach(function (x) {
      if (x.signedUrl) map[x.path] = x.signedUrl;
    });
    return map;
  };

  function mkLink(text, href) {
    var a = document.createElement("a");
    a.textContent = text;
    a.href = href;
    a.style.cssText = "color:#2f5bea;text-decoration:none;font-size:15px;font-weight:600";
    return a;
  }

  // الشريط اللي فوق: الصورة + الاسم + رجوع + خروج + لوحة المعلم
  window.mountTopbar = function (ctx, opts) {
    opts = opts || {};
    var bar = document.createElement("div");
    bar.style.cssText =
      "position:fixed;top:0;right:0;left:0;height:60px;display:flex;align-items:center;" +
      "justify-content:space-between;padding:0 20px;background:#fff;border-bottom:1px solid #e3e8f2;" +
      "font-family:'IBM Plex Sans Arabic','Segoe UI',Tahoma,Arial,sans-serif;font-size:16px;color:#0f1b33;z-index:10";

    var right = document.createElement("div");
    right.style.cssText = "display:flex;align-items:center;gap:16px;min-width:0";
    // شعار المدرسة (للرجوع للرئيسية) على الشاشات العريضة
    if (window.brandMark && window.matchMedia && window.matchMedia("(min-width:560px)").matches) {
      var home = document.createElement("a");
      home.href = "index.html";
      home.setAttribute("aria-label", "الصفحة الرئيسية");
      home.style.cssText = "display:flex;flex:none";
      home.innerHTML = window.brandMark(34);
      right.appendChild(home);
    }
    if (opts.back) right.appendChild(mkLink("← رجوع", opts.back));

    var me = document.createElement("div");
    me.style.cssText = "display:flex;align-items:center;gap:10px;color:inherit;text-decoration:none;min-width:0";
    var av = document.createElement("div");
    av.style.cssText = "width:36px;height:36px;border-radius:50%;flex:none;font-weight:700;font-size:16px";
    window.paintAvatar(av, ctx.profile.full_name, null);
    var nm = document.createElement("span");
    nm.textContent = ctx.profile.full_name;
    nm.style.cssText = "font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:42vw";
    if (ctx.profile.is_admin) {
      me.appendChild(av);
    } else {
      // الطالب يدوس على صورته عشان يدخل ملفه
      var pl = document.createElement("a");
      pl.href = "profile.html";
      pl.title = "ملفي الشخصي";
      pl.setAttribute("aria-label", "ملفي الشخصي");
      pl.style.cssText = "display:flex;border-radius:50%;cursor:pointer;transition:box-shadow .15s";
      pl.onmouseenter = function () { pl.style.boxShadow = "0 0 0 3px #c9d6ff"; };
      pl.onmouseleave = function () { pl.style.boxShadow = "none"; };
      pl.appendChild(av);
      me.appendChild(pl);
    }
    me.appendChild(nm);
    right.appendChild(me);

    if (ctx.profile.avatar_path) {
      window.getAvatarUrls([ctx.profile.avatar_path]).then(function (m) {
        var u = m[ctx.profile.avatar_path];
        if (u) window.paintAvatar(av, ctx.profile.full_name, u);
      });
    }

    var left = document.createElement("div");
    left.style.cssText = "display:flex;align-items:center;gap:16px";
    if (ctx.profile.is_admin && !opts.noAdminLink) left.appendChild(mkLink("لوحة المعلم", "admin.html"));
    var out = document.createElement("button");
    out.textContent = "خروج";
    out.style.cssText =
      "border:1px solid #cbd5e1;background:#fff;color:#334155;border-radius:8px;padding:6px 14px;cursor:pointer;font-size:15px;font-family:inherit";
    out.onclick = async function () {
      await window.db.auth.signOut();
      location.replace("login.html");
    };
    left.appendChild(out);

    bar.appendChild(right);
    bar.appendChild(left);
    document.body.appendChild(bar);
    document.body.style.paddingTop = "60px";
  };

  window.fmtDate = function (iso) {
    try {
      return new Date(iso).toLocaleString("ar-EG", { dateStyle: "medium", timeStyle: "short" });
    } catch (e) {
      return iso;
    }
  };

  window.fmtDay = function (iso) {
    try {
      return new Date(iso).toLocaleDateString("ar-EG", { dateStyle: "long" });
    } catch (e) {
      return iso;
    }
  };

  // تحميل ملف واجب (رابط مؤقت لمدة ساعة)
  window.openFile = async function (path, name) {
    var r = await window.db.storage.from("homework").createSignedUrl(path, 3600, { download: name || true });
    if (r.error) {
      alert("معرفتش أفتح الملف: " + r.error.message);
      return;
    }
    var a = document.createElement("a");
    a.href = r.data.signedUrl;
    a.target = "_blank";
    a.rel = "noopener";
    document.body.appendChild(a);
    a.click();
    a.remove();
  };
})();
