import { useState, useEffect } from 'react';
import { Search, Filter, X, Clock, Trash2 } from 'lucide-react';

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchHistory, setSearchHistory] = useState<string[]>([]);

  // Load search history from localStorage
  useEffect(() => {
    const savedHistory = localStorage.getItem('search-history');
    if (savedHistory) {
      try {
        setSearchHistory(JSON.parse(savedHistory));
      } catch (error) {
        console.error('Failed to load search history:', error);
      }
    }
  }, []);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setIsSearching(query.length > 0);
    
    // Add to search history if not empty and not already in history
    if (query.trim() && !searchHistory.includes(query.trim())) {
      const newHistory = [query.trim(), ...searchHistory.slice(0, 9)]; // Keep last 10 searches
      setSearchHistory(newHistory);
      localStorage.setItem('search-history', JSON.stringify(newHistory));
    }
    
    console.log('Поиск:', query);
  };

  const clearSearch = () => {
    setSearchQuery('');
    setIsSearching(false);
    console.log('Поиск очищен');
  };

  const clearHistory = () => {
    setSearchHistory([]);
    localStorage.removeItem('search-history');
    console.log('История поиска очищена');
  };

  const selectFromHistory = (query: string) => {
    setSearchQuery(query);
    setIsSearching(true);
  };

  const mockResults = [
    { id: '1', title: 'iOS Design Guidelines', category: 'Design', description: 'Руководство по дизайну от Apple' },
    { id: '2', title: 'Swift Programming', category: 'Development', description: 'Основы программирования на Swift' },
    { id: '3', title: 'App Store Optimization', category: 'Marketing', description: 'Оптимизация приложений для App Store' },
    { id: '4', title: 'Human Interface Guidelines', category: 'Design', description: 'Принципы пользовательского интерфейса' },
    { id: '5', title: 'Core Data', category: 'Development', description: 'Работа с базами данных в iOS' },
  ];

  return (
    <div className="flex-1 overflow-y-auto pb-20 animate-fade-in">
      <div className="max-w-md mx-auto">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-foreground mb-6">Поиск</h1>
          
          <div className="relative mb-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Поиск..."
                data-testid="input-search"
                className="w-full h-12 pl-12 pr-12 rounded-2xl border border-input bg-card text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-200"
              />
              {searchQuery && (
                <button
                  onClick={clearSearch}
                  data-testid="button-clear-search"
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-muted-foreground hover:text-foreground transition-colors duration-200"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            {!searchQuery && (
              <button 
                onClick={() => console.log('Фильтр нажат')}
                data-testid="button-filter"
                className="absolute right-4 top-1/2 transform -translate-y-1/2 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover-elevate active:scale-95 transition-transform duration-200"
              >
                <Filter className="w-4 h-4" />
              </button>
            )}
          </div>

          {isSearching ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-semibold text-foreground">Результаты поиска</h2>
                <span className="text-sm text-muted-foreground">
                  {mockResults.filter(item => 
                    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                    item.description.toLowerCase().includes(searchQuery.toLowerCase())
                  ).length} результатов
                </span>
              </div>
              {mockResults
                .filter(item => 
                  item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  item.description.toLowerCase().includes(searchQuery.toLowerCase())
                )
                .map((item, index) => (
                  <div
                    key={item.id}
                    data-testid={`search-result-${item.id}`}
                    className="bg-card border border-card-border rounded-2xl p-4 hover-elevate active:scale-95 transition-all duration-200 animate-scale-in cursor-pointer"
                    style={{ animationDelay: `${index * 100}ms` }}
                    onClick={() => console.log('Открываем результат:', item.title)}
                  >
                    <h3 className="font-semibold text-foreground">{item.title}</h3>
                    <p className="text-muted-foreground text-sm mt-1">{item.description}</p>
                    <span className="inline-block mt-2 px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                      {item.category}
                    </span>
                  </div>
                ))}
              {mockResults.filter(item => 
                item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                item.description.toLowerCase().includes(searchQuery.toLowerCase())
              ).length === 0 && (
                <div className="text-center py-12">
                  <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">По запросу "{searchQuery}" ничего не найдено</p>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              {searchHistory.length > 0 && (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-semibold text-foreground">История поиска</h2>
                    <button
                      onClick={clearHistory}
                      data-testid="button-clear-history"
                      className="text-sm text-muted-foreground hover:text-destructive transition-colors duration-200 flex items-center"
                    >
                      <Trash2 className="w-4 h-4 mr-1" />
                      Очистить
                    </button>
                  </div>
                  <div className="space-y-2">
                    {searchHistory.map((query, index) => (
                      <button
                        key={index}
                        onClick={() => selectFromHistory(query)}
                        data-testid={`history-item-${index}`}
                        className="w-full bg-card border border-card-border rounded-2xl p-3 text-left hover-elevate active:scale-95 transition-all duration-200 flex items-center"
                      >
                        <Clock className="w-4 h-4 text-muted-foreground mr-3" />
                        <span className="text-foreground">{query}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
              
              <div className="text-center py-12">
                <Search className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
                <h2 className="text-lg font-semibold text-foreground mb-2">Начните поиск</h2>
                <p className="text-muted-foreground">Введите запрос для поиска контента</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}