import { useEffect, useMemo, useState } from "react";
import { Navigate, NavLink, Route, Routes, useNavigate } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
const tokenKey = "cafe_token";
const userKey = "cafe_user";

const categories = [
  { id: "All", label: "Tất cả" },
  { id: "Coffee", label: "Cà phê" },
  { id: "Tea", label: "Trà" },
  { id: "Pastries", label: "Bánh ngọt" },
  { id: "Desserts", label: "Tráng miệng" },
];

async function request(path, options = {}) {
  const isFormData = options.body instanceof FormData;
  const headers = isFormData ? { ...(options.headers || {}) } : { "Content-Type": "application/json", ...(options.headers || {}) };
  const res = await fetch(`${API_URL}${path}`, { headers, ...options });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Da co loi xay ra.");
  return data;
}

const resolveImageUrl = (img) => (img?.startsWith("http") ? img : `${API_URL.replace(/\/api$/, "")}${img || ""}`);

function Header({ user, onLogout }) {
  const isAdmin = user?.role === "admin";
  return (
    <nav className="fixed top-0 w-full z-50 bg-stone-50/70 dark:bg-stone-950/70 backdrop-blur-xl">
      <div className="flex justify-between items-center px-12 py-6 max-w-screen-2xl mx-auto">
        <div className="text-2xl font-serif italic text-stone-900 dark:text-stone-50">The Sensory Hearth</div>
        <div className="hidden md:flex items-center space-x-8">
          <NavLink to="/" className={({ isActive }) => isActive ? "text-stone-900 font-bold border-b-2 border-stone-800 pb-1" : "text-stone-600 font-medium hover:text-stone-900 transition-colors"}>Trang chủ</NavLink>
          <NavLink to="/menu" className={({ isActive }) => isActive ? "text-stone-900 font-bold border-b-2 border-stone-800 pb-1" : "text-stone-600 font-medium hover:text-stone-900 transition-colors"}>Thực đơn</NavLink>
          {isAdmin ? (
            <NavLink to="/add" className={({ isActive }) => isActive ? "text-stone-900 font-bold border-b-2 border-stone-800 pb-1" : "text-stone-600 font-medium hover:text-stone-900 transition-colors"}>Thêm</NavLink>
          ) : (
            <NavLink to="/cart" className={({ isActive }) => isActive ? "text-stone-900 font-bold border-b-2 border-stone-800 pb-1" : "text-stone-600 font-medium hover:text-stone-900 transition-colors"}>Giỏ hàng</NavLink>
          )}
        </div>
        <div className="flex items-center gap-6">
          <NavLink to="/signin" className="bg-primary text-on-primary px-6 py-2 rounded-xl font-medium text-sm tracking-wide hover:opacity-90 transition-opacity active:scale-95 duration-200">
            {user ? "Tài khoản" : "Đăng nhập"}
          </NavLink>
          {user && <button onClick={onLogout} className="text-sm text-stone-600 hover:text-primary">Đăng xuất</button>}
        </div>
      </div>
    </nav>
  );
}

