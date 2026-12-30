/* Zusaetzliche Texte: Schluessel | de | en | ru | ar */
(() => { const T = `
dash|Übersicht|Overview|Обзор|نظرة عامة
plan|Dienstplanung|Shift planning|Планирование смен|تخطيط الورديات
staff|Mitarbeiter|Staff|Сотрудники|الموظفون
hours|Stundenübersicht|Hours|Учёт часов|ساعات العمل
stats|Statistiken|Statistics|Статистика|الإحصاءات
admins|Admin-Verwaltung|Admin management|Администраторы|إدارة المشرفين
log|Aktivitätsprotokoll|Activity log|Журнал действий|سجل النشاط
menu|Menü|Menu|Меню|القائمة
super|Super Admin|Super Admin|Супер-админ|مشرف عام
admin|Administrator|Administrator|Администратор|مشرف
viewer|Betrachter|Viewer|Наблюдатель|مشاهد
login|Anmelden|Sign in|Войти|تسجيل الدخول
login_h|Anmeldung|Sign in|Вход|تسجيل الدخول
user|Benutzername|Username|Логин|اسم المستخدم
pw|Passwort|Password|Пароль|كلمة المرور
pw_old|Aktuelles Passwort|Current password|Текущий пароль|كلمة المرور الحالية
pw_new|Neues Passwort|New password|Новый пароль|كلمة المرور الجديدة
pw_rep|Passwort wiederholen|Repeat password|Повторите пароль|أعد كلمة المرور
pw_start|Startpasswort|Initial password|Начальный пароль|كلمة المرور الأولية
pw_hint|Mindestens 8 Zeichen mit Buchstaben und Ziffern.|At least 8 characters with letters and digits.|Минимум 8 знаков, буквы и цифры.|8 أحرف على الأقل مع حروف وأرقام.
pw_change|Passwort ändern|Change password|Сменить пароль|تغيير كلمة المرور
pw_must|Bitte legen Sie ein eigenes Passwort fest, bevor Sie weiterarbeiten.|Set your own password before you continue.|Задайте свой пароль, чтобы продолжить.|عيّن كلمة مرور خاصة بك للمتابعة.
pw_done|Passwort geändert|Password changed|Пароль изменён|تم تغيير كلمة المرور
pw_diff|Die Passwörter stimmen nicht überein|The passwords do not match|Пароли не совпадают|كلمتا المرور غير متطابقتين
logout|Abmelden|Sign out|Выйти|تسجيل الخروج
setup_h|Super Admin einrichten|Set up the Super Admin|Создание супер-админа|إعداد المشرف العام
setup_s|Dieser Schritt ist nur einmal möglich. Legen Sie das Passwort für das erste Konto fest.|This step works only once. Set the password for the first account.|Этот шаг доступен один раз. Задайте пароль первого аккаунта.|هذه الخطوة متاحة مرة واحدة. عيّن كلمة مرور الحساب الأول.
setup_b|Konto anlegen|Create account|Создать аккаунт|إنشاء الحساب
setup_no|Zum Einrichten bitte den vollständigen Einrichtungslink öffnen.|Open the full setup link to set up the first account.|Для настройки откройте полную ссылку настройки.|افتح رابط الإعداد الكامل للإعداد.
lead_staff|Aktive Mitarbeiter|Active staff|Активные сотрудники|الموظفون النشطون
lead_admins|Administratoren|Administrators|Администраторы|المشرفون
lead_today|Schichten heute|Shifts today|Смены сегодня|ورديات اليوم
lead_month|Stunden im {0}|Hours in {0}|Часы, {0}|ساعات {0}
done_of|davon geleistet: {0}|already worked: {0}|уже отработано: {0}|المنجز منها: {0}
dn_of|Tag {0}, Nacht {1}|Day {0}, Night {1}|День {0}, ночь {1}|نهار {0}، ليل {1}
open_n|{0} geleistete Schichten sind noch nicht bestätigt|{0} worked shifts are not confirmed yet|Не подтверждено отработанных смен: {0}|ورديات منجزة غير مؤكدة: {0}
review|Prüfen|Review|Проверить|مراجعة
today_l|Dienst heute|On duty today|Сегодня на смене|المناوبون اليوم
last_act|Letzte Admin-Aktionen|Latest admin actions|Последние действия админов|آخر إجراءات المشرفين
top|Meiste Stunden im {0}|Most hours in {0}|Больше всего часов, {0}|الأكثر ساعات، {0}
objs|Objekte|Posts|Объекты|المواقع
objs_m|Objekte im {0}|Posts in {0}|Объекты, {0}|المواقع، {0}
all|Alle|All|Все|الكل
find_o|Objekt oder Mitarbeiter suchen|Find a post or person|Найти объект или работника|ابحث عن موقع أو موظف
legend_o|Auf einen freien Platz tippen und einen Mitarbeiter wählen.|Tap an open slot and choose a person.|Нажмите на место и выберите работника.|اضغط على مكان شاغر واختر موظفًا.
v_view|Ansicht|View|Вид|العرض
g_want|Eingeplant, noch ohne Objekt|Scheduled, no post yet|Стоит в смене, без объекта|مجدول، بلا موقع
g_free|Verfügbar|Available|Доступны|متاح
g_off|Hat frei|Day off|Выходной|في إجازة
g_busy|Schon eingeteilt|Already assigned|Уже поставлены|تم تعيينهم
clear_s|Platz leeren|Clear slot|Освободить место|إفراغ المكان
week_N|Für alle Nächte dieser Woche|For every night this week|На все ночи этой недели|لكل ليالي هذا الأسبوع
week_D|Für Freitag bis Sonntag|For Friday to Sunday|С пятницы по воскресенье|من الجمعة إلى الأحد
put_n|{0}: {1} Schichten eingeteilt, {2} nicht möglich|{0}: {1} shifts assigned, {2} not possible|{0}: поставлено смен {1}, не вышло {2}|{0}: تم تعيين {1} وردية، تعذّر {2}
show_all|Alle anzeigen|Show all|Показать все|عرض الكل
none_today|Heute sind keine Schichten eingeteilt.|No shifts are assigned today.|На сегодня смен нет.|لا توجد ورديات اليوم.
none_data|Keine Schichten in diesem Zeitraum.|No shifts in this period.|За этот период смен нет.|لا توجد ورديات في هذه الفترة.
none_log|Keine Einträge gefunden.|No entries found.|Записей нет.|لا توجد سجلات.
active|Aktiv|Active|Активен|نشط
inactive|Nicht im Plan|Not in the plan|Не в графике|خارج الجدول
status|Status|Status|Статус|الحالة
shifts|Schichten|Shifts|Смены|الورديات
hD|Tagstunden|Day hours|Дневные часы|ساعات النهار
hN|Nachtstunden|Night hours|Ночные часы|ساعات الليل
hT|Gesamtstunden|Total hours|Всего часов|إجمالي الساعات
hC|Davon bestätigt|Confirmed|Подтверждено|المؤكدة
sum|Summe|Total|Итого|المجموع
s_geplant|Geplant|Planned|Запланирована|مخططة
s_offen|Geleistet, offen|Worked, open|Отработана, не подтв.|منجزة، غير مؤكدة
s_bestaetigt|Bestätigt|Confirmed|Подтверждена|مؤكدة
date|Datum|Date|Дата|التاريخ
from|Von|From|С|من
to|Bis|To|По|إلى
begin|Beginn|Start|Начало|البداية
end|Ende|End|Конец|النهاية
dur|Dauer|Duration|Длительность|المدة
type|Schichtart|Shift type|Тип смены|نوع الوردية
month|Monat|Month|Месяц|الشهر
year|Jahr|Year|Год|السنة
p_day|Heute|Today|Сегодня|اليوم
p_week|Woche|Week|Неделя|الأسبوع
p_month|Monat|Month|Месяц|الشهر
p_last|Vormonat|Last month|Прошлый месяц|الشهر الماضي
p_year|Jahr|Year|Год|السنة
p_all|Gesamt|All time|Всё время|كل الفترة
b_all|Alle zugeteilten|All assigned|Все назначенные|كل المعيّنة
b_done|Nur geleistete|Worked only|Только отработанные|المنجزة فقط
b_conf|Nur bestätigte|Confirmed only|Только подтверждённые|المؤكدة فقط
basis|Grundlage|Basis|Что считать|الأساس
by_staff|Nach Mitarbeiter|By person|По сотрудникам|حسب الموظف
by_obj|Nach Objekt|By post|По объектам|حسب الموقع
by_month|Nach Monat|By month|По месяцам|حسب الشهر
hours_n|Es zählen nur Schichten mit Objekt. Eine Nachtschicht zählt zu dem Tag, an dem sie beginnt.|Only shifts with a post count. A night shift counts for the day it starts.|Считаются только смены с объектом. Ночная смена относится ко дню начала.|تُحسب فقط الورديات ذات الموقع. تُحسب الوردية الليلية في يوم بدايتها.
conf_all|{0} Schichten bestätigen|Confirm {0} shifts|Подтвердить смены: {0}|تأكيد {0} وردية
conf_q|{0} beendete Schichten bestätigen?|Confirm {0} finished shifts?|Подтвердить завершённые смены: {0}?|تأكيد {0} وردية منتهية؟
conf_t|Bestätigte Stunden sind gesperrt. Nur ein Super Admin kann sie danach noch ändern.|Confirmed hours are locked. After that only a Super Admin can change them.|Подтверждённые часы блокируются. Потом изменить их может только супер-админ.|تُقفل الساعات المؤكدة ولا يغيّرها بعد ذلك إلا المشرف العام.
conf|Bestätigen|Confirm|Подтвердить|تأكيد
conf_done|Bestätigt: {0}|Confirmed: {0}|Подтверждено: {0}|تم التأكيد: {0}
unconf|Bestätigung aufheben|Remove confirmation|Снять подтверждение|إلغاء التأكيد
edit|Bearbeiten|Edit|Изменить|تعديل
edit_time|Arbeitszeit ändern|Change working time|Изменить время|تغيير وقت العمل
reason|Grund|Reason|Причина|السبب
pdf|PDF|PDF|PDF|PDF
hist|Schichthistorie|Shift history|История смен|سجل الورديات
changes|Änderungsverlauf|Change history|История изменений|سجل التغييرات
worked_at|Eingesetzt an|Worked at|Работал на объектах|عمل في
since|Im System seit {0}|In the system since {0}|В системе с {0}|في النظام منذ {0}
contact|Daten bearbeiten|Edit details|Изменить данные|تعديل البيانات
cal|Kalender|Calendar|Календарь|التقويم
whole|Gesamter Zeitraum|All time|Всё время|كل الفترة
back_l|Alle Mitarbeiter|All staff|Все сотрудники|كل الموظفين
cmp|Mitarbeiter im Vergleich|Staff comparison|Сравнение сотрудников|مقارنة الموظفين
mon_h|Stunden pro Monat|Hours per month|Часы по месяцам|الساعات شهريًا
obj_h|Stunden pro Objekt|Hours per post|Часы по объектам|الساعات لكل موقع
avg|Durchschnitt pro Mitarbeiter|Average per person|В среднем на сотрудника|المتوسط لكل موظف
ad_new|Konto anlegen|Add account|Добавить аккаунт|إضافة حساب
ad_role|Rolle|Role|Роль|الدور
ad_last|Letzte Anmeldung|Last sign-in|Последний вход|آخر دخول
ad_never|noch nie|never|ещё не входил|لم يدخل بعد
ad_acts|Aktionen|Actions|Действия|الإجراءات
ad_block|Sperren|Block|Заблокировать|حظر
ad_unblock|Entsperren|Unblock|Разблокировать|إلغاء الحظر
ad_blocked|Gesperrt|Blocked|Заблокирован|محظور
ad_reset|Neues Startpasswort|New initial password|Новый начальный пароль|كلمة مرور أولية جديدة
ad_del|Löschen|Delete|Удалить|حذف
ad_delq|Konto {0} löschen?|Delete account {0}?|Удалить аккаунт {0}?|حذف الحساب {0}؟
ad_delt|Die Person kann sich nicht mehr anmelden. Ihre Aktionen bleiben im Protokoll.|This person can no longer sign in. Their actions stay in the log.|Человек больше не сможет войти. Его действия останутся в журнале.|لن يتمكن الشخص من الدخول. تبقى إجراءاته في السجل.
ad_blockq|Konto {0} sperren?|Block account {0}?|Заблокировать аккаунт {0}?|حظر الحساب {0}؟
ad_blockt|Die Person wird sofort abgemeldet.|The person is signed out at once.|Человек сразу выйдет из системы.|يُسجَّل خروج الشخص فورًا.
ad_first|Die Person ändert das Startpasswort bei der ersten Anmeldung selbst.|The person changes this password at the first sign-in.|При первом входе человек сменит этот пароль сам.|يغيّر الشخص كلمة المرور عند أول دخول.
ad_you|Ihr Konto|Your account|Ваш аккаунт|حسابك
r_super|Alle Funktionen, Konten und Protokoll|All functions, accounts and log|Все функции, аккаунты и журнал|كل الوظائف والحسابات والسجل
r_admin|Mitarbeiter, Dienstplan und Stunden|Staff, plan and hours|Сотрудники, график и часы|الموظفون والجدول والساعات
r_viewer|Nur ansehen|View only|Только просмотр|عرض فقط
saved_ok|Gespeichert|Saved|Сохранено|تم الحفظ
cancel|Abbrechen|Cancel|Отмена|إلغاء
remq|{0} aus dem Plan entfernen?|Remove {0} from the plan?|Убрать {0} из графика?|إزالة {0} من الجدول؟
remt|Kommende Schichten werden storniert. Bisherige Stunden bleiben erhalten.|Upcoming shifts are cancelled. Past hours are kept.|Будущие смены отменятся. Прошлые часы сохранятся.|تُلغى الورديات القادمة وتبقى الساعات السابقة.
delq2|{0} endgültig löschen?|Delete {0} for good?|Удалить {0} навсегда?|حذف {0} نهائيًا؟
delt2|Die Person lässt sich danach nicht zurückholen. Stunden und Protokoll bleiben erhalten.|The person cannot be brought back. Hours and log are kept.|Вернуть человека будет нельзя. Часы и журнал сохранятся.|لا يمكن استعادة الشخص. تبقى الساعات والسجل.
clearq|Diese Woche für {0} leeren?|Clear this week for {0}?|Очистить неделю: {0}?|مسح هذا الأسبوع لـ {0}؟
cleart|Zugeteilte Schichten dieser Zeile werden storniert.|Assigned shifts in this row are cancelled.|Назначенные смены этой строки отменятся.|تُلغى الورديات المعيّنة في هذا الصف.
who|Wer|Who|Кто|من
what|Aktion|Action|Действие|الإجراء
when|Zeitpunkt|Time|Время|الوقت
whom|Betrifft|Affects|Кого касается|يخص
diff|Vorher → Nachher|Before → After|Было → Стало|قبل ← بعد
revert|Rückgängig machen|Revert|Отменить|تراجع
revq|Diese Änderung rückgängig machen?|Revert this change?|Отменить это изменение?|التراجع عن هذا التغيير؟
revd|Änderung rückgängig gemacht|Change reverted|Изменение отменено|تم التراجع
more|Weitere laden|Load more|Показать ещё|تحميل المزيد
reset_f|Filter zurücksetzen|Clear filters|Сбросить фильтры|مسح المرشحات
a_shift|Alle Schichtänderungen|All shift changes|Все изменения смен|كل تغييرات الورديات
a_staff|Alle Mitarbeiteränderungen|All staff changes|Все изменения сотрудников|كل تغييرات الموظفين
a_user|Alle Kontenänderungen|All account changes|Все изменения аккаунтов|كل تغييرات الحسابات
a_shift.create|Schicht zugeteilt|Shift assigned|Смена назначена|تعيين وردية
a_shift.update|Objekt geändert|Post changed|Объект изменён|تغيير الموقع
a_shift.delete|Schicht storniert|Shift cancelled|Смена отменена|إلغاء وردية
a_shift.time|Arbeitszeit geändert|Working time changed|Время изменено|تغيير وقت العمل
a_shift.confirm|Schicht bestätigt|Shift confirmed|Смена подтверждена|تأكيد وردية
a_shift.unconfirm|Bestätigung aufgehoben|Confirmation removed|Подтверждение снято|إلغاء التأكيد
a_dayoff.set|Freier Tag gesetzt|Day off set|Поставлен выходной|تعيين يوم إجازة
a_dayoff.clear|Freier Tag entfernt|Day off removed|Выходной убран|إزالة يوم إجازة
a_staff.create|Mitarbeiter angelegt|Person added|Сотрудник добавлен|إضافة موظف
a_staff.update|Mitarbeiterdaten geändert|Details changed|Данные изменены|تغيير البيانات
a_staff.remove|Mitarbeiter aus Plan entfernt|Removed from the plan|Убран из графика|إزالة من الجدول
a_staff.restore|Mitarbeiter zurückgeholt|Brought back|Возвращён в график|استعادة موظف
a_staff.delete|Mitarbeiter gelöscht|Person deleted|Сотрудник удалён|حذف موظف
a_user.create|Konto angelegt|Account created|Аккаунт создан|إنشاء حساب
a_user.update|Konto geändert|Account changed|Аккаунт изменён|تغيير حساب
a_user.role|Rolle geändert|Role changed|Роль изменена|تغيير الدور
a_user.block|Konto gesperrt|Account blocked|Аккаунт заблокирован|حظر حساب
a_user.unblock|Konto entsperrt|Account unblocked|Аккаунт разблокирован|إلغاء حظر حساب
a_user.reset|Startpasswort gesetzt|Initial password set|Задан начальный пароль|تعيين كلمة مرور أولية
a_user.password|Passwort geändert|Password changed|Пароль изменён|تغيير كلمة المرور
a_user.delete|Konto gelöscht|Account deleted|Аккаунт удалён|حذف حساب
a_login|Anmeldung|Sign-in|Вход|دخول
a_login.fail|Fehlgeschlagene Anmeldung|Failed sign-in|Неудачный вход|دخول فاشل
a_logout|Abmeldung|Sign-out|Выход|خروج
a_setup|System eingerichtet|System set up|Система настроена|إعداد النظام
a_import|Daten übernommen|Data imported|Данные перенесены|استيراد البيانات
lock|Bestätigt und gesperrt|Confirmed and locked|Подтверждено и закрыто|مؤكدة ومقفلة
ro|Nur Ansicht|View only|Только просмотр|عرض فقط
e_login|Bitte erneut anmelden.|Please sign in again.|Войдите ещё раз.|سجّل الدخول من جديد.
e_bad_credentials|Benutzername oder Passwort ist falsch, oder das Konto ist gesperrt.|Wrong username or password, or the account is blocked.|Неверный логин или пароль, либо аккаунт заблокирован.|اسم المستخدم أو كلمة المرور خطأ أو الحساب محظور.
e_too_many|Zu viele Versuche. Bitte in 15 Minuten erneut versuchen.|Too many attempts. Try again in 15 minutes.|Слишком много попыток. Повторите через 15 минут.|محاولات كثيرة. حاول بعد 15 دقيقة.
e_weak_password|Das Passwort braucht mindestens 8 Zeichen mit Buchstaben und Ziffern.|The password needs at least 8 characters with letters and digits.|Нужно минимум 8 знаков, буквы и цифры.|يلزم 8 أحرف على الأقل مع حروف وأرقام.
e_bad_old_password|Das aktuelle Passwort ist falsch.|The current password is wrong.|Текущий пароль неверный.|كلمة المرور الحالية خطأ.
e_same_password|Bitte ein anderes Passwort wählen als bisher.|Choose a password different from the current one.|Выберите пароль, отличный от прежнего.|اختر كلمة مرور مختلفة.
e_bad_login|Benutzername: 3 bis 40 Zeichen, nur Buchstaben, Ziffern, Punkt, Strich.|Username: 3 to 40 characters, letters, digits, dot, dash only.|Логин: 3–40 знаков, буквы, цифры, точка, дефис.|اسم المستخدم: 3 إلى 40 حرفًا، حروف وأرقام ونقطة وشرطة.
e_login_taken|Diesen Benutzernamen gibt es schon.|This username already exists.|Такой логин уже есть.|اسم المستخدم موجود.
e_forbidden|Dafür fehlt Ihnen die Berechtigung.|You do not have permission for this.|У вас нет прав на это.|ليست لديك صلاحية لذلك.
e_setup_closed|Die Einrichtung ist bereits abgeschlossen.|Setup is already complete.|Настройка уже завершена.|اكتمل الإعداد بالفعل.
e_bad_setup_code|Der Einrichtungslink ist ungültig oder abgelaufen.|The setup link is invalid or expired.|Ссылка настройки неверна или устарела.|رابط الإعداد غير صالح أو منتهٍ.
e_changed|Jemand hat das inzwischen geändert. Der aktuelle Stand ist geladen, bitte prüfen.|Someone changed this meanwhile. The current state is loaded, please check.|Кто-то уже изменил это. Загружены свежие данные, проверьте.|غيّر شخص هذا للتو. حُمّلت أحدث البيانات، يرجى التحقق.
e_taken|{0} ist am {1} schon vergeben: {2}|{0} is already taken on {1}: {2}|{0} на {1} уже занят: {2}|{0} محجوز في {1}: {2}
e_locked|Diese Schicht ist bestätigt. Nur ein Super Admin kann sie ändern.|This shift is confirmed. Only a Super Admin can change it.|Смена подтверждена. Изменить может только супер-админ.|الوردية مؤكدة. لا يغيّرها إلا المشرف العام.
e_confirmed_needs_object|Eine bestätigte Schicht braucht ein Objekt.|A confirmed shift needs a post.|У подтверждённой смены должен быть объект.|الوردية المؤكدة تحتاج إلى موقع.
e_inactive|{0} ist nicht mehr im Plan.|{0} is no longer in the plan.|{0} больше не в графике.|{0} لم يعد في الجدول.
e_dup|Diese Person gibt es schon.|This person already exists.|Такой человек уже есть.|هذا الشخص موجود.
e_need_reason|Bitte einen Grund angeben.|Please enter a reason.|Укажите причину.|يرجى ذكر السبب.
e_bad_time|Bitte gültige Uhrzeiten angeben.|Enter valid times.|Укажите правильное время.|أدخل أوقاتًا صحيحة.
e_bad_range|Der Zeitraum ist ungültig.|The period is invalid.|Неверный период.|الفترة غير صالحة.
e_overlap|Die Zeit überschneidet sich mit einer anderen Schicht dieser Person.|The time overlaps another shift of this person.|Время пересекается с другой сменой этого человека.|يتداخل الوقت مع وردية أخرى لهذا الشخص.
e_no_revert|Diese Aktion lässt sich hier nicht zurücknehmen.|This action cannot be reverted here.|Это действие здесь отменить нельзя.|لا يمكن التراجع عن هذا الإجراء هنا.
e_not_self|Das eigene Konto lässt sich hier nicht ändern.|You cannot change your own account here.|Свой аккаунт здесь изменить нельзя.|لا يمكنك تغيير حسابك هنا.
e_last_super|Es muss mindestens ein aktiver Super Admin bleiben.|At least one active Super Admin must remain.|Должен остаться хотя бы один активный супер-админ.|يجب أن يبقى مشرف عام نشط واحد على الأقل.
e_net|Keine Verbindung. Bitte erneut versuchen.|No connection. Please try again.|Нет связи. Попробуйте ещё раз.|لا يوجد اتصال. حاول مرة أخرى.
e_server|Es ist ein Fehler aufgetreten. Bitte erneut versuchen.|Something went wrong. Please try again.|Произошла ошибка. Попробуйте ещё раз.|حدث خطأ. حاول مرة أخرى.
retry|Erneut laden|Reload|Загрузить снова|إعادة التحميل
export_e|Export nicht möglich|Export failed|Не удалось выгрузить|تعذّر التصدير
sort_h|Sortieren nach {0}|Sort by {0}|Сортировать: {0}|ترتيب حسب {0}
role_q|Rolle von {0} auf {1} ändern?|Change the role of {0} to {1}?|Сменить роль {0} на {1}?|تغيير دور {0} إلى {1}؟
ov|Schichten am {0}|Shifts on {0}|Смены {0}|ورديات {0}
`; for (const r of T.trim().split('\n')) { const [k, ...v] = r.split('|'); ['de', 'en', 'ru', 'ar'].forEach((l, i) => { window.LANG[l][k] ??= v[i] }) }
/* Schluessel, die es vorher schon mit anderer Bedeutung gab */
const G = { month: ['Monat', 'Month', 'Месяц', 'الشهر'] }; for (const k in G) ['de', 'en', 'ru', 'ar'].forEach((l, i) => window.LANG[l][k] = G[k][i]) })();
