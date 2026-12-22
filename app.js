(function () {
  var P = window.PM;
  var app = document.getElementById("app");
  var foot = document.getElementById("foot");
  var lang = "en";
  var cty = "my";
  var carryDays = "";
  var FIRSTHIRE = "https://nursakinahrusly-hub.github.io/hirelah/";
  var U = {
    EA: "https://jtksm.mohr.gov.my/sites/default/files/2023-11/Akta%20Kerja%201955%20%28Akta%20265%29.pdf",
    EA18A: "https://jtksm.mohr.gov.my/sites/default/files/2023-03/1.%20Employment%20%28Amendment%29%20Act%20A1651%20BI%20%281%29.pdf",
    MOMSAL: "https://www.mom.gov.sg/employment-practices/salary/monthly-and-daily-salary",
    MOMINC: "https://www.mom.gov.sg/employment-practices/salary/calculate-pay-for-incomplete-month",
    MOMDED: "https://www.mom.gov.sg/employment-practices/salary/salary-deductions",
    MOMAL: "https://www.mom.gov.sg/employment-practices/leave/annual-leave/eligibility-and-entitlement",
    MOMTERM: "https://www.mom.gov.sg/employment-practices/termination-of-employment/termination-with-notice"
  };
  var SVGNS = "http://www.w3.org/2000/svg";
  var MON = { en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"], ms: ["Jan", "Feb", "Mac", "Apr", "Mei", "Jun", "Jul", "Ogos", "Sep", "Okt", "Nov", "Dis"] };
  var MONL = { en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], ms: ["Januari", "Februari", "Mac", "April", "Mei", "Jun", "Julai", "Ogos", "September", "Oktober", "November", "Disember"] };
  var ICON = {
    unpaid: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z M12 7v5l3 2",
    part: "M15 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M8.5 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M19 8v6 M22 11h-6",
    raise: "M3 17l6-6 4 4 8-8 M14 7h7v7",
    backpay: "M3 12a9 9 0 1 0 3-6.7L3 8 M3 3v5h5 M12 7v5l3 2",
    encash: "M3 7h18v10H3z M12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
    workdays: "M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M16 2v4 M8 2v4 M3 10h18 M9 16l2 2 4-4",
    balance: "M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M16 2v4 M8 2v4 M3 10h18 M8 15h4 M8 18h7",
    go: "M9 6l6 6-6 6", back: "M15 6l-6 6 6 6"
  };
  var ORDER = ["unpaid", "part", "raise", "backpay", "encash", "workdays", "balance"];

  var T = {
    tagline: ["Payroll tools, without the guesswork.", "Alat payroll, tanpa meneka."],
    workspace: ["Payroll workspace", "Ruang kerja payroll"],
    heroTitle: ["What do you need to calculate?", "Apa yang anda perlu kira?"],
    country: ["Country", "Negara"],
    my: ["Malaysia", "Malaysia"], sg: ["Singapore", "Singapura"],
    noteMy: ["Malaysia rules follow the Employment Act 1955.", "Peraturan Malaysia mengikut Akta Kerja 1955."],
    noteSg: ["Singapore rules follow MOM. Check results against the MOM calculators.", "Peraturan Singapura mengikut MOM. Semak hasil dengan kalkulator MOM."],
    more: ["More tools and countries coming", "Lebih banyak alat dan negara akan datang"],
    home: ["Home", "Utama"],
    guide: ["Guide for small employers: Hirelah", "Panduan untuk majikan kecil: Hirelah"],
    t_unpaid: ["Unpaid leave", "Cuti tanpa gaji"], s_unpaid: ["Pay after unpaid days", "Gaji selepas hari tanpa gaji"],
    t_part: ["New hire or leaver", "Pekerja baru atau berhenti"], s_part: ["Pay for part of a month", "Gaji untuk sebahagian bulan"],
    t_raise: ["Salary change", "Gaji bertukar"], s_raise: ["Old and new salary in one month", "Gaji lama dan baharu dalam satu bulan"],
    t_backpay: ["Back pay", "Bayaran tertunggak"], s_backpay: ["Salary changed from a past date", "Gaji bertukar dari tarikh lepas"],
    backStarts: ["New salary started on", "Gaji baharu bermula pada"],
    backTo: ["Back pay up to (month)", "Bayaran tertunggak hingga (bulan)"],
    needBack: ["Enter both salaries, the date the new salary started and the last month to adjust.", "Masukkan kedua-dua gaji, tarikh gaji baharu bermula dan bulan terakhir untuk dilaraskan."],
    badBack: ["The last month cannot be before the month the new salary started.", "Bulan terakhir tidak boleh sebelum bulan gaji baharu bermula."],
    tooMany: ["That is more than 36 months. Split it into smaller periods.", "Itu lebih daripada 36 bulan. Pecahkan kepada tempoh yang lebih kecil."],
    backPos: ["Back pay owed", "Bayaran tertunggak"], backNeg: ["Overpaid", "Lebih bayar"],
    backSub: ["for {n} month(s)", "untuk {n} bulan"],
    backHead: ["Month", "Bulan"], backDays: ["Days at new salary", "Hari pada gaji baharu"],
    backStat: ["Back pay is wages. Statutory contributions (EPF, SOCSO, EIS or CPF) are not calculated here. Check the official rules.", "Bayaran tertunggak ialah gaji. Caruman berkanun (KWSP, PERKESO, SIP atau CPF) tidak dikira di sini. Semak peraturan rasmi."],
    backOver: ["A negative amount means the employee was paid more than the new salary. Recovering an overpayment may be limited by law, so check the official rules before deducting.", "Jumlah negatif bermakna pekerja dibayar lebih daripada gaji baharu. Menuntut balik lebih bayar mungkin dihadkan oleh undang-undang, jadi semak peraturan rasmi sebelum memotong."],
    sgTable2: ["Working days are counted from the calendar: Sunday is the rest day, and a half-day Saturday counts as 0.5. If MOM's working days table for the month differs, the result will differ too.", "Hari bekerja dikira daripada kalendar: Ahad ialah hari rehat, dan separuh hari Sabtu dikira 0.5. Jika jadual hari bekerja MOM untuk bulan itu berbeza, hasil juga akan berbeza."],
    backFull: ["full month", "bulan penuh"],
    t_encash: ["Leave encashment", "Encashment cuti"], s_encash: ["Pay for unused leave days", "Bayaran untuk hari cuti tidak diambil"],
    t_workdays: ["Working days", "Hari bekerja"], s_workdays: ["Count payable days in a month", "Kira hari yang dibayar dalam sebulan"],
    t_balance: ["Leave balance", "Baki cuti"], s_balance: ["Pro-rated annual leave days", "Hari cuti tahunan pro-rata"],
    month: ["Month", "Bulan"],
    salary: ["Monthly salary (RM)", "Gaji bulanan (RM)"],
    gross: ["Monthly gross rate of pay (S$)", "Gaji kasar bulanan (S$)"],
    grossHelp: ["Basic plus contractual allowances. Leave out overtime, bonus, AWS, reimbursements, productivity incentive, and travel, food and housing allowances.", "Gaji pokok campur elaun kontrak. Jangan masukkan overtime, bonus, AWS, reimbursement, productivity incentive, serta elaun perjalanan, makanan dan perumahan."],
    pattern: ["Days required to work a week", "Hari bekerja seminggu"],
    p5: ["5 days (Mon to Fri)", "5 hari (Isnin hingga Jumaat)"],
    p55: ["5.5 days (Mon to Fri, half-day Saturday)", "5.5 hari (Isnin hingga Jumaat, Sabtu separuh hari)"],
    p6: ["6 days (Mon to Sat)", "6 hari (Isnin hingga Sabtu)"],
    patHelp: ["Sunday is the rest day. Same choices as MOM's working days table.", "Ahad ialah hari rehat. Pilihan sama seperti jadual hari kerja MOM."],
    wdOverride: ["Working days in the month (optional)", "Hari kerja dalam bulan (pilihan)"],
    wdHelp: ["Leave blank to calculate. Type a number to use your own, for example from the MOM table.", "Kosongkan untuk dikira. Taip nombor sendiri jika mahu, contohnya daripada jadual MOM."],
    absType: ["Type of absence", "Jenis ketidakhadiran"],
    absAppr: ["Approved no-pay leave", "No-pay leave yang diluluskan"],
    absUnauth: ["Unauthorised absence", "Ketidakhadiran tanpa kebenaran"],
    noPayDays: ["No-pay days", "Hari no-pay"],
    unpaidDays: ["Unpaid days", "Hari tanpa gaji"],
    unpaidHelp: ["Can be a half day, for example 0.5.", "Boleh setengah hari, contohnya 0.5."],
    method: ["Method", "Kaedah"],
    mCal: ["Calendar days (Employment Act s.18A)", "Hari kalendar (Akta Kerja s.18A)"],
    m26: ["26-day daily rate (company practice)", "Kadar sehari 26 hari (amalan syarikat)"],
    firstDay: ["First paid day", "Hari pertama dibayar"],
    lastDay: ["Last paid day", "Hari terakhir dibayar"],
    blankMonth: ["Leave blank for the start of the month.", "Kosongkan untuk awal bulan."],
    blankEnd: ["Leave blank for the end of the month.", "Kosongkan untuk hujung bulan."],
    oldSal: ["Old salary", "Gaji lama"], newSal: ["New salary", "Gaji baharu"],
    newStarts: ["New salary starts on", "Gaji baharu bermula pada"],
    encDays: ["Days to encash", "Hari untuk di-encash"],
    encHelp: ["Take the number from your leave record. Decimals are fine, for example 2.5.", "Ambil nombor daripada rekod cuti anda. Perpuluhan boleh, contohnya 2.5."],
    startDate: ["Counting from", "Mula dikira dari"],
    startHelp: ["Joining date, or the start of this leave year if later.", "Tarikh mula kerja, atau awal tahun cuti ini jika lebih lewat."],
    startHelpSg: ["Joining date, or the anniversary date that starts the current year of service.", "Tarikh mula kerja, atau tarikh ulang tahun yang memulakan tahun perkhidmatan semasa."],
    endDate: ["Calculate up to", "Kira sehingga"],
    endHelp: ["For example, the last day of work.", "Contohnya, hari terakhir bekerja."],
    ent: ["Entitlement a year", "Kelayakan setahun"],
    ent8: ["8 days (under 2 years of service)", "8 hari (kurang 2 tahun berkhidmat)"],
    ent12: ["12 days (2 to under 5 years)", "12 hari (2 hingga kurang 5 tahun)"],
    ent16: ["16 days (5 years or more)", "16 hari (5 tahun atau lebih)"],
    entOwn: ["My own number of days", "Bilangan hari sendiri"],
    entOwnL: ["Days a year", "Hari setahun"],
    entHelp: ["Choose by total service with the employer. These are the legal minimums.", "Pilih mengikut jumlah tempoh berkhidmat. Ini minimum undang-undang."],
    yos: ["Year of service", "Tahun perkhidmatan"],
    yosHelp: ["Your year of service starts from the day you start work. Days a year: 7 in the 1st year, up to 14 from the 8th.", "Tahun perkhidmatan bermula dari hari anda mula bekerja. Hari setahun: 7 pada tahun ke-1, sehingga 14 dari tahun ke-8."],
    yosN: ["{n}th year ({d} days)", "Tahun ke-{n} ({d} hari)"],
    yos1: ["1st year (7 days)", "Tahun ke-1 (7 hari)"],
    yos2: ["2nd year (8 days)", "Tahun ke-2 (8 hari)"],
    yos3: ["3rd year (9 days)", "Tahun ke-3 (9 hari)"],
    yos8: ["8th year and after (14 days)", "Tahun ke-8 dan seterusnya (14 hari)"],
    excl: ["Months to exclude for approved unpaid leave", "Bulan untuk dikecualikan bagi unpaid leave yang diluluskan"],
    exclHelp: ["Optional. MOM says approved unpaid leave is excluded. Enter the months to take off, following your own policy.", "Pilihan. MOM kata unpaid leave yang diluluskan dikecualikan. Masukkan bulan untuk ditolak, ikut polisi anda."],
    taken: ["Leave taken (days)", "Cuti diambil (hari)"],
    bf: ["Brought forward (days)", "Dibawa ke hadapan (hari)"],
    partM: ["Part months", "Bulan tidak lengkap"],
    pFull: ["Full months only", "Bulan penuh sahaja"],
    pDays: ["Count the extra days", "Kira hari tambahan"],
    copy: ["Copy working", "Salin kiraan"],
    copied: ["Copied. You can paste it into WhatsApp or a note.", "Disalin. Anda boleh tampal ke WhatsApp atau nota."],
    copyFail: ["Could not copy. Select the text and copy it by hand.", "Tidak dapat menyalin. Pilih teks dan salin sendiri."],
    useEnc: ["Use in encashment", "Guna dalam encashment"],
    step: ["Step", "Langkah"], working: ["Working", "Kiraan"],
    period: ["Period", "Tempoh"], daysCol: ["Days", "Hari"], amount: ["Amount", "Jumlah"],
    needSalary: ["Enter the monthly salary to see the result.", "Masukkan gaji bulanan untuk melihat hasil."],
    needMonth: ["Choose the month.", "Pilih bulan."],
    needDays: ["Enter the number of days.", "Masukkan bilangan hari."],
    needDate: ["Choose the dates.", "Pilih tarikh."],
    needNew: ["Enter both salaries and the date the new salary starts.", "Masukkan kedua-dua gaji dan tarikh gaji baharu bermula."],
    badUnpaid: ["Unpaid days cannot be more than the days in the month.", "Hari tanpa gaji tidak boleh melebihi hari dalam bulan."],
    badUnpaidSg: ["No-pay days cannot be more than the working days in the month.", "Hari no-pay tidak boleh melebihi hari kerja dalam bulan."],
    badRange: ["The dates must fall in the chosen month, and the first day cannot be after the last day.", "Tarikh mesti dalam bulan yang dipilih, dan hari pertama tidak boleh selepas hari terakhir."],
    badRaiseDate: ["The date must fall in the chosen month.", "Tarikh mesti dalam bulan yang dipilih."],
    badEnd: ["The end date cannot be before the start date.", "Tarikh akhir tidak boleh sebelum tarikh mula."],
    badOwn: ["Enter the days a year.", "Masukkan hari setahun."],
    payFor: ["Pay for {m}", "Gaji untuk {m}"],
    salFor: ["Salary for {m}", "Gaji untuk {m}"],
    deduct: ["Deduction {c}{d} for {u} unpaid day(s)", "Potongan {c}{d} untuk {u} hari tanpa gaji"],
    paidDays: ["{n} paid day(s) out of {D}", "{n} hari dibayar daripada {D}"],
    changePay: ["Total pay for {m}", "Jumlah gaji untuk {m}"],
    encLabel: ["Leave encashment", "Encashment cuti"],
    encSub: ["for {n} day(s)", "untuk {n} hari"],
    balLabel: ["Balance on {d}", "Baki pada {d}"],
    balNeg: ["More leave has been taken than earned so far.", "Lebih banyak cuti diambil daripada yang dikumpul setakat ini."],
    notElig: ["Not yet entitled. Annual leave starts after 3 months of service.", "Belum layak. Cuti tahunan bermula selepas 3 bulan berkhidmat."],
    cap: ["Only 12 months are counted for one leave year. Start from the beginning of the current leave year.", "Hanya 12 bulan dikira bagi satu tahun cuti. Mulakan dari awal tahun cuti semasa."],
    wDaysMonth: ["Days in month", "Hari dalam bulan"],
    wWorkDays: ["Working days in month", "Hari kerja dalam bulan"],
    wDaysWorked: ["Days worked", "Hari bekerja"],
    wPaidDays: ["Days paid", "Hari dibayar"],
    wPay: ["Pay", "Gaji"], wDed: ["Deduction", "Potongan"],
    wDaily: ["Daily rate", "Kadar sehari"],
    wService: ["Service counted", "Tempoh dikira"],
    wEarned: ["Earned", "Dikumpul"], wBalance: ["Balance", "Baki"],
    wProRata: ["Pro-rated entitlement", "Kelayakan pro-rata"],
    monthsWord: ["month(s)", "bulan"],
    calculated: ["calculated", "dikira"], entered: ["entered by you", "dimasukkan oleh anda"],
    noteAct: ["The Employment Act formula (s.18A) covers employees earning RM4,000 or less a month and manual workers. For others, follow the contract. This uses the same method.", "Formula Akta Kerja (s.18A) meliputi pekerja bergaji RM4,000 sebulan atau kurang dan pekerja manual. Bagi yang lain, ikut kontrak. Kalkulator ini guna kaedah yang sama."],
    noteNoFine: ["Fines and penalty deductions are not allowed.", "Denda dan potongan hukuman tidak dibenarkan."],
    note26: ["The 26-day rate is common company practice. The Act's own formula uses the days in the month.", "Kadar 26 hari ialah amalan syarikat yang lazim. Formula Akta sendiri guna hari dalam bulan."],
    noteRound: ["Each amount is rounded to the nearest sen, and the total is the sum of the rounded lines.", "Setiap jumlah dibundarkan ke sen terdekat, dan jumlah besar ialah hasil tambah baris yang dibundarkan."],
    noteEnc: ["Common practice, not a promise. Your contract may give more. Check EPF and PERKESO for how the payment is treated for contributions.", "Amalan lazim, bukan jaminan. Kontrak anda mungkin memberi lebih. Semak KWSP dan PERKESO untuk layanan caruman bagi bayaran ini."],
    noteEncDays: ["The days come from your own leave record. Only the final amount is rounded to the nearest sen.", "Bilangan hari datang daripada rekod cuti anda sendiri. Hanya jumlah akhir dibundarkan ke sen terdekat."],
    needDaysLink: ["Not sure how many days? Use the leave balance.", "Tak pasti berapa hari? Guna baki cuti."],
    noteDays: ["Check your records and contract. Your company may give more than the legal minimum, and pro-rata rules for the first year and carry-forward follow your policy.", "Semak rekod dan kontrak anda. Syarikat mungkin memberi lebih daripada minimum undang-undang, dan pro-rata tahun pertama serta bawa ke hadapan ikut polisi syarikat."],
    sgIncomplete: ["Formula from MOM: monthly gross rate of pay ÷ working days in the month × days actually worked. No-pay leave is treated as an incomplete month. Working days include public holidays that fall on a working day. Days worked include public holidays, paid hospitalisation leave and annual leave, if entitled.", "Formula MOM: gaji kasar bulanan ÷ hari kerja dalam bulan × hari sebenar bekerja. No-pay leave dikira sebagai bulan tak lengkap. Hari kerja termasuk public holiday yang jatuh pada hari kerja. Hari bekerja termasuk public holiday, hospitalisation leave berbayar dan annual leave, jika layak."],
    sgUnauth: ["Unauthorised absence is deducted at the gross rate of pay for one day: 12 × monthly gross ÷ (52 × days required a week).", "Ketidakhadiran tanpa kebenaran dipotong pada gross rate of pay sehari: 12 × gaji kasar bulanan ÷ (52 × hari bekerja seminggu)."],
    sgRound: ["MOM does not state a rounding rule here. Amounts are rounded to the nearest cent. If the MOM calculator differs by a cent, trust MOM.", "MOM tidak menyatakan peraturan pembundaran di sini. Jumlah dibundarkan ke sen terdekat. Jika kalkulator MOM beza satu sen, ikut MOM."],
    sgTable: ["Working days are counted from the calendar: Sunday is the rest day, and a half-day Saturday counts as 0.5. If your table from MOM differs, type its number in the working days box.", "Hari kerja dikira daripada kalendar: Ahad ialah hari rehat, dan Sabtu separuh hari dikira 0.5. Jika jadual MOM anda berbeza, taip nombornya dalam kotak hari kerja."],
    sgRaise: ["MOM does not publish an example for a salary change. This applies the incomplete month formula to each period.", "MOM tidak menerbitkan contoh untuk gaji bertukar. Ini menggunakan formula bulan tak lengkap pada setiap tempoh."],
    sgEnc: ["MOM: if employment ends for any reason other than misconduct, unused annual leave is paid at the gross rate of pay based on the last drawn salary. For misconduct, unused leave is forfeited. For resignation, check the contract or MOM.", "MOM: jika pekerjaan tamat atas sebab selain misconduct, AL tidak diambil dibayar pada gross rate of pay berdasarkan gaji terakhir. Jika misconduct, baki hangus. Untuk resign, semak kontrak atau MOM."],
    sgBal: ["MOM formula: completed months ÷ 12 × days a year. A fraction under half a day rounds down. Half a day or more rounds up to one day. A completed month runs from a date to the day before the same date next month.", "Formula MOM: bulan lengkap ÷ 12 × hari setahun. Pecahan bawah setengah hari dibundar ke bawah. Setengah hari atau lebih dibundar ke atas satu hari. Satu bulan lengkap bermula dari satu tarikh hingga sehari sebelum tarikh sama bulan seterusnya."],
    workdaysCalc: ["Working days", "Hari kerja"],
    wdHead: ["Count", "Kiraan"],
    calDays: ["Calendar days", "Hari kalendar"],
    sundays: ["Sundays", "Hari Ahad"], saturdays: ["Saturdays", "Hari Sabtu"],
    wd5: ["Working days, 5-day week", "Hari kerja, minggu 5 hari"],
    wd55: ["Working days, 5.5-day week", "Hari kerja, minggu 5.5 hari"],
    wd6: ["Working days, 6-day week", "Hari kerja, minggu 6 hari"],
    wdLabel: ["Working days in {m}", "Hari kerja dalam {m}"],
    wdSub: ["{p}-day week", "minggu {p} hari"],
    wdNote: ["Sunday is the rest day. A half-day Saturday counts as 0.5. Public holidays that fall on a working day are counted as working days, as MOM does. Malaysia pays by calendar days under s.18A, so this is for reference.", "Ahad ialah hari rehat. Sabtu separuh hari dikira 0.5. Public holiday yang jatuh pada hari kerja dikira sebagai hari kerja, seperti MOM. Malaysia membayar ikut hari kalendar di bawah s.18A, jadi ini untuk rujukan."],
    sources: ["Sources", "Sumber"],
    srcAct: ["Employment Act 1955 (JTKSM)", "Akta Kerja 1955 (JTKSM)"],
    srcAmend: ["Employment (Amendment) Act 2022, section 18A (JTKSM)", "Akta Kerja (Pindaan) 2022, seksyen 18A (JTKSM)"],
    srcSal: ["MOM: monthly and daily salary", "MOM: monthly and daily salary"],
    srcInc: ["MOM: calculate pay for an incomplete month", "MOM: calculate pay for an incomplete month"],
    srcDed: ["MOM: allowable salary deductions", "MOM: allowable salary deductions"],
    srcAL: ["MOM: annual leave eligibility and entitlement", "MOM: annual leave eligibility and entitlement"],
    srcTerm: ["MOM: termination with notice", "MOM: termination with notice"],
    disclaimer: ["Estimates only, not legal or payroll advice. Rules checked on 18 December 2026. Nothing you type leaves your device.", "Anggaran sahaja, bukan nasihat guaman atau penggajian. Peraturan disemak pada 18 Disember 2026. Apa yang anda taip tidak keluar dari peranti anda."],
    translation: ["Translation is for convenience. The official text applies.", "Terjemahan untuk kemudahan. Teks rasmi terpakai."]
  };
  function t(k, o) {
    var s = T[k][lang === "ms" ? 1 : 0];
    if (o) s = s.replace(/\{(\w+)\}/g, function (m, x) { return o[x] != null ? o[x] : m; });
    return s;
  }
  function cur() { return cty === "sg" ? "S$" : "RM"; }

  function el(tag, attrs, kids) {
    var e = document.createElement(tag);
    if (attrs) for (var k in attrs) { if (k === "class") e.className = attrs[k]; else if (k === "text") e.textContent = attrs[k]; else e.setAttribute(k, attrs[k]); }
    (kids || []).forEach(function (c) { if (c != null) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return e;
  }
  function icon(d, cls) {
    var s = document.createElementNS(SVGNS, "svg");
    s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("class", "icon " + (cls || "")); s.setAttribute("aria-hidden", "true");
    var p = document.createElementNS(SVGNS, "path"); p.setAttribute("d", d); s.appendChild(p); return s;
  }
  function safeGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function safeSet(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  function num2(c) { return (c / 100).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }
  function money(c) { return cur() + num2(c); }
  function dn(x) { return String(Math.round(x * 100) / 100); }
  function dstr(d) { return d.getUTCDate() + " " + MON[lang][d.getUTCMonth()] + " " + d.getUTCFullYear(); }
  function monthName(o) { return MONL[lang][o.m - 1] + " " + o.y; }
  function curMonth() { var d = new Date(); return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2); }
  function V(id) { var e = document.getElementById(id); return e ? e.value : ""; }
  function copyText(text, st) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { st.textContent = t("copied"); }, function () { st.textContent = t("copyFail"); });
        return;
      }
    } catch (e) { /* fall through */ }
    st.textContent = t("copyFail");
  }

  function fld(id, label, type, o) {
    o = o || {};
    var inp;
    if (type === "select") {
      inp = el("select", { id: id });
      o.options.forEach(function (op) { inp.appendChild(el("option", { value: op[0], text: op[1] })); });
    } else {
      inp = el("input", { id: id, type: type, autocomplete: "off" });
      if (type === "number") { inp.setAttribute("inputmode", "decimal"); inp.setAttribute("min", "0"); inp.setAttribute("step", o.step || "0.01"); }
    }
    if (o.value != null) inp.value = o.value;
    var d = el("div", { class: "field" + (o.full ? " full" : ""), id: id + "-wrap" }, [el("label", { for: id, text: label }), inp]);
    if (o.help) d.appendChild(el("small", { text: o.help }));
    return d;
  }
  function patOpts() { return [["5", t("p5")], ["5.5", t("p55")], ["6", t("p6")]]; }

  /* Singapore working days helper: returns {W, src, pat, dpw, mo} or {msg} */
  function sgWork(pre) {
    var mo = P.ym(V(pre + "-month")); if (!mo) return { msg: t("needMonth") };
    var pat = V(pre + "-pat"), dpw = parseFloat(pat);
    var auto = P.workDays(mo.y, mo.m, pat);
    var raw = V(pre + "-wd"), ov = P.num(raw);
    var use = raw !== "" && ov != null && ov > 0;
    return { mo: mo, pat: pat, dpw: dpw, W: use ? ov : auto, src: use ? t("entered") : t("calculated") };
  }
  function wdRow(w) { return [t("wWorkDays"), dn(w.W) + " (" + w.src + ")"]; }

  /* ---------- Malaysia modes ---------- */
  function backList(a, b) {
    var n = (b.y - a.y) * 12 + b.m - a.m + 1, out = [], y = a.y, m = a.m;
    if (n < 1) return { n: n, list: out };
    for (var i = 0; i < n && i < 40; i++) { out.push({ y: y, m: m }); m++; if (m > 12) { m = 1; y++; } }
    return { n: n, list: out };
  }
  function backResult(total, cnt, rows, notes) {
    return { label: total < 0 ? t("backNeg") : t("backPos"), value: money(Math.abs(total)), sub: t("backSub", { n: cnt }),
      head: [t("backHead"), t("backDays"), t("amount")], rows: rows, notes: notes };
  }
  var MY = {
    unpaid: {
      src: [["srcAmend", U.EA18A], ["srcAct", U.EA]],
      fields: function () { return [
        fld("u-month", t("month"), "month", { value: curMonth() }),
        fld("u-salary", t("salary"), "number"),
        fld("u-days", t("unpaidDays"), "number", { step: "0.5", help: t("unpaidHelp") }),
        fld("u-method", t("method"), "select", { options: [["cal", t("mCal")], ["26", t("m26")]] })
      ]; },
      compute: function () {
        var mo = P.ym(V("u-month")); if (!mo) return { msg: t("needMonth") };
        var s = P.cents(V("u-salary")); if (!s) return { msg: t("needSalary") };
        var u = P.num(V("u-days")); if (u == null) return { msg: t("needDays") };
        var D = P.dim(mo.y, mo.m), method = V("u-method");
        if (u < 0 || u > D) return { msg: t("badUnpaid"), bad: true };
        var r = P.unpaid({ s: s, u: u, D: D, method: method });
        var rows, notes = [["warn", t("noteAct")], ["info", t("noteNoFine")], ["info", t("noteRound")]];
        if (method === "26") {
          rows = [[t("wDaily"), num2(s) + " ÷ 26 = " + num2(r.daily)], [t("wDed"), num2(s) + " × " + dn(u) + " ÷ 26 = " + num2(r.ded)], [t("wPay"), num2(s) + " − " + num2(r.ded) + " = " + num2(r.pay)]];
          notes.push(["info", t("note26")]);
        } else {
          rows = [[t("wDaysMonth"), String(D)], [t("wPaidDays"), D + " − " + dn(u) + " = " + dn(D - u)], [t("wPay"), num2(s) + " × " + dn(D - u) + " ÷ " + D + " = " + num2(r.pay)], [t("wDed"), num2(s) + " − " + num2(r.pay) + " = " + num2(r.ded)]];
        }
        return { label: t("payFor", { m: monthName(mo) }), value: money(r.pay), sub: t("deduct", { c: cur(), d: num2(r.ded), u: dn(u) }), head: [t("step"), t("working")], rows: rows, notes: notes };
      }
    },
    part: {
      src: [["srcAmend", U.EA18A], ["srcAct", U.EA]],
      fields: function () { return [
        fld("p-month", t("month"), "month", { value: curMonth(), full: true }),
        fld("p-salary", t("salary"), "number", { full: true }),
        fld("p-from", t("firstDay"), "date", { help: t("blankMonth") }),
        fld("p-to", t("lastDay"), "date", { help: t("blankEnd") })
      ]; },
      compute: function () {
        var mo = P.ym(V("p-month")); if (!mo) return { msg: t("needMonth") };
        var s = P.cents(V("p-salary")); if (!s) return { msg: t("needSalary") };
        var D = P.dim(mo.y, mo.m);
        var a = V("p-from") ? P.pd(V("p-from")) : new Date(Date.UTC(mo.y, mo.m - 1, 1));
        var b = V("p-to") ? P.pd(V("p-to")) : new Date(Date.UTC(mo.y, mo.m - 1, D));
        if (!a || !b) return { msg: t("needDate") };
        if (a < new Date(Date.UTC(mo.y, mo.m - 1, 1)) || b > new Date(Date.UTC(mo.y, mo.m - 1, D)) || a > b) return { msg: t("badRange"), bad: true };
        var days = P.diff(a, b) + 1, r = P.part({ s: s, days: days, D: D });
        return { label: t("payFor", { m: monthName(mo) }), value: money(r.pay), sub: t("paidDays", { n: days, D: D }), head: [t("step"), t("working")],
          rows: [[t("wDaysMonth"), String(D)], [t("wPaidDays"), dstr(a) + " – " + dstr(b) + " = " + days], [t("wPay"), num2(s) + " × " + days + " ÷ " + D + " = " + num2(r.pay)]],
          notes: [["warn", t("noteAct")], ["info", t("noteRound")]] };
      }
    },
    raise: {
      src: [["srcAmend", U.EA18A], ["srcAct", U.EA]],
      fields: function () { return [
        fld("r-month", t("month"), "month", { value: curMonth(), full: true }),
        fld("r-old", t("oldSal") + " (RM)", "number"),
        fld("r-new", t("newSal") + " (RM)", "number"),
        fld("r-date", t("newStarts"), "date", { full: true })
      ]; },
      compute: function () {
        var mo = P.ym(V("r-month")); if (!mo) return { msg: t("needMonth") };
        var s1 = P.cents(V("r-old")), s2 = P.cents(V("r-new")), d = P.pd(V("r-date"));
        if (!s1 || !s2 || !d) return { msg: t("needNew") };
        var D = P.dim(mo.y, mo.m);
        if (d.getUTCFullYear() !== mo.y || d.getUTCMonth() + 1 !== mo.m) return { msg: t("badRaiseDate"), bad: true };
        var day = d.getUTCDate(), r = P.raise({ s1: s1, s2: s2, day: day, D: D }), mn = MON[lang][mo.m - 1], rows = [];
        if (r.d1 > 0) rows.push(["1 – " + r.d1 + " " + mn + " @ " + num2(s1), String(r.d1), num2(r.a) + "  (" + num2(s1) + " × " + r.d1 + " ÷ " + D + ")"]);
        rows.push([day + " – " + D + " " + mn + " @ " + num2(s2), String(r.d2), num2(r.b) + "  (" + num2(s2) + " × " + r.d2 + " ÷ " + D + ")"]);
        return { label: t("changePay", { m: monthName(mo) }), value: money(r.total), sub: "", head: [t("period"), t("daysCol"), t("amount")], rows: rows, notes: [["warn", t("noteAct")], ["info", t("noteRound")]] };
      }
    },
    backpay: {
      src: [["srcAmend", U.EA18A], ["srcAct", U.EA]],
      fields: function () { return [
        fld("b-old", t("oldSal") + " (RM)", "number"),
        fld("b-new", t("newSal") + " (RM)", "number"),
        fld("b-date", t("backStarts"), "date", { full: true }),
        fld("b-to", t("backTo"), "month", { value: curMonth(), full: true })
      ]; },
      compute: function () {
        var s1 = P.cents(V("b-old")), s2 = P.cents(V("b-new")), d = P.pd(V("b-date")), to = P.ym(V("b-to"));
        if (!s1 || !s2 || !d || !to) return { msg: t("needBack") };
        var from = { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1 }, bl = backList(from, to);
        if (bl.n < 1) return { msg: t("badBack"), bad: true };
        if (bl.n > 36) return { msg: t("tooMany"), bad: true };
        var rows = [], total = 0;
        bl.list.forEach(function (mo, i) {
          var D = P.dim(mo.y, mo.m), lbl = MON[lang][mo.m - 1] + " " + mo.y, diff, days, calc;
          if (i === 0) {
            var r = P.raise({ s1: s1, s2: s2, day: d.getUTCDate(), D: D });
            diff = r.total - s1; days = r.d2 + " / " + D;
            calc = num2(r.a) + " + " + num2(r.b) + " − " + num2(s1);
          } else {
            diff = s2 - s1; days = t("backFull");
            calc = num2(s2) + " − " + num2(s1);
          }
          total += diff;
          rows.push([lbl, days, num2(diff) + "  (" + calc + ")"]);
        });
        var notes = [["warn", t("noteAct")], ["info", t("noteRound")], ["info", t("backStat")]];
        if (total < 0) notes.push(["warn", t("backOver")]);
        return backResult(total, bl.n, rows, notes);
      }
    },
    encash: {
      src: [["srcAct", U.EA]],
      fields: function () { return [
        fld("e-salary", t("salary"), "number", { full: true }),
        fld("e-days", t("encDays"), "number", { step: "0.01", full: true, help: t("encHelp"), value: carryDays })
      ]; },
      after: function () { return el("p", null, [el("a", { href: "#my-balance", text: t("needDaysLink") })]); },
      compute: function () {
        var s = P.cents(V("e-salary")); if (!s) return { msg: t("needSalary") };
        var n = P.num(V("e-days")); if (n == null || n <= 0) return { msg: t("needDays") };
        var r = P.encash({ s: s, days: n });
        return { label: t("encLabel"), value: money(r.amount), sub: t("encSub", { n: dn(n) }), head: [t("step"), t("working")],
          rows: [[t("wDaily"), num2(s) + " ÷ 26 = " + num2(r.daily)], [t("encLabel"), num2(s) + " × " + dn(n) + " ÷ 26 = " + num2(r.amount)]],
          notes: [["info", t("noteEncDays")], ["warn", t("noteEnc")]] };
      }
    },
    balance: {
      src: [["srcAct", U.EA]],
      fields: function () { return [
        fld("d-start", t("startDate"), "date", { help: t("startHelp") }),
        fld("d-end", t("endDate"), "date", { help: t("endHelp") }),
        fld("d-ent", t("ent"), "select", { full: true, help: t("entHelp"), options: [["8", t("ent8")], ["12", t("ent12")], ["16", t("ent16")], ["own", t("entOwn")]] }),
        fld("d-own", t("entOwnL"), "number", { step: "0.5", full: true }),
        fld("d-taken", t("taken"), "number", { step: "0.5", value: "0" }),
        fld("d-bf", t("bf"), "number", { step: "0.5", value: "0" }),
        fld("d-part", t("partM"), "select", { full: true, options: [["full", t("pFull")], ["days", t("pDays")]] })
      ]; },
      onChange: function () { var own = document.getElementById("d-own-wrap"); if (own) own.hidden = V("d-ent") !== "own"; },
      compute: function () {
        var a = P.pd(V("d-start")), b = P.pd(V("d-end"));
        if (!a || !b) return { msg: t("needDate") };
        if (b < a) return { msg: t("badEnd"), bad: true };
        var sel = V("d-ent"), ent = sel === "own" ? P.num(V("d-own")) : P.num(sel);
        if (ent == null || ent <= 0) return { msg: t("badOwn") };
        var taken = P.num(V("d-taken")) || 0, bf = P.num(V("d-bf")) || 0;
        var r = P.leave({ start: a, end: b, ent: ent, taken: taken, bf: bf, byDays: V("d-part") === "days" });
        var svc = r.months.frac > 0 ? dn(r.months.total) : String(r.months.n), bal = Math.round(r.balance * 100) / 100;
        var notes = [["warn", t("noteDays")]];
        if (r.months.n >= 12) notes.unshift(["info", t("cap")]);
        return { label: t("balLabel", { d: dstr(b) }), value: dn(bal) + " " + (lang === "ms" ? "hari" : (bal === 1 ? "day" : "days")), sub: bal < 0 ? t("balNeg") : "", head: [t("step"), t("working")],
          rows: [[t("wService"), svc + " " + t("monthsWord")], [t("wEarned"), dn(ent) + " × " + svc + " ÷ 12 = " + dn(r.earned)], [t("wBalance"), dn(r.earned) + " + " + dn(bf) + " − " + dn(taken) + " = " + dn(bal)]],
          notes: notes, carry: bal > 0 ? bal : null };
      }
    }
  };

  /* ---------- Singapore modes ---------- */
  var SG = {
    unpaid: {
      src: [["srcSal", U.MOMSAL], ["srcInc", U.MOMINC], ["srcDed", U.MOMDED]],
      fields: function () { return [
        fld("u-month", t("month"), "month", { value: curMonth() }),
        fld("u-gross", t("gross"), "number", { help: t("grossHelp") }),
        fld("u-pat", t("pattern"), "select", { full: true, help: t("patHelp"), options: patOpts() }),
        fld("u-type", t("absType"), "select", { full: true, options: [["appr", t("absAppr")], ["unauth", t("absUnauth")]] }),
        fld("u-days", t("noPayDays"), "number", { step: "0.5", help: t("unpaidHelp") }),
        fld("u-wd", t("wdOverride"), "number", { step: "0.5", help: t("wdHelp") })
      ]; },
      onChange: function () { var w = document.getElementById("u-wd-wrap"); if (w) w.hidden = V("u-type") === "unauth"; },
      compute: function () {
        var w = sgWork("u"); if (w.msg) return w;
        var g = P.cents(V("u-gross")); if (!g) return { msg: t("needSalary") };
        var u = P.num(V("u-days")); if (u == null) return { msg: t("needDays") };
        var type = V("u-type"), mname = monthName(w.mo);
        if (type === "unauth") {
          if (u < 0) return { msg: t("needDays") };
          var r = P.sgUnpaid({ g: g, u: u, type: "unauth", dpw: w.dpw });
          return { label: t("salFor", { m: mname }), value: money(r.pay), sub: t("deduct", { c: cur(), d: num2(r.ded), u: dn(u) }), head: [t("step"), t("working")],
            rows: [[t("wDaily"), "12 × " + num2(g) + " ÷ (52 × " + dn(w.dpw) + ") = " + num2(r.daily)], [t("wDed"), "12 × " + num2(g) + " × " + dn(u) + " ÷ (52 × " + dn(w.dpw) + ") = " + num2(r.ded)], [t("wPay"), num2(g) + " − " + num2(r.ded) + " = " + num2(r.pay)]],
            notes: [["info", t("sgUnauth")], ["info", t("sgRound")]] };
        }
        if (u < 0 || u > w.W) return { msg: t("badUnpaidSg"), bad: true };
        var r2 = P.sgUnpaid({ g: g, u: u, W: w.W, type: "appr", dpw: w.dpw });
        return { label: t("salFor", { m: mname }), value: money(r2.pay), sub: t("deduct", { c: cur(), d: num2(r2.ded), u: dn(u) }), head: [t("step"), t("working")],
          rows: [wdRow(w), [t("wDaysWorked"), dn(w.W) + " − " + dn(u) + " = " + dn(w.W - u)], [t("wPay"), num2(g) + " ÷ " + dn(w.W) + " × " + dn(w.W - u) + " = " + num2(r2.pay)], [t("wDed"), num2(g) + " − " + num2(r2.pay) + " = " + num2(r2.ded)]],
          notes: [["info", t("sgIncomplete")], ["info", t("sgTable")], ["info", t("sgRound")]] };
      }
    },
    part: {
      src: [["srcSal", U.MOMSAL], ["srcInc", U.MOMINC]],
      fields: function () { return [
        fld("p-month", t("month"), "month", { value: curMonth() }),
        fld("p-gross", t("gross"), "number", { help: t("grossHelp") }),
        fld("p-pat", t("pattern"), "select", { full: true, help: t("patHelp"), options: patOpts() }),
        fld("p-from", t("firstDay"), "date", { help: t("blankMonth") }),
        fld("p-to", t("lastDay"), "date", { help: t("blankEnd") }),
        fld("p-wd", t("wdOverride"), "number", { step: "0.5", full: true, help: t("wdHelp") })
      ]; },
      compute: function () {
        var w = sgWork("p"); if (w.msg) return w;
        var g = P.cents(V("p-gross")); if (!g) return { msg: t("needSalary") };
        var D = P.dim(w.mo.y, w.mo.m);
        var a = V("p-from") ? P.pd(V("p-from")) : new Date(Date.UTC(w.mo.y, w.mo.m - 1, 1));
        var b = V("p-to") ? P.pd(V("p-to")) : new Date(Date.UTC(w.mo.y, w.mo.m - 1, D));
        if (!a || !b) return { msg: t("needDate") };
        if (a < new Date(Date.UTC(w.mo.y, w.mo.m - 1, 1)) || b > new Date(Date.UTC(w.mo.y, w.mo.m - 1, D)) || a > b) return { msg: t("badRange"), bad: true };
        var worked = P.workRange(a, b, w.pat), r = P.sgPart({ g: g, W: w.W, worked: worked });
        return { label: t("salFor", { m: monthName(w.mo) }), value: money(r.pay), sub: t("paidDays", { n: dn(worked), D: dn(w.W) }), head: [t("step"), t("working")],
          rows: [wdRow(w), [t("wDaysWorked"), dstr(a) + " – " + dstr(b) + " = " + dn(worked)], [t("wPay"), num2(g) + " ÷ " + dn(w.W) + " × " + dn(worked) + " = " + num2(r.pay)]],
          notes: [["info", t("sgIncomplete")], ["info", t("sgTable")], ["info", t("sgRound")]] };
      }
    },
    raise: {
      src: [["srcSal", U.MOMSAL], ["srcInc", U.MOMINC]],
      fields: function () { return [
        fld("r-month", t("month"), "month", { value: curMonth(), full: true }),
        fld("r-old", t("oldSal") + " (S$)", "number"),
        fld("r-new", t("newSal") + " (S$)", "number"),
        fld("r-pat", t("pattern"), "select", { full: true, help: t("patHelp"), options: patOpts() }),
        fld("r-date", t("newStarts"), "date", { full: true })
      ]; },
      compute: function () {
        var mo = P.ym(V("r-month")); if (!mo) return { msg: t("needMonth") };
        var g1 = P.cents(V("r-old")), g2 = P.cents(V("r-new")), d = P.pd(V("r-date"));
        if (!g1 || !g2 || !d) return { msg: t("needNew") };
        if (d.getUTCFullYear() !== mo.y || d.getUTCMonth() + 1 !== mo.m) return { msg: t("badRaiseDate"), bad: true };
        var pat = V("r-pat"), D = P.dim(mo.y, mo.m), day = d.getUTCDate();
        var first = new Date(Date.UTC(mo.y, mo.m - 1, 1)), last = new Date(Date.UTC(mo.y, mo.m - 1, D));
        var W = P.workDays(mo.y, mo.m, pat);
        var w1 = day > 1 ? P.workRange(first, new Date(d.getTime() - 86400000), pat) : 0;
        var w2 = P.workRange(d, last, pat);
        var r = P.sgRaise({ g1: g1, g2: g2, W: W, w1: w1, w2: w2 }), mn = MON[lang][mo.m - 1], rows = [[t("wWorkDays"), dn(W)]];
        if (day > 1) rows.push(["1 – " + (day - 1) + " " + mn + " @ " + num2(g1), dn(w1), num2(r.a) + "  (" + num2(g1) + " ÷ " + dn(W) + " × " + dn(w1) + ")"]);
        rows.push([day + " – " + D + " " + mn + " @ " + num2(g2), dn(w2), num2(r.b) + "  (" + num2(g2) + " ÷ " + dn(W) + " × " + dn(w2) + ")"]);
        return { label: t("changePay", { m: monthName(mo) }), value: money(r.total), sub: "", head: [t("period"), t("daysCol"), t("amount")], rows: rows,
          notes: [["warn", t("sgRaise")], ["info", t("sgTable2")], ["info", t("sgRound")]] };
      }
    },
    backpay: {
      src: [["srcSal", U.MOMSAL], ["srcInc", U.MOMINC], ["srcDed", U.MOMDED]],
      fields: function () { return [
        fld("b-old", t("oldSal") + " (S$)", "number"),
        fld("b-new", t("newSal") + " (S$)", "number"),
        fld("b-pat", t("pattern"), "select", { full: true, help: t("patHelp"), options: patOpts() }),
        fld("b-date", t("backStarts"), "date", { full: true }),
        fld("b-to", t("backTo"), "month", { value: curMonth(), full: true })
      ]; },
      compute: function () {
        var g1 = P.cents(V("b-old")), g2 = P.cents(V("b-new")), d = P.pd(V("b-date")), to = P.ym(V("b-to"));
        if (!g1 || !g2 || !d || !to) return { msg: t("needBack") };
        var from = { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1 }, bl = backList(from, to);
        if (bl.n < 1) return { msg: t("badBack"), bad: true };
        if (bl.n > 36) return { msg: t("tooMany"), bad: true };
        var pat = V("b-pat"), rows = [], total = 0;
        bl.list.forEach(function (mo, i) {
          var D = P.dim(mo.y, mo.m), W = P.workDays(mo.y, mo.m, pat), lbl = MON[lang][mo.m - 1] + " " + mo.y, diff, days, calc;
          if (i === 0) {
            var first = new Date(Date.UTC(mo.y, mo.m - 1, 1)), last = new Date(Date.UTC(mo.y, mo.m - 1, D)), day = d.getUTCDate();
            var w1 = day > 1 ? P.workRange(first, new Date(d.getTime() - 86400000), pat) : 0;
            var w2 = P.workRange(d, last, pat);
            var r = P.sgRaise({ g1: g1, g2: g2, W: W, w1: w1, w2: w2 });
            diff = r.total - g1; days = dn(w2) + " / " + dn(W);
            calc = num2(r.a) + " + " + num2(r.b) + " − " + num2(g1);
          } else {
            diff = g2 - g1; days = t("backFull");
            calc = num2(g2) + " − " + num2(g1);
          }
          total += diff;
          rows.push([lbl, days, num2(diff) + "  (" + calc + ")"]);
        });
        var notes = [["warn", t("sgRaise")], ["info", t("sgTable2")], ["info", t("backStat")], ["info", t("sgRound")]];
        if (total < 0) notes.push(["warn", t("backOver")]);
        return backResult(total, bl.n, rows, notes);
      }
    },
    encash: {
      src: [["srcSal", U.MOMSAL], ["srcTerm", U.MOMTERM]],
      fields: function () { return [
        fld("e-gross", t("gross"), "number", { full: true, help: t("grossHelp") }),
        fld("e-pat", t("pattern"), "select", { full: true, help: t("patHelp"), options: patOpts() }),
        fld("e-days", t("encDays"), "number", { step: "0.01", full: true, help: t("encHelp"), value: carryDays })
      ]; },
      after: function () { return el("p", null, [el("a", { href: "#sg-balance", text: t("needDaysLink") })]); },
      compute: function () {
        var g = P.cents(V("e-gross")); if (!g) return { msg: t("needSalary") };
        var n = P.num(V("e-days")); if (n == null || n <= 0) return { msg: t("needDays") };
        var dpw = parseFloat(V("e-pat")), r = P.sgEncash({ g: g, dpw: dpw, days: n });
        return { label: t("encLabel"), value: money(r.amount), sub: t("encSub", { n: dn(n) }), head: [t("step"), t("working")],
          rows: [[t("wDaily"), "12 × " + num2(g) + " ÷ (52 × " + dn(dpw) + ") = " + num2(r.daily)], [t("encLabel"), "12 × " + num2(g) + " × " + dn(n) + " ÷ (52 × " + dn(dpw) + ") = " + num2(r.amount)]],
          notes: [["info", t("noteEncDays")], ["warn", t("sgEnc")]] };
      }
    },
    balance: {
      src: [["srcAL", U.MOMAL], ["srcTerm", U.MOMTERM]],
      fields: function () {
        var ys = [["1", t("yos1")], ["2", t("yos2")], ["3", t("yos3")]];
        for (var i = 4; i <= 7; i++) ys.push([String(i), t("yosN", { n: i, d: 6 + i })]);
        ys.push(["8", t("yos8")]);
        return [
          fld("b-start", t("startDate"), "date", { help: t("startHelpSg") }),
          fld("b-end", t("endDate"), "date", { help: t("endHelp") }),
          fld("b-yos", t("yos"), "select", { full: true, help: t("yosHelp"), options: ys }),
          fld("b-excl", t("excl"), "number", { step: "1", full: true, value: "0", help: t("exclHelp") }),
          fld("b-taken", t("taken"), "number", { step: "0.5", value: "0" }),
          fld("b-bf", t("bf"), "number", { step: "0.5", value: "0" })
        ];
      },
      compute: function () {
        var a = P.pd(V("b-start")), b = P.pd(V("b-end"));
        if (!a || !b) return { msg: t("needDate") };
        if (b < a) return { msg: t("badEnd"), bad: true };
        var y = parseInt(V("b-yos"), 10), ent = Math.min(6 + y, 14);
        var excl = Math.max(0, Math.floor(P.num(V("b-excl")) || 0)), taken = P.num(V("b-taken")) || 0, bf = P.num(V("b-bf")) || 0;
        var r = P.sgLeave({ start: a, end: b, ent: ent, excl: excl, taken: taken, bf: bf });
        var bal = Math.round(r.balance * 100) / 100;
        var unit = lang === "ms" ? "hari" : (bal === 1 ? "day" : "days");
        var rows = [[t("wService"), r.n + " " + t("monthsWord") + (excl ? " − " + excl + " = " + r.eff : "")]];
        if (!r.eligible) {
          return { label: t("balLabel", { d: dstr(b) }), value: dn(bal) + " " + unit, sub: t("notElig"), head: [t("step"), t("working")], rows: rows, notes: [["info", t("sgBal")]], carry: null };
        }
        rows.push([t("wProRata"), r.eff >= 12 ? dn(ent) : r.eff + " ÷ 12 × " + ent + " = " + dn(r.eff * ent / 12) + " → " + r.pr]);
        rows.push([t("wBalance"), r.pr + " + " + dn(bf) + " − " + dn(taken) + " = " + dn(bal)]);
        return { label: t("balLabel", { d: dstr(b) }), value: dn(bal) + " " + unit, sub: bal < 0 ? t("balNeg") : "", head: [t("step"), t("working")], rows: rows,
          notes: [["info", t("sgBal")], ["warn", t("noteDays")]], carry: bal > 0 ? bal : null };
      }
    }
  };

  /* ---------- Working days (both countries) ---------- */
  var WD = {
    src: [["srcSal", U.MOMSAL], ["srcInc", U.MOMINC]],
    fields: function () { return [
      fld("w-month", t("month"), "month", { value: curMonth() }),
      fld("w-pat", t("pattern"), "select", { help: t("patHelp"), options: patOpts() })
    ]; },
    compute: function () {
      var mo = P.ym(V("w-month")); if (!mo) return { msg: t("needMonth") };
      var pat = V("w-pat"), W = P.workDays(mo.y, mo.m, pat);
      return { label: t("wdLabel", { m: monthName(mo) }), value: dn(W), sub: t("wdSub", { p: pat }), head: [t("wdHead"), t("daysCol")],
        rows: [[t("calDays"), String(P.dim(mo.y, mo.m))], [t("sundays"), String(P.countDow(mo.y, mo.m, 0))], [t("saturdays"), String(P.countDow(mo.y, mo.m, 6))],
          [t("wd5"), dn(P.workDays(mo.y, mo.m, "5"))], [t("wd55"), dn(P.workDays(mo.y, mo.m, "5.5"))], [t("wd6"), dn(P.workDays(mo.y, mo.m, "6"))]],
        notes: [["info", t("wdNote")]] };
    }
  };
  function modeFor(c, id) { if (id === "workdays") return WD; return (c === "sg" ? SG : MY)[id]; }
  function srcFor(c, id) {
    var m = modeFor(c, id), s = m.src;
    if (id === "workdays" && c === "my") return [["srcAct", U.EA]];
    return s;
  }

  /* ---------- views ---------- */
  function countrySwitch(page) {
    var wrap = el("div", { class: "cswitch", role: "group", "aria-label": t("country") });
    ["my", "sg"].forEach(function (c) {
      var b = el("button", { type: "button", "aria-pressed": c === cty ? "true" : "false", text: t(c) });
      b.addEventListener("click", function () { if (c !== cty) location.hash = "#" + c + "-" + page; });
      wrap.appendChild(b);
    });
    return wrap;
  }
  function viewHome() {
    var f = el("div");
    f.appendChild(el("p", { class: "tag", text: t("tagline") }));
    f.appendChild(el("p", { class: "label", text: t("country") }));
    f.appendChild(countrySwitch("home"));
    f.appendChild(el("p", { class: "label", text: t("workspace") }));
    f.appendChild(el("h1", { class: "h1", text: t("heroTitle") }));
    var grid = el("div", { class: "tiles" });
    ORDER.forEach(function (id) {
      grid.appendChild(el("a", { class: "tile", href: "#" + cty + "-" + id }, [icon(ICON[id]), el("span", { class: "tt", text: t("t_" + id) }), el("span", { class: "ts", text: t("s_" + id) })]));
    });
    f.appendChild(grid);
    f.appendChild(el("div", { class: "more", text: t("more") }));
    f.appendChild(el("p", { class: "sub", text: cty === "sg" ? t("noteSg") : t("noteMy") }));
    f.appendChild(el("p", { class: "label" }, [el("a", { href: FIRSTHIRE, target: "_blank", rel: "noopener noreferrer", text: t("guide") })]));
    return f;
  }

  function viewMode(id) {
    var m = modeFor(cty, id);
    var f = el("div");
    f.appendChild(el("a", { class: "back", href: "#" + cty + "-home" }, [icon(ICON.back), el("span", { text: t("home") })]));
    f.appendChild(countrySwitch(id));
    f.appendChild(el("h1", { class: "h1", text: t("t_" + id) }));
    f.appendChild(el("p", { class: "lead", text: t("s_" + id) }));
    f.appendChild(el("div", { class: "card" }, [el("div", { class: "grid2" }, m.fields())]));
    if (m.after) f.appendChild(m.after());
    var out = el("div", { "aria-live": "polite" });
    f.appendChild(out);
    var st = el("p", { class: "status", role: "status" });
    var holder = { text: "" };

    function render() {
      out.textContent = ""; st.textContent = "";
      if (m.onChange) m.onChange();
      var r = m.compute();
      if (r.msg) { out.appendChild(el("div", { class: "res " + (r.bad ? "bad" : "hint") }, [el("div", { class: "rl", text: r.msg })])); holder.text = ""; return; }
      var box = el("div", { class: "res" }, [el("div", { class: "rl", text: r.label }), el("div", { class: "rv", text: r.value })]);
      if (r.sub) box.appendChild(el("div", { class: "rs", text: r.sub }));
      out.appendChild(box);
      var tb = el("table"), hr = el("tr");
      r.head.forEach(function (h) { hr.appendChild(el("th", { scope: "col", text: h })); });
      tb.appendChild(el("thead", null, [hr]));
      var body = el("tbody");
      r.rows.forEach(function (row) { var tr = el("tr"); row.forEach(function (c) { tr.appendChild(el("td", { text: c })); }); body.appendChild(tr); });
      tb.appendChild(body);
      out.appendChild(el("div", { class: "tw" }, [tb]));
      var tools = el("div", { class: "tools" });
      var cp = el("button", { type: "button", class: "btn", text: t("copy") });
      cp.addEventListener("click", function () { copyText(holder.text, st); });
      tools.appendChild(cp);
      if (r.carry) {
        var use = el("button", { type: "button", class: "btn primary", text: t("useEnc") });
        use.addEventListener("click", function () { carryDays = String(r.carry); location.hash = "#" + cty + "-encash"; });
        tools.appendChild(use);
      }
      out.appendChild(tools); out.appendChild(st);
      r.notes.forEach(function (n) { out.appendChild(el("div", { class: "note " + n[0] }, [el("p", { text: n[1] })])); });
      var lines = ["Calquro | " + t(cty) + " | " + t("t_" + id), r.label + ": " + r.value];
      if (r.sub) lines.push(r.sub);
      r.rows.forEach(function (row) { lines.push(row.join(" | ")); });
      holder.text = lines.join("\n");
    }
    f.addEventListener("input", render);
    f.addEventListener("change", render);
    var src = el("div", { class: "src" }, [el("strong", { text: t("sources") })]);
    var ul = el("ul");
    srcFor(cty, id).forEach(function (s) { ul.appendChild(el("li", null, [el("a", { href: s[1], target: "_blank", rel: "noopener noreferrer", text: t(s[0]) })])); });
    src.appendChild(ul);
    f.appendChild(src);
    setTimeout(render, 0);
    return f;
  }

  function route() {
    var raw = (location.hash || "").replace(/^#/, "") || "home";
    var m = /^(my|sg)-(.+)$/.exec(raw), page;
    if (m) { cty = m[1]; page = m[2]; safeSet("cq-country", cty); }
    else { var sc = safeGet("cq-country"); cty = sc === "sg" ? "sg" : "my"; page = raw; }
    var view;
    if (ORDER.indexOf(page) > -1) view = viewMode(page); else { page = "home"; view = viewHome(); }
    app.textContent = "";
    app.appendChild(view);
    document.title = (page === "home" ? "" : t("t_" + page) + " | ") + "Calquro";
    window.scrollTo(0, 0);
    foot.textContent = "";
    foot.appendChild(el("p", { text: t("disclaimer") }));
    if (lang === "ms") foot.appendChild(el("p", { text: t("translation") }));
    if (page !== "encash") carryDays = "";
  }
  function setLang(l, remember) {
    lang = l;
    document.documentElement.lang = l;
    document.querySelectorAll(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-lang") === l ? "true" : "false"); });
    if (remember) safeSet("pm-lang", l);
    route();
  }
  document.querySelectorAll(".lang button").forEach(function (b) { b.addEventListener("click", function () { setLang(b.getAttribute("data-lang"), true); }); });
  window.addEventListener("hashchange", route);
  var stored = safeGet("pm-lang");
  setLang(stored === "ms" || stored === "en" ? stored : ((navigator.language || "en").toLowerCase().indexOf("ms") === 0 ? "ms" : "en"), false);
})();
