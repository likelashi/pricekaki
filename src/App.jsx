import { useState, useCallback, useRef } from "react";

/* ═══════════════════════════════════════════════════════════════════════
   PRICEKAKI — Singapore Supermarket Price Comparison
   Stores: FairPrice · Cold Storage · Giant · Sheng Siong · Don Don Donki
   ═══════════════════════════════════════════════════════════════════════ */

const STORES = ["FairPrice", "Cold Storage", "Giant", "Sheng Siong", "Don Don Donki"];

const STORE_META = {
  "FairPrice":      { c: "#00843D", bg: "#e8f5ef", l: "FP" },
  "Cold Storage":   { c: "#8B1A2B", bg: "#fce8ec", l: "CS" },
  "Giant":          { c: "#D32F2F", bg: "#fdeaea", l: "Gi" },
  "Sheng Siong":    { c: "#E65100", bg: "#fff3e0", l: "SS" },
  "Don Don Donki":  { c: "#F9A825", bg: "#fff8e1", l: "DD" },
};

const CATEGORIES = ["All", "Rice & Noodles", "Dairy & Eggs", "Drinks", "Snacks", "Household", "Fresh"];

const CATALOG = {
  rice: [
    { id:"r1", name:"Royal Umbrella Thai Hom Mali Rice 10kg", price:28.90, store:"FairPrice", cat:"Rice & Noodles", img:"🍚", reviews:1243 },
    { id:"r2", name:"Royal Umbrella Thai Hom Mali Rice 10kg", price:31.50, store:"Cold Storage", cat:"Rice & Noodles", img:"🍚", reviews:892 },
    { id:"r3", name:"Royal Umbrella Thai Jasmine Rice 10kg", price:27.95, store:"Giant", cat:"Rice & Noodles", img:"🍚", reviews:2104 },
    { id:"r4", name:"Royal Umbrella Thai Hom Mali Rice 10kg", price:29.80, store:"Sheng Siong", cat:"Rice & Noodles", img:"🍚", reviews:1567 },
    { id:"r5", name:"SongHe Thai Hom Mali Rice 10kg", price:26.90, store:"Don Don Donki", cat:"Rice & Noodles", img:"🍚", reviews:743 },
    { id:"r6", name:"SongHe Noble Pine Crane Rice 5kg", price:13.50, store:"FairPrice", cat:"Rice & Noodles", img:"🍚", reviews:3201 },
  ],
  eggs: [
    { id:"e1", name:"Pasar Fresh Eggs 10s", price:2.75, store:"FairPrice", cat:"Dairy & Eggs", img:"🥚", reviews:5621 },
    { id:"e2", name:"Dutch Lady Fresh Eggs 10s", price:3.20, store:"Cold Storage", cat:"Dairy & Eggs", img:"🥚", reviews:1832 },
    { id:"e3", name:"Giant Free Range Eggs 10s", price:4.50, store:"Giant", cat:"Dairy & Eggs", img:"🥚", reviews:921 },
    { id:"e4", name:"Pasar Fresh Eggs 10s", price:2.65, store:"Sheng Siong", cat:"Dairy & Eggs", img:"🥚", reviews:4102 },
    { id:"e5", name:"Sakura Fresh Eggs 10s", price:2.90, store:"Don Don Donki", cat:"Dairy & Eggs", img:"🥚", reviews:2341 },
  ],
  milk: [
    { id:"m1", name:"Meiji Fresh Milk 2L", price:6.90, store:"FairPrice", cat:"Dairy & Eggs", img:"🥛", reviews:3450 },
    { id:"m2", name:"Meiji Fresh Milk 2L", price:7.50, store:"Cold Storage", cat:"Dairy & Eggs", img:"🥛", reviews:2103 },
    { id:"m3", name:"Marigold HL Low Fat Milk 2L", price:6.45, store:"Giant", cat:"Dairy & Eggs", img:"🥛", reviews:4521 },
    { id:"m4", name:"Marigold HL Low Fat Milk 2L", price:6.20, store:"Sheng Siong", cat:"Dairy & Eggs", img:"🥛", reviews:3892 },
    { id:"m5", name:"Hokkaido Fresh Milk 1L", price:8.90, store:"Don Don Donki", cat:"Dairy & Eggs", img:"🥛", reviews:6721 },
    { id:"m6", name:"Meiji Fresh Milk 1L", price:4.20, store:"FairPrice", cat:"Dairy & Eggs", img:"🥛", reviews:5102 },
  ],
  "instant noodles": [
    { id:"n1", name:"Maggi 2-Minute Curry Noodles 5×79g", price:2.95, store:"FairPrice", cat:"Rice & Noodles", img:"🍜", reviews:8921 },
    { id:"n2", name:"Nissin Cup Noodles Assorted 4×75g", price:4.20, store:"Cold Storage", cat:"Rice & Noodles", img:"🍜", reviews:3452 },
    { id:"n3", name:"Maggi 2-Minute Curry Noodles 5×79g", price:2.75, store:"Giant", cat:"Rice & Noodles", img:"🍜", reviews:7102 },
    { id:"n4", name:"Maggi 2-Minute Curry Noodles 5×79g", price:2.80, store:"Sheng Siong", cat:"Rice & Noodles", img:"🍜", reviews:6543 },
    { id:"n5", name:"Nissin Donbei Udon 96g", price:3.50, store:"Don Don Donki", cat:"Rice & Noodles", img:"🍜", reviews:4210 },
  ],
  chicken: [
    { id:"c1", name:"Pasar Fresh Chicken Breast 500g", price:5.90, store:"FairPrice", cat:"Fresh", img:"🍗", reviews:2341 },
    { id:"c2", name:"Kee Song Chicken Breast 500g", price:7.50, store:"Cold Storage", cat:"Fresh", img:"🍗", reviews:1203 },
    { id:"c3", name:"Fresh Chicken Breast 500g", price:5.50, store:"Giant", cat:"Fresh", img:"🍗", reviews:3102 },
    { id:"c4", name:"Fresh Chicken Breast 500g", price:5.20, store:"Sheng Siong", cat:"Fresh", img:"🍗", reviews:4521 },
  ],
  "cooking oil": [
    { id:"o1", name:"Knife Brand Cooking Oil 2L", price:7.90, store:"FairPrice", cat:"Household", img:"🫒", reviews:3210 },
    { id:"o2", name:"Bertolli Extra Virgin Olive Oil 1L", price:16.90, store:"Cold Storage", cat:"Household", img:"🫒", reviews:1892 },
    { id:"o3", name:"Knife Brand Cooking Oil 2L", price:7.50, store:"Giant", cat:"Household", img:"🫒", reviews:4102 },
    { id:"o4", name:"Knife Brand Cooking Oil 2L", price:7.35, store:"Sheng Siong", cat:"Household", img:"🫒", reviews:5432 },
    { id:"o5", name:"Nissin Sesame Oil 600ml", price:6.90, store:"Don Don Donki", cat:"Household", img:"🫒", reviews:2103 },
  ],
  coke: [
    { id:"ck1", name:"Coca-Cola Original 24×320ml", price:13.90, store:"FairPrice", cat:"Drinks", img:"🥤", reviews:7892 },
    { id:"ck2", name:"Coca-Cola Original 24×320ml", price:15.50, store:"Cold Storage", cat:"Drinks", img:"🥤", reviews:3210 },
    { id:"ck3", name:"Coca-Cola Original 24×320ml", price:12.90, store:"Giant", cat:"Drinks", img:"🥤", reviews:6543 },
    { id:"ck4", name:"Coca-Cola Original 24×320ml", price:13.50, store:"Sheng Siong", cat:"Drinks", img:"🥤", reviews:5432 },
  ],
  tissue: [
    { id:"t1", name:"Kleenex Ultra Soft Bath Tissue 20×200s", price:15.90, store:"FairPrice", cat:"Household", img:"🧻", reviews:9102 },
    { id:"t2", name:"Kleenex Ultra Soft Bath Tissue 20×200s", price:17.50, store:"Cold Storage", cat:"Household", img:"🧻", reviews:4321 },
    { id:"t3", name:"Kleenex Ultra Soft Bath Tissue 20×200s", price:14.90, store:"Giant", cat:"Household", img:"🧻", reviews:8765 },
    { id:"t4", name:"Vinda Deluxe Soft Bath Tissue 16×200s", price:11.90, store:"Sheng Siong", cat:"Household", img:"🧻", reviews:6543 },
  ],
  chips: [
    { id:"ch1", name:"Lay's Classic Potato Chips 184g", price:4.50, store:"FairPrice", cat:"Snacks", img:"🍟", reviews:3210 },
    { id:"ch2", name:"Lay's Classic Potato Chips 184g", price:4.90, store:"Cold Storage", cat:"Snacks", img:"🍟", reviews:1892 },
    { id:"ch3", name:"Calbee Hot & Spicy Chips 80g", price:2.10, store:"Giant", cat:"Snacks", img:"🍟", reviews:5432 },
    { id:"ch4", name:"Calbee Hot & Spicy Chips 80g", price:1.95, store:"Sheng Siong", cat:"Snacks", img:"🍟", reviews:7654 },
    { id:"ch5", name:"Jagabee Butter Soy Sauce 75g", price:3.90, store:"Don Don Donki", cat:"Snacks", img:"🍟", reviews:4521 },
  ],
};

