document.addEventListener('DOMContentLoaded', () => {
    // Получение элементов для мобильного меню
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    // Обработчик события для открытия/закрытия мобильного меню
    mobileMenuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    // Получение элементов для карусели игр
    const gamesContainer = document.getElementById('games-container');
    const prevGameButton = document.getElementById('prev-game');
    const nextGameButton = document.getElementById('next-game');

    // Обработчик для кнопки "предыдущая игра"
    prevGameButton.addEventListener('click', () => {
        gamesContainer.scrollBy({
            left: -384,
            behavior: 'smooth'
        });
    });

    // Обработчик для кнопки "следующая игра"
    nextGameButton.addEventListener('click', () => {
        gamesContainer.scrollBy({
            left: 384,
            behavior: 'smooth'
        });
    });

    // Получение элементов для карусели услуг
    const servicesContainer = document.getElementById('services-container');
    const prevServiceButton = document.getElementById('prev-service');
    const nextServiceButton = document.getElementById('next-service');

    // Обработчик для кнопки "предыдущая услуга"
    prevServiceButton.addEventListener('click', () => {
        servicesContainer.scrollBy({
            top: -160,
            behavior: 'smooth'
        });
    });

    // Обработчик для кнопки "следующая услуга"
    nextServiceButton.addEventListener('click', () => {
        servicesContainer.scrollBy({
            top: 160,
            behavior: 'smooth'
        });
    });

    // Получение элементов для карусели вакансий
    const jobsContainer = document.getElementById('jobs-container');
    const prevJobButton = document.getElementById('prev-job');
    const nextJobButton = document.getElementById('next-job');

    // Обработчик для кнопки "предыдущая вакансия"
    prevJobButton.addEventListener('click', () => {
        jobsContainer.scrollBy({
            left: -400, // Значение скорректировано под ширину карточки и отступ
            behavior: 'smooth'
        });
    });

    // Обработчик для кнопки "следующая вакансия"
    nextJobButton.addEventListener('click', () => {
        jobsContainer.scrollBy({
            left: 400, // Значение скорректировано под ширину карточки и отступ
            behavior: 'smooth'
        });
    });
});

