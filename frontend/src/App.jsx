import { useState, useEffect, useRef } from "react";

const API = "http://localhost:5000/api";

const MOODS = ["😊", "😎", "🤔", "😴", "💪", "🎉", "😤", "🥰"];
const COLORS = ["#ff6b6b","#feca57","#48dbfb","#ff9ff3","#54a0ff","#5f27cd","#01abc2","#10ac84"];

async function api(path, method = "GET", body) {
  const opts = { method, headers: { "Content-Type": "application/json" } };
  if (body) opts.body = JSON.stringify(body);
  const r = await fetch(API + path, opts);
  return r.json();
}

export default function App() {
  const [page, setPage] = useState("home");
  const [profile, setProfile] = useState(null);
  const [blogs, setBlogs] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [updates, setUpdates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editProfile, setEditProfile] = useState(false);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [showBlogForm, setShowBlogForm] = useState(false);
  const [showGalleryForm, setShowGalleryForm] = useState(false);
  const [showUpdateForm, setShowUpdateForm] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    Promise.all([
      api("/profile"), api("/blogs"), api("/gallery"), api("/updates")
    ]).then(([p, b, g, u]) => {
      setProfile(p); setBlogs(b); setGallery(g); setUpdates(u);
      setLoading(false);
    }).catch(() => {
      // Use demo data if backend not running
      setProfile({
        name: "আপনার নাম",
        title: "Software Developer & Creative Thinker",
        bio: "আমি একজন passionate developer যিনি নতুন প্রযুক্তি শিখতে ভালোবাসেন। কোড লেখা, গান শোনা এবং নতুন জায়গা explore করা আমার শখ।",
        email: "email@example.com",
        phone: "+880 1XXXXXXXXX",
        location: "ঢাকা, বাংলাদেশ",
        social: { github: "#", linkedin: "#", twitter: "#" }
      });
      setBlogs([{id:1,title:"আমার প্রথম ব্লগ পোস্ট",content:"এটি আমার প্রথম ব্লগ পোস্ট। এখানে আমি আমার জীবনের গল্প শেয়ার করবো।",date:"2025-03-01",tags:["জীবন"],coverColor:"#667eea"}]);
      setGallery([{id:1,title:"প্রথম ছবি",description:"স্মরণীয় মুহূর্ত",url:"https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500",date:"2025-03-01"}]);
      setUpdates([{id:1,date:"2025-03-05",tasks:[{text:"নতুন প্রজেক্ট শুরু",done:true},{text:"React শিখলাম",done:true},{text:"ব্যায়াম",done:false}],mood:"😊",note:"দারুণ দিন!"}]);
      setLoading(false);
    });
  }, []);

  if (loading) return (
    <div style={styles.loader}>
      <div style={styles.loaderDot}/>
      <div style={{...styles.loaderDot, animationDelay: "0.2s"}}/>
      <div style={{...styles.loaderDot, animationDelay: "0.4s"}}/>
    </div>
  );

  const nav = [
    { id: "home", icon: "⌂", label: "হোম" },
    { id: "profile", icon: "◉", label: "প্রোফাইল" },
    { id: "blog", icon: "✦", label: "ব্লগ" },
    { id: "gallery", icon: "◈", label: "গ্যালারি" },
    { id: "updates", icon: "◎", label: "আপডেট" },
  ];

  return (
    <div style={styles.app}>
      <style>{css}</style>

      {/* Sidebar */}
      <aside style={{...styles.sidebar, transform: sidebarOpen ? "translateX(0)" : "translateX(-100%)"}} className="sidebar">
        <div style={styles.sidebarLogo}>
          <span style={styles.logoMark}>✦</span>
          <span style={styles.logoText}>{profile?.name?.split(" ")[0] || "আমার"}</span>
        </div>
        {nav.map(n => (
          <button key={n.id} style={{...styles.navBtn, ...(page===n.id ? styles.navBtnActive : {})}}
            onClick={() => { setPage(n.id); setSidebarOpen(false); }} className="nav-btn">
            <span style={styles.navIcon}>{n.icon}</span>
            <span>{n.label}</span>
          </button>
        ))}
        <div style={styles.sidebarFooter}>
          <span style={{color:"#555", fontSize:"11px"}}>Personal Website v1.0</span>
        </div>
      </aside>

      {/* Overlay */}
      {sidebarOpen && <div style={styles.overlay} onClick={() => setSidebarOpen(false)}/>}

      {/* Top bar */}
      <header style={styles.header}>
        <button style={styles.menuBtn} onClick={() => setSidebarOpen(!sidebarOpen)} className="menu-btn">
          <span/><span/><span/>
        </button>
        <div style={styles.headerTitle}>
          {nav.find(n => n.id === page)?.label || "হোম"}
        </div>
        <div style={styles.headerRight}>
          <span style={styles.headerDot}/>
          <span style={{fontSize:"12px", color:"#888"}}>Live</span>
        </div>
      </header>

      {/* Main */}
      <main style={styles.main}>
        {page === "home" && <HomePage profile={profile} blogs={blogs} gallery={gallery} updates={updates} setPage={setPage}/>}
        {page === "profile" && <ProfilePage profile={profile} setProfile={setProfile} editProfile={editProfile} setEditProfile={setEditProfile}/>}
        {page === "blog" && <BlogPage blogs={blogs} setBlogs={setBlogs} selectedBlog={selectedBlog} setSelectedBlog={setSelectedBlog} showForm={showBlogForm} setShowForm={setShowBlogForm}/>}
        {page === "gallery" && <GalleryPage gallery={gallery} setGallery={setGallery} showForm={showGalleryForm} setShowForm={setShowGalleryForm}/>}
        {page === "updates" && <UpdatesPage updates={updates} setUpdates={setUpdates} showForm={showUpdateForm} setShowForm={setShowUpdateForm}/>}
      </main>
    </div>
  );
}

