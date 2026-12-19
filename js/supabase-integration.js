/* ============================================================
   IBN HAICO POETRY — SUPABASE INTEGRATION
   Requires: supabase-js v2, supabase-config.js, poems.js
   ============================================================ */
(function () {
  "use strict";
  const CONFIG = window.IBN_HAICO_SUPABASE_CONFIG || {};
  const ready = !!(
    window.supabase &&
    CONFIG.url &&
    CONFIG.anonKey &&
    !CONFIG.url.includes("YOUR-PROJECT") &&
    !CONFIG.anonKey.includes("YOUR_SUPABASE")
  );
  const $ = (id) => document.getElementById(id);
  const toast = (message, type = "info") => {
    let node = $("haicoBackendNotice");
    if (!node) {
      node = document.createElement("div");
      node.id = "haicoBackendNotice";
      node.style.cssText =
        "position:fixed;z-index:99999;right:18px;bottom:18px;max-width:min(420px,calc(100vw - 36px));padding:13px 17px;border-radius:12px;background:#17231f;color:#fff;font:500 14px/1.5 system-ui;box-shadow:0 8px 30px #0003";
      document.body.appendChild(node);
    }
    node.textContent = message;
    node.style.borderLeft = `4px solid ${type === "error" ? "#ef4444" : type === "success" ? "#22c55e" : "#c6a15b"}`;
    clearTimeout(node._timer);
    node._timer = setTimeout(() => node.remove(), 4500);
  };
  if (!ready) {
    console.warn(
      "Ibn Haico Supabase is not configured. Add project URL and anon key in js/supabase-config.js.",
    );
    window.IbnHaicoBackend = { configured: false, client: null, toast };
    return;
  }
  const client = window.supabase.createClient(CONFIG.url, CONFIG.anonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  });
  const table = CONFIG.poemsTable || "poems";
  const toFrontend = (p) => ({
    ...p,
    category: p.category || "Ushairi",
    mood: p.mood || "Reflective",
    coverImage: p.cover_image || "",
    voiceAudio: p.voice_audio || "",
    backgroundAudio: p.background_audio || "",
    poemOfTheDay: !!p.poem_of_the_day,
    allowDownload: p.allow_download !== false,
    createdAt: p.created_at,
    publishedAt: p.published_at,
    tags: Array.isArray(p.tags) ? p.tags : [],
  });
  const toDatabase = (p) => ({
    title: p.title,
    author: p.author || "Ibn Haico",
    language: p.language || "Swahili",
    category: p.category || "Ushairi",
    mood: p.mood || "Reflective",
    tags: Array.isArray(p.tags) ? p.tags : [],
    excerpt: p.excerpt || "",
    content: p.content || "",
    cover_image: p.coverImage || null,
    voice_audio: p.voiceAudio || null,
    background_audio: p.backgroundAudio || null,
    status: p.status || "draft",
    featured: !!p.featured,
    poem_of_the_day: !!p.poemOfTheDay,
    allow_download: p.allowDownload !== false,
  });
  async function getSession() {
    const { data, error } = await client.auth.getSession();
    if (error) throw error;
    return data.session;
  }
  async function requireAdmin() {
    const session = await getSession();
    if (!session) {
      location.href = "index.html";
      return null;
    }
    const { data, error } = await client
      .from("admin_users")
      .select("user_id")
      .eq("user_id", session.user.id)
      .maybeSingle();
    if (error || !data) {
      toast("This account does not have admin access.", "error");
      await client.auth.signOut();
      location.href = "index.html";
      return null;
    }
    return session;
  }
  async function loadPoems() {
    const { data, error } = await client
      .from(table)
      .select("*")
      .eq("status", "published")
      .order("published_at", { ascending: false, nullsFirst: false });
    if (error) throw error;
    const poems = (data || []).map(toFrontend);
    if (
      window.IbnHaicoPoems &&
      typeof window.IbnHaicoPoems.replaceAll === "function"
    )
      window.IbnHaicoPoems.replaceAll(poems);
    window.IBN_HAICO_POEMS = poems;
    window.dispatchEvent(
      new CustomEvent("ibnhaico:poems-loaded", { detail: poems }),
    );
    return poems;
  }
  async function uploadFile(file, folder = "covers") {
    if (!file) return null;
    if (!file.type.startsWith("image/") && !file.type.startsWith("audio/"))
      throw new Error("Choose an image or audio file.");
    if (file.size > 20 * 1024 * 1024)
      throw new Error("File must be smaller than 20 MB.");
    const safe = file.name.toLowerCase().replace(/[^a-z0-9._-]/g, "-");
    const path = `${folder}/${Date.now()}-${safe}`;
    const { error } = await client.storage
      .from(CONFIG.storageBucket || "poetry-media")
      .upload(path, file, { upsert: false, cacheControl: "3600" });
    if (error) throw error;
    const { data } = client.storage
      .from(CONFIG.storageBucket || "poetry-media")
      .getPublicUrl(path);
    return data.publicUrl;
  }
  async function savePoem(payload, id = null) {
    const row = toDatabase(payload);
    let result;
    if (id) {
      result = await client
        .from(table)
        .update(row)
        .eq("id", id)
        .select()
        .single();
    } else {
      result = await client.from(table).insert(row).select().single();
    }
    if (result.error) throw result.error;
    return toFrontend(result.data);
  }
  async function removePoem(id) {
    const { error } = await client.from(table).delete().eq("id", id);
    if (error) throw error;
  }
  async function saveFavorite(poemId) {
    const session = await getSession();
    if (!session) throw new Error("Sign in to save favorites to your account.");
    const { error } = await client
      .from("favorites")
      .upsert(
        { user_id: session.user.id, poem_id: poemId },
        { onConflict: "user_id,poem_id" },
      );
    if (error) throw error;
  }
  async function removeFavorite(poemId) {
    const session = await getSession();
    if (!session) throw new Error("Sign in first.");
    const { error } = await client
      .from("favorites")
      .delete()
      .eq("user_id", session.user.id)
      .eq("poem_id", poemId);
    if (error) throw error;
  }
  async function getFavorites() {
    const session = await getSession();
    if (!session) return [];
    const { data, error } = await client
      .from("favorites")
      .select("poem_id, poems(*)")
      .eq("user_id", session.user.id);
    if (error) throw error;
    return (data || [])
      .map((x) => x.poems)
      .filter(Boolean)
      .map(toFrontend);
  }
  async function submitComment(poemId, name, body) {
    const { error } = await client
      .from("comments")
      .insert({ poem_id: poemId, display_name: name, body });
    if (error) throw error;
  }
  async function submitPoemRequest(name, email, details) {
    const { error } = await client
      .from("poem_requests")
      .insert({ display_name: name, email, details });
    if (error) throw error;
  }
  async function login(email, password) {
    const { data, error } = await client.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
    const { data: admin, error: adminError } = await client
      .from("admin_users")
      .select("user_id")
      .eq("user_id", data.user.id)
      .maybeSingle();
    if (adminError || !admin) {
      await client.auth.signOut();
      throw new Error(
        "Login succeeded, but this account is not registered as a platform administrator.",
      );
    }
    location.href = "dashboard.html";
  }
  async function handleLogin() {
    const form = $("loginForm");
    if (!form) return;
    form.addEventListener(
      "submit",
      async (e) => {
        e.preventDefault();
        e.stopImmediatePropagation();
        const btn = $("loginButton");
        if (btn) {
          btn.disabled = true;
          btn.textContent = "Signing in…";
        }
        try {
          await login($("email").value.trim(), $("password").value);
        } catch (err) {
          const target = $("errorText");
          if (target) target.textContent = err.message;
          const box = $("errorMessage");
          if (box) box.classList.add("show");
          else toast(err.message, "error");
        } finally {
          if (btn) {
            btn.disabled = false;
            btn.textContent = "Sign In";
          }
        }
      },
      true,
    );
    const forgot = $("forgotPassword");
    if (forgot)
      forgot.addEventListener("click", async (e) => {
        e.preventDefault();
        const email = $("email").value.trim();
        if (!email) {
          toast("Enter your admin email first.", "error");
          return;
        }
        try {
          const { error } = await client.auth.resetPasswordForEmail(email, {
            redirectTo:
              location.origin +
              location.pathname.replace(/[^/]*$/, "reset-password.html"),
          });
          if (error) throw error;
          toast("Password reset email sent.", "success");
        } catch (err) {
          toast(err.message, "error");
        }
      });
  }
  async function handleAddPoem() {
    const form = $("poemForm");
    if (!form) return;
    form.addEventListener(
      "submit",
      async (e) => {
        e.preventDefault();
        e.stopImmediatePropagation();
        try {
          const imageFile = $("coverImage")?.files?.[0];
          let coverImage = null;
          if (imageFile) coverImage = await uploadFile(imageFile, "covers");
          const status =
            document.querySelector('input[name="status"]:checked')?.value ||
            "draft";
          const featured =
            document.querySelector('input[name="featured"]:checked')?.value ===
            "yes";
          const payload = {
            title: $("poemTitle")?.value.trim(),
            author: $("author")?.value.trim() || "Ibn Haico",
            language: $("language")?.value || "Swahili",
            category: $("category")?.value || "Ushairi",
            tags: ($("tags")?.value || "")
              .split(",")
              .map((x) => x.trim())
              .filter(Boolean),
            excerpt: $("excerpt")?.value.trim(),
            content: $("poemContent")?.value.trim(),
            coverImage,
            status,
            featured,
            poemOfTheDay: false,
            allowDownload: true,
          };
          if (!payload.title || !payload.content)
            throw new Error("Poem title and content are required.");
          await savePoem(payload);
          toast(
            status === "published"
              ? "Poem published successfully."
              : "Poem saved as draft.",
            "success",
          );
          setTimeout(() => (location.href = "poems.html"), 900);
        } catch (err) {
          toast(err.message, "error");
        }
      },
      true,
    );
  }
  async function init() {
    if (
      location.pathname.includes("/admin/") &&
      !location.pathname.endsWith("/admin/index.html")
    ) {
      const session = await requireAdmin();
      if (!session) return;
      const logout = document.querySelectorAll(
        "[data-logout],#logoutButton,.logout-button",
      );
      logout.forEach((b) =>
        b.addEventListener("click", async (e) => {
          e.preventDefault();
          await client.auth.signOut();
          location.href = "index.html";
        }),
      );
    }
    handleLogin();
    handleAddPoem();
    try {
      await loadPoems();
    } catch (err) {
      console.error("Could not load poems from Supabase:", err);
      toast(
        "Could not load online poems. Showing available local poems.",
        "error",
      );
    }
  }
  window.IbnHaicoBackend = {
    configured: true,
    client,
    toast,
    getSession,
    requireAdmin,
    loadPoems,
    savePoem,
    removePoem,
    uploadFile,
    saveFavorite,
    removeFavorite,
    getFavorites,
    submitComment,
    submitPoemRequest,
    login,
  };
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", init);
  else init();
})();
