// Основные настройки приложения и ограничения
module.exports = {
    PORT: process.env.PORT || 3000,

    ITEMS_PER_PAGE: 10,
    MAX_ITEMS_PER_PAGE: 20,

    ORDER_STATUSES: [
        "new",
        "processing",
        "ready_for_pickup",
        "completed",
        "canceled",
    ],
    API_PREFIX: "/api",
// Данные администратора
    ADMIN_CREDENTIALS: { 
        username: "admin",
        password: "secret",
    },
 // Валидация и ограничения
    DEFAULT_PHONE_REGEX: /^\+7\(\d{3}\)\d{3}-\d{2}-\d{2}$/, 
    MIN_NAME_LENGTH: 3,
    MAX_NAME_LENGTH: 50, 

    STATS_CACHE_TTL: 60 * 1000,
};