// ─── HOME ───────────────────────────────────────────────────────
function HomePage({ profile, blogs, gallery, updates, setPage }) {
  const latestUpdate = updates[0];
  return (
    <div style={styles.page} className="fade-in">
      {/* Hero */}
      <div style={styles.hero}>
        <div style={styles.heroGlow}/>
        <div style={styles.heroContent}>
          <div style={styles.heroAvatar}>
            {profile?.avatar ? <img src={profile.avatar} style={{width:"100%",height:"100%",objectFit:"cover",borderRadius:"50%"}} alt="avatar"/> : <span style={{fontSize:"40px"}}>🧑‍💻</span>}
          </div>
          <h1 style={styles.heroName}>{profile?.name}</h1>
          <p style={styles.heroTitle}>{profile?.title}</p>
          <p style={styles.heroBio}>{profile?.bio}</p>
          <div style={styles.heroSocials}>
            {profile?.social?.github && <a href={profile.social.github} style={styles.socialChip} className="chip">GitHub</a>}
            {profile?.social?.linkedin && <a href={profile.social.linkedin} style={styles.socialChip} className="chip">LinkedIn</a>}
            {profile?.social?.twitter && <a href={profile.social.twitter} style={styles.socialChip} className="chip">Twitter</a>}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={styles.statsRow}>
        {[
          { num: blogs.length, label: "ব্লগ পোস্ট", icon: "✦" },
          { num: gallery.length, label: "ছবি", icon: "◈" },
          { num: updates.length, label: "আপডেট", icon: "◎" },
          { num: updates.reduce((a,u) => a + (u.tasks?.filter(t=>t.done).length||0), 0), label: "কাজ সম্পন্ন", icon: "✓" },
        ].map((s, i) => (
          <div key={i} style={styles.statCard} className="stat-card">
            <span style={styles.statIcon}>{s.icon}</span>
            <span style={styles.statNum}>{s.num}</span>
            <span style={styles.statLabel}>{s.label}</span>
          </div>
        ))}
      </div>

      {/* Recent sections */}
      <div style={styles.homeGrid}>
        {/* Latest blog */}
        <div style={styles.homeSection}>
          <div style={styles.sectionHeader}>
            <span style={styles.sectionTitle}>সাম্প্রতিক ব্লগ</span>
            <button style={styles.seeAllBtn} onClick={() => setPage("blog")} className="see-all">সব দেখুন →</button>
          </div>
          {blogs.slice(0,2).map(b => (
            <div key={b.id} style={{...styles.blogPreview, borderLeft: `4px solid ${b.coverColor||"#667eea"}`}} className="blog-preview">
              <span style={styles.blogPreviewDate}>{b.date}</span>
              <h3 style={styles.blogPreviewTitle}>{b.title}</h3>
              <p style={styles.blogPreviewText}>{b.content?.substring(0,80)}...</p>
            </div>
          ))}
        </div>

        {/* Today's update */}
        <div style={styles.homeSection}>
          <div style={styles.sectionHeader}>
            <span style={styles.sectionTitle}>আজকের আপডেট</span>
            <button style={styles.seeAllBtn} onClick={() => setPage("updates")} className="see-all">সব দেখুন →</button>
          </div>
          {latestUpdate && (
            <div style={styles.updateCard} className="update-card">
              <div style={styles.updateHeader}>
                <span style={styles.updateMood}>{latestUpdate.mood}</span>
                <span style={styles.updateDate}>{latestUpdate.date}</span>
              </div>
              {latestUpdate.tasks?.map((t,i) => (
                <div key={i} style={styles.taskRow}>
                  <span style={{...styles.taskCheck, ...(t.done ? styles.taskDone : {})}}>{t.done ? "✓" : "○"}</span>
                  <span style={{...styles.taskText, ...(t.done ? {textDecoration:"line-through",opacity:0.5} : {})}}>{t.text}</span>
                </div>
              ))}
              {latestUpdate.note && <p style={styles.updateNote}>"{latestUpdate.note}"</p>}
            </div>
          )}
        </div>
      </div>

      {/* Gallery preview */}
      <div style={styles.homeSection}>
        <div style={styles.sectionHeader}>
          <span style={styles.sectionTitle}>গ্যালারি</span>
          <button style={styles.seeAllBtn} onClick={() => setPage("gallery")} className="see-all">সব দেখুন →</button>
        </div>
        <div style={styles.galleryPreviewGrid}>
          {gallery.slice(0,4).map(g => (
            <div key={g.id} style={styles.galleryPreviewItem} className="gallery-thumb">
              <img src={g.url} alt={g.title} style={styles.galleryPreviewImg} onError={e => e.target.src="https://via.placeholder.com/150"}/>
              <div style={styles.galleryPreviewOverlay}><span>{g.title}</span></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── PROFILE ────────────────────────────────────────────────────
function ProfilePage({ profile, setProfile, editProfile, setEditProfile }) {
  const [form, setForm] = useState(profile || {});

  const save = async () => {
    try {
      const updated = await api("/profile", "PUT", form);
      setProfile(updated);
    } catch {
      setProfile(form);
    }
    setEditProfile(false);
  };

  if (!profile) return null;

  return (
    <div style={styles.page} className="fade-in">
      <div style={styles.profileCard}>
        <div style={styles.profileBanner}>
          <div style={styles.profileBannerGrad}/>
          <div style={styles.profileAvatarWrap}>
            {profile.avatar ? <img src={profile.avatar} style={styles.profileAvatarImg} alt=""/> : <div style={styles.profileAvatarPlaceholder}>🧑‍💻</div>}
          </div>
        </div>
        <div style={styles.profileBody}>
          {!editProfile ? (
            <>
              <h2 style={styles.profileName}>{profile.name}</h2>
              <p style={styles.profileTitleText}>{profile.title}</p>
              <p style={styles.profileBioText}>{profile.bio}</p>
              <div style={styles.profileInfoGrid}>
                {[
                  { icon: "📧", label: "ইমেইল", val: profile.email },
                  { icon: "📱", label: "ফোন", val: profile.phone },
                  { icon: "📍", label: "অবস্থান", val: profile.location },
                ].map((item, i) => (
                  <div key={i} style={styles.profileInfoItem}>
                    <span style={styles.infoIcon}>{item.icon}</span>
                    <div>
                      <div style={styles.infoLabel}>{item.label}</div>
                      <div style={styles.infoVal}>{item.val}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={styles.socialLinks}>
                {Object.entries(profile.social || {}).map(([k, v]) => (
                  <a key={k} href={v} style={styles.socialLink} className="social-link">{k}</a>
                ))}
              </div>
              <button style={styles.editBtn} onClick={() => { setForm(profile); setEditProfile(true); }} className="btn-primary">✎ প্রোফাইল সম্পাদনা করুন</button>
            </>
          ) : (
            <div style={styles.editForm}>
              <h3 style={styles.formTitle}>প্রোফাইল সম্পাদনা</h3>
              {[
                { key: "name", label: "নাম", type: "text" },
                { key: "title", label: "পদবি", type: "text" },
                { key: "email", label: "ইমেইল", type: "email" },
                { key: "phone", label: "ফোন", type: "text" },
                { key: "location", label: "অবস্থান", type: "text" },
                { key: "avatar", label: "ছবির URL", type: "url" },
              ].map(f => (
                <div key={f.key} style={styles.formGroup}>
                  <label style={styles.formLabel}>{f.label}</label>
                  <input style={styles.formInput} className="form-input" type={f.type} value={form[f.key]||""} onChange={e => setForm({...form,[f.key]:e.target.value})}/>
                </div>
              ))}
              <div style={styles.formGroup}>
                <label style={styles.formLabel}>পরিচয়</label>
                <textarea style={{...styles.formInput,...styles.formTextarea}} className="form-input" value={form.bio||""} onChange={e => setForm({...form,bio:e.target.value})}/>
              </div>
              <div style={styles.formGroup}>
                <label style={styles.formLabel}>GitHub URL</label>
                <input style={styles.formInput} className="form-input" value={form.social?.github||""} onChange={e => setForm({...form,social:{...form.social,github:e.target.value}})}/>
              </div>
              <div style={styles.formBtns}>
                <button style={styles.saveBtn} onClick={save} className="btn-primary">✓ সংরক্ষণ করুন</button>
                <button style={styles.cancelBtn} onClick={() => setEditProfile(false)} className="btn-ghost">বাতিল</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── BLOG ───────────────────────────────────────────────────────
function BlogPage({ blogs, setBlogs, selectedBlog, setSelectedBlog, showForm, setShowForm }) {
  const [form, setForm] = useState({ title:"", content:"", date: new Date().toISOString().split("T")[0], tags:"", coverColor: "#667eea" });
  const [editId, setEditId] = useState(null);

  const submit = async () => {
    const payload = { ...form, tags: form.tags.split(",").map(t=>t.trim()).filter(Boolean) };
    try {
      if (editId) {
        const updated = await api(`/blogs/${editId}`, "PUT", payload);
        setBlogs(blogs.map(b => b.id === editId ? updated : b));
      } else {
        const created = await api("/blogs", "POST", payload);
        setBlogs([created, ...blogs]);
      }
    } catch {
      const mock = { ...payload, id: Date.now() };
      if (editId) setBlogs(blogs.map(b => b.id === editId ? mock : b));
      else setBlogs([mock, ...blogs]);
    }
    setShowForm(false); setEditId(null); setForm({ title:"",content:"",date:new Date().toISOString().split("T")[0],tags:"",coverColor:"#667eea" });
  };

  const del = async (id) => {
    try { await api(`/blogs/${id}`, "DELETE"); } catch {}
    setBlogs(blogs.filter(b => b.id !== id));
    if (selectedBlog?.id === id) setSelectedBlog(null);
  };

  if (selectedBlog) return (
    <div style={styles.page} className="fade-in">
      <button style={styles.backBtn} onClick={() => setSelectedBlog(null)} className="back-btn">← ফিরে যান</button>
      <div style={styles.blogFull}>
        <div style={{...styles.blogFullBanner, background: selectedBlog.coverColor || "#667eea"}}/>
        <div style={styles.blogFullBody}>
          <div style={styles.blogMeta}>
            <span style={styles.blogDate}>{selectedBlog.date}</span>
            {selectedBlog.tags?.map((t,i) => <span key={i} style={styles.tag}>{t}</span>)}
          </div>
          <h1 style={styles.blogFullTitle}>{selectedBlog.title}</h1>
          <div style={styles.blogFullContent}>{selectedBlog.content}</div>
        </div>
      </div>
    </div>
  );

  return (
    <div style={styles.page} className="fade-in">
      <div style={styles.pageHeader}>
        <h2 style={styles.pageTitle}>ব্লগ পোস্টসমূহ</h2>
        <button style={styles.addBtn} onClick={() => setShowForm(true)} className="btn-primary">+ নতুন পোস্ট</button>
      </div>

      {showForm && (
        <div style={styles.formCard} className="fade-in">
          <h3 style={styles.formTitle}>{editId ? "পোস্ট সম্পাদনা" : "নতুন ব্লগ পোস্ট"}</h3>
          <div style={styles.formGroup}>
            <label style={styles.formLabel}>শিরোনাম</label>
            <input style={styles.formInput} className="form-input" value={form.title} onChange={e => setForm({...form,title:e.target.value})} placeholder="ব্লগের শিরোনাম লিখুন..."/>
          </div>
          <div style={styles.formGroup}>
            <label style={styles.formLabel}>বিষয়বস্তু</label>
            <textarea style={{...styles.formInput,...styles.formTextarea,minHeight:"150px"}} className="form-input" value={form.content} onChange={e => setForm({...form,content:e.target.value})} placeholder="আপনার ভাবনা লিখুন..."/>
          </div>
          <div style={{display:"flex",gap:"12px",flexWrap:"wrap"}}>
            <div style={{...styles.formGroup,flex:1}}>
              <label style={styles.formLabel}>তারিখ</label>
              <input type="date" style={styles.formInput} className="form-input" value={form.date} onChange={e => setForm({...form,date:e.target.value})}/>
            </div>
            <div style={{...styles.formGroup,flex:1}}>
              <label style={styles.formLabel}>ট্যাগ (কমা দিয়ে)</label>
              <input style={styles.formInput} className="form-input" value={form.tags} onChange={e => setForm({...form,tags:e.target.value})} placeholder="জীবন, প্রযুক্তি, ..."/>
            </div>
          </div>
          <div style={styles.formGroup}>
            <label style={styles.formLabel}>কভার রং</label>
            <div style={{display:"flex",gap:"8px",flexWrap:"wrap"}}>
              {COLORS.map(c => <button key={c} onClick={() => setForm({...form,coverColor:c})} style={{width:"32px",height:"32px",borderRadius:"50%",background:c,border:form.coverColor===c?"3px solid #fff":"3px solid transparent",cursor:"pointer",outline:form.coverColor===c?"2px solid "+c:"none"}}/>)}
            </div>
          </div>
          <div style={styles.formBtns}>
            <button style={styles.saveBtn} onClick={submit} className="btn-primary">✓ প্রকাশ করুন</button>
            <button style={styles.cancelBtn} onClick={() => {setShowForm(false);setEditId(null);}} className="btn-ghost">বাতিল</button>
          </div>
        </div>
      )}

      <div style={styles.blogGrid}>
        {blogs.map(b => (
          <div key={b.id} style={styles.blogCard} className="blog-card">
            <div style={{...styles.blogCardBanner, background: b.coverColor || "#667eea"}}/>
            <div style={styles.blogCardBody}>
              <div style={styles.blogMeta}>
                <span style={styles.blogDate}>{b.date}</span>
                {b.tags?.map((t,i) => <span key={i} style={styles.tag}>{t}</span>)}
              </div>
              <h3 style={styles.blogCardTitle}>{b.title}</h3>
              <p style={styles.blogCardExcerpt}>{b.content?.substring(0,100)}...</p>
              <div style={styles.blogCardActions}>
                <button style={styles.readBtn} onClick={() => setSelectedBlog(b)} className="btn-outline">পড়ুন →</button>
                <button style={styles.iconBtn} onClick={() => { setForm({...b, tags: b.tags?.join(", ")||""}); setEditId(b.id); setShowForm(true); }} className="icon-btn">✎</button>
                <button style={{...styles.iconBtn, color:"#ff6b6b"}} onClick={() => del(b.id)} className="icon-btn">✕</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── GALLERY ────────────────────────────────────────────────────
function GalleryPage({ gallery, setGallery, showForm, setShowForm }) {
  const [form, setForm] = useState({ title:"", url:"", description:"", date: new Date().toISOString().split("T")[0] });
  const [lightbox, setLightbox] = useState(null);

  const add = async () => {
    try {
      const created = await api("/gallery", "POST", form);
      setGallery([...gallery, created]);
    } catch {
      setGallery([...gallery, { ...form, id: Date.now() }]);
    }
    setShowForm(false); setForm({ title:"",url:"",description:"",date:new Date().toISOString().split("T")[0] });
  };

  const del = async (id) => {
    try { await api(`/gallery/${id}`, "DELETE"); } catch {}
    setGallery(gallery.filter(g => g.id !== id));
  };

  return (
    <div style={styles.page} className="fade-in">
      {lightbox && (
        <div style={styles.lightbox} onClick={() => setLightbox(null)}>
          <button style={styles.lightboxClose}>✕</button>
          <img src={lightbox.url} alt={lightbox.title} style={styles.lightboxImg}/>
          <div style={styles.lightboxCaption}>
            <strong>{lightbox.title}</strong>
            {lightbox.description && <p>{lightbox.description}</p>}
          </div>
        </div>
      )}

      <div style={styles.pageHeader}>
        <h2 style={styles.pageTitle}>ফটো গ্যালারি</h2>
        <button style={styles.addBtn} onClick={() => setShowForm(true)} className="btn-primary">+ ছবি যোগ করুন</button>
      </div>

      {showForm && (
        <div style={styles.formCard} className="fade-in">
          <h3 style={styles.formTitle}>নতুন ছবি</h3>
          {[
            { key:"title", label:"শিরোনাম", ph:"ছবির নাম..." },
            { key:"url", label:"ছবির URL", ph:"https://..." },
            { key:"description", label:"বিবরণ", ph:"ছবি সম্পর্কে লিখুন..." },
          ].map(f => (
            <div key={f.key} style={styles.formGroup}>
              <label style={styles.formLabel}>{f.label}</label>
              <input style={styles.formInput} className="form-input" value={form[f.key]} onChange={e => setForm({...form,[f.key]:e.target.value})} placeholder={f.ph}/>
            </div>
          ))}
          <div style={styles.formBtns}>
            <button style={styles.saveBtn} onClick={add} className="btn-primary">✓ যোগ করুন</button>
            <button style={styles.cancelBtn} onClick={() => setShowForm(false)} className="btn-ghost">বাতিল</button>
          </div>
        </div>
      )}

      <div style={styles.galleryGrid}>
        {gallery.map(g => (
          <div key={g.id} style={styles.galleryItem} className="gallery-item">
            <img src={g.url} alt={g.title} style={styles.galleryImg} onClick={() => setLightbox(g)} onError={e => e.target.src="https://via.placeholder.com/300x200?text=No+Image"}/>
            <div style={styles.galleryItemOverlay}>
              <span style={styles.galleryItemTitle}>{g.title}</span>
              <button style={styles.delGallery} onClick={() => del(g.id)}>✕</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── UPDATES ────────────────────────────────────────────────────
function UpdatesPage({ updates, setUpdates, showForm, setShowForm }) {
  const [form, setForm] = useState({ date: new Date().toISOString().split("T")[0], tasks: [{text:"",done:false}], mood: "😊", note: "" });

  const addTask = () => setForm({...form, tasks:[...form.tasks,{text:"",done:false}]});
  const updTask = (i, key, val) => { const t=[...form.tasks]; t[i]={...t[i],[key]:val}; setForm({...form,tasks:t}); };
  const remTask = (i) => setForm({...form, tasks:form.tasks.filter((_,idx)=>idx!==i)});

  const submit = async () => {
    const payload = {...form, tasks: form.tasks.filter(t=>t.text.trim())};
    try {
      const created = await api("/updates", "POST", payload);
      setUpdates([created, ...updates]);
    } catch {
      setUpdates([{...payload,id:Date.now()}, ...updates]);
    }
    setShowForm(false);
    setForm({date:new Date().toISOString().split("T")[0],tasks:[{text:"",done:false}],mood:"😊",note:""});
  };

  const toggleTask = async (updateId, taskIdx) => {
    const upd = updates.find(u => u.id === updateId);
    if (!upd) return;
    const tasks = upd.tasks.map((t,i) => i===taskIdx ? {...t,done:!t.done} : t);
    const updated = {...upd, tasks};
    try { await api(`/updates/${updateId}`, "PUT", updated); } catch {}
    setUpdates(updates.map(u => u.id===updateId ? updated : u));
  };

  const del = async (id) => {
    try { await api(`/updates/${id}`, "DELETE"); } catch {}
    setUpdates(updates.filter(u => u.id !== id));
  };

  return (
    <div style={styles.page} className="fade-in">
      <div style={styles.pageHeader}>
        <h2 style={styles.pageTitle}>দৈনিক আপডেট</h2>
        <button style={styles.addBtn} onClick={() => setShowForm(true)} className="btn-primary">+ আজকের আপডেট</button>
      </div>

      {showForm && (
        <div style={styles.formCard} className="fade-in">
          <h3 style={styles.formTitle}>নতুন আপডেট</h3>
          <div style={styles.formGroup}>
            <label style={styles.formLabel}>তারিখ</label>
            <input type="date" style={styles.formInput} className="form-input" value={form.date} onChange={e => setForm({...form,date:e.target.value})}/>
          </div>
          <div style={styles.formGroup}>
            <label style={styles.formLabel}>মেজাজ</label>
            <div style={{display:"flex",gap:"8px",flexWrap:"wrap"}}>
              {MOODS.map(m => <button key={m} onClick={() => setForm({...form,mood:m})} style={{fontSize:"24px",padding:"6px",background:form.mood===m?"rgba(255,255,255,0.15)":"transparent",border:"none",cursor:"pointer",borderRadius:"8px"}}>{m}</button>)}
            </div>
          </div>
          <div style={styles.formGroup}>
            <label style={styles.formLabel}>কাজের তালিকা</label>
            {form.tasks.map((t,i) => (
              <div key={i} style={{display:"flex",gap:"8px",marginBottom:"8px",alignItems:"center"}}>
                <input type="checkbox" checked={t.done} onChange={e => updTask(i,"done",e.target.checked)} style={{width:"16px",height:"16px",accentColor:"#a78bfa"}}/>
                <input style={{...styles.formInput,margin:0,flex:1}} className="form-input" value={t.text} onChange={e => updTask(i,"text",e.target.value)} placeholder={`কাজ ${i+1}...`}/>
                <button onClick={() => remTask(i)} style={{background:"transparent",border:"none",color:"#ff6b6b",cursor:"pointer",fontSize:"16px"}}>✕</button>
              </div>
            ))}
            <button style={styles.addTaskBtn} onClick={addTask} className="btn-ghost">+ কাজ যোগ করুন</button>
          </div>
          <div style={styles.formGroup}>
            <label style={styles.formLabel}>নোট</label>
            <textarea style={{...styles.formInput,...styles.formTextarea}} className="form-input" value={form.note} onChange={e => setForm({...form,note:e.target.value})} placeholder="আজকের দিন সম্পর্কে লিখুন..."/>
          </div>
          <div style={styles.formBtns}>
            <button style={styles.saveBtn} onClick={submit} className="btn-primary">✓ সংরক্ষণ</button>
            <button style={styles.cancelBtn} onClick={() => setShowForm(false)} className="btn-ghost">বাতিল</button>
          </div>
        </div>
      )}

      <div style={styles.updatesTimeline}>
        {updates.map((u, idx) => {
          const done = u.tasks?.filter(t=>t.done).length || 0;
          const total = u.tasks?.length || 0;
          const pct = total ? Math.round((done/total)*100) : 0;
          return (
            <div key={u.id} style={styles.timelineItem} className="timeline-item">
              <div style={styles.timelineDot}>{u.mood}</div>
              <div style={styles.timelineContent}>
                <div style={styles.timelineHeader}>
                  <span style={styles.timelineDate}>{u.date}</span>
                  <div style={styles.progressWrap}>
                    <div style={{...styles.progressBar, width: pct+"%"}}/>
                  </div>
                  <span style={styles.progressPct}>{pct}%</span>
                  <button style={{...styles.iconBtn,color:"#ff6b6b",marginLeft:"4px"}} onClick={() => del(u.id)} className="icon-btn">✕</button>
                </div>
                {u.tasks?.map((t,i) => (
                  <div key={i} style={styles.taskRow} onClick={() => toggleTask(u.id, i)}>
                    <span style={{...styles.taskCheck,...(t.done?styles.taskDone:{})}}>{t.done?"✓":"○"}</span>
                    <span style={{...styles.taskText,...(t.done?{textDecoration:"line-through",opacity:0.5}:{})}}>{t.text}</span>
                  </div>
                ))}
                {u.note && <p style={styles.updateNote}>"{u.note}"</p>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── STYLES ─────────────────────────────────────────────────────
const styles = {
  app: { minHeight:"100vh", background:"#0a0a0f", color:"#e8e8f0", fontFamily:"'Noto Sans Bengali', 'Segoe UI', sans-serif", position:"relative" },
  loader: { height:"100vh", display:"flex", alignItems:"center", justifyContent:"center", gap:"8px", background:"#0a0a0f" },
  loaderDot: { width:"10px", height:"10px", background:"#a78bfa", borderRadius:"50%", animation:"bounce 0.8s infinite alternate" },
  sidebar: { position:"fixed", top:0, left:0, height:"100vh", width:"220px", background:"#0f0f18", borderRight:"1px solid rgba(255,255,255,0.06)", zIndex:100, padding:"24px 0", display:"flex", flexDirection:"column", transition:"transform 0.3s cubic-bezier(0.4,0,0.2,1)" },
  sidebarLogo: { display:"flex", alignItems:"center", gap:"10px", padding:"0 20px 24px", borderBottom:"1px solid rgba(255,255,255,0.06)", marginBottom:"8px" },
  logoMark: { fontSize:"22px", color:"#a78bfa" },
  logoText: { fontWeight:"700", fontSize:"18px", letterSpacing:"-0.5px" },
  navBtn: { display:"flex", alignItems:"center", gap:"12px", padding:"12px 20px", background:"transparent", border:"none", color:"#888", cursor:"pointer", fontSize:"14px", width:"100%", textAlign:"left", transition:"all 0.2s", borderLeft:"3px solid transparent" },
  navBtnActive: { color:"#e8e8f0", background:"rgba(167,139,250,0.08)", borderLeftColor:"#a78bfa" },
  navIcon: { fontSize:"16px", width:"20px", textAlign:"center" },
  sidebarFooter: { marginTop:"auto", padding:"16px 20px", borderTop:"1px solid rgba(255,255,255,0.06)" },
  overlay: { position:"fixed", inset:0, background:"rgba(0,0,0,0.7)", zIndex:90 },
  header: { position:"sticky", top:0, height:"56px", background:"rgba(10,10,15,0.9)", backdropFilter:"blur(12px)", borderBottom:"1px solid rgba(255,255,255,0.06)", display:"flex", alignItems:"center", gap:"16px", padding:"0 20px", zIndex:80 },
  menuBtn: { width:"36px", height:"36px", display:"flex", flexDirection:"column", justifyContent:"center", gap:"5px", background:"transparent", border:"none", cursor:"pointer", padding:"4px" },
  headerTitle: { fontWeight:"600", fontSize:"16px", flex:1 },
  headerRight: { display:"flex", alignItems:"center", gap:"6px" },
  headerDot: { width:"8px", height:"8px", background:"#4ade80", borderRadius:"50%", boxShadow:"0 0 8px #4ade80" },
  main: { maxWidth:"900px", margin:"0 auto", padding:"0 16px 60px" },
  page: { paddingTop:"24px" },
  hero: { position:"relative", borderRadius:"20px", overflow:"hidden", background:"linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)", padding:"48px 32px", marginBottom:"24px", textAlign:"center" },
  heroGlow: { position:"absolute", top:"-40%", left:"50%", transform:"translateX(-50%)", width:"400px", height:"400px", background:"radial-gradient(circle, rgba(167,139,250,0.15) 0%, transparent 70%)", pointerEvents:"none" },
  heroContent: { position:"relative", zIndex:1 },
  heroAvatar: { width:"88px", height:"88px", borderRadius:"50%", background:"linear-gradient(135deg,#a78bfa,#60a5fa)", margin:"0 auto 16px", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"40px", border:"3px solid rgba(167,139,250,0.3)" },
  heroName: { fontSize:"28px", fontWeight:"800", margin:"0 0 6px", letterSpacing:"-0.5px" },
  heroTitle: { color:"#a78bfa", fontSize:"14px", marginBottom:"12px", letterSpacing:"1px", textTransform:"uppercase" },
  heroBio: { color:"#aaa", fontSize:"14px", lineHeight:"1.7", maxWidth:"500px", margin:"0 auto 20px" },
  heroSocials: { display:"flex", gap:"10px", justifyContent:"center", flexWrap:"wrap" },
  socialChip: { padding:"6px 16px", background:"rgba(255,255,255,0.08)", borderRadius:"20px", color:"#ccc", textDecoration:"none", fontSize:"13px", border:"1px solid rgba(255,255,255,0.1)", transition:"all 0.2s" },
  statsRow: { display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"12px", marginBottom:"24px" },
  statCard: { background:"#0f0f18", border:"1px solid rgba(255,255,255,0.06)", borderRadius:"14px", padding:"16px 12px", textAlign:"center", display:"flex", flexDirection:"column", gap:"4px" },
  statIcon: { fontSize:"18px", color:"#a78bfa" },
  statNum: { fontSize:"24px", fontWeight:"800", color:"#e8e8f0" },
  statLabel: { fontSize:"11px", color:"#666", textTransform:"uppercase", letterSpacing:"0.5px" },
  homeGrid: { display:"grid", gridTemplateColumns:"1fr 1fr", gap:"16px", marginBottom:"24px" },
  homeSection: { background:"#0f0f18", border:"1px solid rgba(255,255,255,0.06)", borderRadius:"16px", padding:"20px" },
  sectionHeader: { display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"16px" },
  sectionTitle: { fontWeight:"700", fontSize:"15px" },
  seeAllBtn: { background:"transparent", border:"none", color:"#a78bfa", cursor:"pointer", fontSize:"13px" },
  blogPreview: { padding:"12px 16px", background:"rgba(255,255,255,0.03)", borderRadius:"10px", marginBottom:"10px" },
  blogPreviewDate: { fontSize:"11px", color:"#666" },
  blogPreviewTitle: { fontWeight:"600", fontSize:"14px", margin:"4px 0", color:"#e8e8f0" },
  blogPreviewText: { fontSize:"13px", color:"#888", lineHeight:"1.5", margin:0 },
  updateCard: { background:"rgba(255,255,255,0.03)", borderRadius:"10px", padding:"14px" },
  updateHeader: { display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"10px" },
  updateMood: { fontSize:"22px" },
  updateDate: { fontSize:"11px", color:"#666" },
  taskRow: { display:"flex", alignItems:"center", gap:"8px", padding:"6px 0", cursor:"pointer" },
  taskCheck: { fontSize:"12px", color:"#666", width:"16px" },
  taskDone: { color:"#a78bfa" },
  taskText: { fontSize:"13px", color:"#ccc" },
  updateNote: { fontStyle:"italic", color:"#888", fontSize:"13px", marginTop:"10px", borderTop:"1px solid rgba(255,255,255,0.06)", paddingTop:"10px" },
  galleryPreviewGrid: { display:"grid", gridTemplateColumns:"1fr 1fr", gap:"8px" },
  galleryPreviewItem: { position:"relative", borderRadius:"10px", overflow:"hidden", aspectRatio:"1", cursor:"pointer" },
  galleryPreviewImg: { width:"100%", height:"100%", objectFit:"cover" },
  galleryPreviewOverlay: { position:"absolute", inset:0, background:"rgba(0,0,0,0.4)", display:"flex", alignItems:"flex-end", padding:"8px", opacity:0, transition:"opacity 0.2s" },
  pageHeader: { display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"20px" },
  pageTitle: { fontWeight:"800", fontSize:"22px", margin:0 },
  addBtn: { padding:"8px 18px", background:"linear-gradient(135deg,#7c3aed,#6d28d9)", border:"none", borderRadius:"10px", color:"#fff", cursor:"pointer", fontSize:"14px", fontWeight:"600" },
  profileCard: { background:"#0f0f18", border:"1px solid rgba(255,255,255,0.06)", borderRadius:"20px", overflow:"hidden" },
  profileBanner: { height:"140px", background:"linear-gradient(135deg,#7c3aed,#2563eb)", position:"relative" },
  profileBannerGrad: { position:"absolute", inset:0, background:"linear-gradient(135deg,rgba(124,58,237,0.8),rgba(37,99,235,0.8))" },
  profileAvatarWrap: { position:"absolute", bottom:"-40px", left:"32px" },
  profileAvatarImg: { width:"80px", height:"80px", borderRadius:"50%", objectFit:"cover", border:"4px solid #0f0f18" },
  profileAvatarPlaceholder: { width:"80px", height:"80px", borderRadius:"50%", background:"linear-gradient(135deg,#a78bfa,#60a5fa)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"36px", border:"4px solid #0f0f18" },
  profileBody: { padding:"56px 32px 32px" },
  profileName: { fontSize:"24px", fontWeight:"800", margin:"0 0 4px" },
  profileTitleText: { color:"#a78bfa", fontSize:"13px", marginBottom:"16px", textTransform:"uppercase", letterSpacing:"1px" },
  profileBioText: { color:"#aaa", lineHeight:"1.8", marginBottom:"24px", fontSize:"15px" },
  profileInfoGrid: { display:"grid", gap:"16px", marginBottom:"24px" },
  profileInfoItem: { display:"flex", alignItems:"center", gap:"12px" },
  infoIcon: { fontSize:"20px", width:"36px", textAlign:"center" },
  infoLabel: { fontSize:"11px", color:"#666", textTransform:"uppercase", letterSpacing:"0.5px" },
  infoVal: { fontSize:"14px", color:"#ccc" },
  socialLinks: { display:"flex", gap:"10px", flexWrap:"wrap", marginBottom:"24px" },
  socialLink: { padding:"6px 16px", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:"20px", color:"#ccc", textDecoration:"none", fontSize:"13px", textTransform:"capitalize" },
  editBtn: { padding:"10px 24px", background:"linear-gradient(135deg,#7c3aed,#6d28d9)", border:"none", borderRadius:"10px", color:"#fff", cursor:"pointer", fontSize:"14px", fontWeight:"600" },
  editForm: { },
  formTitle: { fontSize:"18px", fontWeight:"700", marginBottom:"20px" },
  formCard: { background:"#0f0f18", border:"1px solid rgba(167,139,250,0.2)", borderRadius:"16px", padding:"24px", marginBottom:"24px" },
  formGroup: { marginBottom:"14px" },
  formLabel: { display:"block", fontSize:"12px", color:"#888", marginBottom:"6px", textTransform:"uppercase", letterSpacing:"0.5px" },
  formInput: { width:"100%", background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.1)", borderRadius:"10px", padding:"10px 14px", color:"#e8e8f0", fontSize:"14px", boxSizing:"border-box", outline:"none" },
  formTextarea: { minHeight:"100px", resize:"vertical" },
  formBtns: { display:"flex", gap:"10px", marginTop:"20px" },
  saveBtn: { padding:"10px 24px", background:"linear-gradient(135deg,#7c3aed,#6d28d9)", border:"none", borderRadius:"10px", color:"#fff", cursor:"pointer", fontSize:"14px", fontWeight:"600" },
  cancelBtn: { padding:"10px 24px", background:"transparent", border:"1px solid rgba(255,255,255,0.1)", borderRadius:"10px", color:"#888", cursor:"pointer", fontSize:"14px" },
  blogGrid: { display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))", gap:"16px" },
  blogCard: { background:"#0f0f18", border:"1px solid rgba(255,255,255,0.06)", borderRadius:"16px", overflow:"hidden", transition:"transform 0.2s, border-color 0.2s" },
  blogCardBanner: { height:"80px" },
  blogCardBody: { padding:"16px" },
  blogMeta: { display:"flex", gap:"8px", alignItems:"center", flexWrap:"wrap", marginBottom:"8px" },
  blogDate: { fontSize:"11px", color:"#666" },
  tag: { fontSize:"11px", padding:"2px 8px", background:"rgba(167,139,250,0.15)", color:"#a78bfa", borderRadius:"20px" },
  blogCardTitle: { fontWeight:"700", fontSize:"15px", margin:"0 0 8px", color:"#e8e8f0" },
  blogCardExcerpt: { fontSize:"13px", color:"#888", lineHeight:"1.6", margin:"0 0 14px" },
  blogCardActions: { display:"flex", gap:"8px", alignItems:"center" },
  readBtn: { flex:1, padding:"6px 12px", background:"transparent", border:"1px solid rgba(255,255,255,0.1)", borderRadius:"8px", color:"#a78bfa", cursor:"pointer", fontSize:"13px" },
  iconBtn: { width:"30px", height:"30px", display:"flex", alignItems:"center", justifyContent:"center", background:"rgba(255,255,255,0.05)", border:"none", borderRadius:"8px", color:"#888", cursor:"pointer", fontSize:"14px" },
  backBtn: { background:"transparent", border:"none", color:"#a78bfa", cursor:"pointer", fontSize:"14px", marginBottom:"16px", padding:0 },
  blogFull: { background:"#0f0f18", border:"1px solid rgba(255,255,255,0.06)", borderRadius:"16px", overflow:"hidden" },
  blogFullBanner: { height:"160px" },
  blogFullBody: { padding:"32px" },
  blogFullTitle: { fontSize:"26px", fontWeight:"800", margin:"12px 0 20px" },
  blogFullContent: { fontSize:"15px", color:"#bbb", lineHeight:"2", whiteSpace:"pre-wrap" },
  galleryGrid: { display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(200px,1fr))", gap:"12px" },
  galleryItem: { position:"relative", borderRadius:"12px", overflow:"hidden", aspectRatio:"1", cursor:"pointer", background:"#0f0f18" },
  galleryImg: { width:"100%", height:"100%", objectFit:"cover", transition:"transform 0.3s" },
  galleryItemOverlay: { position:"absolute", bottom:0, left:0, right:0, background:"linear-gradient(transparent,rgba(0,0,0,0.8))", padding:"12px", display:"flex", alignItems:"center", justifyContent:"space-between" },
  galleryItemTitle: { fontSize:"13px", fontWeight:"600" },
  delGallery: { background:"rgba(255,107,107,0.2)", border:"none", color:"#ff6b6b", cursor:"pointer", borderRadius:"6px", width:"24px", height:"24px", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"12px" },
  lightbox: { position:"fixed", inset:0, background:"rgba(0,0,0,0.95)", zIndex:200, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", padding:"20px" },
  lightboxClose: { position:"absolute", top:"20px", right:"20px", background:"transparent", border:"none", color:"#fff", cursor:"pointer", fontSize:"24px" },
  lightboxImg: { maxWidth:"90vw", maxHeight:"75vh", borderRadius:"12px", objectFit:"contain" },
  lightboxCaption: { marginTop:"16px", textAlign:"center", color:"#ccc" },
  updatesTimeline: { display:"flex", flexDirection:"column", gap:"16px" },
  timelineItem: { display:"flex", gap:"16px", position:"relative" },
  timelineDot: { width:"44px", height:"44px", background:"rgba(167,139,250,0.1)", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"22px", flexShrink:0, border:"2px solid rgba(167,139,250,0.2)" },
  timelineContent: { flex:1, background:"#0f0f18", border:"1px solid rgba(255,255,255,0.06)", borderRadius:"14px", padding:"16px" },
  timelineHeader: { display:"flex", alignItems:"center", gap:"10px", marginBottom:"12px" },
  timelineDate: { fontWeight:"600", fontSize:"14px", color:"#a78bfa" },
  progressWrap: { flex:1, height:"4px", background:"rgba(255,255,255,0.06)", borderRadius:"2px", overflow:"hidden" },
  progressBar: { height:"100%", background:"linear-gradient(90deg,#7c3aed,#a78bfa)", borderRadius:"2px", transition:"width 0.5s" },
  progressPct: { fontSize:"12px", color:"#888", minWidth:"30px", textAlign:"right" },
  addTaskBtn: { background:"transparent", border:"1px dashed rgba(255,255,255,0.15)", borderRadius:"8px", color:"#888", cursor:"pointer", fontSize:"13px", padding:"6px 12px", marginTop:"4px" },
};

const css = `
@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Bengali:wght@400;600;700;800&display=swap');
* { margin:0; padding:0; box-sizing:border-box; }
body { background:#0a0a0f; overflow-x:hidden; }
@keyframes bounce { from { transform:translateY(0); } to { transform:translateY(-8px); } }
@keyframes fadeIn { from { opacity:0; transform:translateY(12px); } to { opacity:1; transform:translateY(0); } }
.fade-in { animation: fadeIn 0.4s ease forwards; }
.nav-btn:hover { color:#e8e8f0 !important; background:rgba(255,255,255,0.04) !important; }
.btn-primary:hover { transform:translateY(-1px); box-shadow:0 8px 20px rgba(124,58,237,0.4); }
.btn-ghost:hover { background:rgba(255,255,255,0.05) !important; }
.btn-outline:hover { background:rgba(167,139,250,0.1) !important; }
.blog-card:hover { transform:translateY(-3px); border-color:rgba(167,139,250,0.2) !important; }
.gallery-item:hover img { transform:scale(1.05); }
.gallery-item:hover .gallery-overlay { opacity:1; }
.gallery-thumb:hover .gallery-preview-overlay { opacity:1 !important; }
.timeline-item:not(:last-child)::before { content:''; position:absolute; left:22px; top:50px; bottom:-16px; width:2px; background:rgba(167,139,250,0.1); }
.form-input:focus { border-color:rgba(167,139,250,0.5) !important; background:rgba(255,255,255,0.07) !important; }
.chip:hover { background:rgba(255,255,255,0.15) !important; }
.icon-btn:hover { background:rgba(255,255,255,0.1) !important; }
.stat-card { transition:transform 0.2s; }
.stat-card:hover { transform:translateY(-2px); }
.back-btn:hover { text-decoration:underline; }
.social-link:hover { background:rgba(167,139,250,0.1) !important; border-color:rgba(167,139,250,0.3) !important; }
@media (max-width:600px) {
  .stats-row { grid-template-columns:1fr 1fr !important; }
  .home-grid { grid-template-columns:1fr !important; }
  .gallery-grid { grid-template-columns:1fr 1fr !important; }
}
`;
