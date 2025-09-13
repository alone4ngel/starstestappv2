import { useState, useEffect } from 'react';
import { Plus, Heart, Star, Sparkles, X } from 'lucide-react';

interface Card {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  color: string;
}

export default function HomePage() {
  const [likes, setLikes] = useState<Record<string, boolean>>({});
  const [cards, setCards] = useState<Card[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newCard, setNewCard] = useState({
    title: '',
    subtitle: '',
    description: '',
  });

  // Load cards from localStorage
  useEffect(() => {
    const savedCards = localStorage.getItem('home-cards');
    const savedLikes = localStorage.getItem('home-likes');
    
    if (savedCards) {
      try {
        setCards(JSON.parse(savedCards));
      } catch (error) {
        console.error('Failed to load cards:', error);
        setCards(getDefaultCards());
      }
    } else {
      setCards(getDefaultCards());
    }

    if (savedLikes) {
      try {
        setLikes(JSON.parse(savedLikes));
      } catch (error) {
        console.error('Failed to load likes:', error);
      }
    }
  }, []);

  // Save cards and likes to localStorage
  useEffect(() => {
    localStorage.setItem('home-cards', JSON.stringify(cards));
  }, [cards]);

  useEffect(() => {
    localStorage.setItem('home-likes', JSON.stringify(likes));
  }, [likes]);

  const getDefaultCards = (): Card[] => [
    {
      id: '1',
      title: 'Добро пожаловать в ventoanda Loader',
      subtitle: 'Products',
      description: 'Испытайте наше Beta ПО',
      color: 'bg-gradient-to-br from-blue-500 to-purple-600',
    },
    {
      id: '2', 
      title: 'Настройки',
      subtitle: 'Customize Experience',
      description: 'Настройте приложение под свои предпочтения',
      color: 'bg-gradient-to-br from-green-500 to-teal-600',
    },
    {
      id: '3',
      title: 'Анимации',
      subtitle: 'Smooth Interactions',
      description: 'Наслаждайтесь плавными переходами и микроанимациями',
      color: 'bg-gradient-to-br from-orange-500 to-red-600',
    },
  ];

  const handleLike = (id: string) => {
    setLikes(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
    console.log(`Item ${id} ${!likes[id] ? 'лайкнут' : 'лайк убран'}`);
  };

  const colorOptions = [
    'bg-gradient-to-br from-blue-500 to-purple-600',
    'bg-gradient-to-br from-green-500 to-teal-600', 
    'bg-gradient-to-br from-orange-500 to-red-600',
    'bg-gradient-to-br from-pink-500 to-rose-600',
    'bg-gradient-to-br from-indigo-500 to-blue-600',
    'bg-gradient-to-br from-yellow-500 to-orange-600',
  ];

  const handleAddCard = () => {
    if (!newCard.title.trim()) return;
    
    const card: Card = {
      id: Date.now().toString(),
      title: newCard.title.trim(),
      subtitle: newCard.subtitle.trim() || 'Custom Card',
      description: newCard.description.trim() || 'Пользовательская карточка',
      color: colorOptions[Math.floor(Math.random() * colorOptions.length)],
    };
    
    setCards(prev => [card, ...prev]);
    setNewCard({ title: '', subtitle: '', description: '' });
    setShowAddForm(false);
    console.log('Карточка добавлена:', card.title);
  };

  const handleDeleteCard = (id: string) => {
    setCards(prev => prev.filter(card => card.id !== id));
    setLikes(prev => {
      const { [id]: deleted, ...rest } = prev;
      return rest;
    });
    console.log('Карточка удалена');
  };

  return (
    <div className="flex-1 overflow-y-auto pb-20 animate-fade-in">
      <div className="max-w-md mx-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Главная</h1>
              <p className="text-muted-foreground mt-1">iOS Style App</p>
            </div>
            <button 
              onClick={() => setShowAddForm(!showAddForm)}
              data-testid="button-add"
              className={`w-12 h-12 rounded-xl flex items-center justify-center hover-elevate active:scale-95 transition-all duration-200 ${
                showAddForm 
                  ? 'bg-destructive text-destructive-foreground rotate-45' 
                  : 'bg-primary text-primary-foreground'
              }`}
            >
              <Plus className="w-6 h-6" />
            </button>
          </div>

          {showAddForm && (
            <div className="bg-card border border-card-border rounded-2xl p-6 animate-scale-in mb-6">
              <h3 className="text-lg font-semibold text-foreground mb-4">Добавить новую карточку</h3>
              <div className="space-y-4">
                <input
                  type="text"
                  value={newCard.title}
                  onChange={(e) => setNewCard(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Название *"
                  data-testid="input-card-title"
                  className="w-full h-12 px-4 rounded-xl border border-input bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-200"
                />
                <input
                  type="text"
                  value={newCard.subtitle}
                  onChange={(e) => setNewCard(prev => ({ ...prev, subtitle: e.target.value }))}
                  placeholder="Подзаголовок"
                  data-testid="input-card-subtitle"
                  className="w-full h-12 px-4 rounded-xl border border-input bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-200"
                />
                <textarea
                  value={newCard.description}
                  onChange={(e) => setNewCard(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Описание"
                  data-testid="textarea-card-description"
                  className="w-full h-24 px-4 py-3 rounded-xl border border-input bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-200 resize-none"
                />
                <div className="flex space-x-3">
                  <button
                    onClick={handleAddCard}
                    data-testid="button-save-card"
                    disabled={!newCard.title.trim()}
                    className="flex-1 h-12 rounded-xl bg-primary text-primary-foreground font-medium hover-elevate active:scale-95 transition-transform duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Добавить
                  </button>
                  <button
                    onClick={() => {
                      setShowAddForm(false);
                      setNewCard({ title: '', subtitle: '', description: '' });
                    }}
                    data-testid="button-cancel-card"
                    className="px-6 h-12 rounded-xl bg-muted text-muted-foreground font-medium hover-elevate active:scale-95 transition-transform duration-200"
                  >
                    Отмена
                  </button>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-6">
            {cards.map((card, index) => (
              <div
                key={card.id}
                data-testid={`card-${card.id}`}
                className="group relative overflow-hidden rounded-2xl animate-scale-in hover-elevate active:scale-95 transition-all duration-300"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`${card.color} p-6 text-white relative`}>
                  <div className="absolute top-4 right-4 flex space-x-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteCard(card.id);
                      }}
                      data-testid={`button-delete-${card.id}`}
                      className="w-8 h-8 rounded-full backdrop-blur-md bg-white/20 flex items-center justify-center transition-all duration-300 hover:bg-red-500/50 active:scale-95"
                    >
                      <X className="w-4 h-4 text-white/90" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleLike(card.id);
                      }}
                      data-testid={`button-like-${card.id}`}
                      className={`
                        w-8 h-8 rounded-full backdrop-blur-md bg-white/20 
                        flex items-center justify-center transition-all duration-300
                        hover:bg-white/30 active:scale-95
                        ${likes[card.id] ? 'text-red-300' : 'text-white/70'}
                      `}
                    >
                      <Heart 
                        className={`w-4 h-4 transition-all duration-300 ${
                          likes[card.id] ? 'fill-current scale-110' : ''
                        }`} 
                      />
                    </button>
                  </div>

                  <div className="pr-16">
                    <div className="flex items-center mb-2">
                      <Sparkles className="w-5 h-5 mr-2 text-white/80" />
                      <span className="text-sm font-medium text-white/90">
                        {card.subtitle}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold mb-2">{card.title}</h3>
                    <p className="text-white/80 text-sm leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-6">
                    <div className="flex items-center space-x-1 text-white/80">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-sm">4.8</span>
                    </div>
                    <button 
                      onClick={() => console.log(`Viewing card ${card.id}`)}
                      data-testid={`button-view-${card.id}`}
                      className="px-4 py-2 rounded-full bg-white/20 backdrop-blur-md text-sm font-medium hover:bg-white/30 transition-colors duration-200"
                    >
                      Посмотреть
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}