function mockSearch(query) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const q = query.toLowerCase().trim();
      for (const [key, items] of Object.entries(CATALOG)) {
        if (q.includes(key) || key.includes(q)) return resolve(items);
      }
      // fuzzy: partial match
      for (const [key, items] of Object.entries(CATALOG)) {
        if (key.split(" ").some(w => q.includes(w)) || q.split(" ").some(w => key.includes(w))) return resolve(items);
      }
      resolve([]);
    }, 600 + Math.random() * 500);
  });
}

export default function App() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [sort, setSort] = useState("low");
  const [stores, setStores] = useState(new Set(STORES));
  const [cat, setCat] = useState("All");
  const inputRef = useRef(null);

  const search = useCallback(async (q) => {
    if (!q.trim()) return;
    setLoading(true); setSearched(true);
    const d = await mockSearch(q);
    setResults(d); setLoading(false);
  }, []);

  const submit = (e) => { e.preventDefault(); search(query); };
  const quick = (t) => { setQuery(t); search(t); };

  const toggle = (s) => setStores(p => {
    const n = new Set(p);
    n.has(s) ? (n.size > 1 && n.delete(s)) : n.add(s);
    return n;
  });

  const filtered = results
    .filter(p => stores.has(p.store))
    .filter(p => cat === "All" || p.cat === cat)
    .sort((a, b) => sort === "low" ? a.price - b.price : b.price - a.price);

  const lo = filtered.length ? Math.min(...filtered.map(p => p.price)) : 0;
  const hi = filtered.length ? Math.max(...filtered.map(p => p.price)) : 0;

  const activeCats = ["All", ...new Set(results.map(p => p.cat))];

  return (
    <div className="root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700&display=swap');
        :root {
          --white:#ffffff; --cream:#fafaf8; --sand:#f3f2ee;
          --stone:#e6e4df; --muted:#b5b1a8; --dim:#8a857b;
          --ink:#2c2a25; --charcoal:#1a1916;
          --green:#16a34a; --green-soft:#dcfce7; --green-deep:#15803d;
          --r:16px; --r2:12px; --r3:24px;
        }
        *{box-sizing:border-box;margin:0;padding:0}
        .root{min-height:100vh;background:var(--cream);font-family:'Outfit',system-ui,sans-serif;color:var(--ink);overflow-x:hidden}
        @keyframes up{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
        @keyframes fade{from{opacity:0}to{opacity:1}}
        @keyframes glow{0%,100%{opacity:.4}50%{opacity:.7}}
        @keyframes shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}
        .au{animation:up .5s cubic-bezier(.16,1,.3,1) both}
        .af{animation:fade .4s ease both}
        .sk{background:linear-gradient(110deg,var(--sand) 30%,var(--stone) 50%,var(--sand) 70%);background-size:300% 100%;animation:shimmer 2s ease-in-out infinite;border-radius:var(--r2)}
        .lc{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}
        input:focus{outline:none}
        input::placeholder{color:var(--muted)}

        .card{
          background:var(--white);border-radius:var(--r);
          box-shadow:0 1px 3px rgba(0,0,0,.04),0 0 0 1px rgba(0,0,0,.03);
          transition:box-shadow .3s,transform .3s;position:relative;
        }
        .card:hover{
          box-shadow:0 8px 30px rgba(0,0,0,.08),0 0 0 1px rgba(0,0,0,.04);
          transform:translateY(-3px);
        }

        .chip{
          font-family:inherit;font-size:13px;font-weight:500;
          border:1.5px solid var(--stone);background:var(--white);color:var(--dim);
          border-radius:100px;padding:7px 16px;cursor:pointer;transition:all .2s;
          white-space:nowrap;
        }
        .chip:hover{border-color:var(--muted);color:var(--ink)}
        .chip.on{border-color:var(--green);background:var(--green-soft);color:var(--green-deep);font-weight:600}

        .store-chip{
          font-family:inherit;font-size:12px;font-weight:600;
          border:1.5px solid var(--stone);background:var(--white);
          border-radius:8px;padding:5px 10px;cursor:pointer;transition:all .2s;
          display:flex;align-items:center;gap:6px;
        }
        .store-chip.on{border-color:currentColor;background:currentColor;color:white !important}
        .store-chip.on .sl{background:rgba(255,255,255,.3);color:white}

        .btn{
          font-family:inherit;font-weight:600;border:none;cursor:pointer;
          transition:all .2s;display:inline-flex;align-items:center;gap:6px;
        }

        .hero-bg{
          position:absolute;top:0;left:0;right:0;bottom:0;overflow:hidden;z-index:0;
        }
        .hero-bg::before{
          content:'';position:absolute;width:600px;height:600px;
          top:-200px;right:-100px;
          background:radial-gradient(circle,rgba(22,163,74,.08) 0%,transparent 70%);
          animation:glow 6s ease-in-out infinite;
        }
        .hero-bg::after{
          content:'';position:absolute;width:500px;height:500px;
          bottom:-250px;left:-150px;
          background:radial-gradient(circle,rgba(22,163,74,.05) 0%,transparent 70%);
          animation:glow 8s ease-in-out infinite 2s;
        }

        .price-bar{height:3px;border-radius:3px;background:var(--sand);overflow:hidden;margin-top:8px}
        .price-fill{height:100%;border-radius:3px;transition:width .5s cubic-bezier(.16,1,.3,1)}

        .mono{font-family:'JetBrains Mono',monospace}

        @media(max-width:640px){
          .grid{grid-template-columns:1fr !important}
          .toolbar-row{flex-direction:column;align-items:stretch !important}
        }
      `}</style>

      {/* ─── NAV ─── */}
      <nav style={{position:"sticky",top:0,zIndex:50,background:"rgba(250,250,248,.82)",backdropFilter:"blur(20px) saturate(1.5)",borderBottom:"1px solid rgba(0,0,0,.05)"}}>
        <div style={{maxWidth:1100,margin:"0 auto",padding:"0 28px",height:60,display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <div style={{width:36,height:36,borderRadius:10,background:"var(--green)",display:"flex",alignItems:"center",justifyContent:"center"}}>
              <span style={{color:"white",fontSize:18}}>🛒</span>
            </div>
            <div>
              <span style={{fontWeight:700,fontSize:18,color:"var(--charcoal)",letterSpacing:"-.5px",lineHeight:1}}>PriceKaki</span>
              <p style={{fontSize:11,color:"var(--muted)",fontWeight:500,marginTop:1,letterSpacing:".3px"}}>SG Supermarket Prices</p>
            </div>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:4}}>
            {STORES.map(s=>(
              <div key={s} title={s} style={{width:7,height:7,borderRadius:"50%",background:STORE_META[s].c,opacity:stores.has(s)?1:.15,transition:"opacity .3s"}}/>
            ))}
          </div>
        </div>
      </nav>

      {/* ─── HERO ─── */}
      <div style={{position:"relative",transition:"all .55s cubic-bezier(.16,1,.3,1)",padding:searched?"24px 28px 0":"80px 28px 0",maxWidth:1100,margin:"0 auto"}}>
        {!searched && <div className="hero-bg"/>}
        {!searched && (
          <div style={{position:"relative",textAlign:"center",marginBottom:44,zIndex:1}} className="af">
            <div style={{display:"inline-flex",alignItems:"center",gap:6,background:"var(--green-soft)",borderRadius:100,padding:"6px 16px",marginBottom:20}}>
              <span style={{width:6,height:6,borderRadius:"50%",background:"var(--green)"}}/>
              <span style={{fontSize:12,fontWeight:600,color:"var(--green-deep)",letterSpacing:".3px"}}>Compare 5 major supermarkets</span>
            </div>
            <h1 style={{fontSize:48,fontWeight:800,color:"var(--charcoal)",letterSpacing:"-2px",lineHeight:1.05,marginBottom:16}}>
              Save on every<br/>grocery run.
            </h1>
            <p style={{fontSize:16,color:"var(--dim)",maxWidth:400,margin:"0 auto",lineHeight:1.6,fontWeight:400}}>
              Compare prices across FairPrice, Cold Storage, Giant, Sheng Siong & Don Don Donki.
            </p>
          </div>
        )}

        {/* Search bar */}
        <form onSubmit={submit} style={{maxWidth:560,margin:"0 auto",position:"relative",zIndex:1}}>
          <div style={{position:"relative"}}>
            <svg style={{position:"absolute",left:20,top:"50%",transform:"translateY(-50%)",color:"var(--muted)"}} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <input ref={inputRef} type="text" value={query} onChange={e=>setQuery(e.target.value)}
              placeholder="Search groceries — eggs, rice, milk..."
              style={{width:"100%",padding:"17px 120px 17px 52px",borderRadius:16,border:"1.5px solid var(--stone)",fontSize:15,fontFamily:"inherit",fontWeight:500,color:"var(--ink)",background:"var(--white)",boxShadow:"0 2px 8px rgba(0,0,0,.03)",transition:"all .25s"}}
              onFocus={e=>{e.target.style.borderColor="var(--green)";e.target.style.boxShadow="0 0 0 3px rgba(22,163,74,.1),0 4px 16px rgba(0,0,0,.05)"}}
              onBlur={e=>{e.target.style.borderColor="var(--stone)";e.target.style.boxShadow="0 2px 8px rgba(0,0,0,.03)"}}
            />
            <button type="submit" className="btn" style={{position:"absolute",right:7,top:"50%",transform:"translateY(-50%)",background:"var(--green)",color:"white",borderRadius:11,padding:"11px 22px",fontSize:14}}>Search</button>
          </div>
        </form>

        {!searched && (
          <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,marginTop:20,flexWrap:"wrap",position:"relative",zIndex:1}} className="af" >
            <span style={{fontSize:12,color:"var(--muted)",fontWeight:500}}>Popular:</span>
            {["eggs","rice","milk","chicken","instant noodles","tissue","chips","cooking oil","coke"].map(t=>(
              <button key={t} onClick={()=>quick(t)} className="chip">{t}</button>
            ))}
          </div>
        )}
      </div>

      {/* ─── RESULTS ─── */}
      {searched && (
        <div style={{maxWidth:1100,margin:"0 auto",padding:"20px 28px 80px"}}>

          {/* Toolbar */}
          <div className="toolbar-row" style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16,gap:12,flexWrap:"wrap"}}>
            <div style={{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"}}>
              <span style={{fontSize:13,color:"var(--dim)",fontWeight:500}}>
                {loading ? "Searching..." : `${filtered.length} results`}
              </span>
              {/* Category chips */}
              {!loading && results.length > 0 && activeCats.map(c => (
                <button key={c} className={`chip${cat === c ? " on" : ""}`} onClick={() => setCat(c)} style={{fontSize:12,padding:"5px 12px"}}>{c}</button>
              ))}
            </div>
            <div style={{display:"flex",alignItems:"center",gap:6,flexWrap:"wrap"}}>
              {STORES.map(s => {
                const m = STORE_META[s], on = stores.has(s);
                return (
                  <button key={s} onClick={() => toggle(s)}
                    className={`store-chip${on ? " on" : ""}`}
                    style={{color: on ? m.c : "var(--dim)", borderColor: on ? m.c : undefined, background: on ? m.bg : undefined}}
                  >
                    <span className="sl" style={{width:18,height:18,borderRadius:5,background:on?m.c+"22":"var(--sand)",color:on?m.c:"var(--muted)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:700,transition:"all .2s"}}>{m.l}</span>
                  </button>
                );
              })}
              <div style={{width:1,height:22,background:"var(--stone)",margin:"0 2px"}}/>
              <select value={sort} onChange={e=>setSort(e.target.value)} style={{fontSize:12,fontWeight:600,fontFamily:"inherit",color:"var(--dim)",background:"var(--white)",border:"1.5px solid var(--stone)",borderRadius:8,padding:"6px 26px 6px 10px",cursor:"pointer",appearance:"none",backgroundImage:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='10' viewBox='0 0 24 24' fill='none' stroke='%238a857b' stroke-width='3'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,backgroundRepeat:"no-repeat",backgroundPosition:"right 8px center"}}>
                <option value="low">Price ↑</option>
                <option value="high">Price ↓</option>
              </select>
            </div>
          </div>

          {/* Loading */}
          {loading && (
            <div className="grid" style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:14}}>
              {[1,2,3,4,5,6].map(i=><Skel key={i}/>)}
            </div>
          )}

          {/* Cards */}
          {!loading && filtered.length > 0 && (
            <div className="grid" style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:14}}>
              {filtered.map((p,i)=><Card key={p.id} p={p} best={p.price===lo} lo={lo} hi={hi} i={i}/>)}
            </div>
          )}

          {/* Empty */}
          {!loading && filtered.length === 0 && <EmptyState q={query} go={quick}/>}

          {/* Savings */}
          {!loading && filtered.length >= 2 && (
            <div className="au" style={{animationDelay:".3s",marginTop:20,padding:"22px 28px",background:"var(--green-soft)",borderRadius:"var(--r)",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:12,boxShadow:"0 0 0 1px rgba(22,163,74,.08)"}}>
              <div>
                <p style={{fontSize:14,fontWeight:700,color:"var(--green-deep)"}}>💰 You could save</p>
                <p style={{fontSize:12,color:"#16a34a",marginTop:2,fontWeight:400}}>Between the cheapest and most expensive option</p>
              </div>
              <span className="mono" style={{fontSize:30,fontWeight:700,color:"var(--green-deep)",letterSpacing:"-1px"}}>
                ${(hi - lo).toFixed(2)}
              </span>
            </div>
          )}
        </div>
      )}

      {/* ─── FOOTER ─── */}
      <footer style={{borderTop:"1px solid var(--stone)",padding:"24px 28px",background:"var(--white)"}}>
        <div style={{maxWidth:1100,margin:"0 auto",display:"flex",alignItems:"center",justifyContent:"space-between",fontSize:12,color:"var(--muted)"}}>
          <span style={{fontWeight:600}}>PriceKaki</span>
          <span>Demo with mock data · Prices may vary</span>
        </div>
      </footer>
    </div>
  );
}

/* ─── PRODUCT CARD ─── */
function Card({ p, best, lo, hi, i }) {
  const m = STORE_META[p.store];
  const range = hi - lo || 1;
  const pct = ((p.price - lo) / range) * 100;
  const barColor = pct < 30 ? "var(--green)" : pct < 70 ? "#eab308" : "#ef4444";

  return (
    <div className="card au" style={{animationDelay:`${i*55}ms`,padding:0,overflow:"hidden"}}>
      {best && (
        <div style={{position:"absolute",top:14,right:14,zIndex:2,background:"var(--green)",color:"white",fontSize:10,fontWeight:700,letterSpacing:".5px",padding:"4px 10px",borderRadius:8,boxShadow:"0 2px 8px rgba(22,163,74,.25)"}}>
          CHEAPEST
        </div>
      )}

      {/* Emoji product visual */}
      <div style={{background:"var(--sand)",padding:"32px 20px",textAlign:"center",borderBottom:"1px solid rgba(0,0,0,.04)"}}>
        <span style={{fontSize:52,filter:"drop-shadow(0 2px 4px rgba(0,0,0,.08))"}}>{p.img}</span>
      </div>

      {/* Content */}
      <div style={{padding:"16px 20px 20px"}}>
        {/* Store badge */}
        <div style={{display:"flex",alignItems:"center",gap:7,marginBottom:10}}>
          <span style={{width:22,height:22,borderRadius:6,background:m.c,color:"white",display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,fontWeight:700,letterSpacing:"-.3px"}}>{m.l}</span>
          <span style={{fontSize:12,fontWeight:600,color:m.c}}>{p.store}</span>
          <span style={{fontSize:11,color:"var(--muted)",marginLeft:"auto"}}>{p.reviews.toLocaleString()} reviews</span>
        </div>

        {/* Name */}
        <h3 className="lc" style={{fontSize:14,fontWeight:600,color:"var(--charcoal)",lineHeight:1.4,minHeight:"2.8em",marginBottom:12}}>
          {p.name}
        </h3>

        {/* Price row */}
        <div style={{display:"flex",alignItems:"flex-end",justifyContent:"space-between"}}>
          <div>
            <span style={{fontSize:10,fontWeight:500,color:"var(--muted)",display:"block",marginBottom:2,textTransform:"uppercase",letterSpacing:".5px"}}>Price</span>
            <span className="mono" style={{fontSize:28,fontWeight:700,color:"var(--charcoal)",lineHeight:1,letterSpacing:"-1.5px"}}>
              ${p.price.toFixed(2)}
            </span>
          </div>
          <a href="#" style={{display:"inline-flex",alignItems:"center",gap:5,background:"var(--charcoal)",color:"white",fontSize:12,fontWeight:600,fontFamily:"'Outfit',sans-serif",padding:"10px 16px",borderRadius:10,textDecoration:"none",transition:"background .2s"}}
            onMouseEnter={e=>e.currentTarget.style.background="#444"}
            onMouseLeave={e=>e.currentTarget.style.background="var(--charcoal)"}
          >
            View
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>
          </a>
        </div>

        {/* Price position bar */}
        <div className="price-bar">
          <div className="price-fill" style={{width:`${Math.max(8, 100 - pct)}%`,background:barColor}}/>
        </div>
        <div style={{display:"flex",justifyContent:"space-between",marginTop:4}}>
          <span style={{fontSize:10,color:"var(--muted)"}}>${lo.toFixed(2)}</span>
          <span style={{fontSize:10,color:"var(--muted)"}}>${hi.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}

/* ─── SKELETON ─── */
function Skel() {
  return (
    <div className="card" style={{overflow:"hidden"}}>
      <div className="sk" style={{height:130,borderRadius:0}}/>
      <div style={{padding:"16px 20px 20px"}}>
        <div className="sk" style={{height:12,width:"45%",marginBottom:10}}/>
        <div className="sk" style={{height:14,width:"90%",marginBottom:6}}/>
        <div className="sk" style={{height:14,width:"70%",marginBottom:16}}/>
        <div style={{display:"flex",justifyContent:"space-between"}}>
          <div className="sk" style={{height:30,width:80}}/>
          <div className="sk" style={{height:38,width:72,borderRadius:10}}/>
        </div>
      </div>
    </div>
  );
}

/* ─── EMPTY ─── */
function EmptyState({ q, go }) {
  return (
    <div className="af" style={{textAlign:"center",padding:"80px 24px"}}>
      <div style={{width:72,height:72,borderRadius:20,background:"var(--sand)",margin:"0 auto 24px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:32}}>🔍</div>
      <h3 style={{fontSize:20,fontWeight:700,color:"var(--charcoal)",marginBottom:8}}>No results for "{q}"</h3>
      <p style={{fontSize:14,color:"var(--dim)",maxWidth:360,margin:"0 auto 24px",lineHeight:1.6}}>
        Try searching for common grocery items.
      </p>
      <div style={{display:"flex",gap:8,justifyContent:"center",flexWrap:"wrap"}}>
        {["eggs","rice","milk","chicken","chips"].map(t=>(
          <button key={t} onClick={()=>go(t)} className="chip">{t}</button>
        ))}
      </div>
    </div>
  );
}