function HomePage() {
  return (
    <main className="bg-background text-on-background selection:bg-primary-fixed-dim selection:text-on-primary-fixed">
      <header className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlz5nTKdGq6E7C9wqTZIU1COjc-NKqqbogR9bei_El7CLtxljdvWiTmDLWLGaacrOBidFVtKsVGzliBacRJR_-YaZcyl2yHopLxWqXLnY_SaSTjDXy-M7SnLfQo7zyl4n7PzTUKlHx5qDFmrNQg_Jv3yMVTRSf_HLgHDIzoaLdF3MUJ-fTLbL2SC3Wv8GbtLnyRmMQwijF563ePhxBcD0YPfSM6sukHT4TsAPffKf8Gf112hg50IN31H4Fxpi5U7my-qLu3GKOH9Y" alt="Nội thất quán cà phê" />
          <div className="absolute inset-0 bg-primary/20 backdrop-brightness-75" />
        </div>
        <div className="relative z-10 text-center px-6">
          <h1 className="text-5xl md:text-8xl text-white mb-8 tracking-tight font-light italic">Nơi trú ẩn cho phong trào <br /><span className="font-bold not-italic">Cà phê Chậm</span>.</h1>
          <NavLink to="/menu" className="px-12 py-5 inline-block bg-primary text-on-primary rounded-full text-xl font-medium tracking-wide shadow-2xl hover:scale-105 transition-transform duration-300 bg-gradient-to-r from-primary to-primary-container">Khám phá Thực đơn</NavLink>
        </div>
      </header>
      <section className="py-32 px-6 md:px-24 bg-surface">
        <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          <img className="rounded-xl shadow-sm" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCatKpj27g2pMOpypRL8iHp5U71pbKP-EkbuDU3miifg5gQ-Ty3y1PiT1cMee1Zrq6p4IssJmqyNCEtYUzRpuLQ-z4NDhdW2QDACsED7LAdHsBtULGF9wMpe3f4Ptqq1c_49fQkAFLTAeFaguHzelZeDnqphzjrSrjlmdCnryCuzNKDkjE86Gq7wPj3kbiY4jDNjS6OMf2obIQ35w1tQX9aIU-n2rHpBCPAewIo8YJH7iJkSjPSQYS882766dw80iHhsrJnpdawEi8" alt="Rót cà phê" />
          <div className="space-y-8">
            <span className="text-secondary font-medium tracking-widest uppercase text-sm">Triết lý của chúng tôi</span>
            <h2 className="text-4xl md:text-6xl text-primary leading-tight">Nghệ thuật của <br />Sự tạm dừng Ý nghĩa.</h2>
            <p className="text-lg text-on-surface-variant leading-relaxed font-light">Tại The Sensory Hearth, chúng tôi tin rằng cà phê không chỉ là một thức uống, đó là một nghi thức chánh niệm.</p>
          </div>
        </div>
      </section>
      <section className="py-24 px-6 bg-surface-container-low">
        <div className="max-w-screen-2xl mx-auto">
          <div className="flex flex-col items-center mb-20 text-center">
            <h2 className="text-4xl md:text-5xl text-primary mb-4">Trải nghiệm chọn lọc</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              "https://lh3.googleusercontent.com/aida-public/AB6AXuD21IgNGkd3kd7DehGbTCl0HyMdiCNnNxBzZr6TtciYucOuc-cWub1MCqIBJ_qf9rnHxo9-3RuSpwvMgE82yd_y7y29NnnM2LynkpF6H_faBRQr2he68I6G-Gm-WQqITXyBQ9mqKL9NeOD3LVec0TREBRVsoSAsrX-DTMR5FcXcMnDpf7O7raHok_oksbOlnaVxmIMhKdJCVZaR7Ooo-qIVMcoviqXqvOGX_kTRtz8s8zFu2I4StyQeeZhOOvVT1iVqS8XFGhDPHHw",
              "https://lh3.googleusercontent.com/aida-public/AB6AXuAe0iQ3cPb7NgOo9LX3Lh3IxFvecTsxQEnH0dPtBJuxrdchGa-AyTq44g4nFNm_6wyFEhFNkDiMub-XmdQf4oOKxAc0PQCr7FtsWLQt7nevCcjpNRSUqQ-_LqLTbduJqnqXOR0vaUnrru9Hbm2CmaEgfA-iw3X62FdM38KKJfLG4fa5VDXXP25pg53uQaRJYU90j5VW-tcybG17x6Xhk_x_Dg2TCR-Oxxymzo7yQWvLJgFRsc3hEOUVOfGJ7WZ_XnBQCIoVYisiz6A",
              "https://lh3.googleusercontent.com/aida-public/AB6AXuALYZ6M50s566yAWLAWUjXNs1IBWVnhYq3_Np8nmvCtUAGajxiFOihVdLX10dnsjalZ3O7nFwHpM5d8HhRKvBJZhXxtI9TrydL9hksolhXbf61xcQS7maIi2XLEQiEWOrcav0DVGZciOJyPwppOVBHbZzuA-SHLTYxP2mcqVQS5wmmhBMtGbfqIOTNWF4dJXtFnuqNrUj94QJ13XDvqkBNe2xwqcZKI6ybwUmhgpdPwJYUjKLzSM2aeiEdtZrEZN7_bUZJk9vGD9bs",
              "https://lh3.googleusercontent.com/aida-public/AB6AXuDjW5lQV573_TdKMFPFlGCm1rVOylnzT9nH3vU_ErqBsnLkZr_zZ21u5AzO8QiWMKBDo8djgYpggW-7_6XPA48ZEFipnClYq21fiLo9EHFsoX-Qbh5zR9xMTH12E4Ybvw2zT6x8ERTgGYBGh21-KH3a8i6EE_JpAFemDgq9aRUs5z9KXsc-mZWMJnFkQn4miCdXnuq3oWUw6zNh6uUtaFdJEwjEu0MMaKzFLIsg9JfjPT4QcYJxwNypT8jgSUhOlEPwbckG_hV9jow",
              "https://lh3.googleusercontent.com/aida-public/AB6AXuAPWq-RHC0Hc1zHHznjoaQTQgWN4xRP8TYz5sobLCOIUV5VRhJU1R4E3iZsIHr6g--yYy9L8jaZDWu94m5n5ktHmNpXrWFF7d5tnHO9ahDeyEC65dI-7uxuDnfAaGQ9CU5IzI4yq_x_--f6RUl3s1-HQ9hNBAXDTp0b-ZC3rknthZ9mNL7V1Sf4PUQyjNFyM2e7DGZ5idZL1iKk0Xr35wJvxPIUKCCFq3vUcOEraZzSJ6a4ji-tAzRq-DiNKVTAzQHqdMCzgzouCZ0",
              "https://images.unsplash.com/photo-1521017432531-fbd92d768814?q=80&w=900&auto=format&fit=crop",
            ].map((src) => <img key={src} className="w-full h-72 object-cover rounded-xl" src={src} alt="Dịch vụ quán" />)}
          </div>
        </div>
      </section>
      <section className="py-32 px-6 md:px-12 bg-surface">
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-3"><h2 className="text-4xl text-primary mb-8">Tìm chúng tôi</h2><p className="text-on-surface-variant">124 Đường Sensory<br />Khu Nghệ thuật, Portland<br />07:00 - 21:00</p></div>
          <div className="lg:col-span-6 h-[420px] rounded-xl overflow-hidden"><iframe title="map" className="w-full h-full" src="https://www.google.com/maps?q=16.047079,108.206230&z=15&output=embed" /></div>
        </div>
      </section>
    </main>
  );
}

