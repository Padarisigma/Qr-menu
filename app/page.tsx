"use client";
import { useState } from "react";
import { menuItems } from "./data/menu";
import { useCart } from "./context/CartContext";
import type { MenuItem } from "./data/menu";

const fmt = (n: number) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");

const TAGS = [
  { id: "all", ru: "Всё меню", en: "All", tj: "Ҳама" },
  { id: "popular", ru: "Популярное", en: "Popular", tj: "Маъмул" },
  { id: "spicy", ru: "Острое", en: "Spicy", tj: "Тунд" },
  { id: "breakfast", ru: "Завтраки", en: "Breakfast", tj: "Наҳорӣ" },
  { id: "soups", ru: "Супы", en: "Soups", tj: "Шӯрбо" },
  { id: "mains", ru: "Основные", en: "Mains", tj: "Асосӣ" },
  { id: "drinks", ru: "Напитки", en: "Drinks", tj: "Нӯшокӣ" },
  { id: "desserts", ru: "Десерты", en: "Desserts", tj: "Ширинӣ" },
];

const STORIES = [
  {
    emoji: "🍜",
    title: { ru: "История Том Яма", en: "The Story of Tom Yum", tj: "Таърихи Том Ям" },
    text: { ru: "Том Ям родился в Таиланде более 200 лет назад как суп рыбаков. Сегодня он входит в список 50 лучших блюд мира по версии CNN Travel.", en: "Tom Yum was born in Thailand over 200 years ago as a fisherman's soup. Today it's on CNN Travel's list of the world's 50 best dishes.", tj: "Том Ям зиёда аз 200 сол пеш дар Таиланд ҳамчун шӯрбои моҳигирон таваллуд шуд." },
  },
  {
    emoji: "🥩",
    title: { ru: "Секрет мраморной говядины", en: "The Secret of Wagyu", tj: "Сирри гӯшти мармарӣ" },
    text: { ru: "Мраморность формируется за счёт особого кормления. Чем тоньше жировые прожилки — тем нежнее вкус.", en: "Marbling forms through special feeding. The finer the fat veins, the more tender the flavor.", tj: "Мармарии гӯшт аз тарзи хӯрокдиҳии махсус ба вуҷуд меояд." },
  },
  {
    emoji: "☕",
    title: { ru: "Почему кофе горький?", en: "Why is Coffee Bitter?", tj: "Чаро қаҳва талх аст?" },
    text: { ru: "Горечь кофе — это хлорогеновые кислоты и кофеин. Темнее обжарка — мягче горечь.", en: "Coffee bitterness comes from chlorogenic acids and caffeine. Darker roasts soften the bitterness.", tj: "Талхии қаҳва аз кислотаҳои хлорогенӣ ва кофеин аст." },
  },
  {
    emoji: "🍝",
    title: { ru: "Паста — не итальянская?", en: "Pasta — Not Italian?", tj: "Паста — итолиявӣ нест?" },
    text: { ru: "По одной из версий, пасту привёз в Италию Марко Поло из Китая в XIII веке.", en: "One version says Marco Polo brought pasta to Italy from China in the 13th century.", tj: "Тибқи як нусха, Марко Поло дар асри 13 паста аз Чин ба Италия овард." },
  },
];

type Lang = "ru" | "en" | "tj";
type Screen = "landing" | "menu" | "cart" | "stories";

