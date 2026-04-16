TAPŞIRIQ İDARƏETMƏ SİSTEMİ
Tam Layihə Təsviri və Texniki Sənəd
1. Sistemin Ümumi Təsviri
Tapşırıq İdarəetmə Sistemi (TİS) təşkilat daxilində işçilər arasında tapşırıqların elektron şəkildə yaradılması, təyin edilməsi, icra olunması və təsdiqlənməsi üçün nəzərdə tutulmuş veb əsaslı platformadır. Sistem React + Vite texnologiyaları ilə hazırlanmışdır.
2. Avtorizasiya Sistemi
Hər istifadəçi özünəməxsus login və parol ilə sistemə daxil olur. Daxil olduqdan sonra istifadəçi öz şəxsi idarəetmə panelinə yönləndirilir. Sistemdə 10 istifadəçi mövcuddur:
•	Rəhbər — Əli Əliyev (login: rehber, parol: 123)
•	Müavin — Vüqar Həsənov (login: muavin1, parol: 123)
•	Müavin — Tural Vəlizadə (login: muavin2, parol: 123)
•	Şöbə rəhbəri — Nigar Məmmədova (login: sobe1, parol: 123)
•	Şöbə rəhbəri — Elvin Quliyev (login: sobe2, parol: 123)
•	Əməkdaş — Vüsal Seyidli (login: emekdas1, parol: 123)
•	Əməkdaş — Leyla Kərimova (login: emekdas2, parol: 123)
•	Əməkdaş — Rəşad Əhmədov (login: emekdas3, parol: 123)
•	Əməkdaş — Günay İsmayılova (login: emekdas4, parol: 123)
•	Əməkdaş — Orxan Babayev (login: emekdas5, parol: 123)
3. İyerarxiya Strukturu
Sistemdə iyerarxik struktur mövcuddur: Rəhbər → Müavin → Şöbə rəhbəri → Əməkdaş. Tapşırıqlar bu iyerarxiyaya uyğun olaraq idarə olunur.
4. Şəxsi Dashboard
Hər istifadəçinin öz şəxsi idarəetmə paneli mövcuddur. Dashboard-da aşağıdakı bölmələr ayrıca komponentlər şəklində yerləşir:
•	Mənə qoyulmuş tapşırıqlar — başqa şəxslərin istifadəçiyə təyin etdiyi tapşırıqlar
•	Mənim qoyduğum tapşırıqlar — istifadəçinin başqalarına təyin etdiyi tapşırıqlar
•	İcra olunmaqda olan tapşırıqlar — hazırda davam edən tapşırıqlar
•	İcra olunmuş tapşırıqlar — yerinə yetirilmiş, lakin təsdiq gözləyən tapşırıqlar
•	Tamamlanmış tapşırıqlar — tapşırığı verən şəxs tərəfindən təsdiqlənmiş tapşırıqlar
5. Tapşırıq Yaratma və Təyin Etmə
•	Tapşırıq yaradarkən bir və ya bir neçə şəxs seçilə bilər
•	Seçilmiş hər bir şəxsin hesabına tapşırıq avtomatik göndərilir
•	Hər tapşırıq üçün bitirmə vaxtı (deadline) mütləq təyin edilməlidir
•	Bitirmə vaxtı olmadan tapşırıq göndərmək mümkün deyil
•	Tapşırığa ad, təsvir və təyin ediləcək şəxslər əlavə edilir
6. Tapşırığın İcra Dövriyyəsi
Statuslar:
•	Yeni — tapşırıq yaradılıb, icraçıya göndərilib
•	İcra olunur — icraçı tapşırıq üzərində işləyir
•	İcra edilib, baxılmayıb — icraçı tapşırığı yerinə yetirib, lakin tapşırığı verən şəxs hələ baxmayıb
•	Tamamlanmış — tapşırığı verən şəxs icra olunan tapşırığa baxıb və təsdiqləyib
•	Yenidən göndərilmiş (nöqsanlı) — tapşırığı verən şəxs nöqsanlar aşkar edib və tapşırığı geri göndərib
7. Əlavə Funksionallıq
7.1. Deadline Xəbərdarlığı
Vaxtı keçmiş tapşırıqlar qırmızı, 24 saatdan az qalanlar narıncı, 3 gündən az qalanlar sarı rənglə göstərilir.
7.2. Axtarış Sistemi
İstifadəçi dashboard-ın yuxarısındakı axtarış qutusu vasitəsilə tapşırıqlar arasında axtarış edə bilir. Axtarış tapşırıq adı və təsviri üzərində aparılır.
7.3. Tapşırıq Redaktəsi və Silinməsi
Tapşırığı verən şəxs öz qoyduğu tapşırıqları redaktə edə və ya silə bilir. Tamamlanmış tapşırıqları redaktə etmək və ya silmək mümkün deyil.
7.4. Responsiv Dizayn (Hamburger Menyu)
Sistem mobil cihazlarda da rahat istifadə oluna bilər. Mobil görünüşdə sidebar hamburger menyu kimi açılır.
7.5. Brauzer Tab Bildirişi
Yeni tapşırıq gələndə brauzer tabında tapşırıq sayı göstərilir: '(3) Yeni tapşırıq - Tapşırıq İS'.
7.6. Filtr Sistemi
Dashboard-dakı filtr düyməsinə basıldıqda modal açılır və istifadəçi tarix və növə (Mənə qoyulmuş, Mənim qoyduğum, Hamısı) görə filtrlənmə edə bilir. Nəticələr cədvəl şəklində göstərilir və hər tapşırığın verilmə tarixi, statusu və tamamlanma tarixi ayrıca sütunlarda əks olunur.
7.7. Təqvim Sistemi
Sidebar-dakı təqvim düyməsi interaktiv təqvim modalını açır. Təqvimdə tapşırıq olan günlər qeyd olunur, ikonla göstərilir və günə kliklədikdə həmin günün tapşırıqları görünür.
7.8. Dark/Light Mode
İstifadəçi TİS başlığının yanındakı ay/günəş ikonuna kliklə işıqlı və qaranlıq rejim arasında keçid edə bilir. Seçim localStorage-da saxlanılır.
7.9. Chat Sistemi
Sistemdə çoxfunksiyalı chat modulu mövcuddur:
•	Ümumi qrup — bütün heyətin daim açıq olan ümumi söhbət otağı
•	Tapşırıq qrupları — hər tapşırıq üçün avtomatik yaranan, yalnız tapşırığı verən və alan şəxslərin iştirak etdiyi qrup
•	Chat pəncərəsi sürüşdürülə bilər (draggable) — istifadəçi istədiyi yerə yerləşdirə bilər
•	Tam ekran rejimi — pəncərəni tam ekrana keçirə bilir
•	Kiçiltmə rejimi — chat kiçik ikon şəklinə düşür, yenidən üzərinə kliklə açıla bilir
•	İştirakçı siyahısı — chat başlığındakı 'N nəfər' yazısına kliklə bütün iştirakçılar görünür
•	Tapşırıq detallarında chat — tapşırığın detal pəncərəsində yazışmalar oxunur (read-only), yeni mesaj yazmaq yalnız əsas chat pəncərəsindən mümkündür
8. Texniki Detallar
8.1. İstifadə Olunan Texnologiyalar
•	React — UI framework
•	Vite — bundler və dev server
•	React Router DOM — naviqasiya
•	Context API — qlobal state management (AuthContext, ThemeContext, ChatContext)
•	localStorage — məlumatların saxlanması
•	CSS3 — stil və responsiv dizayn
8.2. Layihə Strukturu
task-manager/
└── src/
    ├── components/
    │   ├── Auth/ — Login komponenti
    │   ├── Chat/ — ChatWindow
    │   ├── Dashboard/ — Sidebar, CalendarModal, FilterModal, FilterResults
    │   └── Tasks/ — AssignedToMe, AssignedByMe, InProgressTasks, CompletedTasks, FinishedTasks, CreateTask, EditTask, TaskDetail, TaskComments, DeadlineTag
    ├── pages/ — LoginPage, DashboardPage
    ├── context/ — AuthContext, ThemeContext, ChatContext
    ├── services/
    ├── App.jsx
    ├── main.jsx
    └── index.css

8.3. Quraşdırma və İşə Salma
1. npm create vite@latest task-manager -- --template react
2. cd task-manager
3. npm install react-router-dom axios
4. npm run dev
9. Gələcək Planlar
•	İyerarxiya sisteminin tam tətbiqi (yuxarıdan aşağıya tapşırıq qoyma məhdudiyyəti)
•	Bildiriş sistemi (yeni tapşırıq, status dəyişikliyi üçün zəng ikonu)
•	Tapşırıq prioriteti (yüksək/orta/aşağı)
•	Statistika paneli (ümumi rəqəmlər və qrafiklər)
•	Tapşırıq sıralama (tarixə, prioritetə, statusa görə)
•	Backend inteqrasiyası (hazırda localStorage istifadə olunur)
— Son —
