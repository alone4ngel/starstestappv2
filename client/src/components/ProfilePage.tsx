import { useState, useEffect } from 'react';
import { Camera, Edit3, MapPin, Calendar, Star, Check, X } from 'lucide-react';

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: 'Иван Петров',
    bio: 'iOS разработчик, люблю создавать красивые интерфейсы',
    location: 'Москва, Россия',
    joinDate: 'Январь 2024',
  });
  const [editedProfile, setEditedProfile] = useState(profile);

  // Load profile from localStorage on component mount
  useEffect(() => {
    const savedProfile = localStorage.getItem('user-profile');
    if (savedProfile) {
      try {
        const parsed = JSON.parse(savedProfile);
        setProfile(parsed);
        setEditedProfile(parsed);
      } catch (error) {
        console.error('Failed to load profile:', error);
      }
    }
  }, []);

  const handleEdit = () => {
    if (isEditing) {
      // Save changes
      setProfile(editedProfile);
      localStorage.setItem('user-profile', JSON.stringify(editedProfile));
      console.log('Профиль сохранен');
    } else {
      // Enter edit mode
      setEditedProfile(profile);
    }
    setIsEditing(!isEditing);
  };

  const handleCancel = () => {
    setEditedProfile(profile);
    setIsEditing(false);
    console.log('Редактирование отменено');
  };

  const handleProfileUpdate = (field: string, value: string) => {
    setEditedProfile(prev => ({
      ...prev,
      [field]: value
    }));
  };

  //todo: remove mock functionality
  const mockStats = [
    { label: 'Проекты', value: '12' },
    { label: 'Подписчики', value: '1.2K' },
    { label: 'Подписки', value: '432' },
  ];

  return (
    <div className="flex-1 overflow-y-auto pb-20 animate-fade-in">
      <div className="max-w-md mx-auto">
        <div className="p-6">
          <div className="text-center mb-8">
            <div className="relative inline-block mb-4">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center text-white text-2xl font-bold animate-scale-in">
                {profile.name.split(' ').map(n => n[0]).join('')}
              </div>
              <button 
                onClick={() => console.log('Change photo pressed')}
                data-testid="button-change-photo"
                className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover-elevate active:scale-95 transition-transform duration-200"
              >
                <Camera className="w-4 h-4" />
              </button>
            </div>

            {isEditing ? (
              <div className="space-y-4">
                <input
                  type="text"
                  value={editedProfile.name}
                  onChange={(e) => handleProfileUpdate('name', e.target.value)}
                  data-testid="input-profile-name"
                  className="w-full text-xl font-bold text-center bg-card border border-input rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Введите имя"
                />
                <textarea
                  value={editedProfile.bio}
                  onChange={(e) => handleProfileUpdate('bio', e.target.value)}
                  data-testid="textarea-profile-bio"
                  className="w-full text-center bg-card border border-input rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  rows={2}
                  placeholder="Расскажите о себе"
                />
              </div>
            ) : (
              <div>
                <h1 className="text-2xl font-bold text-foreground mb-2">{profile.name}</h1>
                <p className="text-muted-foreground mb-4">{profile.bio}</p>
              </div>
            )}

            <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground mb-6">
              <div className="flex items-center">
                <MapPin className="w-4 h-4 mr-1" />
                <span>{profile.location}</span>
              </div>
              <div className="flex items-center">
                <Calendar className="w-4 h-4 mr-1" />
                <span>{profile.joinDate}</span>
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={handleEdit}
                data-testid="button-edit-profile"
                className="inline-flex items-center px-6 py-3 rounded-2xl bg-primary text-primary-foreground font-medium hover-elevate active:scale-95 transition-transform duration-200"
              >
                {isEditing ? <Check className="w-4 h-4 mr-2" /> : <Edit3 className="w-4 h-4 mr-2" />}
                {isEditing ? 'Сохранить' : 'Редактировать'}
              </button>
              {isEditing && (
                <button
                  onClick={handleCancel}
                  data-testid="button-cancel-edit"
                  className="inline-flex items-center px-6 py-3 rounded-2xl bg-muted text-muted-foreground font-medium hover-elevate active:scale-95 transition-transform duration-200"
                >
                  <X className="w-4 h-4 mr-2" />
                  Отмена
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-8">
            {mockStats.map((stat, index) => (
              <div
                key={stat.label}
                data-testid={`stat-${stat.label.toLowerCase()}`}
                className="bg-card border border-card-border rounded-2xl p-4 text-center animate-scale-in hover-elevate"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="bg-card border border-card-border rounded-2xl p-6 animate-scale-in">
            <h2 className="text-lg font-semibold text-foreground mb-4">Достижения</h2>
            <div className="space-y-3">
              {['Первый проект', 'Популярный разработчик', 'Активный участник'].map((achievement, index) => (
                <div key={achievement} className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mr-3">
                    <Star className="w-4 h-4 text-primary fill-current" />
                  </div>
                  <span className="text-foreground">{achievement}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}