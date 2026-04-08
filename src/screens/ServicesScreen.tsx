import React from 'react';
import { Icon } from '../components/Icon';

export function ServicesScreen() {
  return (
    <main className="mt-6 px-6 pt-6 max-w-5xl mx-auto pb-32">
      <div className="mb-10">
        <h1 className="text-4xl font-bold tracking-tight text-on-surface mb-2 font-headline">Directorio de Servicios</h1>
        <p className="text-on-surface-variant font-body mb-8">Expertos confiables para tu hogar</p>
        <div className="relative group">
          <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-on-surface-variant">
            <Icon name="search" />
          </div>
          <input className="w-full bg-surface-container-high border-none rounded-xl py-5 pl-14 pr-6 focus:ring-2 focus:ring-primary/40 focus:outline-none focus:bg-surface-container-lowest transition-all text-on-surface placeholder:text-on-surface-variant/60" placeholder="Busca un plomero, electricista o cerrajero..." type="text" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <ServiceCard 
          category="Plomero"
          name="Marco Rodriguez"
          description="Sistemas de agua y reparaciones de emergencia"
          rating="4.9"
          image="https://lh3.googleusercontent.com/aida-public/AB6AXuCztFYTTP3wWpSlMhjRnqOYkKkW1doqUEGqDd2xz4JyKg1fGVzFWX8Lu3CPYma-gkdPpcGzYK3y-pi9gfgCho4YltZPeLGeTsztff7eUesozHyX6wJUkSS8S-1-x8nhCzdd2SKwa1j6XR-1p35EImriy-VfNBIJOH3y-DWe0kkLmIdWY295WU3vbWBKpcTVUYjUOsohpkw0NyNWCqZT5Y-hH5C9UQ5mjuek-Eq6nYWj23Px027rZuDAP-evn_7xM9jVfMXOeVJ_uLQM"
        />
        <ServiceCard 
          category="Electricista"
          name="Elena Soto"
          description="Cableado completo e instalaciones inteligentes"
          rating="4.8"
          image="https://lh3.googleusercontent.com/aida-public/AB6AXuBmGAkBz7qvhRXvJa9Q62CYvdU3R4BtpbQCA7obFvdCJxQKNB0vaV2_BM-1MM5UIf8iMpduuvQHBzFD8GS8fICpvHH3M1QqhpcNeRr6dwMsDoPoH2VllP7iRP5R1yLVgI-1oKw0T3rwr9PcbQqNgAYvPZRwSFaYQuFEJcWIOZHtr_ZBCVlfE_Z8KNiVMiTWm3UfKZuNbfm38UqZpkcmVkAWpu50VIrlOV-KdedjkcLpcb0M4BJ4bV1F-2wrtd_WQaGRC7pNo3N59Emy"
        />
        <ServiceCard 
          category="Cerrajero"
          name="David Chen"
          description="Asistencia 24/7 y alta seguridad"
          rating="5.0"
          image="https://lh3.googleusercontent.com/aida-public/AB6AXuDtPiqlSp0Ej0aTpAj5Gp8DJGsOtM2ISspWTTs23eJdShYhNtCT754uQRz8ryNMsDWUYVgZ5mV5VkKdHIQE40RrAIHNDP3nq84EJVvK7kQZJfbsnMsJxR6qeiYNeKWQBybZFiMQpdMZ0JXtXzEEXEuemx1y823ljElbt6FdnqzeM3N2suqiO84pyRBeta6931vLN3ltC4MP_H5_802dNBmJOUua8Y-Y1KSXNTbmowmhG-vuCQZHMSy60_kLlquDf5l96sbHayypsXys"
        />
        <ServiceCard 
          category="Carpintero"
          name="Lucas Miller"
          description="Muebles a medida y restauración"
          rating="4.7"
          image="https://lh3.googleusercontent.com/aida-public/AB6AXuD7EIICbMGqG-WXBc5XvBVfXzpFNQaYiqbSK4wBIAW3Rg3_mCtmqWpgHDszOkNHOcAINMksx1eF02mLMQxnE7oqQQqLmHJXhXGNdm-DWKin4ZH5f6UCvP1Tr5MqvTOmS9wNoMfRzBVcv15uDYLjrNrFc4tNhJ3xz1F-gUwYCKN5ZxhmyHKBhyOJ97no_6wXJrvrCiR1IbkdXdbShDWWIYNuGT7uXaSy0fcNlAqvDZJJgAlG7XSfeHphUWlU67QnIlx9cLhYFPp9MyHr"
        />
        <ServiceCard 
          category="Climatización"
          name="Sofia Valdes"
          description="Reparación de AC y mantenimiento"
          rating="4.6"
          image="https://lh3.googleusercontent.com/aida-public/AB6AXuDvpSKC0PgQI8SKbGcSp1qppLbN3TXvgHfuk1Lk4IJoT9YlVyq-nKm38lmHClHCZxNxcjpZA-N4okKFWIToYOwBmEm_GO9liq78gW_Os2tulJ5IbdKKaz8e6tmfDXmBjIgObWuwiAdTNtMfa6FTFYgMt-QdzutFsSUYB0cW9_IWM9jI_7ky8h-WWXi1KK0-Ueji98dkgr_CP4AKkIRpWSXyjQd23ZH-3ElxXY15OwvnBvw6fZx9s84EsGwb1ymLyqyj8OlunLrrjhyQ"
        />

        <div className="border-2 border-dashed border-outline-variant/30 rounded-xl p-6 flex flex-col items-center justify-center gap-4 text-center">
          <div className="w-16 h-16 rounded-full bg-surface-container-low flex items-center justify-center text-outline-variant">
            <Icon name="person_add" className="text-3xl" />
          </div>
          <div>
            <p className="font-bold text-on-surface-variant">¿Falta algún profesional?</p>
            <p className="text-xs text-on-surface-variant/60 max-w-[150px] mx-auto">Agregá a tu técnico de confianza a tu círculo.</p>
          </div>
        </div>
      </div>

      <button className="fixed bottom-28 right-6 w-16 h-16 rounded-full bg-gradient-to-br from-primary to-primary-dim text-on-primary shadow-2xl flex items-center justify-center transition-all hover:scale-110 active:scale-95 z-40 group">
        <Icon name="add" className="text-3xl" />
        <span className="absolute right-full mr-4 bg-on-surface text-surface text-xs font-bold px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">Agregar Proveedor</span>
      </button>
    </main>
  );
}

