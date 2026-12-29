// The site's languages. Each timetable page has its own address per language (/, /az/, /tr/,
// /de/, /fr/, /ar/, /fa/, /ur/, /gu/, /hi/, /ru/, /sw/, /sv/, built by namaz/tools/build-pages.js with this file's text already in the HTML) and
// says which in <html data-page-lang>. The English home page's head script sends a visitor
// on to their language's page: ?lang= in the link, then their last choice on this device,
// then the browser's language (see REVIEWED).
//
// Azerbaijani and Turkish prayer names, Hijri months, method names and the messages marked
// "app" are the Shia Namaz app's own reviewed strings (data/strings/<lang>.json). Everything
// else here was written for the site and reviewed before it ships: az, tr, de, ar, fa and ur by
// native readers; fr, gu, hi, ru and sw by ChatGPT through codex (2026-11-24), which the owner
// counts as the final review from then on (no native reader). The city_* strings (az, de, ar city pages) by codex 2026-12-01; Swedish, all of it, by codex 2026-12-07; fa and ar's city_title_IQ 2026-12-02. German has no app translation at all. Arabic takes the same app strings
// as Azerbaijani and Turkish, plus its site text (reviewed 2026-11-06), and reads right to left:
// its page says dir="rtl" and styles.css uses start/end, not left/right.
(() => {
  const LANGS = { en: 'English', az: 'Azərbaycanca', tr: 'Türkçe', de: 'Deutsch', fr: 'Français', ar: 'العربية', fa: 'فارسی', ur: 'اردو', gu: 'ગુજરાતી', hi: 'हिन्दी', ru: 'Русский', sw: 'Kiswahili', sv: 'Svenska' };
  // Arabic, Persian and Urdu dates in Western digits (5 نوفمبر), matching the times, which are always
  // written so. Persian asks for the Gregorian calendar: the browser's default for fa is the solar one.
  const LOCALES = { en: undefined, az: 'az-Latn-AZ', tr: 'tr-TR', de: 'de-DE', fr: 'fr-FR', ar: 'ar-u-nu-latn', fa: 'fa-u-ca-gregory-nu-latn', ur: 'ur-u-nu-latn', gu: 'gu-IN', hi: 'hi-IN', ru: 'ru-RU', sw: 'sw', sv: 'sv-SE' };
  const RTL = new Set(['ar', 'fa', 'ur']);
  // Languages the browser's own setting may pick. A language joins once its text has been
  // reviewed (a codex review is final); until then it is reachable only by the switcher or a ?lang= link.
  // The home page's head script (namaz/templates/timetable.html) lists the same codes (L), and
  // every language in LANGS (A), which a ?lang= link or the visitor's last choice may pick.
  const REVIEWED = new Set(['en', 'az', 'tr', 'de', 'ar', 'fa', 'ur', 'fr', 'gu', 'hi', 'ru', 'sw', 'sv']);  // az, tr, de reviewed 2026-11-03, ar 2026-11-06, fa, ur 2026-11-14, fr, gu, hi, ru, sw (codex) 2026-11-24, sv (codex) 2026-12-07

  const T = {
    en: {
      title: 'Shia Namaz Time Today | Shia Prayer Times for Your City',
      description: "Today's Shia namaz timing for your city (Ja'fari): Fajr, Dhuhr, Asr, Maghrib after sunset, Isha and Shari'i midnight. Print a free weekly or monthly timetable.",
      // City pages (/<lang>/<city>/, build-pages.js): {name} the city, {country}, {min}/{max} minutes. The English
      // city pages keep build-pages.js's own wording; these English lines are the source the translations follow.
      city_title: 'Shia Prayer Times Today in {name} | Azan Time',
      city_description: "Today's Shia (Ja'fari) prayer times and azan time in {name}, {country}: Fajr, Dhuhr, Asr, Maghrib after sunset, Isha and Shari'i midnight. Print a monthly timetable.",
      city_kicker: 'Shia prayer times today in',
      city_maghrib_html: 'In {name}, Maghrib comes {min} to {max} minutes after sunset through the year. <a href="/articles/why-maghrib-after-sunset">Why Maghrib is after sunset</a>',
      city_match: "If your mosque's times differ, you can match them under Calculation settings.",
      cities_heading: 'Prayer times by city', nearest_cities: 'Nearest cities',
      language: 'Language', guides: 'Guides',
      nav_times: 'Prayer times', get_app_long: 'Get the app', get_app_short: 'Get app',
      your_city: 'Your city', show_times: 'Show times',
      heading: 'Get your prayer times',
      intro_html: 'Ja’fari times from the Shia Namaz app’s own engine, with <a href="/articles/why-maghrib-after-sunset">Maghrib after sunset</a>. We’ll remember your city on this device.',
      type_city: 'Type your city', search_placeholder: 'Start typing a city name', city_choices: 'City choices',
      use_location: 'Use my location', finding_location: 'Finding your location…',
      coords_summary: 'Enter or paste coordinates',
      coords_help_html: 'Paste two decimal numbers, such as <strong>43.6532, -79.3832</strong>, or type them below.',
      paste_coords: 'Paste coordinates', paste_placeholder: 'Latitude, longitude', use_these: 'Use these',
      latitude: 'Latitude', longitude: 'Longitude', use_entered: 'Use entered coordinates',
      change_city: 'Change city', h24: '24-hour', next: 'Next',
      next_in: 'in {time}',
      print_heading: 'Print a timetable', this_week: 'This week', seven_days: '7 days',
      this_month: 'This month', every_day: 'Every day', hijri_month: 'Hijri month', calendar: 'Calendar', preparing: 'Preparing…',
      settings: 'Calculation settings',
      hijri_help: 'The Hijri date follows the app’s moon-sighting calculation for your location and can differ from local announcements by a day.',
      method: 'Method', method_QUM: 'Qom', method_TEHRAN: 'Tehran', method_CUSTOM: 'Custom angles',
      method_line_QUM: 'Qom method', method_line_TEHRAN: 'Tehran method', method_line_CUSTOM: 'Custom angles',
      zone_time: '{zone} time',
      // "How it works" beside the method (app.js, howItWorks). A language without these shows no link:
      // add them once translated and reviewed. {fajr}, {isha}, {maghrib}: the angles in use.
      how_link: 'How it works', how_heading: 'How these times are calculated',
      how_lead_QUM: "Every time comes from the sun's position in your city today, using the Ja'fari method of the Leva Institute in Qom.",
      how_lead_TEHRAN: "Every time comes from the sun's position in your city today, using the method of the Institute of Geophysics in Tehran.",
      how_lead_CUSTOM: "Every time comes from the sun's position in your city today, using the angles you entered.",
      how_FAJR: 'the sun is {fajr}° below the horizon, before sunrise',
      how_DHUHR: 'the sun passes its highest point',
      how_ASR: "a shadow has grown by the object's own length since midday",
      how_MAGHRIB: 'the sun is {maghrib}° below the horizon, a little after sunset, once the redness in the east has passed',
      how_MAGHRIB_CUSTOM: 'the sun is {maghrib}° below the horizon, after sunset', how_MAGHRIB_SUNSET: 'at sunset',
      how_ISHA: 'the sun is {isha}° below the horizon',
      how_MIDNIGHT: 'halfway between sunset and Fajr',
      how_differ_html: '<strong>Different from your mosque?</strong> Mosques use different angles, and some round or add a few minutes. You can match yours in <button type="button" class="how-settings">Calculation settings</button>.',
      how_who_html: 'I built this site and the Shia Namaz app, and both use the same calculations. If a time looks wrong, please <a class="how-contact">contact me</a>!<br>Hassan',
      method_help: 'Use the method recommended by your mosque.',
      fajr_angle: 'Fajr angle', isha_angle: 'Isha angle', maghrib_angle: 'Maghrib angle',
      high_lat: 'High-latitude rule', hl_AUTO: 'Automatic (recommended)', hl_MIDDLE_OF_NIGHT: 'Middle of the night',
      hl_SEVENTH_OF_NIGHT: 'One-seventh of the night', hl_TWILIGHT_ANGLE: 'Angle-based',
      time_zone: 'Time zone', zone_help: "Your device's time zone is used by default.",
      include_imsak: 'Include Imsak', imsak_minutes: 'Minutes before Fajr',
      adjust_summary: 'Adjust individual times', adjust_help: 'Add or subtract minutes to match a local timetable.',
      update: 'Update timetable', privacy: 'Privacy policy', contact: 'Contact me',
      p_IMSAK: 'Imsak', p_FAJR: 'Fajr', p_SUNRISE: 'Sunrise', p_DHUHR: 'Dhuhr', p_ASR: 'Asr', p_SUNSET: 'Sunset',
      p_MAGHRIB: 'Maghrib', p_ISHA: 'Isha', p_MIDNIGHT: "Shari'i midnight", p_MIDNIGHT_short: 'Midnight',
      ah: 'AH', period_AM: 'AM', period_PM: 'PM',
      no_city: 'No matching city found. Try another spelling or enter coordinates.',
      loading_cities: 'Loading cities…',
      no_geolocation: 'Location is not available here. Type your city or enter coordinates.',
      geolocation_failed: 'Could not get your location. Type your city or enter coordinates instead.',
      my_location: 'My location', coordinates_label: 'Coordinates {lat}, {lon}',
      enter_both: 'Enter both latitude and longitude.',
      coords_range: 'Enter a latitude from -90 to 90 and longitude from -180 to 180.',
      paste_two: 'Paste two decimal numbers: latitude, longitude.',
      bad_zone: 'Enter a valid time zone, such as America/Toronto.',
      approx_maghrib: 'At this time of year, the sun does not reach the Maghrib angle. Maghrib is set to the deepest point of the night.',
      approx_angle: 'At this time of year, the sun does not reach one of the selected angles. The calculation uses the high-latitude rule above.',
      err_engine: 'The prayer-time engine did not load. Refresh the page and try again.',
      err_engine_net: 'The prayer-time engine did not load. Check your connection and try again.',
      err_angle: '{name} angle must be from 1 to 30 degrees.',
      err_maghrib_angle: 'Maghrib angle must be 0 or from 1 to 30 degrees.',
      err_imsak: 'Imsak offset must be from 0 to 120 minutes.',
      err_adjust: 'Time adjustments must be from -120 to 120 minutes.',
      err_search: 'City search is unavailable. Check your connection, or enter coordinates.',
      sheet_school: "Ja'fari", get_app: 'Get the app', on_stores: 'Shia Namaz on the App Store and Google Play',
      col_day: 'Day', col_date: 'Date', col_hijri: 'Hijri',
      sheet_hijri_note: 'Hijri dates follow the app’s moon-sighting calculation and may differ from local announcements by a day.',
      sheet_hijri_note_city: 'Hijri dates follow the app’s moon-sighting calculation for this city and may differ from local announcements by a day.',
      sheet_occasions_note: 'Occasions follow the common Ja‘fari narrations.',
      sheet_approx_maghrib: 'On some of these days the sun does not reach the Maghrib angle; Maghrib is set to the deepest point of the night.',
      sheet_approx_angle: 'On some of these days the sun does not reach one of the angles; those times use the high-latitude rule.',
    },
    az: {
      title: 'Şəhəriniz üçün bugünkü şiə namaz vaxtları | Shia Namaz',
      description: 'Olduğunuz yer üçün bugünkü şiə namaz vaxtları (Cəfəri məzhəbi): Fəcr, Zöhr, Əsr, Məğrib (gün batandan sonra), İşa və şəri gecə yarısı. Aylıq cədvəli çap edin.',
      city_title: '{name} namaz vaxtları bu gün (şiə) | Azan vaxtı',
      city_description: '{name} üçün bugünkü şiə namaz vaxtları və azan vaxtı: İmsak, Fəcr, Zöhr, Əsr, Məğrib (gün batandan sonra), İşa və şəri gecə yarısı. Aylıq namaz təqvimini çap edin.',
      city_kicker: 'Bugünkü şiə namaz vaxtları',
      city_maghrib_html: '{name} şəhərində Məğrib namazının vaxtı il boyu gün batandan {min}–{max} dəqiqə sonra başlayır. <a href="/articles/why-maghrib-after-sunset">Məğrib namazının vaxtı niyə gün batandan sonra başlayır?</a>',
      city_match: '«Hesablama ayarları» bölməsində saytdakı namaz vaxtlarını məscidinizin cədvəlinə uyğunlaşdıra bilərsiniz.',
      cities_heading: 'Şəhərlər üzrə namaz vaxtları', nearest_cities: 'Ən yaxın şəhərlər',
      language: 'Dil', guides: 'Bələdçilər',
      nav_times: 'Namaz vaxtları', get_app_long: 'Tətbiqi yükləyin', get_app_short: 'Tətbiq',
      your_city: 'Şəhəriniz', show_times: 'Vaxtları göstər',
      heading: 'Namaz vaxtlarınızı öyrənin',
      intro_html: 'Shia Namaz tətbiqinin öz hesablaması ilə Cəfəri məzhəbinə görə namaz vaxtları, <a href="/articles/why-maghrib-after-sunset">Məğrib gün batımından sonra</a>. Şəhərinizi bu cihazda yadda saxlayırıq.',
      type_city: 'Şəhərinizi yazın', search_placeholder: 'Şəhər adını yazmağa başlayın', city_choices: 'Şəhər seçimləri',
      use_location: 'Məkanımdan istifadə et',
      finding_location: 'Məkanınız tapılır…', // app
      coords_summary: 'Koordinatları yazın və ya yapışdırın',
      coords_help_html: 'İki onluq ədəd yapışdırın, məsələn <strong>40.4093, 49.8671</strong>, və ya aşağıda yazın.',
      paste_coords: 'Koordinatları yapışdırın', paste_placeholder: 'Enlik, uzunluq', use_these: 'Bunlardan istifadə et',
      latitude: 'Enlik', longitude: 'Uzunluq', use_entered: 'Daxil edilmiş koordinatlardan istifadə et',
      change_city: 'Şəhəri dəyiş', h24: '24 saat',
      next: 'Növbəti', // app
      next_in: '{time} sonra',
      print_heading: 'Cədvəl çap edin', this_week: 'Bu həftə', seven_days: '7 gün',
      this_month: 'Bu ay', every_day: 'Hər gün', hijri_month: 'Hicri ay', calendar: 'Təqvim', preparing: 'Hazırlanır…',
      settings: 'Hesablama ayarları',
      hijri_help: 'Tətbiq olduğunuz yerdə hilalın nə vaxt görünə biləcəyini hesablayaraq hicri tarixi müəyyən edir. Bu tarix yerli səviyyədə elan edilən tarixdən bir gün fərqlənə bilər.',
      method: 'Üsul',
      method_QUM: 'Qum', method_TEHRAN: 'Tehran', method_CUSTOM: 'Fərdi bucaqlar', // app
      method_line_QUM: 'Qum üsulu', method_line_TEHRAN: 'Tehran üsulu', method_line_CUSTOM: 'Fərdi bucaqlar',
      zone_time: '{zone} vaxtı',
      method_help: 'Məscidinizin tövsiyə etdiyi üsuldan istifadə edin.',
      fajr_angle: 'Fəcr bucağı', isha_angle: 'İşa bucağı', maghrib_angle: 'Məğrib bucağı', // app
      high_lat: 'Yüksək enlik qaydası', hl_AUTO: 'Avtomatik (tövsiyə olunur)', hl_MIDDLE_OF_NIGHT: 'Gecənin ortası',
      hl_SEVENTH_OF_NIGHT: 'Gecənin yeddidə biri', hl_TWILIGHT_ANGLE: 'Bucaq əsaslı', // last: app
      time_zone: 'Saat qurşağı', zone_help: 'Standart olaraq cihazınızın saat qurşağı istifadə olunur.',
      include_imsak: 'İmsakı göstər', imsak_minutes: 'Fəcrdən neçə dəqiqə əvvəl',
      adjust_summary: 'Vaxtları ayrıca tənzimləyin', adjust_help: 'Yerli cədvələ uyğunlaşdırmaq üçün dəqiqə əlavə edin və ya çıxın.',
      update: 'Cədvəli yenilə', privacy: 'Məxfilik siyasəti', contact: 'Əlaqə',
      // Prayer names: app
      p_IMSAK: 'İmsak', p_FAJR: 'Fəcr', p_SUNRISE: 'Tülu', p_DHUHR: 'Zöhr', p_ASR: 'Əsr', p_SUNSET: 'Qürub',
      p_MAGHRIB: 'Məğrib', p_ISHA: 'İşa', p_MIDNIGHT: 'Şəri gecə yarısı', p_MIDNIGHT_short: 'Gecə yarısı',
      ah: 'h.',
      no_city: 'Şəhər tapılmadı. Yazılışı yoxlayın və ya aşağıda koordinatları yazın.', // app
      loading_cities: 'Şəhərlər yüklənir…',
      no_geolocation: 'Burada məkan əlçatan deyil. Şəhərinizi yazın və ya koordinatları daxil edin.',
      geolocation_failed: 'Məkanınızı müəyyən etmək mümkün olmadı. Şəhərinizi yazın və ya koordinatları daxil edin.',
      my_location: 'Məkanım', coordinates_label: 'Koordinatlar {lat}, {lon}',
      enter_both: 'Həm enliyi, həm də uzunluğu daxil edin.',
      coords_range: 'Enliyi -90 ilə 90, uzunluğu -180 ilə 180 arasında daxil edin.',
      paste_two: 'İki onluq ədəd yapışdırın: enlik, uzunluq.',
      bad_zone: 'Düzgün saat qurşağı daxil edin, məsələn Asia/Baku.',
      approx_maghrib: 'İlin bu vaxtında Günəş Məğrib bucağına çatmır. Günəşin üfüqə nəzərən ən aşağı mövqedə olduğu an Məğrib vaxtı kimi götürülür.',
      approx_angle: 'İlin bu vaxtında günəş seçilmiş bucaqlardan birinə çatmır. Hesablama yuxarıdakı yüksək enlik qaydasından istifadə edir.',
      err_engine: 'Namaz vaxtları hesablaması yüklənmədi. Səhifəni yeniləyin və yenidən cəhd edin.',
      err_engine_net: 'Namaz vaxtları hesablaması yüklənmədi. İnternet bağlantınızı yoxlayın və yenidən cəhd edin.',
      err_angle: '{name} bucağı 1 ilə 30 dərəcə arasında olmalıdır.',
      err_maghrib_angle: 'Məğrib bucağı 0 və ya 1 ilə 30 dərəcə arasında olmalıdır.',
      err_imsak: 'İmsak üçün dəqiqə fərqi 0 ilə 120 arasında olmalıdır.',
      err_adjust: 'Vaxt düzəlişləri -120 ilə 120 dəqiqə arasında olmalıdır.',
      err_search: 'Şəhər axtarışı əlçatan deyil. İnternet bağlantınızı yoxlayın və ya koordinatları daxil edin.',
      sheet_school: 'Cəfəri məzhəbi', get_app: 'Tətbiqi yükləyin', on_stores: 'Shia Namaz App Store və Google Play-də',
      col_day: 'Gün', col_date: 'Tarix', col_hijri: 'Hicri',
      sheet_hijri_note: 'Tətbiq hilalın nə vaxt görünə biləcəyini hesablayaraq hicri tarixləri müəyyən edir. Bu tarixlər yerli səviyyədə elan edilən tarixlərdən bir gün fərqlənə bilər.',
      sheet_hijri_note_city: 'Tətbiq bu şəhərdə hilalın nə vaxt görünə biləcəyini hesablayaraq hicri tarixləri müəyyən edir. Bu tarixlər yerli səviyyədə elan edilən tarixlərdən bir gün fərqlənə bilər.',
      sheet_occasions_note: 'Mühüm günlər Cəfəri məzhəbinin məşhur rəvayətlərinə əsaslanır.',
      sheet_approx_maghrib: 'Bu günlərin bəzilərində Günəş Məğrib bucağına çatmır. Həmin günlərdə Günəşin üfüqə nəzərən ən aşağı mövqedə olduğu an Məğrib vaxtı kimi götürülür.',
      sheet_approx_angle: 'Bu günlərin bəzilərində günəş bucaqlardan birinə çatmır; həmin vaxtlar yüksək enlik qaydası ilə hesablanır.',
    },
    tr: {
      title: 'Şehriniz için bugünkü Şii namaz vakitleri | Shia Namaz',
      description: 'Konumunuz için bugünkü Şii namaz vakitleri (Caferi): Fecr, Zuhr, Asr, Mağrib (güneş battıktan sonra), İşâ ve gece yarısı. Aylık çizelgeyi yazdırın.',
      language: 'Dil', guides: 'Rehberler',
      nav_times: 'Namaz vakitleri', get_app_long: 'Uygulamayı indirin', get_app_short: 'Uygulama',
      your_city: 'Şehriniz', show_times: 'Vakitleri göster',
      heading: 'Namaz vakitlerinizi öğrenin',
      intro_html: 'Caferi namaz vakitleri Shia Namaz uygulamasının kendi hesaplamasıyla bulunur; <a href="/articles/why-maghrib-after-sunset">Mağrib vakti gün batımından sonradır</a>. Şehrinizi bu cihazda hatırlarız.',
      type_city: 'Şehrinizi yazın', search_placeholder: 'Bir şehir adı yazmaya başlayın', city_choices: 'Şehir seçenekleri',
      use_location: 'Konumumu kullan',
      finding_location: 'Konumunuz bulunuyor…', // app
      coords_summary: 'Koordinatları girin veya yapıştırın',
      coords_help_html: 'İki ondalık sayı yapıştırın, örneğin <strong>41.0082, 28.9784</strong>, ya da aşağıya yazın.',
      paste_coords: 'Koordinatları yapıştırın', paste_placeholder: 'Enlem, boylam', use_these: 'Bunları kullan',
      latitude: 'Enlem', longitude: 'Boylam', use_entered: 'Girilen koordinatları kullan',
      change_city: 'Şehri değiştir', h24: '24 saat',
      next: 'Sıradaki', // app
      next_in: '{time} sonra',
      print_heading: 'Çizelge yazdırın', this_week: 'Bu hafta', seven_days: '7 gün',
      this_month: 'Bu ay', every_day: 'Her gün', hijri_month: 'Hicri ay', calendar: 'Takvim', preparing: 'Hazırlanıyor…',
      settings: 'Hesaplama ayarları',
      hijri_help: 'Hicri tarih, uygulamanın konumunuz için yaptığı hilal görünürlüğü hesabına dayanır ve yerel duyurulardan bir gün farklı olabilir.',
      method: 'Yöntem',
      method_QUM: 'Kum', method_TEHRAN: 'Tahran', method_CUSTOM: 'Özel açılar', // app
      method_line_QUM: 'Kum yöntemi', method_line_TEHRAN: 'Tahran yöntemi', method_line_CUSTOM: 'Özel açılar',
      zone_time: '{zone} saati',
      method_help: 'Caminizin önerdiği yöntemi kullanın.',
      fajr_angle: 'Fecr açısı', isha_angle: 'İşâ açısı', maghrib_angle: 'Mağrib açısı', // app
      high_lat: 'Yüksek enlem kuralı', hl_AUTO: 'Otomatik (önerilen)', hl_MIDDLE_OF_NIGHT: 'Gecenin ortası',
      hl_SEVENTH_OF_NIGHT: 'Gecenin yedide biri', hl_TWILIGHT_ANGLE: 'Açı tabanlı', // last: app
      time_zone: 'Saat dilimi', zone_help: 'Varsayılan olarak cihazınızın saat dilimi kullanılır.',
      include_imsak: 'İmsakı göster', imsak_minutes: 'Fecr vaktinden kaç dakika önce',
      adjust_summary: 'Vakitleri tek tek ayarlayın', adjust_help: 'Yerel bir çizelgeye uymak için dakika ekleyin veya çıkarın.',
      update: 'Çizelgeyi güncelle', privacy: 'Gizlilik politikası', contact: 'İletişim',
      // Prayer names: app
      p_IMSAK: 'İmsak', p_FAJR: 'Fecr', p_SUNRISE: 'Tulû', p_DHUHR: 'Zuhr', p_ASR: 'Asr', p_SUNSET: 'Gurûb',
      p_MAGHRIB: 'Mağrib', p_ISHA: 'İşâ', p_MIDNIGHT: "Şer'î gece yarısı", p_MIDNIGHT_short: 'Gece yarısı',
      ah: 'H.',
      no_city: 'Şehir bulunamadı. Yazımı kontrol edin veya aşağıya koordinatları girin.', // app
      loading_cities: 'Şehirler yükleniyor…',
      no_geolocation: 'Konum burada kullanılamıyor. Şehrinizi yazın veya koordinat girin.',
      geolocation_failed: 'Konumunuz alınamadı. Bunun yerine şehrinizi yazın veya koordinat girin.',
      my_location: 'Konumum', coordinates_label: 'Koordinatlar {lat}, {lon}',
      enter_both: 'Hem enlemi hem boylamı girin.',
      coords_range: 'Enlemi -90 ile 90, boylamı -180 ile 180 arasında girin.',
      paste_two: 'İki ondalık sayı yapıştırın: enlem, boylam.',
      bad_zone: 'Geçerli bir saat dilimi girin, örneğin Europe/Istanbul.',
      approx_maghrib: 'Yılın bu döneminde güneş Mağrib açısına ulaşmaz. Bu durumda Mağrib vakti olarak güneşin ufkun altındaki en alçak konumuna ulaştığı an alınır.',
      approx_angle: 'Yılın bu döneminde güneş seçilen açılardan birine ulaşmaz. Hesaplama yukarıdaki yüksek enlem kuralını kullanır.',
      err_engine: 'Namaz vakti hesaplaması yüklenemedi. Sayfayı yenileyip tekrar deneyin.',
      err_engine_net: 'Namaz vakti hesaplaması yüklenemedi. Bağlantınızı kontrol edip tekrar deneyin.',
      err_angle: '{name} açısı 1 ile 30 derece arasında olmalıdır.',
      err_maghrib_angle: 'Mağrib açısı 0 veya 1 ile 30 derece arasında olmalıdır.',
      err_imsak: 'İmsak farkı 0 ile 120 dakika arasında olmalıdır.',
      err_adjust: 'Vakit ayarları -120 ile 120 dakika arasında olmalıdır.',
      err_search: 'Şehir araması kullanılamıyor. Bağlantınızı kontrol edin veya koordinat girin.',
      sheet_school: 'Caferi', get_app: 'Uygulamayı indirin', on_stores: "Shia Namaz App Store ve Google Play'de",
      col_day: 'Gün', col_date: 'Tarih', col_hijri: 'Hicri',
      sheet_hijri_note: 'Hicri tarihler uygulamanın hilal görünürlüğü hesabına dayanır ve yerel duyurulardan bir gün farklı olabilir.',
      sheet_hijri_note_city: 'Hicri tarihler uygulamanın bu şehir için yaptığı hilal görünürlüğü hesabına dayanır ve yerel duyurulardan bir gün farklı olabilir.',
      sheet_occasions_note: 'Özel günler yaygın Caferi rivayetlerine dayanır.',
      sheet_approx_maghrib: 'Bu günlerin bazılarında güneş Mağrib açısına ulaşmaz. Böyle günlerde Mağrib vakti olarak güneşin ufkun altındaki en alçak konumuna ulaştığı an alınır.',
      sheet_approx_angle: 'Bu günlerin bazılarında güneş açılardan birine ulaşmaz; bu vakitler yüksek enlem kuralıyla hesaplanır.',
    },
    de: {
      title: 'Shia-Gebetszeiten heute in Ihrer Stadt | Schiitische Gebetszeiten',
      description: "Schiitische Gebetszeiten heute für Ihren Ort (Ja'fari): Fadschr, Dhuhr, Asr, Maghrib nach Sonnenuntergang, Ischa und Schar'i-Mitternacht. Monatsplan drucken.",
      city_title: 'Shia-Gebetszeiten heute in {name} | Schiitische Gebetszeiten',
      city_description: "Shia-Gebetszeiten (Ja'fari) heute in {name}, {country}: Fadschr, Dhuhr, Asr, Maghrib nach Sonnenuntergang, Ischa und Schar'i-Mitternacht. Monatsplan drucken.",
      city_kicker: 'Schiitische Gebetszeiten heute in',
      city_maghrib_html: 'Je nach Jahreszeit beginnt Maghrib in {name} {min} bis {max} Minuten nach Sonnenuntergang. <a href="/articles/why-maghrib-after-sunset">Warum Maghrib erst nach Sonnenuntergang beginnt</a>',
      city_match: 'Falls die Gebetszeiten Ihrer Moschee abweichen, können Sie die hier angezeigten Zeiten unter „Berechnungseinstellungen“ entsprechend anpassen.',
      cities_heading: 'Gebetszeiten nach Stadt', nearest_cities: 'Städte in der Nähe',
      language: 'Sprache', guides: 'Ratgeber',
      nav_times: 'Gebetszeiten', get_app_long: 'App herunterladen', get_app_short: 'App',
      your_city: 'Ihre Stadt', show_times: 'Zeiten anzeigen',
      heading: 'Shia-Gebetszeiten für Ihre Stadt',
      intro_html: 'Ja’fari-Gebetszeiten, berechnet mit der Engine der Shia-Namaz-App, mit <a href="/articles/why-maghrib-after-sunset">Maghrib nach Sonnenuntergang</a>. Ihre Stadt wird auf diesem Gerät gespeichert.',
      type_city: 'Stadt eingeben', search_placeholder: 'Stadtnamen eingeben', city_choices: 'Stadtauswahl',
      use_location: 'Meinen Standort verwenden', finding_location: 'Standort wird ermittelt…',
      coords_summary: 'Koordinaten eingeben oder einfügen',
      coords_help_html: 'Fügen Sie zwei Dezimalzahlen ein, etwa <strong>52.5200, 13.4050</strong>, oder geben Sie sie unten ein.',
      paste_coords: 'Koordinaten einfügen', paste_placeholder: 'Breitengrad, Längengrad', use_these: 'Übernehmen',
      latitude: 'Breitengrad', longitude: 'Längengrad', use_entered: 'Eingegebene Koordinaten verwenden',
      change_city: 'Stadt ändern', h24: '24 Stunden', next: 'Nächstes',
      next_in: 'in {time}',
      print_heading: 'Gebetszeitenplan drucken', this_week: 'Diese Woche', seven_days: '7 Tage',
      this_month: 'Dieser Monat', every_day: 'Jeder Tag', hijri_month: 'Hidschri-Monat', calendar: 'Kalender', preparing: 'Wird vorbereitet…',
      settings: 'Berechnungseinstellungen',
      hijri_help: 'Das Hidschri-Datum folgt der Mondsichtungsberechnung der App für Ihren Standort und kann um einen Tag von örtlichen Ankündigungen abweichen.',
      method: 'Methode', method_QUM: 'Qom', method_TEHRAN: 'Teheran', method_CUSTOM: 'Eigene Winkel',
      method_line_QUM: 'Qom-Methode', method_line_TEHRAN: 'Teheran-Methode', method_line_CUSTOM: 'Eigene Winkel',
      // how_*: read back through DeepL 2026-12-29.
      how_link: 'So wird gerechnet', how_heading: 'So werden diese Zeiten berechnet',
      how_lead_QUM: "Alle Zeiten ergeben sich aus dem heutigen Sonnenstand in Ihrer Stadt, nach der Ja'fari-Methode des Leva-Instituts in Qom.",
      how_lead_TEHRAN: 'Alle Zeiten ergeben sich aus dem heutigen Sonnenstand in Ihrer Stadt, nach der Methode des Instituts für Geophysik in Teheran.',
      how_lead_CUSTOM: 'Alle Zeiten ergeben sich aus dem heutigen Sonnenstand in Ihrer Stadt, mit den von Ihnen eingegebenen Winkeln.',
      how_FAJR: 'Die Sonne steht vor Sonnenaufgang {fajr}° unter dem Horizont',
      how_DHUHR: 'Die Sonne überschreitet ihren höchsten Punkt',
      how_ASR: 'Ein Schatten ist seit Mittag um die Länge des Gegenstands gewachsen',
      how_MAGHRIB: 'Die Sonne steht {maghrib}° unter dem Horizont, kurz nach Sonnenuntergang, sobald die Röte im Osten vergangen ist',
      how_MAGHRIB_CUSTOM: 'Die Sonne steht nach Sonnenuntergang {maghrib}° unter dem Horizont', how_MAGHRIB_SUNSET: 'Bei Sonnenuntergang',
      how_ISHA: 'Die Sonne steht {isha}° unter dem Horizont',
      how_MIDNIGHT: 'Die Mitte zwischen Sonnenuntergang und Fadschr',
      how_differ_html: '<strong>Andere Zeiten als in Ihrer Moschee?</strong> Moscheen verwenden unterschiedliche Winkel, und manche runden oder rechnen einige Minuten hinzu. In den <button type="button" class="how-settings">Berechnungseinstellungen</button> können Sie die Zeiten an Ihre Moschee anpassen.',
      how_who_html: 'Ich habe diese Website und die App Shia Namaz entwickelt, und beide rechnen auf dieselbe Weise. Wenn eine Zeit falsch aussieht, <a class="how-contact">schreiben Sie mir</a> bitte!<br>Hassan',
      zone_time: 'Zeitzone {zone}',
      method_help: 'Verwenden Sie die Methode, die Ihre Moschee empfiehlt.',
      fajr_angle: 'Fadschr-Winkel', isha_angle: 'Ischa-Winkel', maghrib_angle: 'Maghrib-Winkel',
      high_lat: 'Regel für hohe Breiten', hl_AUTO: 'Automatisch (empfohlen)', hl_MIDDLE_OF_NIGHT: 'Mitte der Nacht',
      hl_SEVENTH_OF_NIGHT: 'Ein Siebtel der Nacht', hl_TWILIGHT_ANGLE: 'Winkelbasiert',
      time_zone: 'Zeitzone', zone_help: 'Standardmäßig wird die Zeitzone Ihres Geräts verwendet.',
      include_imsak: 'Imsak anzeigen', imsak_minutes: 'Minuten vor Fadschr',
      adjust_summary: 'Einzelne Zeiten anpassen', adjust_help: 'Fügen Sie Minuten hinzu oder ziehen Sie sie ab, um einem örtlichen Gebetszeitenplan zu entsprechen.',
      update: 'Gebetszeitenplan aktualisieren', privacy: 'Datenschutz', contact: 'Kontakt',
      p_IMSAK: 'Imsak', p_FAJR: 'Fadschr', p_SUNRISE: 'Sonnenaufgang', p_DHUHR: 'Dhuhr', p_ASR: 'Asr', p_SUNSET: 'Sonnenuntergang',
      p_MAGHRIB: 'Maghrib', p_ISHA: 'Ischa', p_MIDNIGHT: "Schar'i-Mitternacht", p_MIDNIGHT_short: 'Mitternacht',
      // Column heads on printed sheets, where the full words don't fit.
      p_SUNRISE_sheet: 'Aufgang', p_SUNSET_sheet: 'Untergang',
      ah: 'n. H.',
      no_city: 'Keine passende Stadt gefunden. Versuchen Sie eine andere Schreibweise oder geben Sie Koordinaten ein.',
      loading_cities: 'Städte werden geladen…',
      no_geolocation: 'Der Standort ist hier nicht verfügbar. Geben Sie Ihre Stadt oder Koordinaten ein.',
      geolocation_failed: 'Ihr Standort konnte nicht ermittelt werden. Geben Sie stattdessen Ihre Stadt oder Koordinaten ein.',
      my_location: 'Mein Standort', coordinates_label: 'Koordinaten {lat}, {lon}',
      enter_both: 'Geben Sie Breiten- und Längengrad ein.',
      coords_range: 'Geben Sie einen Breitengrad von -90 bis 90 und einen Längengrad von -180 bis 180 ein.',
      paste_two: 'Fügen Sie zwei Dezimalzahlen ein: Breitengrad, Längengrad.',
      bad_zone: 'Geben Sie eine gültige Zeitzone ein, etwa Europe/Berlin.',
      approx_maghrib: 'Zu dieser Jahreszeit erreicht die Sonne den Maghrib-Winkel nicht. Als Maghrib-Zeit gilt dann der Zeitpunkt, an dem die Sonne ihren tiefsten Stand erreicht.',
      approx_angle: 'Zu dieser Jahreszeit erreicht die Sonne einen der gewählten Winkel nicht. Die Berechnung verwendet die obige Regel für hohe Breiten.',
      err_engine: 'Die Gebetszeitberechnung wurde nicht geladen. Laden Sie die Seite neu und versuchen Sie es erneut.',
      err_engine_net: 'Die Gebetszeitberechnung wurde nicht geladen. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.',
      err_angle: 'Der {name}-Winkel muss zwischen 1 und 30 Grad liegen.',
      err_maghrib_angle: 'Der Maghrib-Winkel muss 0 sein oder zwischen 1 und 30 Grad liegen.',
      err_imsak: 'Der Imsak-Vorlauf muss zwischen 0 und 120 Minuten liegen.',
      err_adjust: 'Zeitanpassungen müssen zwischen -120 und 120 Minuten liegen.',
      err_search: 'Die Stadtsuche ist nicht verfügbar. Prüfen Sie Ihre Verbindung oder geben Sie Koordinaten ein.',
      sheet_school: "Ja'fari", get_app: 'App herunterladen', on_stores: 'Shia Namaz im App Store und bei Google Play',
      col_day: 'Tag', col_date: 'Datum', col_hijri: 'Hidschri',
      sheet_hijri_note: 'Die Hidschri-Daten folgen der Mondsichtungsberechnung der App und können um einen Tag von örtlichen Ankündigungen abweichen.',
      sheet_hijri_note_city: 'Die Hidschri-Daten folgen der Mondsichtungsberechnung der App für diese Stadt und können um einen Tag von örtlichen Ankündigungen abweichen.',
      sheet_occasions_note: 'Die Termine der religiösen Anlässe richten sich nach den verbreiteten Ja’fari-Überlieferungen.',
      sheet_approx_maghrib: 'An einigen dieser Tage erreicht die Sonne den Maghrib-Winkel nicht. Als Maghrib-Zeit gilt dann der Zeitpunkt, an dem die Sonne ihren tiefsten Stand erreicht.',
      sheet_approx_angle: 'An einigen dieser Tage erreicht die Sonne einen der Winkel nicht; diese Zeiten folgen der Regel für hohe Breiten.',
    },
    // Arabic: prayer names, Hijri months, methods, the high-latitude rules and the lines marked
    // "app" are the app's own; the rest was written for the site and reviewed by a native speaker on 2026-11-06.
    // ⁦...⁩ keep coordinates and minus signs in left-to-right order inside Arabic text,
    // ⁨...⁩ a time-zone name; ‎ marks a minus sign's direction.
    ar: {
      title: 'مواقيت الصلاة للشيعة اليوم في مدينتك | Shia Namaz',
      description: 'مواقيت الصلاة اليوم وفق المذهب الجعفري بحسب موقعك: الفجر والظهر والعصر والمغرب بعد غروب الشمس والعشاء ومنتصف الليل. اطبع جدول الشهر.',
      city_title: 'مواقيت الصلاة للشيعة في {name} اليوم | موعد الأذان',
      city_description: 'مواقيت الصلاة والأذان اليوم في {name}، {country} وفق المذهب الجعفري: الفجر والظهر والعصر والمغرب بعد الغروب والعشاء ومنتصف الليل الشرعي. اطبع جدول الشهر.',
      city_kicker: 'مواقيت الصلاة للشيعة اليوم في',
      // The dated line the Pages Function writes into the HTML (cities.json "today_local").
      today_line: 'مواقيت الصلاة للشيعة في {name} اليوم {date} (المذهب الجعفري، {method}): {times}.',
      city_maghrib_html: 'في {name}، يتراوح عدد الدقائق من غروب الشمس إلى دخول وقت المغرب بين {min} و{max} على مدار السنة. <a href="/articles/why-maghrib-after-sunset">لماذا يدخل وقت المغرب بعد غروب الشمس؟</a>',
      city_match: 'إذا اختلفت المواقيت المعروضة عن مواقيت مسجدك، فيمكنك ضبطها من «إعدادات الحساب» لتوافق مواقيت المسجد.',
      cities_heading: 'مواقيت الصلاة حسب المدينة', nearest_cities: 'أقرب المدن',
      // Iraq searches "وقت الاذان في <city> اليوم" and "اوقات الصلاة <city>" (search-markets-2026-12-01.md), so its pages lead with the adhan.
      city_title_IQ: 'وقت الأذان في {name} اليوم | مواقيت الصلاة للشيعة',
      language: 'اللغة', // app
      guides: 'الإرشادات',
      nav_times: 'مواقيت الصلاة', get_app_long: 'حمّل التطبيق', get_app_short: 'حمّل التطبيق',
      your_city: 'مدينتك', show_times: 'عرض الأوقات',
      heading: 'اعرف مواقيت الصلاة في مدينتك',
      intro_html: 'مواقيت الصلاة وفق المذهب الجعفري، محسوبة بمحرّك تطبيق Shia Namaz نفسه، مع <a href="/articles/why-maghrib-after-sunset">احتساب وقت المغرب بعد غروب الشمس</a>. سنحتفظ باسم المدينة التي تختارها على هذا الجهاز.',
      type_city: 'اكتب اسم مدينتك', search_placeholder: 'ابدأ بكتابة اسم مدينة', city_choices: 'المدن المقترحة',
      use_location: 'استخدم موقعي',
      finding_location: 'جارٍ تحديد موقعك…', // app
      coords_summary: 'أدخل الإحداثيات أو الصقها',
      coords_help_html: 'الصق إحداثيين عشريين، مثل <strong dir="ltr">33.3152, 44.3661</strong>، أو أدخلهما أدناه.',
      paste_coords: 'الصق الإحداثيات', paste_placeholder: 'خط العرض، خط الطول', use_these: 'استخدمها',
      latitude: 'خط العرض', longitude: 'خط الطول', use_entered: 'استخدم الإحداثيات المُدخلة',
      change_city: 'غيّر المدينة', h24: 'نظام 24 ساعة',
      next: 'التالي', // app
      next_in: 'بعد {time}',
      print_heading: 'اطبع جدول المواقيت', this_week: 'هذا الأسبوع', seven_days: '7 أيام',
      this_month: 'هذا الشهر', every_day: 'كل يوم', hijri_month: 'الشهر الهجري', calendar: 'تقويم', preparing: 'جارٍ التحضير…',
      settings: 'إعدادات الحساب',
      hijri_help: 'يُحدَّد التاريخ الهجري وفق حساب التطبيق لرؤية الهلال في موقعك، وقد يختلف بيوم واحد عن التاريخ الذي تعلنه الجهات المحلية.',
      method: 'طريقة الحساب',
      method_QUM: 'قم', method_TEHRAN: 'طهران', method_CUSTOM: 'زوايا مخصّصة', // app
      method_line_QUM: 'طريقة قم', method_line_TEHRAN: 'طريقة طهران', method_line_CUSTOM: 'زوايا مخصّصة',
      // how_*: read back through DeepL 2026-12-29. The institute's name is the app's own (method_qom_full).
      how_link: 'كيف تُحسب المواقيت؟', how_heading: 'كيف تُحسب هذه المواقيت',
      how_lead_QUM: 'تُحسب المواقيت كلها من موضع الشمس في مدينتك اليوم، وفق الطريقة الجعفرية لمعهد ليوا في قم.',
      how_lead_TEHRAN: 'تُحسب المواقيت كلها من موضع الشمس في مدينتك اليوم، وفق طريقة معهد الجيوفيزياء في طهران.',
      how_lead_CUSTOM: 'تُحسب المواقيت كلها من موضع الشمس في مدينتك اليوم، وفق الزوايا التي أدخلتها.',
      how_FAJR: 'تكون الشمس على {fajr}° تحت الأفق قبل شروقها',
      how_DHUHR: 'تتجاوز الشمس أعلى نقطة لها في السماء',
      how_ASR: 'يزداد ظل الشيء منذ الزوال بمقدار طوله',
      how_MAGHRIB: 'تكون الشمس على {maghrib}° تحت الأفق، بعد الغروب بقليل، عند ذهاب الحمرة المشرقية',
      how_MAGHRIB_CUSTOM: 'تكون الشمس على {maghrib}° تحت الأفق بعد الغروب', how_MAGHRIB_SUNSET: 'عند غروب الشمس',
      how_ISHA: 'تكون الشمس على {isha}° تحت الأفق',
      how_MIDNIGHT: 'منتصف المدة بين غروب الشمس والفجر',
      how_differ_html: '<strong>هل تختلف عن مواقيت مسجدك؟</strong> تعتمد المساجد زوايا مختلفة، وبعضها يقرّب الأوقات أو يضيف بضع دقائق. يمكنك مطابقة مواقيت مسجدك من <button type="button" class="how-settings">إعدادات الحساب</button>.',
      how_who_html: 'أنا من طوّر هذا الموقع وتطبيق Shia Namaz، وكلاهما يستخدم الحسابات نفسها. إذا بدا لك أحد الأوقات غير صحيح، <a class="how-contact">فتواصل معي</a> من فضلك!<br>Hassan',
      zone_time: 'بتوقيت ⁨{zone}⁩',
      method_help: 'استخدم طريقة الحساب التي يوصي بها مسجدك.',
      fajr_angle: 'زاوية الفجر', isha_angle: 'زاوية العشاء', maghrib_angle: 'زاوية المغرب',
      high_lat: 'قاعدة خطوط العرض العليا', hl_AUTO: 'تلقائي (موصى به)', hl_MIDDLE_OF_NIGHT: 'منتصف الليل',
      hl_SEVENTH_OF_NIGHT: 'سُبع الليل', hl_TWILIGHT_ANGLE: 'بالزاوية', // app
      time_zone: 'المنطقة الزمنية', zone_help: 'تُستخدم المنطقة الزمنية لجهازك افتراضيًا.',
      include_imsak: 'إظهار الإمساك', imsak_minutes: 'عدد الدقائق قبل الفجر',
      adjust_summary: 'تعديل كل وقت على حدة', adjust_help: 'أضف دقائق إلى الأوقات أو اطرح منها لمطابقتها مع جدول المواقيت المحلي.',
      update: 'حدّث الجدول', privacy: 'سياسة الخصوصية', contact: 'تواصل معي',
      // Prayer names: app
      p_IMSAK: 'الإمساك', p_FAJR: 'الفجر', p_SUNRISE: 'الشروق', p_DHUHR: 'الظهر', p_ASR: 'العصر', p_SUNSET: 'الغروب',
      p_MAGHRIB: 'المغرب', p_ISHA: 'العشاء', p_MIDNIGHT: 'منتصف الليل الشرعي', p_MIDNIGHT_short: 'منتصف الليل',
      ah: 'هـ', period_AM: 'ص', period_PM: 'م',
      no_city: 'لم يُعثر على مدينة. تحقق من الإملاء، أو اكتب الإحداثيات أدناه.', // app
      loading_cities: 'جارٍ تحميل المدن…',
      no_geolocation: 'تحديد الموقع غير متاح هنا. اكتب اسم مدينتك أو أدخل الإحداثيات.',
      geolocation_failed: 'تعذّر تحديد موقعك. اكتب اسم مدينتك أو أدخل الإحداثيات بدلًا من ذلك.',
      my_location: 'موقعي', coordinates_label: 'الإحداثيات ⁦{lat}, {lon}⁩',
      enter_both: 'أدخل خط العرض وخط الطول كليهما.',
      coords_range: 'أدخل خط عرض بين ‎-90 و90، وخط طول بين ‎-180 و180.',
      paste_two: 'الصق رقمين عشريين: خط العرض، خط الطول.',
      bad_zone: 'أدخل منطقة زمنية صحيحة، مثل Asia/Baghdad.',
      approx_maghrib: 'في هذا الوقت من السنة، لا تبلغ الشمس زاوية المغرب، لذلك يُحدَّد وقت المغرب عند أقصى انخفاض للشمس تحت الأفق خلال الليل.',
      approx_angle: 'في هذا الوقت من السنة، لا تبلغ الشمس إحدى الزوايا المختارة، لذلك تُستخدم في الحساب قاعدة خطوط العرض العليا المذكورة أعلاه.',
      err_engine: 'تعذّر تحميل محرّك مواقيت الصلاة. حدّث الصفحة وحاول مرة أخرى.',
      err_engine_net: 'تعذّر تحميل محرّك مواقيت الصلاة. تحقّق من اتصالك وحاول مرة أخرى.',
      err_angle: 'يجب أن تكون زاوية {name} بين 1 و30 درجة.',
      err_maghrib_angle: 'يجب أن تكون زاوية المغرب 0 أو بين 1 و30 درجة.',
      err_imsak: 'يجب أن تتراوح المدة بين وقت الإمساك والفجر بين 0 و120 دقيقة.',
      err_adjust: 'يجب أن تكون تعديلات الأوقات بين ‎-120 و120 دقيقة.',
      err_search: 'البحث عن المدن غير متاح. تحقق من اتصالك، أو أدخل الإحداثيات.',
      sheet_school: 'جعفري', get_app: 'حمّل التطبيق', on_stores: 'تطبيق Shia Namaz متاح على App Store وGoogle Play.',
      col_day: 'اليوم', col_date: 'التاريخ', col_hijri: 'الهجري',
      sheet_hijri_note: 'تُحدَّد التواريخ الهجرية وفق حسابات التطبيق لرؤية الهلال، وقد تختلف بيوم واحد عن التواريخ التي تعلنها الجهات المحلية.',
      sheet_hijri_note_city: 'تُحدَّد التواريخ الهجرية وفق حسابات التطبيق لرؤية الهلال في هذه المدينة، وقد تختلف بيوم واحد عن التواريخ التي تعلنها الجهات المحلية.',
      sheet_occasions_note: 'تُحدَّد المناسبات بالاستناد إلى الروايات الجعفرية المشهورة.',
      sheet_approx_maghrib: 'في بعض هذه الأيام، لا تبلغ الشمس زاوية المغرب، لذلك يُحدَّد وقت المغرب عند أقصى انخفاض للشمس تحت الأفق خلال الليل.',
      sheet_approx_angle: 'في بعض هذه الأيام، لا تبلغ الشمس إحدى الزوايا، لذلك تُحسب تلك الأوقات وفق قاعدة خطوط العرض العليا.',
    },
    // Persian: prayer names, Hijri months, methods, the high-latitude rules and the lines marked
    // "app" are the app's own; the rest was written for the site and reviewed by a native speaker on 2026-11-14.
    // Western digits throughout, as in Arabic; ⁦...⁩, ⁨...⁩ and ‎ as in Arabic.
    fa: {
      title: 'اوقات نماز امروز به افق شهر شما (فقه شیعه) | Shia Namaz',
      description: 'اوقات نماز امروز بر اساس فقه جعفری برای موقعیت مکانی شما: فجر، ظهر، عصر، مغرب پس از غروب آفتاب، عشا و نیمه‌شب. جدول ماهانه را چاپ کنید.',
      // City pages (2026-12-02) for Afghanistan and the Persian- and Dari-speaking diaspora in Germany and Austria:
      // Iranians search "اوقات شرعی هامبورگ", Afghans "اوقات نماز شیعه در المان" (search-markets-2026-12-01.md).
      city_title: 'اوقات شرعی {name} | وقت اذان امروز و اوقات نماز شیعه',
      city_description: 'اوقات نماز شیعه (فقه جعفری) و وقت اذان امروز در {name}، {country}: فجر، ظهر، عصر، مغرب (پس از غروب آفتاب)، عشا و نیمه‌شب شرعی. جدول ماهانه را چاپ کنید.',
      city_kicker: 'اوقات شرعی امروز در',
      city_maghrib_html: 'در {name}، وقت مغرب در طول سال {min} تا {max} دقیقه پس از غروب آفتاب است. <a href="/articles/why-maghrib-after-sunset">چرا وقت مغرب پس از غروب آفتاب است؟</a>',
      city_match: 'در «تنظیمات محاسبه» می‌توانید اوقات نماز این صفحه را با اوقات مسجدتان هماهنگ کنید.',
      cities_heading: 'اوقات شرعی به تفکیک شهر', nearest_cities: 'نزدیک‌ترین شهرها',
      language: 'زبان', // app
      guides: 'راهنماها',
      nav_times: 'اوقات نماز', // app
      get_app_long: 'دریافت برنامه', get_app_short: 'دریافت اپ',
      your_city: 'شهر شما', show_times: 'نمایش اوقات',
      heading: 'اوقات نمازتان را ببینید',
      intro_html: 'اوقات نماز بر اساس فقه جعفری، با موتور محاسباتی اختصاصی برنامه Shia Namaz محاسبه می‌شوند؛ <a href="/articles/why-maghrib-after-sunset">وقت مغرب پس از غروب آفتاب</a> است. شهر شما را روی همین دستگاه به خاطر می‌سپاریم.',
      type_city: 'نام شهر خود را وارد کنید', search_placeholder: 'شروع به تایپ نام شهر کنید', city_choices: 'شهرهای پیشنهادی',
      use_location: 'استفاده از موقعیت مکانی من',
      finding_location: 'در حال یافتن موقعیت شما…', // app
      coords_summary: 'وارد کردن یا جای‌گذاری مختصات',
      coords_help_html: 'دو عدد اعشاری مانند <strong dir="ltr">35.6892, 51.3890</strong> را جای‌گذاری کنید، یا آن‌ها را در پایین وارد کنید.',
      paste_coords: 'جای‌گذاری مختصات', paste_placeholder: 'عرض جغرافیایی، طول جغرافیایی', use_these: 'استفاده از این مختصات',
      latitude: 'عرض جغرافیایی', longitude: 'طول جغرافیایی', // app
      use_entered: 'استفاده از مختصات واردشده',
      change_city: 'تغییر شهر', h24: 'قالب 24 ساعته',
      next: 'بعدی', // app
      next_in: '{time} دیگر',
      print_heading: 'چاپ جدول اوقات', this_week: 'این هفته', seven_days: '7 روز',
      this_month: 'این ماه', every_day: 'هر روز', hijri_month: 'ماه قمری', calendar: 'تقویم', preparing: 'در حال آماده‌سازی…',
      settings: 'تنظیمات محاسبه',
      hijri_help: 'تاریخ قمری بر اساس محاسبات برنامه برای رؤیت هلال در موقعیت مکانی شما تعیین می‌شود و ممکن است با اعلام‌های محلی یک روز تفاوت داشته باشد.',
      method: 'روش',
      method_QUM: 'قم', method_TEHRAN: 'تهران', method_CUSTOM: 'زاویه‌های دلخواه', // app
      method_line_QUM: 'روش قم', method_line_TEHRAN: 'روش تهران', method_line_CUSTOM: 'زاویه‌های دلخواه',
      zone_time: 'به وقت ⁨{zone}⁩',
      method_help: 'از روشی استفاده کنید که مسجد شما توصیه می‌کند.',
      fajr_angle: 'زاویه فجر', isha_angle: 'زاویه عشا', maghrib_angle: 'زاویه مغرب', // app
      high_lat: 'قاعده مناطق با عرض جغرافیایی بالا', hl_AUTO: 'خودکار (توصیه‌شده)', hl_MIDDLE_OF_NIGHT: 'نیمه‌شب',
      hl_SEVENTH_OF_NIGHT: 'یک‌هفتم شب', hl_TWILIGHT_ANGLE: 'بر پایه زاویه', // app
      time_zone: 'منطقه زمانی', zone_help: 'منطقه زمانی دستگاه شما به‌طور پیش‌فرض استفاده می‌شود.',
      include_imsak: 'نمایش زمان امساک', imsak_minutes: 'دقیقه پیش از فجر',
      adjust_summary: 'تنظیم جداگانه اوقات نماز', adjust_help: 'برای هماهنگی با جدول اوقات محلی، به هر وقت چند دقیقه اضافه کنید یا از آن کم کنید.',
      update: 'به‌روزرسانی جدول', privacy: 'سیاست حریم خصوصی', contact: 'تماس با من', // app
      // Prayer names: app
      p_IMSAK: 'امساک', p_FAJR: 'فجر', p_SUNRISE: 'طلوع', p_DHUHR: 'ظهر', p_ASR: 'عصر', p_SUNSET: 'غروب',
      p_MAGHRIB: 'مغرب', p_ISHA: 'عشا', p_MIDNIGHT: 'نیمه‌شب شرعی', p_MIDNIGHT_short: 'نیمه‌شب',
      ah: 'هـ.ق.', period_AM: 'ق.ظ', period_PM: 'ب.ظ',
      no_city: 'شهری یافت نشد. املا را بررسی کنید، یا مختصات را در پایین وارد کنید.', // app
      loading_cities: 'در حال بارگذاری شهرها…',
      no_geolocation: 'موقعیت‌یابی در اینجا در دسترس نیست. نام شهر خود را بنویسید یا مختصات را وارد کنید.',
      geolocation_failed: 'نتوانستیم موقعیت مکانی شما را دریافت کنیم. به‌جای آن، نام شهر یا مختصات را وارد کنید.',
      my_location: 'موقعیت مکانی من', coordinates_label: 'مختصات ⁦{lat}, {lon}⁩',
      enter_both: 'عرض و طول جغرافیایی را هر دو وارد کنید.',
      coords_range: 'عرض جغرافیایی را بین ‎-90 تا 90 و طول جغرافیایی را بین ‎-180 تا 180 وارد کنید.',
      paste_two: 'دو عدد اعشاری را به‌ترتیبِ عرض جغرافیایی و طول جغرافیایی جای‌گذاری کنید.',
      bad_zone: 'یک منطقه زمانی معتبر وارد کنید، مانند Asia/Tehran.',
      approx_maghrib: 'در این زمان از سال، خورشید به زاویه مغرب نمی‌رسد؛ بنابراین، وقت مغرب بر اساس پایین‌ترین نقطه مسیر خورشید در طول شب تعیین می‌شود.',
      approx_angle: 'در این زمان از سال، خورشید به یکی از زاویه‌های انتخاب‌شده نمی‌رسد؛ محاسبه بر اساس قاعده مناطق با عرض جغرافیایی بالا که در بالا آمده است انجام می‌شود.',
      err_engine: 'موتور محاسبه اوقات نماز بارگذاری نشد. صفحه را بازخوانی کنید و دوباره تلاش کنید.',
      err_engine_net: 'موتور محاسبه اوقات نماز بارگذاری نشد. اتصال اینترنت خود را بررسی کنید و دوباره تلاش کنید.',
      err_angle: 'زاویه {name} باید بین 1 تا 30 درجه باشد.',
      err_maghrib_angle: 'زاویه مغرب باید 0 یا بین 1 تا 30 درجه باشد.',
      err_imsak: 'فاصله امساک تا فجر باید بین 0 تا 120 دقیقه باشد.',
      err_adjust: 'میزان تغییر اوقات باید بین ‎-120 تا 120 دقیقه باشد.',
      err_search: 'جست‌وجوی شهر در دسترس نیست. اتصال اینترنت خود را بررسی کنید یا مختصات را وارد کنید.',
      sheet_school: 'جعفری', get_app: 'دریافت برنامه', on_stores: 'برنامه Shia Namaz در App Store و Google Play',
      col_day: 'روز', col_date: 'تاریخ', col_hijri: 'هجری', // app
      sheet_hijri_note: 'تاریخ‌های قمری بر اساس محاسبات برنامه برای رؤیت هلال تعیین می‌شوند و ممکن است با اعلام‌های محلی یک روز تفاوت داشته باشند.',
      sheet_hijri_note_city: 'تاریخ‌های قمری بر اساس محاسبات برنامه برای رؤیت هلال در این شهر تعیین می‌شوند و ممکن است با اعلام‌های محلی یک روز تفاوت داشته باشند.',
      sheet_occasions_note: 'مناسبت‌ها بر اساس روایات مشهور جعفری درج شده‌اند.',
      sheet_approx_maghrib: 'در برخی از این روزها، خورشید به زاویه مغرب نمی‌رسد؛ بنابراین، وقت مغرب بر اساس پایین‌ترین نقطه مسیر خورشید در طول شب تعیین می‌شود.',
      sheet_approx_angle: 'در برخی از این روزها، خورشید به یکی از زاویه‌ها نمی‌رسد؛ برای تعیین آن اوقات از قاعده مناطق با عرض جغرافیایی بالا استفاده می‌شود.',
    },
    // Urdu: prayer names, Hijri months, methods, the high-latitude rules and the lines marked
    // "app" are the app's own; the rest was written for the site and reviewed by a native speaker on 2026-11-14.
    ur: {
      title: 'آج شیعہ نماز کا وقت | آپ کے شہر میں شیعہ نماز کے اوقات',
      description: 'آپ کے علاقے میں آج شیعہ نماز کے اوقات (فقہِ جعفریہ کے مطابق): فجر، ظہر، عصر، غروبِ آفتاب کے بعد مغرب، عشاء اور شرعی نصف شب۔ ماہانہ جدول پرنٹ کریں۔',
      language: 'زبان', // app
      guides: 'رہنمائی',
      nav_times: 'نماز کے اوقات', // app
      get_app_long: 'ایپ حاصل کریں', get_app_short: 'ایپ حاصل کریں',
      your_city: 'آپ کا شہر', show_times: 'اوقات دکھائیں',
      heading: 'نماز کے اوقات دیکھیں',
      intro_html: 'فقہِ جعفریہ کے مطابق نماز کے اوقات، جو Shia Namaz ایپ کے اپنے حسابی نظام سے نکالے جاتے ہیں؛ <a href="/articles/why-maghrib-after-sunset">مغرب کا وقت غروبِ آفتاب کے بعد</a> رکھا جاتا ہے۔ آپ کا شہر اسی ڈیوائس پر محفوظ رہے گا۔',
      type_city: 'اپنے شہر کا نام درج کریں', search_placeholder: 'شہر کا نام ٹائپ کرنا شروع کریں', city_choices: 'تجویز کردہ شہر',
      use_location: 'میرا مقام استعمال کریں',
      finding_location: 'آپ کا مقام تلاش کیا جا رہا ہے…', // app
      coords_summary: 'عرض بلد اور طول بلد درج کریں یا پیسٹ کریں',
      coords_help_html: 'دو اعشاری اعداد پیسٹ کریں، مثلاً <strong dir="ltr">24.8607, 67.0011</strong>، یا انہیں نیچے درج کریں۔',
      paste_coords: 'عرض بلد اور طول بلد پیسٹ کریں', paste_placeholder: 'عرض بلد، طول بلد', use_these: 'یہ استعمال کریں',
      latitude: 'عرض بلد', longitude: 'طول بلد', // app
      use_entered: 'درج کردہ عرض بلد اور طول بلد استعمال کریں',
      change_city: 'شہر تبدیل کریں', h24: '24 گھنٹے کا فارمیٹ',
      next: 'اگلا', // app
      next_in: '{time} بعد',
      print_heading: 'اوقات کا جدول پرنٹ کریں', this_week: 'یہ ہفتہ', seven_days: '7 دن',
      this_month: 'یہ مہینہ', every_day: 'ہر دن', hijri_month: 'ہجری مہینہ', calendar: 'کیلنڈر', preparing: 'تیار کیا جا رہا ہے…',
      settings: 'حساب کی ترتیبات',
      hijri_help: 'آپ کے مقام کے لیے ہجری تاریخ کا تعین ایپ کے رویتِ ہلال کے حساب کے مطابق کیا جاتا ہے، اور یہ مقامی اعلانات سے ایک دن مختلف ہو سکتی ہے۔',
      method: 'حساب کا طریقہ',
      method_QUM: 'قم', method_TEHRAN: 'تہران', method_CUSTOM: 'مخصوص زاویے', // app
      method_line_QUM: 'قم کا طریقۂ حساب', method_line_TEHRAN: 'تہران کا طریقۂ حساب', method_line_CUSTOM: 'مخصوص زاویے',
      zone_time: '⁨{zone}⁩ کا وقت',
      method_help: 'وہ طریقہ استعمال کریں جس کی آپ کی مسجد تجویز کرتی ہے۔',
      fajr_angle: 'فجر کا زاویہ', isha_angle: 'عشاء کا زاویہ', maghrib_angle: 'مغرب کا زاویہ', // app
      high_lat: 'بلند عرض بلد کا قاعدہ', hl_AUTO: 'خودکار (تجویز کردہ)', hl_MIDDLE_OF_NIGHT: 'نصفِ شب',
      hl_SEVENTH_OF_NIGHT: 'رات کا ساتواں حصہ', hl_TWILIGHT_ANGLE: 'زاویے کی بنیاد پر', // app
      time_zone: 'ٹائم زون', zone_help: 'ڈیفالٹ طور پر آپ کی ڈیوائس کا ٹائم زون استعمال ہوتا ہے۔',
      include_imsak: 'امساک دکھائیں', imsak_minutes: 'فجر سے کتنے منٹ پہلے',
      adjust_summary: 'ہر نماز کا وقت الگ سے ایڈجسٹ کریں', adjust_help: 'مقامی نظام الاوقات سے مطابقت کے لیے اوقات میں منٹ جمع یا منہا کریں۔',
      update: 'نظام الاوقات اپ ڈیٹ کریں', privacy: 'رازداری کی پالیسی', contact: 'مجھ سے رابطہ کریں', // app
      // Prayer names: app
      p_IMSAK: 'امساک', p_FAJR: 'فجر', p_SUNRISE: 'طلوع', p_DHUHR: 'ظہر', p_ASR: 'عصر', p_SUNSET: 'غروب',
      p_MAGHRIB: 'مغرب', p_ISHA: 'عشاء', p_MIDNIGHT: 'شرعی نصف شب', p_MIDNIGHT_short: 'نصف شب',
      ah: 'ھ', period_AM: 'ق.د', period_PM: 'ب.د',
      no_city: 'کوئی شہر نہیں ملا۔ ہجے دیکھ لیں، یا نیچے عرض بلد اور طول بلد لکھیں۔', // app
      loading_cities: 'شہر لوڈ ہو رہے ہیں…',
      no_geolocation: 'یہاں مقام دستیاب نہیں۔ اپنے شہر کا نام یا عرض بلد اور طول بلد درج کریں۔',
      geolocation_failed: 'آپ کا مقام حاصل نہیں کیا جا سکا۔ اس کے بجائے اپنے شہر کا نام یا عرض بلد اور طول بلد درج کریں۔',
      my_location: 'میرا مقام', coordinates_label: 'مختصات: ⁦{lat}, {lon}⁩',
      enter_both: 'عرض بلد اور طول بلد دونوں درج کریں۔',
      coords_range: 'عرض بلد ‎-90 سے 90 کے درمیان اور طول بلد ‎-180 سے 180 کے درمیان درج کریں۔',
      paste_two: 'دو اعشاری اعداد پیسٹ کریں: پہلے عرض بلد، پھر طول بلد۔',
      bad_zone: 'درست ٹائم زون درج کریں، مثلاً Asia/Karachi۔',
      approx_maghrib: 'سال کے اس حصے میں سورج مغرب کے زاویے تک نہیں پہنچتا؛ اس لیے مغرب کا وقت رات کے دوران سورج کے سب سے کم ارتفاع پر ہونے کے وقت مقرر کیا جاتا ہے۔',
      approx_angle: 'سال کے اس حصے میں سورج منتخب زاویوں میں سے کسی ایک تک نہیں پہنچتا؛ حساب اوپر بیان کردہ بلند عرض بلد کے قاعدے کے مطابق کیا جاتا ہے۔',
      err_engine: 'نماز کے اوقات کا حسابی نظام لوڈ نہیں ہو سکا۔ صفحہ ریفریش کریں اور دوبارہ کوشش کریں۔',
      err_engine_net: 'نماز کے اوقات کا حسابی نظام لوڈ نہیں ہو سکا۔ اپنا انٹرنیٹ کنکشن چیک کریں اور دوبارہ کوشش کریں۔',
      err_angle: '{name} کا زاویہ 1 سے 30 ڈگری کے درمیان ہونا چاہیے۔',
      err_maghrib_angle: 'مغرب کا زاویہ 0 یا 1 سے 30 ڈگری کے درمیان ہونا چاہیے۔',
      err_imsak: 'فجر سے پہلے امساک کا وقفہ 0 سے 120 منٹ کے درمیان ہونا چاہیے۔',
      err_adjust: 'اوقات میں تبدیلی ‎-120 سے 120 منٹ کے درمیان ہونی چاہیے۔',
      err_search: 'شہر کی تلاش دستیاب نہیں۔ اپنا انٹرنیٹ کنکشن چیک کریں یا عرض بلد اور طول بلد درج کریں۔',
      sheet_school: 'جعفری', get_app: 'ایپ حاصل کریں', on_stores: 'Shia Namaz ایپ App Store اور Google Play پر دستیاب ہے۔',
      col_day: 'دن', col_date: 'تاریخ', col_hijri: 'ہجری', // app
      sheet_hijri_note: 'ہجری تاریخیں ایپ کے رویتِ ہلال کے حساب کے مطابق ہوتی ہیں اور مقامی اعلانات سے ایک دن مختلف ہو سکتی ہیں۔',
      sheet_hijri_note_city: 'اس شہر کے لیے ہجری تاریخیں ایپ کے رویتِ ہلال کے حساب کے مطابق ہوتی ہیں اور مقامی اعلانات سے ایک دن مختلف ہو سکتی ہیں۔',
      sheet_occasions_note: 'مناسبات مشہور جعفری روایات کے مطابق درج کی گئی ہیں۔',
      sheet_approx_maghrib: 'ان میں سے بعض دنوں میں سورج مغرب کے زاویے تک نہیں پہنچتا؛ ایسے میں مغرب کا وقت رات کے دوران سورج کے سب سے کم ارتفاع پر ہونے کے وقت مقرر کیا جاتا ہے۔',
      sheet_approx_angle: 'ان میں سے بعض دنوں میں سورج منتخب زاویوں میں سے کسی ایک تک نہیں پہنچتا؛ ایسے اوقات کا تعین بلند عرض بلد کے قاعدے کے مطابق کیا جاتا ہے۔',
    },
    // Gujarati: prayer names, Hijri months, methods, the high-latitude rules and the lines marked
    // "app" are the app's own; the rest was written for the site (2026-11-22), reviewed by codex
    // 2026-11-24. Western digits.
    gu: {
      title: 'આજના શિયા નમાઝના સમય | તમારા શહેર માટે શિયા નમાઝના સમય',
      description: 'તમારા સ્થાન માટે આજના શિયા નમાઝના સમય (જાફરી મઝહબ મુજબ): ફજર, ઝોહર, અસર, સૂર્યાસ્ત પછી મગરિબ, ઇશા અને અડધી રાત. માસિક સમયપત્રક છાપો.',
      language: 'ભાષા', // app
      guides: 'માર્ગદર્શિકાઓ',
      nav_times: 'નમાઝના સમય', // app
      get_app_long: 'એપ મેળવો', get_app_short: 'એપ',
      your_city: 'તમારું શહેર', show_times: 'સમય બતાવો',
      heading: 'તમારા નમાઝના સમય જુઓ',
      intro_html: 'Shia Namaz એપની પોતાની ગણતરી મુજબ જાફરી મઝહબના સમય, <a href="/articles/why-maghrib-after-sunset">મગરિબ સૂર્યાસ્ત પછી</a>. અમે આ ઉપકરણ પર તમારું શહેર યાદ રાખીશું.',
      type_city: 'તમારું શહેર લખો', search_placeholder: 'શહેરનું નામ લખવાનું શરૂ કરો', city_choices: 'શહેરના વિકલ્પો',
      use_location: 'મારું સ્થાન વાપરો',
      finding_location: 'તમારું સ્થાન શોધાઈ રહ્યું છે…', // app
      coords_summary: 'નિર્દેશાંકો દાખલ કરો અથવા પેસ્ટ કરો',
      coords_help_html: 'બે દશાંશ સંખ્યાઓ પેસ્ટ કરો, જેમ કે <strong>19.0760, 72.8777</strong>, અથવા નીચે લખો.',
      paste_coords: 'નિર્દેશાંકો પેસ્ટ કરો', paste_placeholder: 'અક્ષાંશ, રેખાંશ', use_these: 'આ વાપરો',
      latitude: 'અક્ષાંશ', longitude: 'રેખાંશ', // app
      use_entered: 'દાખલ કરેલા નિર્દેશાંકો વાપરો',
      change_city: 'શહેર બદલો',
      h24: '24-કલાકનો સમય', next: 'આગામી', // app
      next_in: '{time} પછી',
      print_heading: 'સમયપત્રક છાપો', this_week: 'આ અઠવાડિયું', seven_days: '7 દિવસ',
      this_month: 'આ મહિનો', every_day: 'દરરોજ', hijri_month: 'હિજરી મહિનો', calendar: 'કૅલેન્ડર', preparing: 'તૈયાર થઈ રહ્યું છે…',
      settings: 'ગણતરીની સેટિંગ્સ',
      hijri_help: 'હિજરી તારીખ તમારા સ્થાન માટે એપની ચંદ્રદર્શનની ગણતરીને અનુસરે છે અને સ્થાનિક જાહેરાતથી એક દિવસ જુદી હોઈ શકે છે.',
      method: 'પદ્ધતિ',
      method_QUM: 'કુમ', method_TEHRAN: 'તેહરાન', method_CUSTOM: 'કસ્ટમ ખૂણા', // app
      method_line_QUM: 'કુમ પદ્ધતિ', method_line_TEHRAN: 'તેહરાન પદ્ધતિ', method_line_CUSTOM: 'કસ્ટમ ખૂણા',
      zone_time: '{zone} સમય',
      method_help: 'તમારી મસ્જિદ જે પદ્ધતિની ભલામણ કરે તે વાપરો.',
      fajr_angle: 'ફજરનો ખૂણો', isha_angle: 'ઇશાનો ખૂણો', maghrib_angle: 'મગરિબનો ખૂણો', // app
      high_lat: 'ઉચ્ચ અક્ષાંશ નિયમ', hl_AUTO: 'આપમેળે (ભલામણ કરેલ)', hl_MIDDLE_OF_NIGHT: 'રાતનું મધ્ય',
      hl_SEVENTH_OF_NIGHT: 'રાતનો સાતમો ભાગ', hl_TWILIGHT_ANGLE: 'ખૂણા-આધારિત', // app
      time_zone: 'સમય ઝોન', zone_help: 'મૂળભૂત રીતે તમારા ઉપકરણનો સમય ઝોન વપરાય છે.',
      include_imsak: 'ઇમ્સાક બતાવો', imsak_minutes: 'ફજર પહેલાં કેટલી મિનિટ',
      adjust_summary: 'દરેક સમય અલગથી ગોઠવો', adjust_help: 'સ્થાનિક સમયપત્રક સાથે મેળ કરવા મિનિટ ઉમેરો અથવા બાદ કરો.',
      update: 'સમયપત્રક અપડેટ કરો',
      privacy: 'ગોપનીયતા નીતિ', contact: 'મારો સંપર્ક કરો', // app
      // Prayer names: app (Shari'i midnight is the app's "અડધી રાત" with its "શરઈ")
      p_IMSAK: 'ઇમ્સાક', p_FAJR: 'ફજર', p_SUNRISE: 'તુલૂ', p_DHUHR: 'ઝોહર', p_ASR: 'અસર', p_SUNSET: 'ગુરૂબ',
      p_MAGHRIB: 'મગરિબ', p_ISHA: 'ઇશા', p_MIDNIGHT: 'શરઈ અડધી રાત', p_MIDNIGHT_short: 'અડધી રાત',
      ah: 'હિ.',
      no_city: 'કોઈ શહેર મળ્યું નહીં. જોડણી તપાસો, અથવા નીચે નિર્દેશાંકો દાખલ કરો.', // app
      loading_cities: 'શહેરો લોડ થઈ રહ્યાં છે…',
      no_geolocation: 'અહીં સ્થાન ઉપલબ્ધ નથી. તમારું શહેર લખો અથવા નિર્દેશાંકો દાખલ કરો.',
      geolocation_failed: 'તમારું સ્થાન મળી શક્યું નહીં. તેના બદલે તમારું શહેર લખો અથવા નિર્દેશાંકો દાખલ કરો.',
      my_location: 'મારું સ્થાન', coordinates_label: 'નિર્દેશાંકો {lat}, {lon}',
      enter_both: 'અક્ષાંશ અને રેખાંશ બંને દાખલ કરો.',
      coords_range: '-90 થી 90 વચ્ચે અક્ષાંશ અને -180 થી 180 વચ્ચે રેખાંશ દાખલ કરો.',
      paste_two: 'બે દશાંશ સંખ્યાઓ પેસ્ટ કરો: અક્ષાંશ, રેખાંશ.',
      bad_zone: 'માન્ય સમય ઝોન દાખલ કરો, જેમ કે Asia/Kolkata.',
      approx_maghrib: 'વર્ષના આ સમયે સૂર્ય મગરિબના ખૂણા સુધી પહોંચતો નથી. રાત્રે સૂર્ય ક્ષિતિજથી સૌથી વધુ નીચે હોય તે સમય મગરિબ માટે લેવાય છે.',
      approx_angle: 'વર્ષના આ સમયે સૂર્ય પસંદ કરેલા ખૂણાઓમાંથી એક સુધી પહોંચતો નથી. ગણતરી ઉપરનો ઉચ્ચ અક્ષાંશ નિયમ વાપરે છે.',
      err_engine: 'નમાઝના સમયની ગણતરી લોડ થઈ નહીં. પેજ રિફ્રેશ કરો અને ફરી પ્રયાસ કરો.',
      err_engine_net: 'નમાઝના સમયની ગણતરી લોડ થઈ નહીં. તમારું ઇન્ટરનેટ કનેક્શન તપાસો અને ફરી પ્રયાસ કરો.',
      err_angle: '{name}નો ખૂણો 1 થી 30 ડિગ્રી વચ્ચે હોવો જોઈએ.',
      err_maghrib_angle: 'મગરિબનો ખૂણો 0 અથવા 1 થી 30 ડિગ્રી વચ્ચે હોવો જોઈએ.',
      err_imsak: 'ઇમ્સાક ફજર પહેલાં 0 થી 120 મિનિટ વચ્ચે હોવો જોઈએ.',
      err_adjust: 'સમયનું સમાયોજન -120 થી 120 મિનિટ વચ્ચે હોવું જોઈએ.',
      err_search: 'શહેર શોધ ઉપલબ્ધ નથી. તમારું કનેક્શન તપાસો, અથવા નિર્દેશાંકો દાખલ કરો.',
      sheet_school: 'જાફરી મઝહબ', get_app: 'એપ મેળવો', on_stores: 'Shia Namaz, App Store અને Google Play પર',
      col_day: 'દિવસ', col_date: 'તારીખ', col_hijri: 'હિજરી',
      sheet_hijri_note: 'હિજરી તારીખો એપની ચંદ્રદર્શનની ગણતરીને અનુસરે છે અને સ્થાનિક જાહેરાતથી એક દિવસ જુદી હોઈ શકે છે.',
      sheet_hijri_note_city: 'હિજરી તારીખો આ શહેર માટે એપની ચંદ્રદર્શનની ગણતરીને અનુસરે છે અને સ્થાનિક જાહેરાતથી એક દિવસ જુદી હોઈ શકે છે.',
      sheet_occasions_note: 'પ્રસંગોની તારીખો જાફરી મઝહબની પ્રચલિત રિવાયતો મુજબ છે.',
      sheet_approx_maghrib: 'આમાંના કેટલાક દિવસોએ સૂર્ય મગરિબના ખૂણા સુધી પહોંચતો નથી. એ દિવસોએ રાત્રે સૂર્ય ક્ષિતિજથી સૌથી વધુ નીચે હોય તે સમય મગરિબ માટે લેવાય છે.',
      sheet_approx_angle: 'આમાંના કેટલાક દિવસોએ સૂર્ય ખૂણાઓમાંથી એક સુધી પહોંચતો નથી; તે સમય ઉચ્ચ અક્ષાંશ નિયમથી ગણાય છે.',
    },
    // French: no app translation, like German; written for the site (2026-11-22), reviewed by codex 2026-11-24.
    // A no-break space ( ) goes before ":" and ";", as French typesetting has it.
    fr: {
      title: 'Horaires de prière chiites du jour pour votre ville | Shia Namaz',
      description: 'Prière chiite ja‘farite : vos horaires du jour (Fajr, Dhuhr, Asr, Maghrib après le coucher du soleil, Isha et minuit shar‘i). Horaires du mois à imprimer.',
      language: 'Langue', guides: 'Guides',
      nav_times: 'Horaires de prière', get_app_long: 'Télécharger l’app', get_app_short: 'App',
      your_city: 'Votre ville', show_times: 'Voir les horaires',
      heading: 'Vos horaires de prière',
      intro_html: 'Horaires calculés selon le rite ja‘farite par le moteur de l’application Shia Namaz, avec <a href="/articles/why-maghrib-after-sunset">le Maghrib après le coucher du soleil</a>. Votre ville est enregistrée sur cet appareil.',
      type_city: 'Saisissez votre ville', search_placeholder: 'Commencez à saisir le nom d’une ville', city_choices: 'Villes proposées',
      use_location: 'Utiliser ma position', finding_location: 'Recherche de votre position…',
      coords_summary: 'Saisir ou coller des coordonnées',
      coords_help_html: 'Collez deux nombres décimaux, par exemple <strong>48.8566, 2.3522</strong>, ou saisissez-les ci-dessous.',
      paste_coords: 'Coller des coordonnées', paste_placeholder: 'Latitude, longitude', use_these: 'Utiliser',
      latitude: 'Latitude', longitude: 'Longitude', use_entered: 'Utiliser les coordonnées saisies',
      change_city: 'Changer de ville', h24: '24 h', next: 'Prochaine',
      next_in: 'dans {time}',
      print_heading: 'Imprimer les horaires', this_week: 'Cette semaine', seven_days: '7 jours',
      this_month: 'Ce mois-ci', every_day: 'Chaque jour', hijri_month: 'Mois hégirien', calendar: 'Calendrier', preparing: 'Préparation…',
      settings: 'Paramètres de calcul',
      hijri_help: 'La date hégirienne suit le calcul de visibilité du croissant fait par l’application pour votre position et peut différer d’un jour des annonces locales.',
      method: 'Méthode', method_QUM: 'Qom', method_TEHRAN: 'Téhéran', method_CUSTOM: 'Angles personnalisés',
      method_line_QUM: 'Méthode de Qom', method_line_TEHRAN: 'Méthode de Téhéran', method_line_CUSTOM: 'Angles personnalisés',
      zone_time: 'Fuseau {zone}',
      method_help: 'Utilisez la méthode recommandée par votre mosquée.',
      fajr_angle: 'Angle du Fajr', isha_angle: 'Angle de l’Isha', maghrib_angle: 'Angle du Maghrib',
      high_lat: 'Règle des hautes latitudes', hl_AUTO: 'Automatique (recommandé)', hl_MIDDLE_OF_NIGHT: 'Milieu de la nuit',
      hl_SEVENTH_OF_NIGHT: 'Septième de la nuit', hl_TWILIGHT_ANGLE: 'Selon l’angle',
      time_zone: 'Fuseau horaire', zone_help: 'Le fuseau horaire de votre appareil est utilisé par défaut.',
      include_imsak: 'Afficher l’Imsak', imsak_minutes: 'Minutes avant le Fajr',
      adjust_summary: 'Ajuster chaque horaire', adjust_help: 'Ajoutez ou retirez des minutes pour correspondre aux horaires locaux.',
      update: 'Actualiser les horaires', privacy: 'Politique de confidentialité', contact: 'Me contacter',
      p_IMSAK: 'Imsak', p_FAJR: 'Fajr', p_SUNRISE: 'Lever du soleil', p_DHUHR: 'Dhuhr', p_ASR: 'Asr', p_SUNSET: 'Coucher du soleil',
      p_MAGHRIB: 'Maghrib', p_ISHA: 'Isha', p_MIDNIGHT: 'Minuit shar‘i', p_MIDNIGHT_short: 'Minuit',
      // Column heads on printed sheets, where the full words don't fit.
      p_SUNRISE_sheet: 'Lever', p_SUNSET_sheet: 'Coucher',
      ah: 'H',
      no_city: 'Aucune ville trouvée. Essayez une autre orthographe ou saisissez des coordonnées.',
      loading_cities: 'Chargement des villes…',
      no_geolocation: 'La localisation n’est pas disponible ici. Saisissez votre ville ou des coordonnées.',
      geolocation_failed: 'Impossible d’obtenir votre position. Saisissez plutôt votre ville ou des coordonnées.',
      my_location: 'Ma position', coordinates_label: 'Coordonnées {lat}, {lon}',
      enter_both: 'Saisissez la latitude et la longitude.',
      coords_range: 'Saisissez une latitude entre -90 et 90 et une longitude entre -180 et 180.',
      paste_two: 'Collez deux nombres décimaux : latitude, longitude.',
      bad_zone: 'Saisissez un fuseau horaire valide, par exemple Europe/Paris.',
      approx_maghrib: 'À cette période de l’année, le soleil n’atteint pas l’angle du Maghrib. Le Maghrib est fixé au moment où le soleil est au plus bas.',
      approx_angle: 'À cette période de l’année, le soleil n’atteint pas l’un des angles choisis. Le calcul applique la règle des hautes latitudes ci-dessus.',
      err_engine: 'Le moteur de calcul des horaires ne s’est pas chargé. Actualisez la page et réessayez.',
      err_engine_net: 'Le moteur de calcul des horaires ne s’est pas chargé. Vérifiez votre connexion et réessayez.',
      err_angle: '{name} : l’angle doit être compris entre 1 et 30 degrés.',
      err_maghrib_angle: 'L’angle du Maghrib doit être 0 ou compris entre 1 et 30 degrés.',
      err_imsak: 'Le décalage de l’Imsak doit être compris entre 0 et 120 minutes.',
      err_adjust: 'Les ajustements doivent être compris entre -120 et 120 minutes.',
      err_search: 'La recherche de villes est indisponible. Vérifiez votre connexion ou saisissez des coordonnées.',
      sheet_school: 'Ja‘farite', get_app: 'Télécharger l’app', on_stores: 'Shia Namaz sur l’App Store et Google Play',
      col_day: 'Jour', col_date: 'Date', col_hijri: 'Hégire',
      sheet_hijri_note: 'Les dates hégiriennes suivent le calcul de visibilité du croissant fait par l’application et peuvent différer d’un jour des annonces locales.',
      sheet_hijri_note_city: 'Les dates hégiriennes suivent le calcul de visibilité du croissant fait par l’application pour cette ville et peuvent différer d’un jour des annonces locales.',
      sheet_occasions_note: 'Les dates des fêtes et des commémorations se fondent sur les traditions ja‘farites les plus répandues.',
      sheet_approx_maghrib: 'Certains de ces jours, le soleil n’atteint pas l’angle du Maghrib. Le Maghrib est alors fixé au moment où le soleil est au plus bas.',
      sheet_approx_angle: 'Certains de ces jours, le soleil n’atteint pas l’un des angles ; ces horaires suivent la règle des hautes latitudes.',
    },
    // Hindi: no app translation; written for the site (2026-11-22), reviewed by codex 2026-11-24. Prayer
    // names in the Urdu-derived forms Indian Shia use (फ़ज्र, तुलू, ज़ोहर, ग़ुरूब, मग़रिब), as the app's Hindi.
    hi: {
      title: 'आज की शिया नमाज़ का समय | आपके शहर में शिया नमाज़ के समय',
      description: 'आपके यहाँ आज की शिया नमाज़ के समय (जाफ़री): फ़ज्र, ज़ोहर, अस्र, सूर्यास्त के बाद मग़रिब, इशा और आधी रात। मासिक समय-सारणी प्रिंट करें।',
      language: 'भाषा', guides: 'गाइड',
      nav_times: 'नमाज़ के समय', get_app_long: 'ऐप डाउनलोड करें', get_app_short: 'ऐप',
      your_city: 'आपका शहर', show_times: 'समय दिखाएँ',
      heading: 'अपनी नमाज़ के समय देखें',
      intro_html: 'Shia Namaz ऐप के अपने गणना इंजन से जाफ़री नमाज़ के समय, <a href="/articles/why-maghrib-after-sunset">सूर्यास्त के बाद मग़रिब</a> के साथ। आपका शहर इसी डिवाइस पर याद रखा जाएगा।',
      type_city: 'अपना शहर लिखें', search_placeholder: 'शहर का नाम लिखना शुरू करें', city_choices: 'शहर के विकल्प',
      use_location: 'मेरा स्थान इस्तेमाल करें', finding_location: 'आपका स्थान खोजा जा रहा है…',
      coords_summary: 'निर्देशांक लिखें या पेस्ट करें',
      coords_help_html: 'दो दशमलव संख्याएँ पेस्ट करें, जैसे <strong>26.8467, 80.9462</strong>, या नीचे लिखें।',
      paste_coords: 'निर्देशांक पेस्ट करें', paste_placeholder: 'अक्षांश, देशांतर', use_these: 'इन्हें इस्तेमाल करें',
      latitude: 'अक्षांश', longitude: 'देशांतर', use_entered: 'लिखे गए निर्देशांक इस्तेमाल करें',
      change_city: 'शहर बदलें', h24: '24 घंटे', next: 'अगली',
      next_in: '{time} में',
      print_heading: 'समय-सारणी प्रिंट करें', this_week: 'यह हफ़्ता', seven_days: '7 दिन',
      this_month: 'यह महीना', every_day: 'हर दिन', hijri_month: 'हिजरी महीना', calendar: 'कैलेंडर', preparing: 'तैयार हो रहा है…',
      settings: 'गणना की सेटिंग',
      hijri_help: 'हिजरी तारीख़ आपके स्थान के लिए ऐप की चाँद दिखने की गणना पर आधारित है और स्थानीय एलान से एक दिन अलग हो सकती है।',
      method: 'तरीक़ा', method_QUM: 'क़ुम', method_TEHRAN: 'तेहरान', method_CUSTOM: 'कस्टम कोण',
      method_line_QUM: 'क़ुम का तरीक़ा', method_line_TEHRAN: 'तेहरान का तरीक़ा', method_line_CUSTOM: 'कस्टम कोण',
      zone_time: '{zone} का समय',
      method_help: 'वही तरीक़ा इस्तेमाल करें जिसकी सलाह आपकी मस्जिद देती है।',
      fajr_angle: 'फ़ज्र का कोण', isha_angle: 'इशा का कोण', maghrib_angle: 'मग़रिब का कोण',
      high_lat: 'उच्च अक्षांश का नियम', hl_AUTO: 'स्वचालित (सुझाया गया)', hl_MIDDLE_OF_NIGHT: 'रात का मध्य',
      hl_SEVENTH_OF_NIGHT: 'रात का सातवाँ हिस्सा', hl_TWILIGHT_ANGLE: 'कोण के आधार पर',
      time_zone: 'टाइम ज़ोन', zone_help: 'डिफ़ॉल्ट रूप से आपके डिवाइस का टाइम ज़ोन इस्तेमाल होता है।',
      include_imsak: 'इम्साक दिखाएँ', imsak_minutes: 'फ़ज्र से कितने मिनट पहले',
      adjust_summary: 'हर समय अलग से बदलें', adjust_help: 'स्थानीय समय-सारणी से मिलाने के लिए मिनट जोड़ें या घटाएँ।',
      update: 'समय-सारणी अपडेट करें', privacy: 'गोपनीयता नीति', contact: 'मुझसे संपर्क करें',
      p_IMSAK: 'इम्साक', p_FAJR: 'फ़ज्र', p_SUNRISE: 'तुलू', p_DHUHR: 'ज़ोहर', p_ASR: 'अस्र', p_SUNSET: 'ग़ुरूब',
      p_MAGHRIB: 'मग़रिब', p_ISHA: 'इशा', p_MIDNIGHT: 'शरई आधी रात', p_MIDNIGHT_short: 'आधी रात',
      ah: 'हि.',
      no_city: 'कोई शहर नहीं मिला। वर्तनी जाँचें या निर्देशांक लिखें।',
      loading_cities: 'शहर लोड हो रहे हैं…',
      no_geolocation: 'यहाँ स्थान उपलब्ध नहीं है। अपना शहर या निर्देशांक लिखें।',
      geolocation_failed: 'आपका स्थान नहीं मिल सका। इसके बजाय अपना शहर या निर्देशांक लिखें।',
      my_location: 'मेरा स्थान', coordinates_label: 'निर्देशांक {lat}, {lon}',
      enter_both: 'अक्षांश और देशांतर दोनों लिखें।',
      coords_range: '-90 से 90 के बीच अक्षांश और -180 से 180 के बीच देशांतर लिखें।',
      paste_two: 'दो दशमलव संख्याएँ पेस्ट करें: अक्षांश, देशांतर।',
      bad_zone: 'सही टाइम ज़ोन लिखें, जैसे Asia/Kolkata।',
      approx_maghrib: 'साल के इस समय सूरज मग़रिब के कोण तक नहीं पहुँचता। ऐसे में रात में जब सूरज सबसे नीचे होता है, उसी वक़्त को मग़रिब का समय माना जाता है।',
      approx_angle: 'साल के इस समय सूरज चुने गए कोणों में से किसी एक तक नहीं पहुँचता। गणना ऊपर दिए उच्च अक्षांश के नियम से होती है।',
      err_engine: 'नमाज़ के समय की गणना लोड नहीं हुई। पेज रीफ़्रेश करें और फिर कोशिश करें।',
      err_engine_net: 'नमाज़ के समय की गणना लोड नहीं हुई। अपना इंटरनेट कनेक्शन जाँचें और फिर कोशिश करें।',
      err_angle: '{name} का कोण 1 से 30 डिग्री के बीच होना चाहिए।',
      err_maghrib_angle: 'मग़रिब का कोण 0 या 1 से 30 डिग्री के बीच होना चाहिए।',
      err_imsak: 'इम्साक फ़ज्र से 0 से 120 मिनट पहले होना चाहिए।',
      err_adjust: 'समय में बदलाव -120 से 120 मिनट के बीच होना चाहिए।',
      err_search: 'शहर की खोज उपलब्ध नहीं है। अपना कनेक्शन जाँचें या निर्देशांक लिखें।',
      sheet_school: 'जाफ़री', get_app: 'ऐप डाउनलोड करें', on_stores: 'Shia Namaz, App Store और Google Play पर',
      col_day: 'दिन', col_date: 'तारीख़', col_hijri: 'हिजरी',
      sheet_hijri_note: 'हिजरी तारीख़ें ऐप की चाँद दिखने की गणना पर आधारित हैं और स्थानीय एलान से एक दिन अलग हो सकती हैं।',
      sheet_hijri_note_city: 'हिजरी तारीख़ें इस शहर के लिए ऐप की चाँद दिखने की गणना पर आधारित हैं और स्थानीय एलान से एक दिन अलग हो सकती हैं।',
      sheet_occasions_note: 'मौक़े आम जाफ़री रिवायतों के अनुसार हैं।',
      sheet_approx_maghrib: 'इनमें से कुछ दिनों में सूरज मग़रिब के कोण तक नहीं पहुँचता। उन दिनों रात में जब सूरज सबसे नीचे होता है, उसी वक़्त को मग़रिब का समय माना जाता है।',
      sheet_approx_angle: 'इनमें से कुछ दिनों में सूरज किसी एक कोण तक नहीं पहुँचता; वे समय उच्च अक्षांश के नियम से निकाले जाते हैं।',
    },
    // Russian: no app translation; written for the site (2026-11-22), reviewed by codex 2026-11-24.
    ru: {
      title: 'Время намаза для шиитов сегодня в вашем городе | Shia Namaz',
      description: 'Время намаза сегодня в вашем городе (джафаритский мазхаб): фаджр, зухр, аср, магриб после заката, иша и шариатская полночь. Расписание на месяц для печати.',
      language: 'Язык', guides: 'Статьи',
      nav_times: 'Время намаза', get_app_long: 'Скачать приложение', get_app_short: 'Скачать',
      your_city: 'Ваш город', show_times: 'Показать время',
      heading: 'Узнайте время намаза',
      intro_html: 'Время намаза по джафаритскому мазхабу, рассчитанное движком приложения Shia Namaz, с учётом того, что <a href="/articles/why-maghrib-after-sunset">время магриба наступает после заката</a>. Мы запомним ваш город на этом устройстве.',
      type_city: 'Введите город', search_placeholder: 'Начните вводить название города', city_choices: 'Варианты городов',
      use_location: 'Определить моё местоположение', finding_location: 'Определяем ваше местоположение…',
      coords_summary: 'Ввести или вставить координаты',
      coords_help_html: 'Вставьте два десятичных числа, например <strong>55.7558, 37.6173</strong>, или введите их ниже.',
      paste_coords: 'Вставить координаты', paste_placeholder: 'Широта, долгота', use_these: 'Применить',
      latitude: 'Широта', longitude: 'Долгота', use_entered: 'Использовать введённые координаты',
      change_city: 'Сменить город', h24: '24 часа', next: 'Следующий',
      next_in: 'через {time}',
      print_heading: 'Распечатать расписание', this_week: 'Эта неделя', seven_days: '7 дней',
      this_month: 'Этот месяц', every_day: 'Каждый день', hijri_month: 'Месяц по хиджре', calendar: 'Календарь', preparing: 'Подготовка…',
      settings: 'Настройки расчёта',
      hijri_help: 'Дата по хиджре рассчитывается приложением с учётом видимости молодого месяца для вашего местоположения и может отличаться на один день от даты, объявленной в вашем регионе.',
      method: 'Метод', method_QUM: 'Кум', method_TEHRAN: 'Тегеран', method_CUSTOM: 'Свои углы',
      method_line_QUM: 'Метод Кума', method_line_TEHRAN: 'Метод Тегерана', method_line_CUSTOM: 'Свои углы',
      zone_time: 'Часовой пояс {zone}',
      method_help: 'Используйте метод, который рекомендует ваша мечеть.',
      fajr_angle: 'Угол фаджра', isha_angle: 'Угол иша', maghrib_angle: 'Угол магриба',
      high_lat: 'Правило высоких широт', hl_AUTO: 'Автоматически (рекомендуется)', hl_MIDDLE_OF_NIGHT: 'Середина ночи',
      hl_SEVENTH_OF_NIGHT: 'Седьмая часть ночи', hl_TWILIGHT_ANGLE: 'По углу',
      time_zone: 'Часовой пояс', zone_help: 'По умолчанию используется часовой пояс вашего устройства.',
      include_imsak: 'Показывать имсак', imsak_minutes: 'Минут до фаджра',
      adjust_summary: 'Настроить каждое время', adjust_help: 'Добавьте или вычтите минуты, чтобы время совпадало с местным расписанием.',
      update: 'Обновить расписание', privacy: 'Политика конфиденциальности', contact: 'Связаться со мной',
      p_IMSAK: 'Имсак', p_FAJR: 'Фаджр', p_SUNRISE: 'Восход', p_DHUHR: 'Зухр', p_ASR: 'Аср', p_SUNSET: 'Закат',
      p_MAGHRIB: 'Магриб', p_ISHA: 'Иша', p_MIDNIGHT: 'Шариатская полночь', p_MIDNIGHT_short: 'Полночь',
      ah: 'г. х.',
      no_city: 'Город не найден. Попробуйте другое написание или введите координаты.',
      loading_cities: 'Загрузка городов…',
      no_geolocation: 'Здесь определение местоположения недоступно. Введите город или координаты.',
      geolocation_failed: 'Не удалось определить ваше местоположение. Введите город или координаты.',
      my_location: 'Моё местоположение', coordinates_label: 'Координаты {lat}, {lon}',
      enter_both: 'Введите и широту, и долготу.',
      coords_range: 'Введите широту от -90 до 90 и долготу от -180 до 180.',
      paste_two: 'Вставьте два десятичных числа: широту и долготу.',
      bad_zone: 'Введите правильный часовой пояс, например Europe/Moscow.',
      approx_maghrib: 'В это время года Солнце не опускается под горизонт на заданный для магриба угол. За время магриба принимается момент, когда Солнце находится в самой низкой точке своего суточного пути.',
      approx_angle: 'В это время года солнце не достигает одного из выбранных углов. Расчёт использует правило высоких широт, указанное выше.',
      err_engine: 'Не удалось загрузить расчёт времени намаза. Обновите страницу и попробуйте снова.',
      err_engine_net: 'Не удалось загрузить расчёт времени намаза. Проверьте подключение и попробуйте снова.',
      err_angle: '{name}: угол должен быть от 1 до 30 градусов.',
      err_maghrib_angle: 'Угол магриба должен быть 0 или от 1 до 30 градусов.',
      err_imsak: 'Имсак должен быть за 0–120 минут до фаджра.',
      err_adjust: 'Поправки должны быть от -120 до 120 минут.',
      err_search: 'Поиск городов недоступен. Проверьте подключение или введите координаты.',
      sheet_school: 'Джафари', get_app: 'Скачать приложение', on_stores: 'Shia Namaz в App Store и Google Play',
      col_day: 'День', col_date: 'Дата', col_hijri: 'Хиджра',
      sheet_hijri_note: 'Даты по хиджре рассчитываются приложением с учётом видимости молодого месяца и могут отличаться на один день от дат, объявленных в вашем регионе.',
      sheet_hijri_note_city: 'Даты по хиджре рассчитываются приложением с учётом видимости молодого месяца для этого города и могут отличаться на один день от дат, объявленных в регионе.',
      sheet_occasions_note: 'Памятные даты указаны по распространённым джафаритским преданиям.',
      sheet_approx_maghrib: 'В некоторые из этих дней Солнце не опускается под горизонт на заданный для магриба угол. В такие дни за время магриба принимается момент, когда Солнце находится в самой низкой точке своего суточного пути.',
      sheet_approx_angle: 'В некоторые из этих дней солнце не достигает одного из углов; это время рассчитано по правилу высоких широт.',
    },
    // Swahili: written for the site (2026-11-24), reviewed by codex the same day. East African Shia usage:
    // Alfajiri, Adhuhuri, Alasiri, Magharibi, Isha, as the app's Swahili (added the same day).
    sw: {
      title: 'Nyakati za sala za Shia leo katika mji wako | Shia Namaz',
      description: "Nyakati za sala za Shia (Ja'fari) ulipo leo: Alfajiri, Adhuhuri, Alasiri, Magharibi baada ya machweo, Isha na nusu ya usiku. Chapisha ratiba ya mwezi.",
      language: 'Lugha', guides: 'Miongozo',
      nav_times: 'Nyakati za sala', get_app_long: 'Pakua programu', get_app_short: 'Pakua',
      your_city: 'Mji wako', show_times: 'Onyesha nyakati',
      heading: 'Pata nyakati zako za sala',
      intro_html: 'Nyakati za Ja’fari kutoka kwenye injini ya programu ya Shia Namaz yenyewe, <a href="/articles/why-maghrib-after-sunset">Magharibi baada ya machweo</a>. Tutakumbuka mji wako kwenye kifaa hiki.',
      type_city: 'Andika mji wako', search_placeholder: 'Anza kuandika jina la mji', city_choices: 'Chaguo za miji',
      use_location: 'Tumia mahali nilipo', finding_location: 'Inatafuta mahali ulipo…',
      coords_summary: 'Weka au bandika viwianishi',
      coords_help_html: 'Bandika namba mbili za desimali, kama <strong>-6.7924, 39.2083</strong>, au uziandike hapa chini.',
      paste_coords: 'Bandika viwianishi', paste_placeholder: 'Latitudo, longitudo', use_these: 'Tumia hivi',
      latitude: 'Latitudo', longitude: 'Longitudo', use_entered: 'Tumia viwianishi ulivyoweka',
      change_city: 'Badilisha mji', h24: 'Saa 24', next: 'Inayofuata',
      next_in: 'baada ya {time}',
      print_heading: 'Chapisha ratiba', this_week: 'Wiki hii', seven_days: 'Siku 7',
      this_month: 'Mwezi huu', every_day: 'Kila siku', hijri_month: 'Mwezi wa Hijria', calendar: 'Kalenda', preparing: 'Inaandaa…',
      settings: 'Mipangilio ya hesabu',
      hijri_help: 'Tarehe ya Hijria inafuata hesabu ya programu ya kuonekana kwa mwezi mwandamo kwa mahali ulipo, na inaweza kutofautiana na matangazo ya eneo lako kwa siku moja.',
      method: 'Mbinu', method_QUM: 'Qom', method_TEHRAN: 'Tehran', method_CUSTOM: 'Pembe maalum',
      method_line_QUM: 'Mbinu ya Qom', method_line_TEHRAN: 'Mbinu ya Tehran', method_line_CUSTOM: 'Pembe maalum',
      zone_time: 'Saa za {zone}',
      method_help: 'Tumia mbinu ambayo msikiti wako unapendekeza.',
      fajr_angle: 'Pembe ya Alfajiri', isha_angle: 'Pembe ya Isha', maghrib_angle: 'Pembe ya Magharibi',
      high_lat: 'Kanuni ya latitudo za juu', hl_AUTO: 'Kiotomatiki (inapendekezwa)', hl_MIDDLE_OF_NIGHT: 'Katikati ya usiku',
      hl_SEVENTH_OF_NIGHT: 'Sehemu ya saba ya usiku', hl_TWILIGHT_ANGLE: 'Kwa pembe',
      time_zone: 'Saa za eneo', zone_help: 'Kwa chaguo-msingi, saa za eneo za kifaa chako hutumika.',
      include_imsak: 'Onyesha Imsak', imsak_minutes: 'Dakika kabla ya Alfajiri',
      adjust_summary: 'Rekebisha kila wakati', adjust_help: 'Ongeza au punguza dakika ili nyakati zilingane na ratiba ya eneo lako.',
      update: 'Sasisha ratiba', privacy: 'Sera ya faragha', contact: 'Wasiliana nami',
      p_IMSAK: 'Imsak', p_FAJR: 'Alfajiri', p_SUNRISE: 'Macheo', p_DHUHR: 'Adhuhuri', p_ASR: 'Alasiri', p_SUNSET: 'Machweo',
      p_MAGHRIB: 'Magharibi', p_ISHA: 'Isha', p_MIDNIGHT: 'Nusu ya usiku ya Kisharia', p_MIDNIGHT_short: 'Nusu ya usiku',
      ah: 'H',
      no_city: 'Hakuna mji uliopatikana. Jaribu tahajia nyingine au weka viwianishi.',
      loading_cities: 'Inapakia miji…',
      no_geolocation: 'Huduma ya kutambua mahali ulipo haipatikani hapa. Andika mji au weka viwianishi.',
      geolocation_failed: 'Hatukuweza kupata mahali ulipo. Andika mji au viwianishi.',
      my_location: 'Mahali nilipo', coordinates_label: 'Viwianishi {lat}, {lon}',
      enter_both: 'Weka latitudo na longitudo zote mbili.',
      coords_range: 'Weka latitudo kati ya -90 na 90 na longitudo kati ya -180 na 180.',
      paste_two: 'Bandika namba mbili za desimali: latitudo na longitudo.',
      bad_zone: 'Weka saa za eneo sahihi, kama Africa/Dar_es_Salaam.',
      approx_maghrib: 'Wakati huu wa mwaka jua halishuki hadi pembe ya Magharibi. Kwa hiyo, wakati wa sala ya Magharibi huwekwa pale jua linapokuwa chini kabisa ya upeo wa macho.',
      approx_angle: 'Wakati huu wa mwaka jua halifikii moja ya pembe ulizochagua. Hesabu inatumia kanuni ya latitudo za juu iliyo hapo juu.',
      err_engine: 'Hesabu ya nyakati za sala haikuweza kupakiwa. Onyesha upya ukurasa na ujaribu tena.',
      err_engine_net: 'Hesabu ya nyakati za sala haikuweza kupakiwa. Angalia muunganisho wako na ujaribu tena.',
      err_angle: '{name}: pembe lazima iwe kati ya nyuzi 1 na 30.',
      err_maghrib_angle: 'Pembe ya Magharibi lazima iwe 0 au kati ya nyuzi 1 na 30.',
      err_imsak: 'Imsak lazima iwe dakika 0 hadi 120 kabla ya Alfajiri.',
      err_adjust: 'Marekebisho lazima yawe kati ya dakika -120 na 120.',
      err_search: 'Utafutaji wa miji haupatikani. Angalia muunganisho wako au weka viwianishi.',
      sheet_school: "Ja'fari", get_app: 'Pakua programu', on_stores: 'Shia Namaz kwenye App Store na Google Play',
      col_day: 'Siku', col_date: 'Tarehe', col_hijri: 'Hijria',
      sheet_hijri_note: 'Tarehe za Hijria zinafuata hesabu ya programu ya kuonekana kwa mwezi mwandamo, na zinaweza kutofautiana na matangazo ya eneo lako kwa siku moja.',
      sheet_hijri_note_city: 'Tarehe za Hijria zinafuata hesabu ya programu ya kuonekana kwa mwezi mwandamo kwa mji huu, na zinaweza kutofautiana na matangazo ya eneo lako kwa siku moja.',
      sheet_occasions_note: "Matukio yanafuata riwaya zinazotumika sana katika madhehebu ya Ja'fari.",
      sheet_approx_maghrib: 'Katika baadhi ya siku hizi jua halishuki hadi pembe ya Magharibi. Siku hizo, wakati wa sala ya Magharibi huwekwa pale jua linapokuwa chini kabisa ya upeo wa macho.',
      sheet_approx_angle: 'Katika baadhi ya siku hizi jua halifikii moja ya pembe; nyakati hizo zimehesabiwa kwa kanuni ya latitudo za juu.',
    },
    // Swedish (2026-12-07): all site text, written for the site and reviewed by codex; occasion titles in
    // site-only data/strings/sv.json. Sweden searches "bönetider <stad> shia" and "shia bönetider <stad>"
    // (namaz/reports/long-tail-2026-12-07-de-se-gb.md). 24-hour clock, as Swedish timetables are.
    sv: {
      title: "Shia-bönetider idag i din stad | Shia Namaz",
      description: "Dagens shiitiska bönetider (Ja'fari) i din stad: Fajr, Dhuhr, Asr, Maghrib efter solnedgången, Isha och shari'i-midnatt. Skriv ut ett vecko- eller månadsschema gratis.",
      city_title: "Shia-bönetider idag i {name} | Shiitiska bönetider",
      city_description: "Dagens shiitiska bönetider (Ja'fari) och tider för böneutrop i {name}, {country}: Fajr, Dhuhr, Asr, Maghrib efter solnedgången, Isha och shari'i-midnatt. Skriv ut ett månadsschema.",
      city_kicker: "Shia-bönetider idag i",
      city_maghrib_html: "I {name} infaller Maghrib {min} till {max} minuter efter solnedgången, beroende på årstid. <a href=\"/articles/why-maghrib-after-sunset\">Varför Maghrib infaller efter solnedgången</a>",
      city_match: 'Om din moskés tider skiljer sig kan du justera tiderna under Beräkningsinställningar.',
      cities_heading: 'Bönetider per stad', nearest_cities: 'Städer i närheten',
      language: 'Språk', guides: 'Guider',
      nav_times: 'Bönetider', get_app_long: 'Hämta appen', get_app_short: 'Appen',
      your_city: 'Din stad', show_times: 'Visa tider',
      heading: 'Dina bönetider',
      intro_html: "Ja’fari-tider från Shia Namaz-appens egen beräkningsmotor, med <a href=\"/articles/why-maghrib-after-sunset\">Maghrib efter solnedgången</a>. Din stad sparas på den här enheten.",
      type_city: "Skriv in stadens namn", search_placeholder: 'Börja skriva ett stadsnamn', city_choices: 'Stadsförslag',
      use_location: 'Använd min plats', finding_location: 'Hämtar din plats…',
      coords_summary: 'Ange eller klistra in koordinater',
      coords_help_html: 'Klistra in två decimaltal, till exempel <strong>59.3293, 18.0686</strong>, eller skriv dem nedan.',
      paste_coords: 'Klistra in koordinater', paste_placeholder: 'Latitud, longitud', use_these: "Använd koordinaterna",
      latitude: 'Latitud', longitude: 'Longitud', use_entered: 'Använd angivna koordinater',
      change_city: 'Byt stad', h24: "24-timmars", next: 'Nästa',
      next_in: 'om {time}',
      print_heading: 'Skriv ut ett schema', this_week: "Denna vecka", seven_days: '7 dagar',
      this_month: "Denna månad", every_day: 'Varje dag', hijri_month: 'Hijri-månad', calendar: 'Kalender', preparing: 'Förbereder…',
      settings: 'Beräkningsinställningar',
      hijri_help: "Appen beräknar hijri-datumet utifrån när den första månskäran kan ses där du är. Datumet kan skilja sig med en dag från det som meddelas lokalt.",
      method: 'Metod', method_QUM: 'Qom', method_TEHRAN: 'Teheran', method_CUSTOM: 'Egna vinklar',
      method_line_QUM: 'Qom-metoden', method_line_TEHRAN: 'Teheran-metoden', method_line_CUSTOM: 'Egna vinklar',
      zone_time: 'Tidszon {zone}',
      method_help: 'Använd den metod som din moské rekommenderar.',
      fajr_angle: 'Fajr-vinkel', isha_angle: 'Isha-vinkel', maghrib_angle: 'Maghrib-vinkel',
      high_lat: 'Regel för höga breddgrader', hl_AUTO: 'Automatisk (rekommenderas)', hl_MIDDLE_OF_NIGHT: 'Mitten av natten',
      hl_SEVENTH_OF_NIGHT: 'En sjundedel av natten', hl_TWILIGHT_ANGLE: "Vinkelbaserad",
      time_zone: 'Tidszon', zone_help: 'Som standard används enhetens tidszon.',
      include_imsak: 'Visa Imsak', imsak_minutes: 'Minuter före Fajr',
      adjust_summary: 'Justera enskilda tider', adjust_help: 'Lägg till eller dra ifrån minuter så att tiderna stämmer med ett lokalt schema.',
      update: 'Uppdatera schemat', privacy: 'Integritetspolicy', contact: 'Kontakt',
      p_IMSAK: 'Imsak', p_FAJR: 'Fajr', p_SUNRISE: 'Soluppgång', p_DHUHR: 'Dhuhr', p_ASR: 'Asr', p_SUNSET: 'Solnedgång',
      p_MAGHRIB: 'Maghrib', p_ISHA: 'Isha', p_MIDNIGHT: "Shari'i-midnatt", p_MIDNIGHT_short: 'Midnatt',
      ah: 'e.H.',
      no_city: 'Ingen stad hittades. Prova en annan stavning eller ange koordinater.',
      loading_cities: 'Laddar städer…',
      no_geolocation: "Platstjänster är inte tillgängliga här. Skriv in stadens namn eller ange koordinater.",
      geolocation_failed: "Det gick inte att hämta din plats. Skriv in stadens namn eller ange koordinater i stället.",
      my_location: 'Min plats', coordinates_label: 'Koordinater {lat}, {lon}',
      enter_both: 'Ange både latitud och longitud.',
      coords_range: 'Ange en latitud från -90 till 90 och en longitud från -180 till 180.',
      paste_two: "Klistra in latitud och longitud som två decimaltal, till exempel 59.3293, 18.0686.",
      bad_zone: 'Ange en giltig tidszon, till exempel Europe/Stockholm.',
      approx_maghrib: "Vid den här tiden på året når solen inte Maghrib-vinkeln. Som tid för Maghrib används då det klockslag då solen står som lägst.",
      approx_angle: 'Vid den här tiden på året når solen inte en av de valda vinklarna. Beräkningen använder regeln för höga breddgrader ovan.',
      err_engine: "Det gick inte att ladda beräkningsmotorn för bönetider. Ladda om sidan och försök igen.",
      err_engine_net: "Det gick inte att ladda beräkningsmotorn för bönetider. Kontrollera din internetanslutning och försök igen.",
      err_angle: '{name}-vinkeln måste vara mellan 1 och 30 grader.',
      err_maghrib_angle: 'Maghrib-vinkeln måste vara 0 eller mellan 1 och 30 grader.',
      err_imsak: 'Imsak måste vara 0 till 120 minuter före Fajr.',
      err_adjust: 'Justeringar måste vara mellan -120 och 120 minuter.',
      err_search: 'Stadssökningen är inte tillgänglig. Kontrollera anslutningen eller ange koordinater.',
      sheet_school: "Ja'fari", get_app: 'Hämta appen', on_stores: 'Shia Namaz på App Store och Google Play',
      col_day: 'Dag', col_date: 'Datum', col_hijri: 'Hijri',
      sheet_hijri_note: "Appen beräknar hijri-datumen utifrån när den första månskäran kan ses. Datumen kan avvika med en dag från dem som meddelas lokalt.",
      sheet_hijri_note_city: "Appen beräknar hijri-datumen utifrån när den första månskäran kan ses i den här staden. Datumen kan avvika med en dag från dem som meddelas lokalt.",
      sheet_occasions_note: "Datumen för högtids- och minnesdagarna bygger på vedertagna överleveringar inom den ja’faritiska traditionen.",
      sheet_approx_maghrib: "Vissa av dessa dagar når solen inte Maghrib-vinkeln. För de dagarna anges Maghrib till det klockslag då solen står som lägst.",
      sheet_approx_angle: 'Vissa av dessa dagar når solen inte en av vinklarna; de tiderna följer regeln för höga breddgrader.',
    },
  };

  // Hijri months: English as the engine has them; the others but German, French, Hindi, Russian, Swahili and Swedish from the app.
  const HIJRI = {
    en: ['Muharram', 'Safar', 'Rabiʻ al-Awwal', 'Rabiʻ al-Thani', 'Jumada al-Ula', 'Jumada al-Akhira', 'Rajab', 'Shaʻban', 'Ramadan', 'Shawwal', 'Dhu al-Qaʻda', 'Dhu al-Hijja'],
    az: ['Məhərrəm', 'Səfər', 'Rəbiüləvvəl', 'Rəbiülaxır', 'Cəmadiyələvvəl', 'Cəmadiyəlaxır', 'Rəcəb', 'Şaban', 'Ramazan', 'Şəvval', 'Zilqədə', 'Zilhiccə'],
    tr: ['Muharrem', 'Safer', 'Rebiülevvel', 'Rebiülahir', 'Cemaziyelevvel', 'Cemaziyelahir', 'Recep', 'Şaban', 'Ramazan', 'Şevval', 'Zilkade', 'Zilhicce'],
    de: ['Muharram', 'Safar', 'Rabi al-Awwal', 'Rabi al-Thani', 'Dschumada al-Ula', 'Dschumada al-Akhira', 'Radschab', 'Schaban', 'Ramadan', 'Schawwal', 'Dhul-Qada', 'Dhul-Hiddscha'],
    ar: ['محرّم', 'صفر', 'ربيع الأول', 'ربيع الثاني', 'جمادى الأولى', 'جمادى الآخرة', 'رجب', 'شعبان', 'رمضان', 'شوّال', 'ذو القعدة', 'ذو الحجة'],
    fa: ['محرم', 'صفر', 'ربیع\u200cالاول', 'ربیع\u200cالثانی', 'جمادی\u200cالاول', 'جمادی\u200cالثانی', 'رجب', 'شعبان', 'رمضان', 'شوال', 'ذی\u200cالقعده', 'ذی\u200cالحجه'],
    ur: ['محرم', 'صفر', 'ربیع الاول', 'ربیع الثانی', 'جمادی الاول', 'جمادی الثانی', 'رجب', 'شعبان', 'رمضان', 'شوال', 'ذی القعدہ', 'ذی الحجہ'],
    gu: ['મોહર્રમ', 'સફર', 'રબીઉલ અવ્વલ', 'રબીઉલ આખર', 'જમાદિલ અવ્વલ', 'જમાદિલ આખર', 'રજબ', 'શાબાન', 'રમઝાન', 'શવ્વાલ', 'ઝિલ્કાદ', 'ઝિલ્હજ'],
    fr: ['Mouharram', 'Safar', 'Rabi‘ al-awwal', 'Rabi‘ ath-thani', 'Joumada al-oula', 'Joumada ath-thania', 'Rajab', 'Cha‘bane', 'Ramadan', 'Chawwal', 'Dhou al-qi‘da', 'Dhou al-hijja'],
    hi: ['मुहर्रम', 'सफ़र', 'रबीउल अव्वल', 'रबीउस्सानी', 'जमादिल अव्वल', 'जमादिस्सानी', 'रजब', 'शाबान', 'रमज़ान', 'शव्वाल', 'ज़िल-क़ादा', 'ज़िल-हिज्जा'],
    ru: ['Мухаррам', 'Сафар', 'Раби аль-авваль', 'Раби ас-сани', 'Джумада аль-уля', 'Джумада ас-сания', 'Раджаб', 'Шаабан', 'Рамадан', 'Шавваль', 'Зуль-када', 'Зуль-хиджа'],
    sv: ['Muharram', 'Safar', 'Rabi al-awwal', 'Rabi al-thani', 'Jumada al-ula', 'Jumada al-akhira', 'Rajab', 'Shaban', 'Ramadan', 'Shawwal', 'Dhul-qada', 'Dhul-hijja'],
    sw: ['Muharram', 'Safar', 'Rabiul Awwal', 'Rabiul Akhir', 'Jamadul Awwal', 'Jamadul Akhir', 'Rajab', 'Shaaban', 'Ramadhani', 'Shawwal', 'Dhul Qaada', 'Dhul Hijja'],
  };

  // Dates. Browsers format German and Turkish dates themselves, but many ship without
  // Azerbaijani data (Chromium prints "2026 M11 3, Tue"), so Azerbaijani is spelled out here.
  // dateFormat(options) stands in for new Intl.DateTimeFormat(locale, options), with the
  // option sets the site uses; times are always given in UTC.
  const AZ = {
    months: ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avqust', 'sentyabr', 'oktyabr', 'noyabr', 'dekabr'],
    monthsShort: ['yan', 'fev', 'mar', 'apr', 'may', 'iyn', 'iyl', 'avq', 'sen', 'okt', 'noy', 'dek'],
    weekdays: ['bazar', 'bazar ertəsi', 'çərşənbə axşamı', 'çərşənbə', 'cümə axşamı', 'cümə', 'şənbə'],
    weekdaysShort: ['B.', 'B.E.', 'Ç.A.', 'Ç.', 'C.A.', 'C.', 'Ş.'],
  };
  const cap = s => s.charAt(0).toLocaleUpperCase('az') + s.slice(1);
  function azFormat(o) {
    const parts = d => ({ day: d.getUTCDate(), month: d.getUTCMonth(), year: d.getUTCFullYear(), weekday: d.getUTCDay() });
    const monthName = m => (o.month === 'short' ? AZ.monthsShort : AZ.months)[m];
    const one = d => {
      const p = parts(d);
      if (o.weekday && !o.day) return o.weekday === 'short' ? AZ.weekdaysShort[p.weekday] : cap(AZ.weekdays[p.weekday]);
      if (!o.day) return cap(`${AZ.months[p.month]}${o.year ? ' ' + p.year : ''}`);
      const date = `${p.day} ${monthName(p.month)}${o.year ? ' ' + p.year : ''}`;
      return o.weekday ? `${date}, ${AZ.weekdays[p.weekday]}` : date;
    };
    const range = (a, b) => {
      const p = parts(a), q = parts(b);
      if (!o.day) return p.year === q.year ? `${cap(AZ.months[p.month])} – ${AZ.months[q.month]} ${q.year}` : `${one(a)} – ${one(b)}`;
      if (p.month === q.month && p.year === q.year) return `${p.day}–${q.day} ${monthName(q.month)}${o.year ? ' ' + q.year : ''}`;
      return `${p.day} ${monthName(p.month)} – ${q.day} ${monthName(q.month)}${o.year ? ' ' + q.year : ''}`;
    };
    return { format: one, formatRange: range };
  }
  const dateFormat = options => lang === 'az' ? azFormat(options) : new Intl.DateTimeFormat(LOCALES[lang], { ...options, timeZone: 'UTC' });

  const STORE_KEY = 'namaz-site-lang';
  function pick() {
    const fixed = document.documentElement.dataset.pageLang;
    if (fixed && LANGS[fixed]) return fixed;
    try { const q = new URLSearchParams(location.search).get('lang'); if (q && LANGS[q]) { try { localStorage.setItem(STORE_KEY, q); } catch {} return q; } } catch {}
    try { const s = localStorage.getItem(STORE_KEY); if (s && LANGS[s]) return s; } catch {}
    for (const tag of navigator.languages || [navigator.language || 'en']) {
      const base = String(tag).toLowerCase().split('-')[0];
      if (REVIEWED.has(base)) return base;
    }
    return 'en';
  }
  let lang = pick();

  function t(key, vars) {
    let s = T[lang][key] ?? T.en[key] ?? key;
    if (vars) for (const [k, v] of Object.entries(vars)) s = s.split(`{${k}}`).join(v);
    return s;
  }
  // Every translation of a value, for labels the page stored in another language.
  const allOf = key => Object.keys(T).map(l => T[l][key]).filter(Boolean);

  function apply(root = document) {
    document.documentElement.lang = lang;
    document.documentElement.dir = RTL.has(lang) ? 'rtl' : 'ltr';
    // Titles and descriptions are written into each page's HTML (a city page has its own).
    for (const el of root.querySelectorAll('[data-i18n]')) el.textContent = t(el.dataset.i18n);
    for (const el of root.querySelectorAll('[data-i18n-html]')) el.innerHTML = t(el.dataset.i18nHtml);
    for (const el of root.querySelectorAll('[data-i18n-placeholder]')) el.placeholder = t(el.dataset.i18nPlaceholder);
    for (const el of root.querySelectorAll('[data-i18n-aria]')) el.setAttribute('aria-label', t(el.dataset.i18nAria));
    const summary = document.querySelector('#lang-switch summary');
    if (summary) {
      summary.setAttribute('aria-label', `${t('language')}: ${LANGS[lang]}`);
      summary.title = t('language');
      summary.querySelector('.lang-code').textContent = lang.toUpperCase();
    }
    for (const link of document.querySelectorAll('#lang-switch a[data-lang]')) {
      if (link.dataset.lang === lang) link.setAttribute('aria-current', 'true'); else link.removeAttribute('aria-current');
    }
  }

  // Another language is another page: this page's own version in that language when there is
  // one (its hreflang links), otherwise that language's home page. The choice is remembered,
  // so the English home page doesn't send the visitor straight back. A page showing a city
  // without its own version passes the city on (NamazI18n.carry, set by app.js).
  const alternates = () => Object.fromEntries([...document.querySelectorAll('link[rel="alternate"][hreflang]')]
    .map(link => [link.getAttribute('hreflang'), new URL(link.getAttribute('href'), location.href).pathname]));
  const homeOf = code => (code === 'en' ? '/' : `/${code}/`);
  function hrefFor(code) { return alternates()[code] || homeOf(code); }
  function set(next) {
    if (!LANGS[next] || next === lang) return;
    try { localStorage.setItem(STORE_KEY, next); } catch {}
    const own = !!alternates()[next];
    const href = new URL(hrefFor(next), location.href).toString();
    location.assign(api.carry ? api.carry(href, own) : href);
  }

  // The switcher: the translate mark and the language's code in the header, opening a short
  // menu of the languages, each named in its own words. It is a <details> (header.js closes it
  // on a click elsewhere or Escape); each item links to that language's page (set, above).
  // The mark is Material Icons' "translate" (Apache License 2.0).
  const TRANSLATE = '<svg class="lang-mark" width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.87 15.07l-2.54-2.51.03-.03c1.74-1.94 2.98-4.17 3.71-6.53H17V4h-7V2H8v2H1v1.99h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z"/></svg>';
  const CHEVRON = '<svg class="menu-chevron" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  const CHECK = '<svg class="menu-check" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  function mountSwitcher() {
    const slot = document.querySelector('#lang-switch');
    if (!slot) return;
    const items = Object.entries(LANGS).map(([code, name]) =>
      `<li><a href="${hrefFor(code)}" lang="${code}" hreflang="${code}" data-lang="${code}"><span>${name}</span>${CHECK}</a></li>`).join('');
    slot.innerHTML = `<summary class="lang-button">${TRANSLATE}<span class="lang-code"></span>${CHEVRON}</summary><ul class="menu-list">${items}</ul>`;
    slot.addEventListener('click', event => {
      const link = event.target instanceof Element ? event.target.closest('a[data-lang]') : null;
      if (!(link instanceof HTMLAnchorElement)) return;
      event.preventDefault();
      slot.removeAttribute('open');
      if (link.dataset.lang !== lang) set(link.dataset.lang);
    });
  }

  /** @type {NamazI18nApi} */
  const api = {
    get lang() { return lang; },
    get locale() { return LOCALES[lang]; },
    get dir() { return RTL.has(lang) ? 'rtl' : 'ltr'; },
    rtl: [...RTL],
    langs: LANGS, t, allOf, set, apply, dateFormat,
    hijriMonth: month => (HIJRI[lang] || HIJRI.en)[month - 1],
    strings: T, carry: null,
  };
  window.NamazI18n = api;
  mountSwitcher();
  apply();
})();