function MenuPage({ menu, onAdd, message, isLoggedIn }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const filtered = useMemo(() => menu.filter((m) => (cat === "All" || m.loai === cat) && (`${m.tenMon} ${m.moTa}`).toLowerCase().includes(q.toLowerCase())), [menu, q, cat]);
  return (
    <main className="pt-40 pb-24 px-6 md:px-12 max-w-screen-2xl mx-auto bg-background">
      <header className="mb-16 flex flex-col items-center text-center">
        <div className="max-w-3xl w-full flex flex-col items-center">
          <h1 className="text-5xl md:text-6xl font-headline font-bold text-primary mb-6 leading-tight">Thực đơn chọn lọc</h1>
          <div className="relative group w-full max-w-2xl mb-10">
            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-outline"><span className="material-symbols-outlined">search</span></div>
            <input className="w-full pl-14 pr-6 py-5 bg-surface-container-highest border-none rounded-xl focus:ring-2 focus:ring-primary/20 focus:bg-surface-bright transition-all text-on-surface placeholder:text-outline" placeholder="Tìm kiếm món..." value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <div className="flex gap-4 px-4 min-w-max overflow-x-auto">
            {categories.map((c) => <button key={c.id} onClick={() => setCat(c.id)} className={cat === c.id ? "px-8 py-3 bg-primary text-on-primary rounded-full font-semibold shadow-xl shadow-primary/10 transition-all active:scale-95 whitespace-nowrap" : "px-8 py-3 bg-surface-container-lowest text-secondary font-medium rounded-full hover:bg-surface-container-high transition-all active:scale-95 whitespace-nowrap"}>{c.label}</button>)}
          </div>
        </div>
      </header>
      {message ? <div className="mb-6 rounded-lg bg-error-container text-on-error-container px-4 py-3">{message}</div> : null}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
        {filtered.map((m) => (
          <div key={m._id} className="group">
            <div className="relative aspect-[4/5] mb-6 overflow-hidden rounded-xl bg-surface-container-low">
              <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src={resolveImageUrl(m.hinhAnh)} alt={m.tenMon} />
            </div>
            <div className="flex justify-between items-start mb-2"><div><span className="text-xs font-bold uppercase tracking-tighter text-secondary mb-1 block">{m.loai}</span><h3 className="text-2xl font-headline font-bold text-primary">{m.tenMon}</h3></div><span className="text-xl font-headline text-primary">{Number(m.gia).toFixed(2)}$</span></div>
            <p className="text-on-surface-variant font-body text-sm mb-6 leading-relaxed">{m.moTa}</p>
            {isLoggedIn ? (
              <button onClick={() => onAdd(m._id)} className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-primary to-primary-container text-on-primary font-bold hover:opacity-95 transition-opacity active:scale-[0.98]"><span className="material-symbols-outlined text-sm">add</span><span>Thêm vào đơn</span></button>
            ) : (
              <NavLink to="/signin" className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-primary to-primary-container text-on-primary font-bold hover:opacity-95 transition-opacity active:scale-[0.98]"><span className="material-symbols-outlined text-sm">login</span><span>Đăng nhập để đặt món</span></NavLink>
            )}
          </div>
        ))}
      </section>
    </main>
  );
}

