import { createContext, useContext, useState, type ReactNode } from "react";

export type Lang = "ru" | "en" | "kz";

const translations: Record<string, Record<Lang, string>> = {
  // Navbar
  "nav.about": { ru: "О нас", en: "About", kz: "Біз туралы" },
  "nav.solutions": { ru: "Решения", en: "Solutions", kz: "Шешімдер" },
  "nav.metrics": { ru: "Метрики", en: "Metrics", kz: "Метрикалар" },
  "nav.faq": { ru: "FAQ", en: "FAQ", kz: "Сұрақтар" },
  "nav.login": { ru: "Войти", en: "Login", kz: "Кіру" },
  "nav.register": { ru: "Регистрация", en: "Sign Up", kz: "Тіркелу" },
  "nav.cabinet": { ru: "Кабинет", en: "Dashboard", kz: "Кабинет" },
  "nav.logout": { ru: "Выйти", en: "Logout", kz: "Шығу" },

  // Landing
  "hero.badge": { ru: "Умное орошение", en: "Smart Irrigation", kz: "Ақылды суару" },
  "hero.title1": { ru: "Контроль", en: "Control", kz: "Бақылау" },
  "hero.title2": { ru: "каждой капли", en: "every drop", kz: "әр тамшыны" },
  "hero.desc": { ru: "ИИ-система управления поливом, которая экономит воду, увеличивает урожайность и окупается за один сезон", en: "AI irrigation management that saves water, increases yields, and pays for itself in one season", kz: "Суды үнемдейтін, өнімділікті арттыратын және бір маусымда өзін-өзі ақтайтын ИИ суару жүйесі" },
  "hero.cta": { ru: "Подключить поле", en: "Connect Field", kz: "Алаңды қосу" },
  "solutions.title": { ru: "Три режима работы", en: "Three Modes", kz: "Үш режим" },
  "solutions.desc": { ru: "Выберите подходящий уровень точности для вашего хозяйства", en: "Choose the right accuracy for your farm", kz: "Шаруашылығыңызға сәйкес дәлдік деңгейін таңдаңыз" },
  "solutions.nosensor": { ru: "Без датчиков", en: "No Sensors", kz: "Сенсорсыз" },
  "solutions.nosensor.desc": { ru: "Спутниковые данные и ИИ-модель. Точность до 80%", en: "Satellite data and AI model. Up to 80% accuracy", kz: "Спутник деректері мен ИИ-модель. 80% дәлдік" },
  "solutions.sensor": { ru: "С датчиком", en: "With Sensor", kz: "Сенсормен" },
  "solutions.sensor.desc": { ru: "Данные в реальном времени с датчиков влажности почвы", en: "Real-time soil moisture sensor data", kz: "Топырақ ылғалдылығының нақты уақыттағы деректері" },
  "solutions.meteo": { ru: "С метеостанцией", en: "Weather Station", kz: "Метеостанциямен" },
  "solutions.meteo.desc": { ru: "Максимальная точность для крупных хозяйств", en: "Maximum accuracy for large farms", kz: "Ірі шаруашылықтар үшін максималды дәлдік" },
  "solutions.basic": { ru: "Базовый", en: "Basic", kz: "Базалық" },
  "solutions.optimal": { ru: "Оптимальный", en: "Optimal", kz: "Оңтайлы" },
  "solutions.pro": { ru: "Профессиональный", en: "Professional", kz: "Кәсіби" },
  "metrics.water": { ru: "Экономия воды", en: "Water Savings", kz: "Су үнемдеу" },
  "metrics.yield": { ru: "Рост урожайности", en: "Yield Growth", kz: "Өнімділік өсуі" },
  "metrics.roi": { ru: "Окупаемость", en: "Payback", kz: "Өтелу" },
  "metrics.roi.val": { ru: "1 сезон", en: "1 season", kz: "1 маусым" },
  "about.title": { ru: "Почему Dropwise?", en: "Why Dropwise?", kz: "Неге Dropwise?" },
  "about.reliability": { ru: "Надежность", en: "Reliability", kz: "Сенімділік" },
  "about.reliability.desc": { ru: "Система работает 24/7, автоматически адаптируясь к погодным условиям", en: "24/7 system, auto-adapts to weather", kz: "Жүйе тәулік бойы жұмыс істейді" },
  "about.automation": { ru: "Автоматизация", en: "Automation", kz: "Автоматтандыру" },
  "about.automation.desc": { ru: "ИИ принимает решения о поливе, учитывая прогноз погоды и состояние почвы", en: "AI makes irrigation decisions based on weather and soil", kz: "ИИ ауа-райы мен топырақ негізінде шешім қабылдайды" },
  "about.analytics": { ru: "Аналитика", en: "Analytics", kz: "Аналитика" },
  "about.analytics.desc": { ru: "Детальные отчеты по экономии воды и росту урожайности", en: "Detailed water savings and yield reports", kz: "Су үнемдеу және өнімділік бойынша есептер" },
  "about.support": { ru: "Поддержка", en: "Support", kz: "Қолдау" },
  "about.support.desc": { ru: "Чат с агрономом и база знаний на русском и казахском языках", en: "Chat with agronomist, knowledge base in RU/KZ", kz: "Агрономмен чат, RU/KZ тілінде база" },
  "faq.title": { ru: "Вопросы и ответы", en: "FAQ", kz: "Сұрақтар мен жауаптар" },

  // Dashboard sidebar
  "sidebar.fields": { ru: "Поля", en: "Fields", kz: "Алаңдар" },
  "sidebar.analytics": { ru: "Аналитика", en: "Analytics", kz: "Аналитика" },
  "sidebar.alerts": { ru: "Уведомления", en: "Alerts", kz: "Хабарламалар" },
  "sidebar.settings": { ru: "Настройки", en: "Settings", kz: "Баптаулар" },
  "sidebar.support": { ru: "Поддержка", en: "Support", kz: "Қолдау" },
  "sidebar.profile": { ru: "Профиль", en: "Profile", kz: "Профиль" },
  "sidebar.light": { ru: "Светлая тема", en: "Light Theme", kz: "Жарық тема" },
  "sidebar.dark": { ru: "Тёмная тема", en: "Dark Theme", kz: "Қараңғы тема" },
  "sidebar.home": { ru: "Главная", en: "Home", kz: "Басты" },

  // Dashboard
  "dash.title": { ru: "Панель управления", en: "Dashboard", kz: "Басқару панелі" },
  "dash.updated": { ru: "Все поля · Обновлено только что", en: "All fields · Just updated", kz: "Барлық алаңдар · Жаңа ғана жаңартылды" },
  "dash.autopilot": { ru: "Автопилот включен", en: "Autopilot ON", kz: "Автопилот қосулы" },
  "dash.allfields": { ru: "Все поля", en: "All Fields", kz: "Барлық алаңдар" },
  "dash.map": { ru: "Карта полей", en: "Field Map", kz: "Алаңдар картасы" },
  "dash.weather": { ru: "Погода на 7 дней", en: "7-Day Weather", kz: "7 күндік ауа-райы" },
  "dash.system": { ru: "Статус системы", en: "System Status", kz: "Жүйе күйі" },
  "dash.active": { ru: "Активна", en: "Active", kz: "Белсенді" },
  "dash.watering": { ru: "Поливает сейчас", en: "Watering Now", kz: "Қазір суаруда" },
  "dash.planned": { ru: "Запланировано", en: "Scheduled", kz: "Жоспарланған" },
  "dash.fieldstate": { ru: "Состояние полей", en: "Field Status", kz: "Алаңдар жағдайы" },
  "dash.economy": { ru: "Расход и экономия", en: "Usage & Savings", kz: "Шығын және үнемдеу" },
  "dash.season": { ru: "За этот сезон", en: "This Season", kz: "Осы маусым" },
  "dash.lastseason": { ru: "За прошлый сезон", en: "Last Season", kz: "Өткен маусым" },
  "dash.watersaving": { ru: "Экономия воды", en: "Water Savings", kz: "Су үнемдеу" },
  "dash.addfield": { ru: "Добавить поле", en: "Add Field", kz: "Алаң қосу" },
  "dash.mapsource": { ru: "Leaflet + ESRI Satellite", en: "Leaflet + ESRI Satellite", kz: "Leaflet + ESRI Satellite" },
  "dash.remainingDetail": { ru: "Осталось полить 5 га · Поле 1", en: "5 ha remaining · Field 1", kz: "5 га қалды · 1-алаң" },
  "dash.plannedDetail": { ru: "Полив 18мм в среду · Поле 2", en: "18mm irrigation on Wednesday · Field 2", kz: "Сәрсенбіде 18мм суару · 2-алаң" },

  // Auth
  "auth.login.title": { ru: "Вход в систему", en: "Log In", kz: "Жүйеге кіру" },
  "auth.register.title": { ru: "Создать аккаунт", en: "Create Account", kz: "Аккаунт жасау" },
  "auth.login.desc": { ru: "Войдите для доступа к панели управления", en: "Log in to access the dashboard", kz: "Басқару панеліне кіру" },
  "auth.register.desc": { ru: "Зарегистрируйтесь чтобы начать экономить воду", en: "Sign up to start saving water", kz: "Суды үнемдеуді бастау үшін тіркеліңіз" },
  "auth.name": { ru: "Имя", en: "Name", kz: "Аты" },
  "auth.email": { ru: "Email", en: "Email", kz: "Email" },
  "auth.password": { ru: "Пароль", en: "Password", kz: "Құпия сөз" },
  "auth.submit.login": { ru: "Войти", en: "Log In", kz: "Кіру" },
  "auth.submit.register": { ru: "Зарегистрироваться", en: "Sign Up", kz: "Тіркелу" },
  "auth.switch.login": { ru: "Уже есть аккаунт?", en: "Already have an account?", kz: "Аккаунтыңыз бар ма?" },
  "auth.switch.register": { ru: "Нет аккаунта?", en: "No account?", kz: "Аккаунт жоқ па?" },
  "auth.loading": { ru: "Загрузка...", en: "Loading...", kz: "Жүктелуде..." },
  "auth.name.placeholder": { ru: "Ваше имя", en: "Your name", kz: "Атыңыз" },

  // Profile
  "profile.title": { ru: "Личный кабинет", en: "My Profile", kz: "Жеке кабинет" },
  "profile.name": { ru: "Имя", en: "Name", kz: "Аты" },
  "profile.email": { ru: "Email", en: "Email", kz: "Email" },
  "profile.phone": { ru: "Телефон", en: "Phone", kz: "Телефон" },
  "profile.farm": { ru: "Название хозяйства", en: "Farm Name", kz: "Шаруашылық атауы" },
  "profile.region": { ru: "Регион", en: "Region", kz: "Аймақ" },
  "profile.save": { ru: "Сохранить", en: "Save", kz: "Сақтау" },
  "profile.lang": { ru: "Язык", en: "Language", kz: "Тіл" },
  "profile.farm.default": { ru: "Хозяйство «Зелёная Долина»", en: "Green Valley Farm", kz: "Жасыл алқап шаруашылығы" },
  "profile.region.default": { ru: "Алматинская область", en: "Almaty Region", kz: "Алматы облысы" },

  // Field detail
  "field.area": { ru: "Площадь", en: "Area", kz: "Аумақ" },
  "field.crop": { ru: "Культура", en: "Crop", kz: "Дақыл" },
  "field.moisture": { ru: "Влажность", en: "Moisture", kz: "Ылғалдылық" },
  "field.phase": { ru: "Фаза", en: "Phase", kz: "Фаза" },
  "field.moisture30": { ru: "Влажность почвы (30 дней)", en: "Soil Moisture (30 days)", kz: "Топырақ ылғалдылығы (30 күн)" },
  "field.rain": { ru: "Осадки (реальные vs прогноз)", en: "Rainfall (actual vs forecast)", kz: "Жауын-шашын (нақты vs болжам)" },
  "field.planner": { ru: "Планировщик", en: "Planner", kz: "Жоспарлаушы" },
  "field.runnow": { ru: "Запустить сейчас", en: "Run Now", kz: "Қазір бастау" },
  "field.cancel": { ru: "Отменить", en: "Cancel", kz: "Болдырмау" },
  "field.log": { ru: "Лог действий", en: "Action Log", kz: "Әрекеттер журналы" },
  "field.notfound": { ru: "Поле не найдено", en: "Field not found", kz: "Алаң табылмады" },
  "field.actual": { ru: "Реальные", en: "Actual", kz: "Нақты" },
  "field.forecast": { ru: "Прогноз", en: "Forecast", kz: "Болжам" },
  "field.nextWatering": { ru: "Следующий полив:", en: "Next irrigation:", kz: "Келесі суару:" },
  "field.thresholdNote": { ru: "Влажность упадёт ниже порога 35% к утру среды", en: "Moisture will drop below 35% by Wednesday morning", kz: "Ылғалдылық сәрсенбі таңына қарай 35%-дан төмендейді" },
  "field.phase.default": { ru: "Активный рост", en: "Active growth", kz: "Белсенді өсу" },
  "field.phase.flowering": { ru: "Цветение", en: "Flowering", kz: "Гүлдену" },
  "field.phase.vegetation": { ru: "Вегетация", en: "Vegetation", kz: "Вегетация" },
  "field.phase.growth": { ru: "Рост", en: "Growth", kz: "Өсу" },
  "field.log.watering": { ru: "Полив 15мм", en: "15mm irrigation", kz: "15мм суару" },
  "field.log.watering.reason": { ru: "Влажность опустилась ниже 30%", en: "Moisture dropped below 30%", kz: "Ылғалдылық 30%-дан төмендеді" },
  "field.log.cancelled": { ru: "Полив отменён", en: "Irrigation cancelled", kz: "Суару тоқтатылды" },
  "field.log.cancelled.reason": { ru: "Ожидается дождь 8мм", en: "8mm rain expected", kz: "8мм жаңбыр күтілуде" },
  "field.log.planned": { ru: "Полив 12мм", en: "12mm irrigation", kz: "12мм суару" },
  "field.log.planned.reason": { ru: "Плановый полив по расписанию", en: "Scheduled irrigation", kz: "Жоспар бойынша суару" },
  "field.log.cancelled.reason2": { ru: "Система зафиксировала дождь 10мм", en: "System detected 10mm rain", kz: "Жүйе 10мм жаңбырды тіркеді" },
  "field.default.1": { ru: "Поле 1", en: "Field 1", kz: "1-алаң" },
  "field.default.2": { ru: "Поле 2", en: "Field 2", kz: "2-алаң" },
  "field.default.3": { ru: "Поле 3", en: "Field 3", kz: "3-алаң" },
  "crop.wheat": { ru: "Пшеница", en: "Wheat", kz: "Бидай" },
  "crop.corn": { ru: "Кукуруза", en: "Corn", kz: "Жүгері" },
  "crop.cotton": { ru: "Хлопок", en: "Cotton", kz: "Мақта" },

  // Settings
  "settings.title": { ru: "Настройки", en: "Settings", kz: "Баптаулар" },
  "settings.fields": { ru: "Управление полями", en: "Field Management", kz: "Алаңдарды басқару" },
  "settings.coords": { ru: "Координаты поля", en: "Field Coordinates", kz: "Алаң координаталары" },
  "settings.crop": { ru: "Культура", en: "Crop", kz: "Дақыл" },
  "settings.area": { ru: "Площадь (га)", en: "Area (ha)", kz: "Аумақ (га)" },
  "settings.threshold": { ru: "Порог влажности (%)", en: "Moisture threshold (%)", kz: "Ылғалдылық шегі (%)" },
  "settings.save": { ru: "Сохранить поле", en: "Save Field", kz: "Алаңды сақтау" },
  "settings.mode": { ru: "Режим работы", en: "Operating Mode", kz: "Жұмыс режимі" },
  "settings.auto": { ru: "Полный автомат", en: "Full Auto", kz: "Толық автомат" },
  "settings.auto.desc": { ru: "Система принимает все решения самостоятельно", en: "System makes all decisions automatically", kz: "Жүйе барлық шешімдерді өздігінен қабылдайды" },
  "settings.recommend": { ru: "Рекомендации", en: "Recommendations", kz: "Ұсыныстар" },
  "settings.recommend.desc": { ru: "Система предлагает, вы подтверждаете", en: "System suggests, you confirm", kz: "Жүйе ұсынады, сіз растайсыз" },
  "settings.sensors": { ru: "Подключение датчиков", en: "Sensor Connection", kz: "Сенсорларды қосу" },
  "settings.sensorid": { ru: "ID датчика", en: "Sensor ID", kz: "Сенсор ID" },
  "settings.connect": { ru: "Подключить", en: "Connect", kz: "Қосу" },

  // Alerts
  "alerts.title": { ru: "Уведомления", en: "Alerts", kz: "Хабарламалар" },
  "alerts.critical.low": { ru: "Критически низкая влажность", en: "Critically low moisture", kz: "Ылғалдылық өте төмен" },
  "alerts.critical.low.desc": { ru: "Поле 3 — влажность 15%. Требуется немедленный полив.", en: "Field 3 — moisture 15%. Immediate irrigation required.", kz: "3-алаң — ылғалдылық 15%. Жедел суару қажет." },
  "alerts.auto.start": { ru: "Автополив запущен", en: "Auto irrigation started", kz: "Автосуару іске қосылды" },
  "alerts.auto.start.desc": { ru: "Поле 1 — 15мм. Влажность опустилась ниже порога.", en: "Field 1 — 15mm. Moisture dropped below threshold.", kz: "1-алаң — 15мм. Ылғалдылық шектен төмен түсті." },
  "alerts.cancel.title": { ru: "Полив отменён", en: "Irrigation cancelled", kz: "Суару тоқтатылды" },
  "alerts.cancel.desc": { ru: "Поле 2 — ожидается дождь 12мм в четверг.", en: "Field 2 — 12mm rain expected on Thursday.", kz: "2-алаң — бейсенбіде 12мм жаңбыр күтілуде." },
  "alerts.report.title": { ru: "Еженедельный отчёт", en: "Weekly report", kz: "Апталық есеп" },
  "alerts.report.desc": { ru: "Сэкономлено 45 м³ воды за неделю. Подробности в аналитике.", en: "45 m³ of water saved this week. Details in analytics.", kz: "Аптада 45 м³ су үнемделді. Толығырақ аналитикада." },
  "alerts.done.title": { ru: "Полив завершён", en: "Irrigation completed", kz: "Суару аяқталды" },
  "alerts.done.desc": { ru: "Поле 1 — полив 15мм успешно завершён.", en: "Field 1 — 15mm irrigation completed.", kz: "1-алаң — 15мм суару аяқталды." },
  "alerts.sensor.title": { ru: "Датчик не в сети", en: "Sensor offline", kz: "Сенсор желіде емес" },
  "alerts.sensor.desc": { ru: "Датчик #3 на Поле 3 не отвечает более 2 часов.", en: "Sensor #3 on Field 3 has been offline for over 2 hours.", kz: "3-алаңдағы №3 сенсор 2 сағаттан астам жауап бермеді." },
  "time.5m": { ru: "5 мин назад", en: "5 min ago", kz: "5 мин бұрын" },
  "time.2h": { ru: "2 часа назад", en: "2 hours ago", kz: "2 сағат бұрын" },
  "time.6h": { ru: "6 часов назад", en: "6 hours ago", kz: "6 сағат бұрын" },
  "time.1d": { ru: "1 день назад", en: "1 day ago", kz: "1 күн бұрын" },
  "time.2d": { ru: "2 дня назад", en: "2 days ago", kz: "2 күн бұрын" },

  // Analytics
  "analytics.title": { ru: "Аналитика и отчёты", en: "Analytics & Reports", kz: "Аналитика және есептер" },
  "analytics.download": { ru: "Скачать PDF-отчёт", en: "Download PDF Report", kz: "PDF есепті жүктеу" },
  "analytics.watersaved": { ru: "Воды сэкономлено", en: "Water Saved", kz: "Су үнемделді" },
  "analytics.moneysaved": { ru: "Денег сэкономлено", en: "Money Saved", kz: "Ақша үнемделді" },
  "analytics.cancelled": { ru: "Отменённых поливов по погоде", en: "Weather Cancellations", kz: "Ауа-райы бойынша болдырылмаған суару" },
  "analytics.monthly": { ru: "Расход воды по месяцам (м³)", en: "Monthly Water Usage (m³)", kz: "Айлық су шығыны (м³)" },
  "analytics.ai": { ru: "Статистика ИИ-решений", en: "AI Decision Stats", kz: "ИИ шешімдері статистикасы" },
  "analytics.subsidies": { ru: "Субсидии и отчётность", en: "Subsidies & Reporting", kz: "Субсидиялар мен есептілік" },
  "analytics.subsidies.desc": { ru: "Скачайте PDF-отчёт для получения до 80% государственных субсидий и отчётности перед банком.", en: "Download PDF report for up to 80% state subsidies and bank reporting.", kz: "80% мемлекеттік субсидиялар алу үшін PDF есепті жүктеңіз." },
  "analytics.subsidies.btn": { ru: "Скачать PDF для субсидий", en: "Download Subsidy PDF", kz: "Субсидия PDF жүктеу" },
  "analytics.auto": { ru: "Авто-полив", en: "Auto irrigation", kz: "Автосуару" },
  "analytics.weathercancel": { ru: "Отменено (погода)", en: "Cancelled (weather)", kz: "Тоқтатылды (ауа райы)" },
  "analytics.manual": { ru: "Ручной", en: "Manual", kz: "Қолмен" },
  "month.jan": { ru: "Янв", en: "Jan", kz: "Қаң" },
  "month.feb": { ru: "Фев", en: "Feb", kz: "Ақп" },
  "month.mar": { ru: "Мар", en: "Mar", kz: "Нау" },
  "month.apr": { ru: "Апр", en: "Apr", kz: "Сәу" },
  "month.may": { ru: "Май", en: "May", kz: "Мам" },
  "month.jun": { ru: "Июн", en: "Jun", kz: "Мау" },

  // Support
  "support.title": { ru: "Поддержка", en: "Support", kz: "Қолдау" },
  "support.chat": { ru: "Чат с агрономом", en: "Chat with Agronomist", kz: "Агрономмен чат" },
  "support.kb": { ru: "База знаний", en: "Knowledge Base", kz: "Білім базасы" },
  "support.video": { ru: "Видеоинструкции", en: "Video Guides", kz: "Бейне нұсқаулықтар" },
  "support.send": { ru: "Напишите сообщение...", en: "Type a message...", kz: "Хабарлама жазыңыз..." },
  "support.article.1": { ru: "Как подключить датчик влажности", en: "How to connect a moisture sensor", kz: "Ылғалдылық сенсорын қалай қосуға болады" },
  "support.article.2": { ru: "Настройка порогов полива", en: "Setting irrigation thresholds", kz: "Суару шектерін баптау" },
  "support.article.3": { ru: "Интерпретация спутниковых данных", en: "Interpreting satellite data", kz: "Спутник деректерін түсіндіру" },
  "support.article.4": { ru: "Подключение метеостанции", en: "Connecting a weather station", kz: "Метеостанцияны қосу" },
  "support.article.5": { ru: "Как получить субсидию по PDF-отчёту", en: "How to get a subsidy with the PDF report", kz: "PDF есеп арқылы субсидияны қалай алуға болады" },
  "support.agent.hello": { ru: "Здравствуйте! Я агроном-консультант Dropwise. Чем могу помочь?", en: "Hello! I'm your Dropwise agronomy consultant. How can I help?", kz: "Сәлем! Мен Dropwise агроном кеңесшісімін. Қалай көмектесе аламын?" },
  "support.agent.reply": { ru: "Спасибо за вопрос! Наш агроном свяжется с вами в ближайшее время.", en: "Thanks for your question! Our agronomist will contact you shortly.", kz: "Сұрағыңызға рақмет! Біздің агроном жақында хабарласады." },
  "support.video.1": { ru: "🇷🇺 Быстрый старт (рус)", en: "🇬🇧 Quick start (eng)", kz: "🇰🇿 Жылдам бастау" },
  "support.video.2": { ru: "🇰🇿 Жылдам бастау (қаз)", en: "🇬🇧 Sensor setup (eng)", kz: "🇰🇿 Сенсорды баптау" },
  "support.video.3": { ru: "🇷🇺 Настройка датчиков (рус)", en: "🇬🇧 Field setup (eng)", kz: "🇰🇿 Алаңды баптау" },

  // Add field
  "addfield.instructions": { ru: "Обведите поле на карте или укажите координаты", en: "Draw the field on the map or enter coordinates", kz: "Алаңды картада сызыңыз немесе координаттарын енгізіңіз" },
  "addfield.data": { ru: "Данные поля", en: "Field data", kz: "Алаң деректері" },
  "addfield.name": { ru: "Название поля", en: "Field name", kz: "Алаң атауы" },
  "addfield.namePlaceholder": { ru: "Поле 4", en: "Field 4", kz: "4-алаң" },
  "addfield.cropPlaceholder": { ru: "Пшеница", en: "Wheat", kz: "Бидай" },
  "addfield.cropDefault": { ru: "Новая культура", en: "New crop", kz: "Жаңа дақыл" },
  "addfield.area": { ru: "Площадь", en: "Area", kz: "Аумақ" },

  // Week
  "week.mon": { ru: "Пн", en: "Mon", kz: "Дс" },
  "week.tue": { ru: "Вт", en: "Tue", kz: "Сс" },
  "week.wed": { ru: "Ср", en: "Wed", kz: "Ср" },
  "week.thu": { ru: "Чт", en: "Thu", kz: "Бс" },
  "week.fri": { ru: "Пт", en: "Fri", kz: "Жм" },
  "week.sat": { ru: "Сб", en: "Sat", kz: "Сб" },
  "week.sun": { ru: "Вс", en: "Sun", kz: "Жс" },

  // Common
  "common.field": { ru: "Поле", en: "Field", kz: "Алаң" },
  "common.online": { ru: "Онлайн", en: "Online", kz: "Онлайн" },
  "common.rights": { ru: "Все права защищены.", en: "All rights reserved.", kz: "Барлық құқықтар қорғалған." },
};

type I18nContextType = { lang: Lang; setLang: (l: Lang) => void; t: (key: string) => string };

const I18nContext = createContext<I18nContextType>({ lang: "ru", setLang: () => {}, t: (k) => k });

export const useI18n = () => useContext(I18nContext);

export const I18nProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem("lang") as Lang) || "ru");

  const changeLang = (l: Lang) => {
    setLang(l);
    localStorage.setItem("lang", l);
  };

  const t = (key: string) => translations[key]?.[lang] || translations[key]?.["ru"] || key;

  return <I18nContext.Provider value={{ lang, setLang: changeLang, t }}>{children}</I18nContext.Provider>;
};
