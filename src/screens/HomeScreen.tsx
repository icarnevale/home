import React from 'react';
import { Icon } from '../components/Icon';

export function HomeScreen({ onNavigate }: { onNavigate: (screen: string) => void }) {
  return (
    <main className="px-6 pt-4 max-w-4xl mx-auto space-y-8 pb-32">
      <section className="space-y-1">
        <h1 className="text-4xl font-bold font-headline text-on-surface tracking-tight">Buen día, Elena.</h1>
        <p className="text-on-surface-variant text-lg">Tu casa está tranquila y bien cuidada hoy.</p>
      </section>

      <section className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <button className="flex flex-col items-start p-6 bg-primary-container text-on-primary-container rounded-xl transition-all duration-200 hover:shadow-lg active:scale-95 text-left group">
          <div className="w-12 h-12 rounded-full bg-white/40 flex items-center justify-center mb-4 group-hover:bg-white/60 transition-colors">
            <Icon name="add_task" />
          </div>
          <span className="font-semibold font-headline text-lg leading-tight">Nueva Tarea</span>
        </button>
        <button className="flex flex-col items-start p-6 bg-secondary-container text-on-secondary-container rounded-xl transition-all duration-200 hover:shadow-lg active:scale-95 text-left group">
          <div className="w-12 h-12 rounded-full bg-white/40 flex items-center justify-center mb-4 group-hover:bg-white/60 transition-colors">
            <Icon name="person_add" />
          </div>
          <span className="font-semibold font-headline text-lg leading-tight">Nuevo Contacto</span>
        </button>
        <button className="col-span-2 md:col-span-1 flex flex-col items-start p-6 bg-tertiary-container text-on-tertiary-container rounded-xl transition-all duration-200 hover:shadow-lg active:scale-95 text-left group">
          <div className="w-12 h-12 rounded-full bg-white/40 flex items-center justify-center mb-4 group-hover:bg-white/60 transition-colors">
            <Icon name="receipt_long" />
          </div>
          <span className="font-semibold font-headline text-lg leading-tight">Nueva Factura</span>
        </button>
      </section>

      <section className="bg-surface-container-low rounded-xl p-8 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex justify-between items-end mb-6">
            <div>
              <span className="text-sm uppercase tracking-widest text-on-surface-variant block mb-1">ENFOQUE DIARIO</span>
              <h2 className="text-2xl font-bold font-headline text-on-surface">Tareas de Hoy</h2>
            </div>
            <span className="text-primary font-semibold">4 pendientes</span>
          </div>
          <div className="space-y-4">
            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="w-14 h-14 rounded-full bg-secondary-fixed flex items-center justify-center shrink-0">
                <Icon name="bed" className="text-on-secondary-fixed" />
              </div>
              <div className="flex-1 border-b border-outline-variant/10 pb-4 group-last:border-0">
                <h3 className="font-semibold text-lg text-on-surface">Cambiar sábanas</h3>
                <p className="text-sm text-on-surface-variant">Completado a las 8:15 AM</p>
              </div>
              <Icon name="radio_button_unchecked" className="text-outline" />
            </div>
            <div className="flex items-center gap-4 group cursor-pointer">
              <div className="w-14 h-14 rounded-full bg-secondary-fixed flex items-center justify-center shrink-0">
                <Icon name="water_drop" className="text-on-secondary-fixed" />
              </div>
              <div className="flex-1 border-b border-outline-variant/10 pb-4 group-last:border-0">
                <h3 className="font-semibold text-lg text-on-surface">Regar la Monstera</h3>
                <p className="text-sm text-on-surface-variant">Completado a las 8:15 AM</p>
              </div>
              <Icon name="radio_button_unchecked" className="text-outline" />
            </div>
            <div className="flex items-center gap-4 group cursor-pointer opacity-50">
              <div className="w-14 h-14 rounded-full bg-surface-container-highest flex items-center justify-center shrink-0">
                <Icon name="restaurant" filled className="text-on-surface-variant" />
              </div>
              <div className="flex-1 border-b border-outline-variant/10 pb-4 group-last:border-0">
                <h3 className="font-semibold text-lg text-on-surface line-through">Ciclo de lavavajillas</h3>
                <p className="text-sm text-on-surface-variant">Completado a las 8:15 AM</p>
              </div>
              <Icon name="check_circle" filled className="text-secondary" />
            </div>
          </div>
        </div>
        <div className="absolute -top-12 -right-12 w-48 h-48 bg-secondary-container/30 rounded-full blur-3xl"></div>
      </section>

      <section className="space-y-4 pb-8">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold font-headline text-on-surface">Próximos Pagos</h2>
          <button onClick={() => onNavigate('bills')} className="text-primary font-semibold text-sm hover:underline">Ver todo</button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar -mx-6 px-6">
          <div className="min-w-[280px] bg-surface-container-highest rounded-lg p-6 flex flex-col justify-between h-44 shadow-sm border border-outline-variant/10">
            <div className="flex justify-between items-start">
              <div className="p-2 bg-white rounded-lg">
                <Icon name="electric_bolt" className="text-primary" />
              </div>
              <span className="text-sm bg-tertiary/10 text-tertiary px-3 py-1 rounded-full">En 3 días</span>
            </div>
            <div>
              <p className="text-on-surface-variant text-sm">Servicio Eléctrico</p>
              <p className="text-2xl font-bold font-headline text-on-surface">$142.50</p>
            </div>
          </div>
          <div className="min-w-[280px] bg-surface-container-highest rounded-lg p-6 flex flex-col justify-between h-44 shadow-sm border border-outline-variant/10">
            <div className="flex justify-between items-start">
              <div className="p-2 bg-white rounded-lg">
                <Icon name="wifi" className="text-primary" />
              </div>
              <span className="text-sm bg-on-surface-variant/10 text-on-surface-variant px-3 py-1 rounded-full">Oct 24</span>
            </div>
            <div>
              <p className="text-on-surface-variant text-sm">Servicio de Internet</p>
              <p className="text-2xl font-bold font-headline text-on-surface">$75.00</p>
            </div>
          </div>
          <div className="min-w-[280px] bg-surface-container-highest rounded-lg p-6 flex flex-col justify-between h-44 shadow-sm border border-outline-variant/10">
            <div className="flex justify-between items-start">
              <div className="p-2 bg-white rounded-lg">
                <Icon name="security" className="text-primary" />
              </div>
              <span className="text-sm bg-on-surface-variant/10 text-on-surface-variant px-3 py-1 rounded-full">Nov 01</span>
            </div>
            <div>
              <p className="text-on-surface-variant text-sm">Seguro de Hogar</p>
              <p className="text-2xl font-bold font-headline text-on-surface">$210.00</p>
            </div>
          </div>
        </div>
      </section>

      <button aria-label="Agregar" className="fixed right-6 bottom-28 w-16 h-16 bg-primary text-on-primary rounded-full shadow-xl flex items-center justify-center transition-transform hover:scale-105 active:scale-90 z-50">
        <Icon name="add" className="text-3xl" />
      </button>
    </main>
  );
}
