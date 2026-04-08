import React, { useState } from 'react';
import { HomeScreen } from './screens/HomeScreen';
import { TasksScreen } from './screens/TasksScreen';
import { ShoppingScreen } from './screens/ShoppingScreen';
import { ServicesScreen } from './screens/ServicesScreen';
import { BillsScreen } from './screens/BillsScreen';
import { Icon } from './components/Icon';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('home');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home': return <HomeScreen onNavigate={setCurrentScreen} />;
      case 'tasks': return <TasksScreen />;
      case 'shopping': return <ShoppingScreen />;
      case 'services': return <ServicesScreen />;
      case 'bills': return <BillsScreen />;
      default: return <HomeScreen onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface pb-32">
      {currentScreen !== 'home' && (
        <header className="bg-[#fefdf1] dark:bg-[#1c1c1c] flex justify-between items-center px-6 py-4 w-full sticky top-0 z-40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-surface-container-highest">
              <img alt="Perfil" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsDqzj7Ws4jfp4TQYXGQCwsD-76tj0LqoqiBqjlRZdB7cvr_xk6BF1oC3Wq3lSpvNIYiq1yXPGL9I8kA_Ynk8gI2X2tkIgc70L6JyKFQSbQQlrFR3l8kpTOHnqS12lDSJ1ZUf1GYaQJAA3F7L0qWI23-B9UafcT0-XjUjA4czKez8iswLBggKUlOVqhDKS9QJmZpQQnsVh8b8oQMlKQ7vDhlbbg_arZTaV9rzlixg5sKZ55UWG9bRuO5w35ztRTxsewoyYn0Si9yHu" />
            </div>
            <span className="text-xl font-bold text-[#3b6986] dark:text-[#8eb2c9] font-headline">Hearth & Haven</span>
          </div>
          <div className="flex gap-4">
            <button className="text-[#3b6986] dark:text-[#8eb2c9] hover:bg-[#e7ebcf]/50 p-2 rounded-full transition-transform active:scale-95">
              <Icon name="notifications" />
            </button>
          </div>
        </header>
      )}
      
      {currentScreen === 'home' && (
        <header className="bg-[#fefdf1] dark:bg-[#1c1c1c] flex justify-between items-center px-6 py-4 w-full sticky top-0 z-40">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden bg-surface-container-highest">
              <img alt="Perfil" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsDqzj7Ws4jfp4TQYXGQCwsD-76tj0LqoqiBqjlRZdB7cvr_xk6BF1oC3Wq3lSpvNIYiq1yXPGL9I8kA_Ynk8gI2X2tkIgc70L6JyKFQSbQQlrFR3l8kpTOHnqS12lDSJ1ZUf1GYaQJAA3F7L0qWI23-B9UafcT0-XjUjA4czKez8iswLBggKUlOVqhDKS9QJmZpQQnsVh8b8oQMlKQ7vDhlbbg_arZTaV9rzlixg5sKZ55UWG9bRuO5w35ztRTxsewoyYn0Si9yHu" />
            </div>
            <span className="text-xl font-bold text-[#3b6986] dark:text-[#8eb2c9] font-headline">Hearth & Haven</span>
          </div>
          <div className="flex gap-4">
            <button className="text-[#3b6986] dark:text-[#8eb2c9] hover:bg-[#e7ebcf]/50 p-2 rounded-full transition-transform active:scale-95">
              <Icon name="notifications" />
            </button>
          </div>
        </header>
      )}

      {renderScreen()}

      <nav className="fixed bottom-0 w-full z-50 flex justify-around items-center px-4 pb-6 pt-2 bg-[#fefdf1]/70 dark:bg-[#1c1c1c]/70 backdrop-blur-xl shadow-[0_-40px_40px_0_rgba(53,58,38,0.06)] rounded-t-[3rem]">
        <NavItem 
          icon="home" 
          label="INICIO" 
          active={currentScreen === 'home'} 
          onClick={() => setCurrentScreen('home')} 
        />
        <NavItem 
          icon="content_paste" 
          label="TAREAS" 
          active={currentScreen === 'tasks'} 
          onClick={() => setCurrentScreen('tasks')} 
        />
        <NavItem 
          icon="shopping_cart" 
          label="COMPRAS" 
          active={currentScreen === 'shopping'} 
          onClick={() => setCurrentScreen('shopping')} 
        />
        <NavItem 
          icon="plumbing" 
          label="SERVICIOS" 
          active={currentScreen === 'services' || currentScreen === 'bills'} 
          onClick={() => setCurrentScreen('services')} 
        />
      </nav>
    </div>
  );
}

function NavItem({ icon, label, active, onClick }: any) {
  if (active) {
    return (
      <button onClick={onClick} className="flex flex-col items-center justify-center bg-[#e7ebcf] dark:bg-[#3b6986]/20 text-[#3b6986] dark:text-[#8eb2c9] rounded-full px-6 py-2 transition-all duration-200 ease-in-out scale-96">
        <Icon name={icon} filled className="mb-1" />
        <span className="font-label font-semibold text-[10px] uppercase tracking-[0.03em]">{label}</span>
      </button>
    );
  }
  return (
    <button onClick={onClick} className="flex flex-col items-center justify-center text-[#353a26]/50 dark:text-white/40 px-6 py-2 hover:bg-[#fafaeb] dark:hover:bg-white/5 transition-all duration-200 ease-in-out">
      <Icon name={icon} className="mb-1" />
      <span className="font-label font-semibold text-[10px] uppercase tracking-[0.03em]">{label}</span>
    </button>
  );
}
