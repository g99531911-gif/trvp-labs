const { useState } = React;

// Компонент шапки сайта
function Header({ onSelectSection }) {
    return (
        <header>
            <div className="header-left">
                <div className="nav-box">Логотип</div>
                <div className="nav-box">Название</div>
                <a
                    href="#categories"
                    className="nav-box"
                    onClick={(e) => {
                        e.preventDefault();
                        onSelectSection('Категории/жанры');
                    }}
                >
                    Категории/жанры
                </a>
            </div>
            <div className="header-right">
                <a
                    href="#cart"
                    className="nav-box"
                    onClick={(e) => {
                        e.preventDefault();
                        onSelectSection('Корзина');
                    }}
                >
                    Корзина
                </a>
                <a
                    href="#profile"
                    className="nav-box"
                    onClick={(e) => {
                        e.preventDefault();
                        onSelectSection('Личный кабинет');
                    }}
                >
                    Личный кабинет
                </a>
            </div>
        </header>
    );
}

// Компонент формы поиска с использованием состояния (useState)
function SearchForm({ onSearch }) {
    const [query, setQuery] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onSearch(query);
    };

    return (
        <form className="search-form" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="поиск"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit">🔍</button>
        </form>
    );
}

// Компонент подвала сайта
function Footer({ onSelectSection }) {
    return (
        <footer>
            <a
                href="#contacts"
                className="nav-box"
                onClick={(e) => {
                    e.preventDefault();
                    onSelectSection('Контакты и доставка');
                }}
            >
                Контакты и доставка
            </a>
            <span>Книжный интернет-магазин </span>
        </footer>
    );
}

// Главный компонент приложения с управлением состоянием (useState)
function App() {
    const [notification, setNotification] = useState('');

    const handleSelectSection = (sectionName) => {
        const message = `Раздел "${sectionName}" недоступен!`;
        setNotification(message);
        alert(message);
    };

    const handleSearch = (query) => {
        const text = query.trim()
            ? `Поиск по запросу "${query}" на данный момент недоступен!`
            : 'Функция поиска на данный момент недоступна!';
        setNotification(text);
        alert(text);
    };

    return (
        <div className="app-container">
            <Header onSelectSection={handleSelectSection} />

            <main>
                <SearchForm onSearch={handleSearch} />

                {notification && (
                    <div className="status-banner">
                        {notification}
                    </div>
                )}

                <div className="main-content">
                    <div>Основное содержимое</div>
                </div>
            </main>

            <Footer onSelectSection={handleSelectSection} />
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
