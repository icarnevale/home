import React from 'react';
import { Icon } from '../components/Icon';

export function TasksScreen() {
  return (
    <main className="px-6 py-8 max-w-4xl mx-auto pb-32">
      <section className="mb-12">
        <p className="font-label text-xs uppercase tracking-[0.03em] text-secondary mb-2">MANTENIMIENTO DEL HOGAR</p>
        <h2 className="font-headline text-4xl font-bold tracking-tight text-on-surface leading-tight">Tu hogar <br/><span className="text-primary">se mantiene impecable hoy.</span></h2>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        <div className="md:col-span-2 p-8 bg-secondary-container rounded-xl flex flex-col justify-between min-h-[160px] relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="font-headline text-2xl font-bold text-on-secondary-container">85% Completado</h3>
            <p className="text-on-secondary-container/80 mt-1">Excelente progreso esta semana, Julián.</p>
          </div>
          <div className="w-full h-2 bg-on-secondary-container/10 rounded-full mt-4 overflow-hidden relative z-10">
            <div className="w-[85%] h-full bg-secondary"></div>
          </div>
          <div className="absolute -right-4 -bottom-4 opacity-10">
            <Icon name="cleaning_services" className="text-[120px]" />
          </div>
        </div>
        <div className="p-8 bg-surface-container-highest rounded-xl flex flex-col items-center justify-center text-center">
          <Icon name="auto_awesome" className="text-primary text-4xl mb-2" />
          <p className="font-label text-[10px] uppercase font-bold text-on-surface-variant">PRÓXIMA LIMPIEZA PROFUNDA</p>
          <p className="font-headline text-xl font-bold text-on-surface">Sáb, 24 Oct</p>
        </div>
      </div>

      <div className="flex gap-8 mb-8 border-b-0">
        <button className="pb-2 border-b-4 border-primary px-2 font-headline font-semibold text-primary transition-all">Pendientes</button>
        <button className="pb-2 border-b-4 border-transparent px-2 font-headline font-semibold text-on-surface-variant/60 hover:text-on-surface transition-all">Historial</button>
      </div>

      <div className="space-y-4">
        <TaskItem 
          icon="bed" 
          title="Cambiar sábanas" 
          lastDate="10 Oct" 
          dueDate="Hoy" 
          dueUrgent 
          frequency="Cada 2 semanas" 
        />
        <TaskItem 
          icon="window" 
          title="Limpiar ventanas" 
          lastDate="15 Sep" 
          dueDate="30 Oct" 
          frequency="Cada 2 meses" 
          freqStyle="bg-surface-container-highest text-on-surface-variant"
        />
        <TaskItem 
          icon="vacuum" 
          title="Aspirar alfombras" 
          lastDate="18 Oct" 
          dueDate="25 Oct" 
          frequency="Semanal" 
        />
        <TaskItem 
          icon="mop" 
          title="Fregar suelos cocina" 
          lastDate="15 Oct" 
          dueDate="Hoy" 
          frequency="Cada 3 días" 
        />
      </div>

      <div className="mt-16 p-10 rounded-xl bg-surface-container-low flex items-center gap-10 overflow-hidden relative">
        <div className="shrink-0 w-32 h-32 rounded-full bg-secondary-fixed flex items-center justify-center outline outline-8 outline-secondary-container/30">
          <Icon name="home_repair_service" filled className="text-[64px] text-on-secondary-fixed" />
        </div>
        <div className="max-w-md z-10">
          <h3 className="font-headline text-2xl font-bold mb-2">¿Necesitás ayuda?</h3>
          <p className="text-on-surface-variant">Conectate con servicios profesionales para limpiezas profundas, plomería o reparaciones directamente desde tu panel.</p>
          <button className="mt-6 px-8 py-3 rounded-full bg-secondary text-on-secondary font-headline font-semibold text-sm hover:bg-secondary-dim transition-all">Explorar Servicios</button>
        </div>
        <div className="absolute right-0 top-0 w-1/3 h-full opacity-10 pointer-events-none">
          <img alt="Baño minimalista" className="w-full h-full object-cover grayscale" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzMQ_zCgHPx2e63Mc5O_XeAfErzer6qw-PEYLHxXpbel8Mh3NC9mPuiAUze725N1H8KYo9xOGyQRPjd5YRbklkhclBMT6Y-hE0kicWn8fFVIPaBP1re1qDy4btACdBAjPFv-GNu8xdoq7-ZvFmmGDQXX7EDthsGgPJuD_M0MIJQxgvc_tgHdpjwCFl3MG8-O-bkP19BXF-h2IofaElhc--kViUc_3d_RVPAavX-hAdx5ylWZSdQOQwVsj31-8CTCfNRDoV9veXHlQd" />
        </div>
      </div>

      <button className="fixed bottom-28 right-6 w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary-dim text-on-primary shadow-xl flex items-center justify-center transition-transform active:scale-95 z-40 group hover:scale-105">
        <Icon name="add" className="text-3xl group-hover:rotate-90 transition-transform duration-300" />
      </button>
    </main>
  );
}

function TaskItem({ icon, title, lastDate, dueDate, dueUrgent = false, frequency, freqStyle = "bg-secondary-container text-on-secondary-container" }: any) {
  return (
    <div className="group bg-surface-container-low p-6 rounded-xl transition-all duration-200 hover:bg-surface-container-high flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div className="flex items-start gap-5">
        <div className="w-14 h-14 rounded-full bg-secondary-fixed flex items-center justify-center shrink-0">
          <Icon name={icon} className="text-on-secondary-fixed text-2xl" />
        </div>
        <div>
          <h4 className="font-headline text-lg font-semibold text-on-surface">{title}</h4>
          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-sm text-on-surface-variant">
            <span className="flex items-center gap-1"><Icon name="calendar_month" className="text-base" /> Última: {lastDate}</span>
            <span className={`flex items-center gap-1 ${dueUrgent ? 'text-error font-medium' : ''}`}><Icon name="event_upcoming" className="text-base" /> Vence: {dueDate}</span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-3 self-end md:self-center">
        <span className={`px-4 py-1 rounded-full font-label text-[10px] uppercase font-bold tracking-wider ${freqStyle}`}>{frequency}</span>
        <button className="p-3 rounded-full hover:bg-white transition-colors text-primary flex items-center justify-center">
          <Icon name="edit" className="text-xl" />
        </button>
        <button className="px-6 py-2.5 rounded-full bg-primary text-on-primary font-label text-xs font-semibold shadow-sm hover:opacity-90 transition-all scale-95 active:scale-90">Listo</button>
      </div>
    </div>
  );
}