function CartPage({ items, onQty, onCheckout, message }) {
  const subtotal = items.reduce((s, i) => s + Number(i.gia) * Number(i.soLuong), 0);
  const service = subtotal > 0 ? 2.5 : 0;
  const tax = subtotal * 0.08;
  const total = subtotal + service + tax;
  return (
    <main className="pt-32 pb-24 px-6 md:px-12 max-w-screen-2xl mx-auto bg-background">
      {message ? <div className="mb-6 rounded-lg bg-error-container text-on-error-container px-4 py-3">{message}</div> : null}
      <div className="flex flex-col lg:flex-row gap-16">
        <div className="flex-grow">
          <header className="mb-12"><h1 className="text-5xl font-headline font-bold text-primary mb-4">Lựa chọn của bạn</h1></header>
          <div className="space-y-12">
            {items.map((item) => (
              <div key={item.monId} className="flex flex-col sm:flex-row gap-8 items-center group">
                <div className="w-full sm:w-48 h-48 rounded-xl overflow-hidden bg-surface-container-low shadow-sm"><img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" src={resolveImageUrl(item.hinhAnh)} alt={item.tenMon} /></div>
                <div className="flex-grow flex flex-col justify-center text-center sm:text-left">
                  <div className="flex justify-between items-start mb-2"><h3 className="text-2xl font-headline font-bold text-on-surface">{item.tenMon}</h3><span className="text-xl font-body font-semibold text-primary">{Number(item.gia).toFixed(2)}$</span></div>
                  <div className="flex items-center justify-center sm:justify-start gap-6">
                    <div className="flex items-center bg-surface-container-lowest rounded-full p-1 shadow-sm">
                      <button onClick={() => onQty(item.monId, item.soLuong - 1)} className="w-10 h-10 flex items-center justify-center text-primary hover:bg-surface-container-high rounded-full"><span className="material-symbols-outlined">remove</span></button>
                      <span className="px-4 font-bold text-on-surface w-8 text-center">{item.soLuong}</span>
                      <button onClick={() => onQty(item.monId, item.soLuong + 1)} className="w-10 h-10 flex items-center justify-center text-primary hover:bg-surface-container-high rounded-full"><span className="material-symbols-outlined">add</span></button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <aside className="lg:w-96">
          <div className="sticky top-32 bg-surface-container-low rounded-[2rem] p-10 flex flex-col gap-8 shadow-sm">
            <h2 className="text-3xl font-headline font-bold text-on-surface">Tóm tắt đơn hàng</h2>
            <div className="space-y-4">
              <div className="flex justify-between text-on-surface-variant font-body"><span>Tạm tính</span><span>{subtotal.toFixed(2)}$</span></div>
              <div className="flex justify-between text-on-surface-variant font-body"><span>Phí phục vụ</span><span>{service.toFixed(2)}$</span></div>
              <div className="flex justify-between text-on-surface-variant font-body"><span>Thuế dự tính</span><span>{tax.toFixed(2)}$</span></div>
              <div className="flex justify-between text-on-surface font-headline font-bold text-3xl pt-6 border-t-2 border-surface-container-highest"><span>Tổng cộng</span><span>{total.toFixed(2)}$</span></div>
            </div>
            <button onClick={onCheckout} className="w-full bg-primary text-on-primary py-5 px-8 rounded-full font-label font-bold text-lg hover:opacity-90 transition-all shadow-xl shadow-primary/10 bg-gradient-to-br from-primary to-primary-container">Đặt món ngay</button>
          </div>
        </aside>
      </div>
    </main>
  );
}

function AddPage({ token }) {
  const [msg, setMsg] = useState("");
  const [form, setForm] = useState({ tenMon: "", gia: "", moTa: "", loai: "Coffee", hinhAnh: null });
  const submit = async (e) => {
    e.preventDefault();
    try {
      const fd = new FormData();
      fd.append("tenMon", form.tenMon);
      fd.append("gia", form.gia);
      fd.append("moTa", form.moTa);
      fd.append("loai", form.loai);
      fd.append("hinhAnh", form.hinhAnh);
      await request("/menu", { method: "POST", body: fd, headers: { Authorization: `Bearer ${token}` } });
      setMsg("Thêm món thành công.");
      setForm({ tenMon: "", gia: "", moTa: "", loai: "Coffee", hinhAnh: null });
    } catch (e2) { setMsg(e2.message); }
  };
  return (
    <main className="pt-32 pb-24 px-6 md:px-12 max-w-6xl mx-auto bg-surface text-on-surface min-h-screen">
      <header className="mb-16"><span className="text-secondary font-medium tracking-widest uppercase text-xs">Cổng quản trị</span><h1 className="text-5xl font-headline text-primary mt-2 mb-4">Quản lý Thực đơn</h1></header>
      {msg ? <div className="mb-6 rounded-lg bg-surface-container-high px-4 py-3 text-primary">{msg}</div> : null}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-surface-container-low rounded-xl p-8 aspect-square flex flex-col items-center justify-center border-2 border-dashed border-outline-variant/30">
            <span className="material-symbols-outlined text-5xl text-primary mb-4">upload_file</span>
            <h3 className="text-xl font-headline text-primary">Tải ảnh lên</h3>
            <input type="file" accept="image/*" onChange={(e) => setForm({ ...form, hinhAnh: e.target.files?.[0] || null })} className="mt-4 w-full" />
          </div>
        </div>
        <div className="lg:col-span-7 bg-surface-container-lowest rounded-xl p-8 md:p-12 shadow-sm">
          <form className="space-y-10" onSubmit={submit}>
            <input className="w-full bg-surface-container-highest border-none rounded-lg px-4 py-4" placeholder="Tên món" value={form.tenMon} onChange={(e) => setForm({ ...form, tenMon: e.target.value })} required />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <select className="w-full bg-surface-container-highest border-none rounded-lg px-4 py-4" value={form.loai} onChange={(e) => setForm({ ...form, loai: e.target.value })}><option value="Coffee">Cà phê</option><option value="Tea">Trà</option><option value="Pastries">Bánh ngọt</option><option value="Desserts">Tráng miệng</option></select>
              <input className="w-full bg-surface-container-highest border-none rounded-lg px-4 py-4" type="number" step="0.01" placeholder="Giá" value={form.gia} onChange={(e) => setForm({ ...form, gia: e.target.value })} required />
            </div>
            <textarea className="w-full bg-surface-container-highest border-none rounded-lg px-4 py-4" rows="4" placeholder="Mô tả hương vị" value={form.moTa} onChange={(e) => setForm({ ...form, moTa: e.target.value })} required />
            <button className="w-full md:w-auto px-12 py-4 bg-gradient-to-r from-primary to-primary-container text-on-primary rounded-xl font-semibold text-lg shadow-xl shadow-primary/10">Thêm món</button>
          </form>
        </div>
      </div>
    </main>
  );
}

function SignInPage({ onLogin, onRegister, message, setMessage }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [matKhau, setMatKhau] = useState("");
  const [ten, setTen] = useState("");
  const navigate = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    try {
      setMessage("");
      if (mode === "register") {
        await onRegister(ten, email, matKhau);
        setMode("login");
        setMessage("Dang ky thanh cong. Vui long dang nhap.");
        return;
      }
      await onLogin(email, matKhau);
      navigate("/");
    } catch (e2) {
      setMessage(e2.message || "Dang nhap dang ky that bai.");
    }
  };
  return (
    <main className="flex-grow grid grid-cols-1 md:grid-cols-2 min-h-screen bg-background">
      <div className="relative hidden md:flex items-center justify-center p-12 bg-surface-container-low overflow-hidden">
        <img alt="Craft coffee being poured" className="w-full h-full object-cover opacity-90 scale-105 transform absolute inset-0" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkMpTvdUcTzguh4LUF-ZGEQ8OFJ_WDhu7NnrxO6EKUll2ysxtSs24uzd9OQgSQ6sYUIdQw7k2KXBdbcIb0njUemMm4aD2cvWnXPaNpjugufyL7dlAOGrhpLfE-rvVlq7aE1a-q8N8RAvMNTDgpXORKENa1ekLtO8BVitNTR3VDH82yPFzV-GO517NuxOAQGutmcPiJuzPSnvHDJ0WWcF6WjUWT0WQzt_RCrlK021bsSDETu1TL6m7TCj7QpUz6jjsSWkTjs-3WeG8" />
      </div>
      <div className="flex items-center justify-center p-8 md:p-24 bg-surface">
        <div className="w-full max-w-md">
          <div className="mb-12"><div className="text-3xl font-headline italic text-primary mb-2">The Sensory Hearth</div></div>
          {message ? <div className="mb-4 rounded-lg bg-error-container text-on-error-container px-4 py-2">{message}</div> : null}
          <div className="flex gap-8 mb-10">
            <button onClick={() => setMode("login")} className={mode === "login" ? "text-primary font-bold border-b-2 border-primary pb-2 text-lg" : "text-on-surface-variant font-medium pb-2 text-lg"}>Đăng nhập</button>
            <button onClick={() => setMode("register")} className={mode === "register" ? "text-primary font-bold border-b-2 border-primary pb-2 text-lg" : "text-on-surface-variant font-medium pb-2 text-lg"}>Tạo tài khoản</button>
          </div>
          <form className="space-y-6" onSubmit={submit}>
            {mode === "register" && <input className="w-full px-5 py-4 rounded-xl bg-surface-container-highest border-none" placeholder="Họ tên" value={ten} onChange={(e) => setTen(e.target.value)} />}
            <input className="w-full px-5 py-4 rounded-xl bg-surface-container-highest border-none" placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <input className="w-full px-5 py-4 rounded-xl bg-surface-container-highest border-none" placeholder="Mật khẩu" type="password" value={matKhau} onChange={(e) => setMatKhau(e.target.value)} required />
            <button className="w-full py-4 bg-primary text-on-primary rounded-full font-semibold text-lg shadow-xl shadow-primary/10">{mode === "login" ? "Vào quán" : "Đăng ký"}</button>
          </form>
        </div>
      </div>
    </main>
  );
}

function Protected({ user, roles, children }) {
  if (!user) return <Navigate to="/signin" replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  const [token, setToken] = useState(localStorage.getItem(tokenKey) || "");
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem(userKey) || "null"));
  const [menu, setMenu] = useState([]);
  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => { request("/menu").then(setMenu).catch(() => setMenu([])); }, []);
  useEffect(() => { if (!token || user?.role !== "user") return; request("/cart", { headers: { Authorization: `Bearer ${token}` } }).then((d) => setCart(d.items || [])); }, [token, user]);

  const login = async (email, matKhau) => { const d = await request("/auth/login", { method: "POST", body: JSON.stringify({ email, matKhau }) }); setToken(d.token); setUser(d.user); localStorage.setItem(tokenKey, d.token); localStorage.setItem(userKey, JSON.stringify(d.user)); };
  const register = async (ten, email, matKhau) => request("/auth/register", { method: "POST", body: JSON.stringify({ ten, email, matKhau }) });
  const addToCart = async (monId) => { try { const d = await request("/cart/items", { method: "POST", body: JSON.stringify({ monId, soLuong: 1 }), headers: { Authorization: `Bearer ${token}` } }); setCart(d.items || []); } catch (e) { setMessage(e.message); } };
  const updateQty = async (monId, soLuong) => { const d = await request(`/cart/items/${monId}`, { method: "PATCH", body: JSON.stringify({ soLuong }), headers: { Authorization: `Bearer ${token}` } }); setCart(d.items || []); };
  const checkout = async () => { await request("/cart/checkout", { method: "POST", headers: { Authorization: `Bearer ${token}` } }); setCart([]); };
  const logout = () => { setToken(""); setUser(null); localStorage.removeItem(tokenKey); localStorage.removeItem(userKey); };

  return (
    <div className="bg-background text-on-background">
      <Header user={user} onLogout={logout} />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/menu" element={<MenuPage menu={menu} onAdd={addToCart} message={message} isLoggedIn={Boolean(token)} />} />
        <Route path="/signin" element={<SignInPage onLogin={login} onRegister={register} message={message} setMessage={setMessage} />} />
        <Route path="/cart" element={<Protected user={user} roles={["user"]}><CartPage items={cart} onQty={updateQty} onCheckout={checkout} message={message} /></Protected>} />
        <Route path="/add" element={<Protected user={user} roles={["admin"]}><AddPage token={token} /></Protected>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}