export default function MenuPage() {
  const [screen, setScreen] = useState<Screen>("landing");
  const [lang, setLang] = useState<Lang>("ru");
  const [activeTag, setActiveTag] = useState("all");
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [waiterMsg, setWaiterMsg] = useState(false);
  const [storyOpen, setStoryOpen] = useState<number | null>(null);
  const { items, addItem, updateQuantity, removeItem, total, count } = useCart();

  const SERVICE_FEE = Math.round(total * 0.1);
  const GRAND_TOTAL = total + SERVICE_FEE;

  const filtered = menuItems.filter((item) => {
    if (activeTag === "all") return true;
    if (activeTag === "popular") return item.popular;
    if (activeTag === "spicy") return item.spicy;
    return item.category === activeTag;
  });

  const callWaiter = () => {
    setWaiterMsg(true);
    setTimeout(() => setWaiterMsg(false), 4000);
  };

  const L = (obj: { ru: string; en: string; tj: string }) => obj[lang];

  const ui = {
    welcome: { ru: "Добро пожаловать", en: "Welcome", tj: "Хуш омадед" },
    subtitle: { ru: "Стол №4 · Сканируйте. Выбирайте. Наслаждайтесь.", en: "Table #4 · Scan. Choose. Enjoy.", tj: "Миз №4 · Скан. Интихоб. Лаззат." },
    viewMenu: { ru: "Смотреть меню", en: "View Menu", tj: "Меню дидан" },
    callWaiter: { ru: "Вызвать официанта", en: "Call Waiter", tj: "Гарсон даъват кардан" },
    waiterComing: { ru: "Официант уже идёт! 👋", en: "Waiter is on the way! 👋", tj: "Гарсон меояд! 👋" },
    menu: { ru: "Меню", en: "Menu", tj: "Меню" },
    cart: { ru: "Корзина", en: "Cart", tj: "Сабад" },
    stories: { ru: "Истории", en: "Stories", tj: "Ҳикояҳо" },
    addToCart: { ru: "Добавить в корзину", en: "Add to Cart", tj: "Ба сабад илова кардан" },
    composition: { ru: "Состав", en: "Ingredients", tj: "Таркиб" },
    yourOrder: { ru: "Ваш заказ", en: "Your Order", tj: "Фармоиши шумо" },
    subtotal: { ru: "Сумма блюд", en: "Subtotal", tj: "Маблағ" },
    service: { ru: "Обслуживание (10%)", en: "Service (10%)", tj: "Хизмат (10%)" },
    grandTotal: { ru: "Итого", en: "Total", tj: "Ҷамъ" },
    emptyCart: { ru: "Корзина пуста", en: "Cart is empty", tj: "Сабад холист" },
    goToMenu: { ru: "Перейти в меню", en: "Go to Menu", tj: "Ба меню рафтан" },
    table: { ru: "Стол №4", en: "Table #4", tj: "Миз №4" },
    foodStories: { ru: "Истории блюд", en: "Food Stories", tj: "Ҳикояҳои хӯрок" },
    readMore: { ru: "Читать далее →", en: "Read more →", tj: "Бештар →" },
    collapse: { ru: "Свернуть ↑", en: "Less ↑", tj: "Кам ↑" },
    seeAll: { ru: "Все →", en: "All →", tj: "Ҳама →" },
  };

  return (
    <div style={{fontFamily:"'Montserrat', sans-serif"}} className="min-h-screen bg-[#f7f9f5] text-[#1a1a1a]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900&display=swap');
        *, *::before, *::after { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-thumb { background: #d0e8d8; border-radius: 10px; }
        .hs::-webkit-scrollbar { display: none; }
        .hs { -ms-overflow-style: none; scrollbar-width: none; }

        @keyframes fadeUp { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fadeIn { from{opacity:0} to{opacity:1} }
        @keyframes slideUp { from{opacity:0;transform:translateY(50px)} to{opacity:1;transform:translateY(0)} }
        @keyframes popIn { from{opacity:0;transform:scale(0.92)} to{opacity:1;transform:scale(1)} }
        @keyframes toastIn { from{opacity:0;transform:translateX(-50%) translateY(-10px)} to{opacity:1;transform:translateX(-50%) translateY(0)} }

        .fu { animation: fadeUp 0.5s ease forwards; opacity:0; }
        .fi { animation: fadeIn 0.3s ease forwards; }
        .su { animation: slideUp 0.45s cubic-bezier(0.16,1,0.3,1) forwards; }
        .pi { animation: popIn 0.3s ease forwards; }

        .s1{animation-delay:.05s} .s2{animation-delay:.1s} .s3{animation-delay:.15s}
        .s4{animation-delay:.2s} .s5{animation-delay:.25s} .s6{animation-delay:.3s}

        .dish-card { background:white; border-radius:18px; overflow:hidden; cursor:pointer; transition:all 0.22s ease; border:1px solid #eaf0eb; }
        .dish-card:hover { transform:translateY(-3px); box-shadow:0 14px 36px rgba(45,122,79,0.13); }
        .dish-card:active { transform:scale(0.97); }

        .tag { white-space:nowrap; padding:8px 16px; border-radius:100px; font-size:12.5px; font-weight:600; cursor:pointer; transition:all 0.18s ease; border:1.5px solid #e2ebe4; background:white; color:#7a8a7d; }
        .tag.on { background:#2d7a4f; color:white; border-color:#2d7a4f; }
        .tag:hover:not(.on) { border-color:#4a9e6b; color:#2d7a4f; }

        .bp { background:#2d7a4f; color:white; border:none; padding:15px 28px; border-radius:100px; font-family:'Montserrat',sans-serif; font-weight:700; font-size:15px; cursor:pointer; transition:all 0.2s ease; display:flex; align-items:center; justify-content:center; gap:8px; }
        .bp:hover { background:#235f3d; transform:translateY(-1px); box-shadow:0 8px 24px rgba(45,122,79,0.28); }
        .bs { background:white; color:#2d7a4f; border:2px solid #2d7a4f; padding:13px 28px; border-radius:100px; font-family:'Montserrat',sans-serif; font-weight:700; font-size:15px; cursor:pointer; transition:all 0.2s ease; display:flex; align-items:center; justify-content:center; gap:8px; }
        .bs:hover { background:#f0faf4; transform:translateY(-1px); }

        .qb { width:34px; height:34px; border-radius:50%; border:1.5px solid #e2ebe4; background:white; color:#2d7a4f; font-size:18px; cursor:pointer; display:flex; align-items:center; justify-content:center; transition:all 0.15s ease; font-weight:600; }
        .qb:hover { background:#2d7a4f; color:white; border-color:#2d7a4f; }

        .bnav { position:fixed; bottom:0; left:0; right:0; background:white; border-top:1px solid #eaf0eb; display:flex; z-index:40; padding-bottom:env(safe-area-inset-bottom,0px); box-shadow:0 -4px 20px rgba(0,0,0,0.06); }
        .nb { flex:1; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:10px 4px; gap:3px; cursor:pointer; border:none; background:transparent; font-family:'Montserrat',sans-serif; font-size:10.5px; font-weight:600; color:#a0b0a3; transition:color 0.2s ease; }
        .nb.on { color:#2d7a4f; }
        .nb .ic { font-size:21px; position:relative; display:inline-block; }

        .overlay { position:fixed; inset:0; z-index:60; background:rgba(0,0,0,0.45); display:flex; align-items:flex-end; backdrop-filter:blur(5px); }
        .sheet { width:100%; background:white; border-radius:26px 26px 0 0; max-height:91vh; overflow-y:auto; }

        .badge { position:absolute; top:-5px; right:-5px; background:#2d7a4f; color:white; width:17px; height:17px; border-radius:50%; font-size:9px; font-weight:800; display:flex; align-items:center; justify-content:center; border:2px solid white; }

        .toast { position:fixed; top:18px; left:50%; transform:translateX(-50%); background:#2d7a4f; color:white; padding:11px 22px; border-radius:100px; font-size:13.5px; font-weight:700; z-index:100; white-space:nowrap; box-shadow:0 6px 24px rgba(45,122,79,0.38); animation:toastIn 0.3s ease forwards; }

        .sc { background:white; border-radius:18px; padding:20px; border:1px solid #eaf0eb; cursor:pointer; transition:all 0.22s ease; }
        .sc:hover { transform:translateY(-2px); box-shadow:0 10px 28px rgba(45,122,79,0.1); }

        .mesh { background: radial-gradient(ellipse at 15% 40%, rgba(45,122,79,0.07) 0%, transparent 55%), radial-gradient(ellipse at 85% 15%, rgba(74,158,107,0.05) 0%, transparent 50%), radial-gradient(ellipse at 50% 90%, rgba(45,122,79,0.04) 0%, transparent 60%); }
      `}</style>

      {/* TOAST */}
      {waiterMsg && <div className="toast">{L(ui.waiterComing)}</div>}

      {/* ══════ LANDING ══════ */}
      {screen === "landing" && (
        <div className="min-h-screen mesh flex flex-col max-w-lg mx-auto">
          <div className="flex justify-end p-5 gap-1.5">
            {(["ru","en","tj"] as Lang[]).map(l => (
              <button key={l} onClick={() => setLang(l)} style={{fontFamily:"'Montserrat',sans-serif",fontWeight:600,fontSize:"11px"}}
                className={`px-3 py-1.5 rounded-full border transition-all ${lang===l ? "bg-[#2d7a4f] text-white border-[#2d7a4f]" : "bg-white text-[#7a8a7d] border-[#e2ebe4] hover:border-[#2d7a4f] hover:text-[#2d7a4f]"}`}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>

          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
            <div className="fu s1 w-20 h-20 bg-[#e8f5ee] rounded-full flex items-center justify-center mb-7" style={{fontSize:"40px"}}>🍃</div>

            <div className="fu s2">
              <p className="text-[#2d7a4f] font-700 text-xs tracking-[0.18em] uppercase mb-3">{L(ui.table)}</p>
              <h1 className="text-[38px] font-800 text-[#1a1a1a] mb-4 leading-tight">{L(ui.welcome)}</h1>
              <p className="text-[#7a8a7d] text-sm font-400 max-w-xs mx-auto leading-relaxed">{L(ui.subtitle)}</p>
            </div>

            {/* Preview card */}
            <div className="fu s3 w-full max-w-xs mt-9 mb-9">
              <div className="bg-white rounded-2xl p-4 border border-[#eaf0eb] shadow-sm">
                {[["🍽️","#e8f5ee","1 890 ₸"],["🥣","#fff8e8","750 ₸"],["☕","#fef3e8","380 ₸"]].map(([em,bg,price],i) => (
                  <div key={i} className={`flex items-center gap-3 ${i<2?"mb-3":""}`}>
                    <div style={{background:bg,fontSize:"20px"}} className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0">{em}</div>
                    <div className="flex-1">
                      <div className="h-2.5 bg-[#f2f5f2] rounded-full w-24 mb-1.5"></div>
                      <div className="h-2 bg-[#f2f5f2] rounded-full w-16"></div>
                    </div>
                    <span className="text-[#2d7a4f] font-700 text-sm">{price}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="fu s4 w-full max-w-xs flex flex-col gap-3">
              <button className="bp w-full" onClick={() => setScreen("menu")}>🍽️ &nbsp;{L(ui.viewMenu)}</button>
              <button className="bs w-full" onClick={callWaiter}>🛎️ &nbsp;{L(ui.callWaiter)}</button>
            </div>
          </div>

          <div className="fu s5 text-center py-7">
            <div className="flex items-center justify-center gap-2 text-[#b0c4b4] text-xs font-500">
              <span style={{width:5,height:5,background:"#2d7a4f",borderRadius:"50%",display:"inline-block"}}></span>
              Digital Menu
              <span style={{width:5,height:5,background:"#2d7a4f",borderRadius:"50%",display:"inline-block"}}></span>
            </div>
          </div>
        </div>
      )}

      {/* ══════ MENU ══════ */}
      {screen === "menu" && (
        <div className="pb-24">
          <div className="sticky top-0 z-30 bg-[#f7f9f5]/96 backdrop-blur-md border-b border-[#eaf0eb]">
            <div className="max-w-2xl mx-auto px-4">
              <div className="flex items-center justify-between py-3.5">
                <div>
                  <p className="text-[#7a8a7d] text-[11px] font-600 tracking-wider uppercase">{L(ui.table)}</p>
                  <h1 className="text-xl font-800 text-[#1a1a1a]">{L(ui.menu)}</h1>
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    {(["ru","en","tj"] as Lang[]).map(l => (
                      <button key={l} onClick={() => setLang(l)} style={{fontFamily:"'Montserrat',sans-serif",fontWeight:700,fontSize:"10px"}}
                        className={`px-2 py-1 rounded-lg transition-all ${lang===l ? "bg-[#2d7a4f] text-white" : "bg-white text-[#7a8a7d] border border-[#e2ebe4]"}`}>
                        {l.toUpperCase()}
                      </button>
                    ))}
                  </div>
                  <button onClick={() => setScreen("cart")} className="relative w-10 h-10 bg-[#2d7a4f] rounded-full flex items-center justify-center text-lg">
                    🛒
                    {count > 0 && <span className="badge">{count}</span>}
                  </button>
                </div>
              </div>
              <div className="flex gap-2 pb-3.5 overflow-x-auto hs">
                {TAGS.map(tag => (
                  <button key={tag.id} onClick={() => setActiveTag(tag.id)} className={`tag ${activeTag===tag.id?"on":""}`}>
                    {tag[lang]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="max-w-2xl mx-auto px-4 pt-5">
            <div className="grid grid-cols-2 gap-3">
              {filtered.map((item, i) => {
                const inCart = items.find(c => c.id === item.id);
                return (
                  <div key={item.id} className="dish-card fu" style={{animationDelay:`${i*0.035}s`,opacity:0}} onClick={() => setSelectedItem(item)}>
                    <div className="relative">
                      <img src={item.image} alt={item.name} className="w-full h-36 object-cover" />
                      <div className="absolute inset-0" style={{background:"linear-gradient(to top,rgba(0,0,0,0.18),transparent)"}} />
                      <div className="absolute top-2 left-2 flex gap-1">
                        {item.popular && <span style={{fontSize:"9.5px",fontWeight:700,letterSpacing:"0.05em"}} className="bg-[#2d7a4f] text-white px-2 py-0.5 rounded-full">ХИТ</span>}
                        {item.spicy && <span style={{fontSize:"9.5px"}} className="bg-red-500 text-white px-2 py-0.5 rounded-full font-700">🌶</span>}
                      </div>
                      {inCart && (
                        <div className="absolute top-2 right-2 bg-[#2d7a4f] text-white w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-800">{inCart.quantity}</div>
                      )}
                    </div>
                    <div className="p-3">
                      <h3 className="font-700 text-[13px] text-[#1a1a1a] leading-snug mb-1">{lang==="ru"?item.nameRu:item.name}</h3>
                      <p className="text-[#9aaa9d] text-[11px] leading-relaxed mb-2.5" style={{display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden"}}>
                        {lang==="ru"?item.descriptionRu:item.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-[#2d7a4f] font-800 text-sm">{fmt(item.price)} ₸</span>
                        <div className="w-7 h-7 bg-[#e8f5ee] rounded-full flex items-center justify-center text-[#2d7a4f] text-xl font-300 leading-none">+</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Stories teaser */}
            <div className="mt-8 mb-2">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-800 text-lg">{L(ui.foodStories)}</h2>
                <button onClick={() => setScreen("stories")} className="text-[#2d7a4f] text-sm font-700">{L(ui.seeAll)}</button>
              </div>
              <div className="flex gap-3 overflow-x-auto hs pb-1">
                {STORIES.slice(0,3).map((s,i) => (
                  <div key={i} className="shrink-0 w-44 sc" onClick={() => {setScreen("stories");setStoryOpen(i);}}>
                    <div className="text-3xl mb-2.5">{s.emoji}</div>
                    <h4 className="font-700 text-sm mb-1 leading-tight">{L(s.title)}</h4>
                    <p className="text-[#9aaa9d] text-xs leading-relaxed" style={{display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden"}}>{L(s.text)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ══════ CART ══════ */}
      {screen === "cart" && (
        <div className="pb-24 max-w-2xl mx-auto px-4">
          <div className="py-5 flex items-center gap-3">
            <button onClick={() => setScreen("menu")} className="w-10 h-10 bg-white border border-[#e2ebe4] rounded-full flex items-center justify-center text-lg hover:bg-[#f0faf4] transition-colors">←</button>
            <h1 className="text-xl font-800">{L(ui.yourOrder)}</h1>
          </div>

          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="text-6xl mb-4">🛒</div>
              <p className="font-700 text-lg mb-2">{L(ui.emptyCart)}</p>
              <p className="text-[#9aaa9d] text-sm mb-6">{lang==="ru"?"Добавьте что-нибудь из меню":lang==="en"?"Add something from the menu":"Аз меню илова кунед"}</p>
              <button className="bp" onClick={() => setScreen("menu")}>🍽️ &nbsp;{L(ui.goToMenu)}</button>
            </div>
          ) : (
            <>
              <div className="space-y-3 mb-5">
                {items.map(item => (
                  <div key={item.id} className="bg-white rounded-2xl p-4 border border-[#eaf0eb] flex gap-3 items-center fi">
                    <img src={item.image} alt="" className="w-16 h-16 rounded-xl object-cover shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="font-700 text-[13.5px] leading-snug mb-0.5" style={{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{lang==="ru"?item.nameRu:item.name}</p>
                      <p className="text-[#2d7a4f] font-800 text-sm">{fmt(item.price * item.quantity)} ₸</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button className="qb" onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                      <span className="font-800 text-sm w-5 text-center">{item.quantity}</span>
                      <button className="qb" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-2xl p-5 border border-[#eaf0eb] mb-4">
                <div className="flex justify-between text-sm mb-3">
                  <span className="text-[#9aaa9d] font-500">{L(ui.subtotal)}</span>
                  <span className="font-700">{fmt(total)} ₸</span>
                </div>
                <div className="flex justify-between text-sm mb-4">
                  <span className="text-[#9aaa9d] font-500">{L(ui.service)}</span>
                  <span className="font-700">{fmt(SERVICE_FEE)} ₸</span>
                </div>
                <div className="border-t border-[#eaf0eb] pt-4 flex justify-between items-center">
                  <span className="font-700 text-base">{L(ui.grandTotal)}</span>
                  <span className="font-900 text-[#2d7a4f] text-xl">{fmt(GRAND_TOTAL)} ₸</span>
                </div>
              </div>

              <button className="bs w-full" onClick={callWaiter}>🛎️ &nbsp;{L(ui.callWaiter)}</button>
            </>
          )}
        </div>
      )}

      {/* ══════ STORIES ══════ */}
      {screen === "stories" && (
        <div className="pb-24 max-w-2xl mx-auto px-4">
          <div className="py-5 flex items-center gap-3">
            <button onClick={() => setScreen("menu")} className="w-10 h-10 bg-white border border-[#e2ebe4] rounded-full flex items-center justify-center text-lg hover:bg-[#f0faf4] transition-colors">←</button>
            <h1 className="text-xl font-800">{L(ui.foodStories)}</h1>
          </div>
          <div className="space-y-4">
            {STORIES.map((s, i) => (
              <div key={i} className="sc fu" style={{animationDelay:`${i*0.07}s`,opacity:0}} onClick={() => setStoryOpen(storyOpen===i?null:i)}>
                <div className="flex items-start gap-4">
                  <div style={{background:"#e8f5ee",fontSize:"30px"}} className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0">{s.emoji}</div>
                  <div className="flex-1">
                    <h3 className="font-700 text-base mb-1.5">{L(s.title)}</h3>
                    <p className="text-[#9aaa9d] text-sm leading-relaxed" style={storyOpen===i?{}:{display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden"}}>{L(s.text)}</p>
                    <p className="text-[#2d7a4f] text-xs font-700 mt-2">{storyOpen===i ? L(ui.collapse) : L(ui.readMore)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ══════ BOTTOM NAV ══════ */}
      {screen !== "landing" && (
        <div className="bnav">
          {[
            {s:"menu" as Screen, ic:"🍽️", label:ui.menu},
            {s:"cart" as Screen, ic:"🛒", label:ui.cart, badge:count},
            {s:"stories" as Screen, ic:"📖", label:ui.stories},
          ].map(({s,ic,label,badge}) => (
            <button key={s} className={`nb ${screen===s?"on":""}`} onClick={() => setScreen(s)}>
              <span className="ic">{ic}{badge ? <span className="badge">{badge}</span> : null}</span>
              <span>{L(label)}</span>
            </button>
          ))}
          <button className="nb" onClick={callWaiter}>
            <span className="ic">🛎️</span>
            <span>{L(ui.callWaiter)}</span>
          </button>
        </div>
      )}

      {/* ══════ DISH MODAL ══════ */}
      {selectedItem && (
        <div className="overlay fi" onClick={() => setSelectedItem(null)}>
          <div className="sheet su" onClick={e => e.stopPropagation()}>
            <div className="flex justify-center pt-3 pb-1">
              <div style={{width:36,height:4,background:"#e2ebe4",borderRadius:10}}></div>
            </div>
            <img src={selectedItem.image} alt={selectedItem.name} className="w-full object-cover" style={{height:220}} />
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 pr-3">
                  <div className="flex gap-2 mb-2 flex-wrap">
                    {selectedItem.popular && <span style={{fontSize:"10px",fontWeight:700}} className="bg-[#e8f5ee] text-[#2d7a4f] px-2.5 py-1 rounded-full">ХИТ</span>}
                    {selectedItem.spicy && <span style={{fontSize:"10px",fontWeight:700}} className="bg-red-50 text-red-500 px-2.5 py-1 rounded-full">🌶 {lang==="ru"?"Острое":"Spicy"}</span>}
                  </div>
                  <h2 className="text-2xl font-800 text-[#1a1a1a] leading-tight">{lang==="ru"?selectedItem.nameRu:selectedItem.name}</h2>
                </div>
                <span className="text-2xl font-900 text-[#2d7a4f] shrink-0">{fmt(selectedItem.price)} ₸</span>
              </div>

              <p className="text-[#7a8a7d] text-sm leading-relaxed mb-4">{lang==="ru"?selectedItem.descriptionRu:selectedItem.description}</p>

              <div style={{background:"#f7f9f5"}} className="rounded-2xl p-4 mb-6">
                <p style={{fontSize:"11px",fontWeight:700,letterSpacing:"0.1em"}} className="text-[#1a1a1a] uppercase mb-2">{L(ui.composition)}</p>
                <p className="text-sm text-[#7a8a7d] leading-relaxed">{lang==="ru"?selectedItem.descriptionRu:selectedItem.description}</p>
              </div>

              {(() => {
                const inCart = items.find(c => c.id === selectedItem.id);
                return inCart ? (
                  <div style={{background:"#e8f5ee"}} className="rounded-2xl p-4 flex items-center justify-between">
                    <button className="qb" onClick={() => updateQuantity(selectedItem.id, inCart.quantity - 1)}>−</button>
                    <span className="font-800 text-lg text-[#2d7a4f]">{inCart.quantity} {lang==="ru"?"шт":"pcs"}</span>
                    <button className="qb" onClick={() => updateQuantity(selectedItem.id, inCart.quantity + 1)}>+</button>
                  </div>
                ) : (
                  <button className="bp w-full" onClick={() => { addItem(selectedItem); setSelectedItem(null); }}>
                    + &nbsp;{L(ui.addToCart)} · {fmt(selectedItem.price)} ₸
                  </button>
                );
              })()}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}