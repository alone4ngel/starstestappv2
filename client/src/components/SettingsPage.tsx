import { useState, useEffect } from 'react';
import IOSSwitch from './IOSSwitch';
import { useTheme } from './ThemeProvider';
import { Moon, Sun, Bell, Shield, Globe, Volume2 } from 'lucide-react';

export default function SettingsPage() {
  const { theme, toggleTheme } = useTheme();
  const [settings, setSettings] = useState({
    notifications: true,
    privacy: false,
    location: true,
    sound: true,
  });

  // Load settings from localStorage on component mount
  useEffect(() => {
    const savedSettings = localStorage.getItem('app-settings');
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings);
        setSettings(parsed);
      } catch (error) {
        console.error('Failed to load settings:', error);
      }
    }
  }, []);

  // Save settings to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('app-settings', JSON.stringify(settings));
  }, [settings]);

  const handleSettingChange = (key: string, value: boolean) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
    
    // Show feedback to user
    const settingName = {
      notifications: 'Уведомления',
      privacy: 'Приватный режим', 
      location: 'Геолокация',
      sound: 'Звуковые уведомления'
    }[key] || key;
    
    console.log(`${settingName} ${value ? 'включены' : 'отключены'}`);
  };

  const settingsGroups = [
    {
      title: 'Внешний вид',
      items: [
        {
          key: 'theme',
          label: 'Темная тема',
          description: 'Переключение между светлой и темной темой',
          icon: theme === 'dark' ? Moon : Sun,
          checked: theme === 'dark',
          onChange: toggleTheme,
        },
      ]
    },
    {
      title: 'Уведомления',
      items: [
        {
          key: 'notifications',
          label: 'Push-уведомления',
          description: 'Получать уведомления о важных событиях',
          icon: Bell,
          checked: settings.notifications,
          onChange: (checked: boolean) => handleSettingChange('notifications', checked),
        },
        {
          key: 'sound',
          label: 'Звуковые уведомления',
          description: 'Воспроизводить звуки для уведомлений',
          icon: Volume2,
          checked: settings.sound,
          onChange: (checked: boolean) => handleSettingChange('sound', checked),
        },
      ]
    },
    {
      title: 'Конфиденциальность',
      items: [
        {
          key: 'privacy',
          label: 'Приватный режим',
          description: 'Скрыть активность от других пользователей',
          icon: Shield,
          checked: settings.privacy,
          onChange: (checked: boolean) => handleSettingChange('privacy', checked),
        },
        {
          key: 'location',
          label: 'Геолокация',
          description: 'Разрешить доступ к местоположению',
          icon: Globe,
          checked: settings.location,
          onChange: (checked: boolean) => handleSettingChange('location', checked),
        },
      ]
    }
  ];

  return (
    <div className="flex-1 overflow-y-auto pb-20 animate-fade-in">
      <div className="max-w-md mx-auto">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-foreground mb-6">Настройки</h1>
          
          {settingsGroups.map((group, groupIndex) => (
            <div key={group.title} className="mb-8">
              <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4 px-4">
                {group.title}
              </h2>
              <div className="bg-card border border-card-border rounded-2xl overflow-hidden animate-scale-in">
                {group.items.map((item, itemIndex) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.key} className={itemIndex !== group.items.length - 1 ? 'border-b border-card-border' : ''}>
                      <div className="flex items-center py-4 px-4 hover-elevate">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center mr-4">
                          <Icon className="w-4 h-4 text-primary" />
                        </div>
                        <div className="flex-1">
                          <IOSSwitch
                            label={item.label}
                            description={item.description}
                            checked={item.checked}
                            onChange={item.onChange}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}