function ServiceCard({ category, name, description, rating, image }: any) {
  return (
    <div className="bg-surface-container-highest rounded-xl p-6 flex flex-col gap-6 hover:shadow-[0_40px_40px_0_rgba(53,58,38,0.06)] transition-all group">
      <div className="flex justify-between items-start">
        <div className="w-16 h-16 rounded-full overflow-hidden border-4 border-surface shadow-sm">
          <img alt={category} className="w-full h-full object-cover" src={image} />
        </div>
        <div className="flex items-center gap-1 bg-surface-container-lowest px-3 py-1 rounded-full shadow-sm">
          <Icon name="star" filled className="text-tertiary text-sm" />
          <span className="text-xs font-bold text-on-surface">{rating}</span>
        </div>
      </div>
      <div>
        <span className="text-[10px] font-bold uppercase tracking-[0.05em] text-secondary">{category}</span>
        <h3 className="text-xl font-bold text-on-surface mt-1 font-headline">{name}</h3>
        <p className="text-sm text-on-surface-variant mt-1">{description}</p>
      </div>
      <div className="flex gap-3">
        <button className="flex-1 bg-gradient-to-br from-primary to-primary-dim text-on-primary py-3 rounded-full flex items-center justify-center gap-2 font-semibold transition-transform active:scale-95 shadow-lg shadow-primary/20">
          <Icon name="call" className="text-lg" />
          <span className="text-xs uppercase tracking-wider">LLAMAR</span>
        </button>
        <button className="flex-1 bg-secondary-container text-on-secondary-container py-3 rounded-full flex items-center justify-center gap-2 font-semibold transition-transform active:scale-95">
          <Icon name="chat" className="text-lg" />
          <span className="text-xs uppercase tracking-wider">MENSAJE</span>
        </button>
      </div>
    </div>
  );
}
