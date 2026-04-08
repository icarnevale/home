import React from 'react';
import { Icon } from '../components/Icon';

export function ShoppingScreen() {
  return (
    <main className="px-6 pt-4 max-w-4xl mx-auto pb-32">
      <div className="mb-10 flex flex-col md:flex-row md:items-baseline gap-2">
        <h1 className="text-[3.5rem] font-bold tracking-tighter text-primary leading-tight font-headline">Lista de Compras</h1>
        <span className="font-label text-xs uppercase tracking-[0.03em] text-secondary font-semibold bg-secondary-fixed px-3 py-1 rounded-full">COMPARTIDO CON LA FAMILIA</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="bg-surface-container-low rounded-xl p-6 flex flex-col gap-4">
          <div className="flex justify-between items-center border-b border-outline-variant/15 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-secondary-fixed flex items-center justify-center">
                <Icon name="eco" className="text-on-secondary-fixed text-lg" />
              </div>
              <h2 className="text-xl font-semibold text-secondary font-headline">Frutas y Verduras</h2>
            </div>
            <span className="text-xs font-label font-bold text-on-surface-variant/60">3 ARTÍCULOS</span>
          </div>
          <div className="flex flex-col gap-4">
            <ShoppingItem title="Kale Orgánico" avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuDKAZAtqBiK_fiXWIJI02yg7N0PVnuwdAtqylgxev-0U3hqp9giV4moueEf8HRsW38iYoyBDCo0RsGxKAh6to6wQtMEs--ErkNRv9FCDer1PsuTzGbrLYmtRTPhu6X8wjLXwU-p46hwbFJYAZmWz7OMCrTV1xSsX08Rt1AUtN0_lHXzPYfvJgd_2tbX4VeNwQBn0vtLOSmVo8MHKdiJGf7Uya-6pGdpiqsHtLsURcMyEwYMzoWK22aOhe8498ZfqohMNjQ_wy0TLGsd" />
            <ShoppingItem title="Manzanas" checked avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuDj9X7qR7RTzvQkJiGKjqyQ9sui08klCKaopIQqDhT06gAL3f57Q_gvzqTY-cST4HdtXT6Z6rf5sQxv8KS6IrBbxHpYu66rD7MYG_XDFvoSM7_kWP-emDH25FJl4baFp1frP76RrM343GBhi3SJFTskFQuv1bFdQcGWsNQuESm0aCGYMvxrR7Mubnpmuyv5ZeNLU7GKPtStdNq0YpPmKoBQR6KPBE8n95Zlz_sXx_WfrOVPfnyCelCP_-UXCrXMnU3XjOeokEht-x6o" />
            <ShoppingItem title="Cilantro Fresco" avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuDcUiH2MPymrIonkc0c2d0u_XKPlRW1Kh2dxdKFIIvTkJcVXFeLEoTXP0C5hxJU8wbpGuUPzeDrwRw6GIfwZNcnfwR-vOJKhIXEP2hUwZv-iLq7AG-Fji1Gf6TWLTvF6yTErSvcj49wgUWRu2Zw3Vt06DX9PRg5meOcRsRGdyJGjBCm1r65jBTjcXcfjGpq7yVQ_R48vEPtmyspaAYfGlZCQ2X_lDyI8-B9ydsM0nqMaORYNTpnOZiTJaN5m_LTjwsjnKeXpjlfEVfa" />
          </div>
        </section>

        <section className="bg-surface-container-low rounded-xl p-6 flex flex-col gap-4">
          <div className="flex justify-between items-center border-b border-outline-variant/15 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-primary-fixed flex items-center justify-center">
                <Icon name="egg" className="text-on-primary-fixed text-lg" />
              </div>
              <h2 className="text-xl font-semibold text-primary font-headline">Lácteos</h2>
            </div>
            <span className="text-xs font-label font-bold text-on-surface-variant/60">2 ARTÍCULOS</span>
          </div>
          <div className="flex flex-col gap-4">
            <ShoppingItem title="Leche de Almendras (sin azúcar)" avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuAU4c1bdSzL-YeAhUT-mZlCompggT3lzf-8etob2VfVTEMab7VWFpVhiXvazj4mVRZalEvk7j13ID8b4HOJzEYCE3_gPzwcKELnO08ytOrvY2xqDu3m-DZynWnmu9kUtTdVFpZST_GJ_uzS3RhEqbM-ldn3jsIA8nntkFygMAdrAajG99rBYDKG2QipLT8YqKNgK_0rriykmRk5XQeMXkL0mcX3vlY-aNrgcUXZ_APi3oGgDwKPYZ8VmYBvGvQX9mM5Z4gJxaCKNP1J" />
            <ShoppingItem title="Yogur Griego" avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuCvAX40H6ZY6UAimfWxZ4AG2WDcoZLDxIsPDJXWG5NkN5QPWK047ox3AQ_oX8g1cRr7x6AOGvQEZnAwQEhi_mbPw3QIrBuB4P-3KevjoAYmTpx8VcWras3LY2Kl9HX7m64NSqla5nXTTpPQivTSdc3lGVFI8v6pVyNQZGwdez3pCHjCdMrmU83_mIrHYMacrZIOCsM6Q2WIvhwBv0AA4e2_KIWgOf7yeFbuUzMjcIJSNpk8VmKkppcl45olGbpeA_pLQywvvhhylDJA" />
          </div>
        </section>

        <section className="bg-surface-container-low rounded-xl p-6 flex flex-col gap-4 md:col-span-2">
          <div className="flex justify-between items-center border-b border-outline-variant/15 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-tertiary-container flex items-center justify-center">
                <Icon name="house" className="text-on-tertiary-container text-lg" />
              </div>
              <h2 className="text-xl font-semibold text-tertiary font-headline">Limpieza y Hogar</h2>
            </div>
            <span className="text-xs font-label font-bold text-on-surface-variant/60">1 ARTÍCULO</span>
          </div>
          <div className="flex flex-col gap-4">
            <ShoppingItem 
              title="Esponjas Biodegradables" 
              subtitle="Urgente: El fregadero de la cocina necesita limpieza"
              avatar="https://lh3.googleusercontent.com/aida-public/AB6AXuB5tgOql9_wb1Ua0QTd5sp1aeeCWt4sFO9iEUOAFu1iGg7yGWDlGShvnfvgjmo4Hvyiu4PFW0UYJEusdJ4An_pFiIsZuEBFa4uT4p0XCTRAE88QkC_3G9VtOOzpAlj5aqBaz5WWxe_3is6rP5eoF-SNeiNbjMTMXIuV4MMe3iMutoMk3FoqRYJ2zAnf5zy12JpOX31zei6aZGOK556z1yk0dpTXmODQl1MLlRZcpNuriKYMCbtmcOpFXUjOVSFZ3LkA9anWJfudGsFZ" 
            />
          </div>
        </section>
      </div>

      <div className="fixed bottom-24 left-0 right-0 px-6 flex justify-center pointer-events-none">
        <div className="w-full max-w-lg bg-white/70 backdrop-blur-xl p-2 rounded-full shadow-[0_-40px_40px_0_rgba(53,58,38,0.06)] border border-white/40 flex items-center gap-3 pointer-events-auto">
          <div className="pl-4 text-primary flex items-center">
            <Icon name="add_circle" />
          </div>
          <input className="flex-1 bg-transparent border-none focus:ring-0 focus:outline-none text-on-surface font-medium placeholder:text-on-surface-variant/50 py-3" placeholder="Agregar algo a la lista..." type="text" />
          <button className="bg-primary text-on-primary px-6 py-3 rounded-full font-bold text-sm tracking-tight active:scale-95 transition-transform">AGREGAR</button>
        </div>
      </div>
    </main>
  );
}

function ShoppingItem({ title, subtitle, checked = false, avatar }: any) {
  return (
    <label className="flex items-center justify-between group cursor-pointer">
      <div className="flex items-center gap-4">
        <input defaultChecked={checked} className="w-6 h-6 rounded-lg border-2 border-outline-variant text-primary focus:ring-primary/20 transition-all cursor-pointer" type="checkbox" />
        <div className="flex flex-col">
          <span className={`text-lg font-medium ${checked ? 'line-through text-on-surface-variant/50' : ''}`}>{title}</span>
          {subtitle && <span className="text-xs text-on-surface-variant font-medium">{subtitle}</span>}
        </div>
      </div>
      <div className="flex -space-x-2">
        <img className="w-6 h-6 rounded-full border-2 border-surface-container-low shadow-sm" src={avatar} alt="avatar" />
      </div>
    </label>
  );
}
