import IOSSwitch from '../IOSSwitch';

export default function IOSSwitchExample() {
  return (
    <div className="p-6 bg-background">
      <div className="max-w-md mx-auto space-y-4">
        <IOSSwitch
          label="Уведомления"
          description="Получать push-уведомления"
          checked={true}
        />
        <IOSSwitch
          label="Геолокация"
          description="Разрешить доступ к местоположению"
          checked={false}
        />
        <IOSSwitch
          label="Темная тема"
          description="Переключение между светлой и темной темой"
          checked={true}
        />
        <IOSSwitch
          label="Приватный режим"
          description="Отключенный переключатель"
          disabled={true}
          checked={false}
        />
      </div>
    </div>
  );
}