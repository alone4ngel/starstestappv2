import { Home, Settings, User, Search } from 'lucide-react';

interface TabNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const tabs = [
  { id: 'home', label: 'Главная', icon: Home },
  { id: 'search', label: 'Поиск', icon: Search },
  { id: 'profile', label: 'Профиль', icon: User },
  { id: 'settings', label: 'Настройки', icon: Settings },
];

export default function TabNavigation({ activeTab, onTabChange }: TabNavigationProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50">
      <div className="bg-card/80 backdrop-blur-md border-t border-border">
        <div className="flex justify-around items-center py-2 px-4">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                data-testid={`tab-${tab.id}`}
                className={`
                  flex flex-col items-center justify-center py-2 px-4 rounded-xl
                  transition-all duration-300 ease-out min-w-0 flex-1
                  hover-elevate active:scale-95
                  ${isActive 
                    ? 'text-primary' 
                    : 'text-muted-foreground hover:text-foreground'
                  }
                `}
              >
                <Icon 
                  className={`
                    w-6 h-6 transition-all duration-300
                    ${isActive ? 'scale-110' : 'scale-100'}
                  `}
                />
                <span 
                  className={`
                    text-xs mt-1 font-medium transition-all duration-300
                    ${isActive ? 'opacity-100 scale-100' : 'opacity-70 scale-95'}
                  `}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}