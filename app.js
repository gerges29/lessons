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
    var p = await window.db
      .from("profiles")
      .select("full_name,is_admin")
      .eq("id", session.user.id)
      .maybeSingle();
    var profile = p.data || { full_name: "", is_admin: false };
    if (opts.admin && !profile.is_admin) {
      location.replace("index.html");
      return null;
    }
    reveal();
    return { user: session.user, profile: profile };
  };

  function mkLink(text, href) {
    var a = document.createElement("a");
    a.textContent = text;
    a.href = href;
    a.style.cssText = "color:#2563eb;text-decoration:none;font-size:15px";
    return a;
  }

  // الشريط اللي فوق: الاسم + رجوع + خروج + لوحة المعلم
  window.mountTopbar = function (ctx, opts) {
    opts = opts || {};
    var bar = document.createElement("div");
    bar.style.cssText =
      "position:fixed;top:0;right:0;left:0;height:56px;display:flex;align-items:center;" +
      "justify-content:space-between;padding:0 20px;background:#fff;border-bottom:1px solid #e2e8f0;" +
      "font-family:'Segoe UI',Tahoma,Arial,sans-serif;font-size:16px;color:#1e293b;z-index:10";

    var right = document.createElement("div");
    right.style.cssText = "display:flex;align-items:center;gap:16px";
    if (opts.back) right.appendChild(mkLink("← رجوع", opts.back));
    var nm = document.createElement("span");
    nm.textContent = ctx.profile.full_name;
    nm.style.fontWeight = "700";
    right.appendChild(nm);

    var left = document.createElement("div");
    left.style.cssText = "display:flex;align-items:center;gap:16px";
    if (ctx.profile.is_admin && !opts.noAdminLink) left.appendChild(mkLink("لوحة المعلم", "admin.html"));
    if (!ctx.profile.is_admin) left.appendChild(mkLink("ملفي", "profile.html"));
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
    document.body.style.paddingTop = "56px";
  };

  window.fmtDate = function (iso) {
    try {
      return new Date(iso).toLocaleString("ar-EG", { dateStyle: "medium", timeStyle: "short" });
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
