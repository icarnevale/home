import React from 'react';
import { Icon } from '../components/Icon';

export function BillsScreen() {
  return (
    <main className="pt-6 px-6 max-w-4xl mx-auto pb-32">
      <div className="mb-8">
        <span className="font-label text-[0.75rem] font-bold uppercase tracking-[0.03em] text-secondary opacity-80">GESTIÓN DEL HOGAR</span>
        <h2 className="text-[3.5rem] leading-[1.1] font-bold font-headline text-on-surface -tracking-[0.02em] mt-1">Pago de <br/>Servicios</h2>
      </div>

      <section className="bg-surface-container-low p-6 rounded-xl mb-8 flex flex-col gap-4">
        <div className="flex justify-between items-center px-2">
          <h3 className="font-headline font-semibold text-lg text-primary">Octubre 2023</h3>
          <div className="flex gap-2">
            <button className="p-2 hover:bg-surface-variant rounded-full transition-colors"><Icon name="chevron_left" /></button>
            <button className="p-2 hover:bg-surface-variant rounded-full transition-colors"><Icon name="chevron_right" /></button>
          </div>
        </div>
        <div className="flex justify-between items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          <CalendarDay day="LUN" date="23" />
          <CalendarDay day="MAR" date="24" active />
          <CalendarDay day="MIÉ" date="25" dot="error" />
          <CalendarDay day="JUE" date="26" />
          <CalendarDay day="VIE" date="27" dot="primary" />
          <CalendarDay day="SÁB" date="28" />
          <CalendarDay day="DOM" date="29" />
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <div className="bg-primary-container p-8 rounded-xl flex flex-col justify-between aspect-video md:aspect-auto">
          <Icon name="account_balance_wallet" filled className="text-4xl text-on-primary-container" />
          <div>
            <p className="text-on-primary-container/70 text-sm font-medium">Total Pendiente</p>
            <p className="text-4xl font-bold font-headline text-on-primary-container">$248.50</p>
          </div>
        </div>
        <div className="bg-secondary-container p-8 rounded-xl flex flex-col justify-between aspect-video md:aspect-auto">
          <Icon name="eco" filled className="text-4xl text-on-secondary-container" />
          <div>
            <p className="text-on-secondary-container/70 text-sm font-medium">Ahorro Mensual</p>
            <p className="text-4xl font-bold font-headline text-on-secondary-container">12% ↓</p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="text-sm font-bold uppercase tracking-widest text-secondary mb-4">PRÓXIMAS FACTURAS</h3>
        
        <BillItem 
          icon="bolt" 
          title="Luz (Electricidad)" 
          subtitle="Vence 25 Oct, 2023 • Iberdrola" 
          amount="$112.40" 
          status="PENDIENTE" 
          colorClass="bg-tertiary-fixed text-on-tertiary-fixed" 
        />
        
        <BillItem 
          icon="wifi" 
          title="Internet de Fibra" 
          subtitle="Vence 27 Oct, 2023 • Movistar" 
          amount="$45.00" 
          status="PENDIENTE" 
          colorClass="bg-secondary-fixed text-on-secondary-fixed" 
        />
        
        <div className="group flex flex-col md:flex-row md:items-center justify-between p-8 rounded-xl bg-error-container/10 border border-error/5 transition-all duration-300 hover:shadow-xl hover:bg-surface-container-lowest">
          <div className="flex items-center gap-6 mb-4 md:mb-0">
            <div className="w-16 h-16 rounded-full bg-error-container/20 flex items-center justify-center text-error">
              <Icon name="water_drop" filled className="text-3xl" />
            </div>
            <div>
              <h4 className="text-xl font-bold font-headline">Agua</h4>
              <p className="text-error font-medium text-sm">Vencida: 15 Oct, 2023</p>
            </div>
          </div>
          <div className="flex items-center justify-between md:justify-end gap-8">
            <div className="text-right">
              <p className="text-2xl font-bold text-error">$91.10</p>
              <span className="px-3 py-1 bg-error/20 text-error text-[10px] font-bold uppercase rounded-full">VENCIDA</span>
            </div>
            <button className="bg-error text-on-error px-8 py-3 rounded-full font-bold text-sm shadow-lg active:scale-95 transition-transform">Resolver</button>
          </div>
        </div>

        <h3 className="text-sm font-bold uppercase tracking-widest text-secondary pt-8 mb-4">FACTURAS PAGADAS</h3>
        
        <div className="group flex flex-col md:flex-row md:items-center justify-between p-8 rounded-xl bg-surface-container-low opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-300">
          <div className="flex items-center gap-6">
            <div className="w-12 h-12 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface-variant">
              <Icon name="verified" filled />
            </div>
            <div>
              <h4 className="text-lg font-bold font-headline">Plan Móvil</h4>
              <p className="text-on-surface-variant text-xs">Pagada 2 Oct, 2023</p>
            </div>
          </div>
          <div className="flex items-center gap-8 mt-4 md:mt-0">
            <div className="text-right">
              <p className="text-xl font-bold text-on-surface-variant">$29.90</p>
            </div>
            <Icon name="check_circle" filled className="text-secondary" />
          </div>
        </div>
      </div>
    </main>
  );
}

function CalendarDay({ day, date, active, dot }: any) {
  return (
    <div className={`flex flex-col items-center min-w-[3rem] p-3 rounded-full relative ${active ? 'bg-primary text-on-primary shadow-lg ring-4 ring-primary/10' : 'bg-surface-container-highest text-on-surface-variant'}`}>
      <span className="text-[10px] font-bold uppercase">{day}</span>
      <span className="text-lg font-bold">{date}</span>
      {dot === 'error' && <div className="absolute bottom-1.5 w-1 h-1 rounded-full bg-error"></div>}
      {dot === 'primary' && <div className="absolute bottom-1.5 w-1 h-1 rounded-full bg-primary"></div>}
    </div>
  );
}

function BillItem({ icon, title, subtitle, amount, status, colorClass }: any) {
  return (
    <div className="group flex flex-col md:flex-row md:items-center justify-between p-8 rounded-xl bg-surface-container-highest transition-all duration-300 hover:shadow-xl hover:bg-surface-container-lowest">
      <div className="flex items-center gap-6 mb-4 md:mb-0">
        <div className={`w-16 h-16 rounded-full flex items-center justify-center ${colorClass}`}>
          <Icon name={icon} filled className="text-3xl" />
        </div>
        <div>
          <h4 className="text-xl font-bold font-headline">{title}</h4>
          <p className="text-on-surface-variant text-sm">{subtitle}</p>
        </div>
      </div>
      <div className="flex items-center justify-between md:justify-end gap-8">
        <div className="text-right">
          <p className="text-2xl font-bold text-primary">{amount}</p>
          <span className="px-3 py-1 bg-tertiary-container/30 text-tertiary text-[10px] font-bold uppercase rounded-full">{status}</span>
        </div>
        <button className="bg-gradient-to-br from-primary to-primary-dim text-on-primary px-8 py-3 rounded-full font-bold text-sm shadow-lg active:scale-95 transition-transform">Pagar</button>
      </div>
    </div>
  );
}
