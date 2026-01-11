const questions = [
  {
    question:
      "Aşağıdakılardan hansı halda hər bir şəxsin müdafiəçinin köməyindən istifadə etmək hüququ vardır?",
    answers: [
      "Dövlət orqanları tərəfindən tutulduğu, həbsə alındığı, cinayət törədilməsində təqsirləndiyi andan müdafiəçinin köməyindən istifadə etmək hüququ vardır",
      "Səlahiyyətli dövlət orqanları tərəfindən tutulduğu, həbsə alındığı, cinayət törədilməsində təqsirləndiyi andan müdafiəçinin köməyindən istifadə etmək hüququ vardır",
      "Dövlət orqanları tərəfindən tutulduğu, həbsə alındığı, cinayət törədilməsində ittiham olunduğu andan müdafiəçinin köməyindən istifadə etmək hüququ vardır",
      "Səlahiyyətli dövlət orqanları tərəfindən tutulduğu, həbsə alındığı, cinayət törədilməsində ittiham olunduğu andan müdafiəçinin köməyindən istifadə etmək hüququ vardır",
    ],
    correct: 3, // D
  },
  {
    question: "Təqsirsizlik prezumpsiyası nədir?",
    answers: [
      "Cinayətin törədilməsində təqsirləndirilən hər bir şəxsin, onun təqsiri qanunla nəzərdə tutulan qaydada sübuta yetirilibsə və bu barədə məhkəmənin hökmü varsa təqsirsiz sayılır",
      "Cinayətin törədilməsində təqsirləndirilən hər bir şəxs, onun təqsiri sübuta yetirilməyibsə və bu barədə məhkəmənin qanuni qüvvəyə minmiş hökmü yoxdursa, təqsirsiz sayılır",
      "Cinayətin törədilməsində təqsirləndirilən hər bir şəxs, onun təqsiri qanunla nəzərdə tutulan qaydada sübuta yetirilməyibsə və bu barədə məhkəmənin qanuni qüvvəyə minmiş hökmü yoxdursa təqsirsiz sayılır",
      "Cinayətin törədilməsində təqsirləndirilən hər bir şəxs, onun təqsiri qanunla nəzərdə tutulan qaydada sübuta yetirilibsə və bu barədə məhkəmənin qanuni qüvvəyə minmiş hökmü yoxdursa, təqsirsiz sayılır",
    ],
    correct: 2, // C
  },
  {
    question: "Nə olmasa kimsə cinayətdə təqsirli sayıla bilməz?",
    answers: [
      "Məhkəmənin qərarı",
      "Məhkəmə hökmü",
      "Sübutlar",
      "Məhkəmənin qanuni qüvvəyə minmiş hökmü",
    ],
    correct: 1, // B
  },
  {
    question: "Məhkəməyə təkrar müraciət hüququna aiddir:",
    answers: [
      "Məhkəmənin məhkum etdiyi hər bir şəxsin öz barəsində çıxarılmış hökmə yuxarı məhkəmədə yenidən baxılması, habelə özünün əfv edilməsi və cəzasının yüngülləşdirilməsi haqqında müraciət etmək hüququ vardır",
      "Məhkəmənin məhkum etdiyi hər bir şəxsin öz barəsində çıxarılmış hökmə qanunla həmin məhkəmədə yenidən baxılması, habelə özünün əfv edilməsi və cəzasının yüngülləşdirilməsi haqqında müraciət etmək hüququ vardır",
      "Məhkəmənin məhkum etdiyi hər bir şəxsin öz barəsində çıxarılmış qərara qanunla nəzərdə tutulan qaydada yuxarı məhkəmədə yenidən baxılması, habelə özünün əfv edilməsi və cəzasının yüngülləşdirilməsi haqqında müraciət etmək hüququ vardır",
      "Məhkəmənin məhkum etdiyi hər bir şəxsin öz barəsində çıxarılmış hökmə qanunla nəzərdə tutulan qaydada yuxarı məhkəmədə yenidən baxılması, habelə özünün əfv edilməsi və cəzasının yüngülləşdirilməsi haqqında müraciət etmək hüququ vardır",
    ],
    correct: 3, // D
  },
  {
    question:
      "Səlahiyyətli dövlət orqanlarının tutduğu, həbsə aldığı, cinayət törədilməsində təqsirləndirdiyi hər bir şəxsə nə izah edilir?",
    answers: [
      "Dərhal onun hüquqları bildirilir və tutulmasının, həbsə alınmasının və cinayət məsuliyyətinə cəlb edilməsinin səbəbləri izah edilir",
      "Dərhal onun hüquqları bildirilir və tutulmasının, həbsə alınmasının və cinayət törədilməsində təqsirləndirilməyin səbəbləri izah edilir",
      "Dərhal onun hüquqları bildirilir və saxlanmasının, həbsə alınmasının və cinayət törədilməsində təqsirləndirilməsinin səbəbləri izah edilir",
      "Yalnız məhkəmə dinləmələri zamanı onun hüquqları bildirilir və tutulmasının, həbsə alınmasının və cinayət məsuliyyətinə cəlb edilməsinin səbəbləri izah edilir",
    ],
    correct: 0, // A
  },
  {
    question:
      "Cinayət törədilməsində təqsirləndirilən hər bir şəxs nə zaman dinlənilməlidir?",
    answers: [
      "Həbs olunmazdan əvvəl",
      "Tutulmazdan əvvəl",
      "Məhkum edilməzdən əvvəl",
      "Məhkəmə qərarı verilməzdən əvvəl",
    ],
    correct: 2, // C
  },
  {
    question:
      "Hər kəsin dövlət orqanlarının ona münasibətdə hansı hüququ vardır?",
    answers: [
      "Özbaşınalığı istisna edən vicdanlı davranışına",
      "Özbaşınılığı istisna edən vicdanlı davranış",
      "Özbaşınalığı istisna edən vicdanlı davranış",
      "Özbaşınalığı istisna edən vicdanlı davranışın",
    ],
    correct: 0, // A
  },
  {
    question: "Aşağıdakılardan hansı düzgündür?",
    answers: [
      "Dövlət, qulluqçularla ilə birlikdə, dövlət qulluqçularının qanuna zidd hərəkətləri və hərəkətsizliyi nəticəsində insan hüquq və azadlıqlarına dəymiş ziyana görə və onların təminatının pozulmasına görə maddi məsuliyyət daşıyır",
      "Dövlət, dövlət qulluqçuları ilə birlikdə, dövlət qulluqçularının qanuna zidd hərəkətləri və hərəkətsizliyi nəticəsində insan hüquq və azadlıqlarına dəymiş ziyana görə və onların təminatının pozulmasına görə mülki məsuliyyət daşıyır",
      "Dövlət, dövlət qulluqçuları ilə birlikdə, dövlət qulluqçularının qanuna zidd hərəkətləri və hərəkətsizliyi nəticəsində insan hüquq və azadlıqlarına dəymiş ziyana görə və onların təminatının pozulmasına görə maddi məsuliyyət daşıyır",
      "Dövlət, dövlət qulluqçuları ilə birlikdə, dövlət qulluqçularının qanuna zidd hərəkətləri və hərəkətsizliyi nəticəsində insan hüquq və azadlıqlarına dəymiş ziyana görə və onların təminatının pozulmasına görə cinayət məsuliyyət daşıyır",
    ],
    correct: 1, // B
  },
  {
    question:
      "Əcnəbilər və vətəndaşlığı olmayan şəxslər AR-da olarkən, nələrdə başqa hal nəzərdə tutulmayıbsa, AR-nın vətəndaşları ilə bərabər bütün hüquqlardan istifadə edə bilər və bütün vəzifələri yerinə yetirməlidirlər?",
    answers: [
      "Qanunla və ya AR-nın tərəfdar çıxdığı beynəlxalq müqavilə ilə",
      "Qanunla və ya beynəlxalq müqavilə ilə",
      "Beynəlxalq hüquq normaları və AR-nın qanunları",
      "AR-nın tərəfdar çıxdığı beynəlxalq hüquq normaları və qanun",
    ],
    correct: 0, // A
  },
  {
    question:
      "Azərbaycan Respublikasının Konstitusiyasına əsasən vətəndaşların vəzifələrinin əsası ilə bağlı doğrudur:",
    answers: [
      "Qanunu bilməmək məsuliyyətdən azad edir",
      "Hər bir şəxs Azərbaycan Respublikasının Konstitusiyasına və qanunlarına əməl etməlidir",
      "Hər kəsin üzərinə vəzifələr yalnız bu Konstitusiya ilə qoyula bilər",
      "Hər kəsin üzərinə vəzifələr yalnız qanunla qoyula bilər",
    ],
    correct: 1, // B
  },
  {
    question:
      "Azərbaycan Respublikasının Konstitusiyasına əsasən Milli Məclisin deputatı hansı halda mandatından məhrum edilir?",
    answers: [
      "Etik davranış qaydalarını pozduqda",
      "Səsvermə hüququnu şəxsən həyata keçirmədikdə",
      "Yaradıcılıq fəaliyyəti ilə məşğul olduqda",
      "Öz səlahiyyətlərini müvəqqəti icra edə bilmədikdə",
    ],
    correct: 1, // B
  },
  {
    question:
      "Ali məktəbdə dərs deyən şəxsin deputatlığa namizədliyi ilə bağlı doğru variantı seçin:",
    answers: [
      "Məhkəmə iddianı rədd etməlidir, çünki ödənişli fəaliyyət maneədir",
      "MSK diskresion səlahiyyətə malikdir",
      "MSK-nın imtinası Konstitusiyaya uyğundur",
      "MSK-nın imtinası Konstitusiyaya ziddir",
    ],
    correct: 3, // D
  },
  {
    question: "Azərbaycan Respublikasının Konstitusiyasına əsasən doğrudur:",
    answers: [
      "Hüquq və azadlıqlar heç vaxt məhdudlaşdırıla bilməz",
      "Bu mübahisələri Prezident həll edir",
      "İnsan və vətəndaş hüquq və azadlıqlarını gözləmək məhkəmə hakimiyyətinin borcudur",
      "Hüquqlar dövlət tərəfindən mütənasib olmalıdır",
    ],
    correct: 2, // C
  },
  {
    question:
      "Azərbaycan Respublikasının Konstitusiyasına əsasən vətəndaşların əsas vəzifələrinə aiddir:",
    answers: [
      "Cəmiyyət və dövlətin siyasi həyatında iştirak",
      "Məhkəmə aidiyyatının dəyişdirilməsinə yol verilməməsi",
      "Dövlət rəmzlərinə hörmət",
      "Şərəf və ləyaqətin müdafiəsi",
    ],
    correct: 2, // C
  },
  {
    question: "Vətəni müdafiə maddəsinə aid deyildir:",
    answers: [
      "Vətənə sədaqət müqəddəsdir",
      "Alternativ xidmətə yol verilir",
      "Vətəni müdafiə hər bir vətəndaşın borcudur",
      "Vətəndaşlar hərbi xidmət keçirlər",
    ],
    correct: 0, // A
  },
  {
    question:
      "Heç kəs törədildiyi zaman hansı pozuntu sayılmayan əmələ görə məsuliyyət daşımır?",
    answers: [
      "Qanun pozuntusu",
      "Hüquq pozuntusu",
      "Cinayət pozuntusu",
      "Konstitusiya pozuntusu",
    ],
    correct: 1, // B
  },
  {
    question: "Hər kəsin üzərinə vəzifələr nə ilə qoyula bilər?",
    answers: [
      "Konstitusiya ilə və ya qanunla",
      "Konstitusiya ilə və ya yalnız qanunla",
      "Yalnız Konstitusiya ilə və ya qanunla",
      "Yalnız Konstitusiya qanunu ilə",
    ],
    correct: 2, // C
  },
  {
    question: "Vergilərlə bağlı düzgün variant hansıdır?",
    answers: [
      "Vergiləri və başqa ödənişləri ödəmək borcdur",
      "Vergiləri və başqa dövlət ödənişlərini ödəmək borcdur",
      "Qanunla müəyyən edilmiş vergiləri ödəmək borcdur",
      "Qanunla müəyyən edilmiş vergiləri və dövlət ödənişlərini tam və vaxtında ödəmək borcdur",
    ],
    correct: 3, // D
  },
  {
    question: "Aşağıdakılardan hansı düzgündür?",
    answers: [
      "Seçilmə yolu ilə qanunvericilik orqanında işləyən və dövlətə qarşı cinayətdə məhkum olunan şəxs bir daha həmin vəzifəni tuta bilməz",
      "Bütün hakimiyyət orqanları üçün eynidir",
      "Yalnız icra hakimiyyətinə aiddir",
      "Yalnız məhkəmə hakimiyyətinə aiddir",
    ],
    correct: 0, // A
  },
  {
    question:
      "Hansı hallarda həqiqi hərbi xidmətin alternativ xidmətlə əvəz olunmasına yol verilir?",
    answers: [
      "Vətəndaşların əqidəsi həqiqi hərbi xidmət keçməyə ziddirsə, qanunla müəyyən edilmiş hallarda",
      "Vətəndaşların əqidəsi hərbi xidmət keçməyə ziddirsə, qanunla müəyyən edilmiş hallarda",
      "Vətəndaşların əqidəsi həqiqi hərbi xidmət keçməyə ziddirsə",
      "Vətəndaşların əqidəsi hərbi xidmət keçməyə ziddirsə",
    ],
    correct: 0, // A
  },
  {
    question: "Məsuliyyət nədir?",
    answers: [
      "Konstitusiyanın və qanunların pozulması məsuliyyətə səbəb olur",
      "Konstitusiyada nəzərdə tutulan hüquqlardan sui-istifadə məsuliyyət yaradır",
      "Konstitusiyanın pozulması məsuliyyətə səbəb olur",
      "Konstitusiyanın və qanunların pozulması, hüquqlardan sui-istifadə və vəzifələrin yerinə yetirilməməsi qanunla müəyyən edilən məsuliyyətə səbəb olur",
    ],
    correct: 3, // D
  },
  {
    question:
      "AR Milli Məclisinin deputatlarının seçkilərinin əsasları hansılardır?",
    answers: [
      "Majoritar seçki sistemi əsasında şəxsi və gizli seçki",
      "Majoritar seçki sistemi əsasında ümumi və bərabər seçki",
      "Majoritar seçki sistemi, ümumi, bərabər və birbaşa seçki hüququ əsasında sərbəst, şəxsi və gizli səsvermə yolu ilə",
      "Majoritar seçki hüquqi əsasında seçilirlər",
    ],
    correct: 2, // C
  },
  {
    question:
      "Hansı halda AR Milli Məclisinin çağırışının səlahiyyət müddəti uzadılır?",
    answers: [
      "Müharibə və fövqəladə vəziyyət zamanı",
      "Müharibə şəraitində hərbi əməliyyatların aparılması seçkiləri mümkün etmədikdə",
      "Hərbi vəziyyət zamanı",
      "Yalnız müharibə şəraitində",
    ],
    correct: 1, // B
  },
  {
    question:
      "AR Milli Məclisinin çağırışının səlahiyyət müddətinin uzadılması barədə qərar hansı qaydada qəbul olunur?",
    answers: [
      "MSK tərəfindən",
      "Seçki orqanı tərəfindən",
      "Konstitusiya Məhkəməsi tərəfindən",
      "Referendumun keçirilməsini təmin edən dövlət orqanının müraciəti əsasında Konstitusiya Məhkəməsi tərəfindən",
    ],
    correct: 3, // D
  },
  {
    question:
      "AR Milli Məclisinin hər çağırışının seçkiləri nə zaman keçirilir?",
    answers: [
      "Hər beş ildən bir noyabrın ikinci bazar günü",
      "Hər beş ildən bir noyabrın birinci bazar günü",
      "Hər beş ildən bir noyabrın 1-i",
      "Hər beş ildən bir oktyabrın ikinci bazar günü",
    ],
    correct: 1, // B
  },
  {
    question: "Kimlər AR Milli Məclisinin deputatı seçilə bilər?",
    answers: [
      "Seçkilərdə iştirak etmək hüququna malik olan hər bir AR vətəndaşı qanunla müəyyən edilmiş qaydada",
      "Seçkilərdə iştirak etmək hüququ olan hər bir şəxs",
      "Fəaliyyət qabiliyyətsizliyi olmayan şəxslər",
      "Yalnız ali təhsilli şəxslər",
    ],
    correct: 0, // A
  },
  {
    question: "Kimlər AR-nın Milli Məclisinə deputat seçilə bilməzlər?",
    answers: ["1,3,4", "1,6", "1,3,4,5", "1,3,5,6"],
    correct: 1, // B
  },
  {
    question: "Aşağıdakılardan hansı doğrudur?",
    answers: [
      "Seçkilərin nəticələrini Konstitusiya Məhkəməsi yoxlayır",
      "Seçkilərin nəticələrinin düzgünlüyünü qanunla müəyyən olunmuş qaydada AR-nın Konstitusiya Məhkəməsi yoxlayır və təsdiq edir",
      "Konstitusiya Məhkəməsi təqdimat verir",
      "Yalnız Konstitusiya Məhkəməsi yoxlayır",
    ],
    correct: 1, // B
  },
  {
    question:
      "AR Milli Məclisinin növbədənkənar sessiyalarını kim və hansı əsasla çağırır?",
    answers: [
      "Prezidentin tələbi və 83 deputat",
      "Prezidentin təklifi və 42 deputat",
      "Prezidentin tələbi və ya 42 deputatın tələbi ilə",
      "Prezidentin tələbi və 42 deputatın təklifi ilə",
    ],
    correct: 2, // C
  },
  {
    question: "AR Milli Məclisinin sessiyalarının iclasları necə keçirilir?",
    answers: ["Açıq", "Qapalı", "Açıq və qapalı", "Yalnız açıq"],
    correct: 0, // A
  },
  {
    question: "Aşağıdakılardan hansı düzgündür?",
    answers: [
      "Qapalı iclas mütləq keçirilir",
      "83 deputatın tələbi və ya Prezidentin təklifi ilə qapalı iclas keçirilə bilər",
      "Yalnız Prezidentin tələbi ilə",
      "63 deputatın tələbi ilə",
    ],
    correct: 1, // B
  },
  {
    question:
      "AR Milli Məclisinin deputatlığından məhrumetmə haqqında qərar nə ilə müəyyən edilmiş qaydada qəbul edilir?",
    answers: ["Konstitusiya", "Qərar", "Qanun", "Konstitusiya və qanun"],
    correct: 2, // C
  },
  {
    question: "33. AR Milli Məclisinin deputatı hansı halda tutula bilər?",
    answers: [
      "Cinayət törətdikdə və məhkəmənin qanuni qüvvəyə minmiş hökmü olduqda",
      "Cinayət başında yaxalanarsa",
      "Cinayət törətdikdə",
      "Cinayət törətdikdə və məhkəmənin qərarı olduqda",
    ],
    correct: 1, // B
  },
  {
    question: "34. Aşağıdakılardan hansı düzgündür?",
    answers: [
      "Səlahiyyət müddəti ərzində AR Milli Məclisi deputatı toxunulmazdır",
      "Səlahiyyət müddəti ərzində AR Milli Məclisi deputatı şəxsi toxunulmazlıq hüququna malikdir",
      "Səlahiyyət müddəti ərzində AR Milli Məclisi deputatının şəxsiyyəti toxunulmazdır",
      "Bütün hallarda AR Milli Məclisi deputatının şəxsiyyəti toxunulmazdır",
    ],
    correct: 2, // C
  },
  {
    question:
      "35. AR Milli Məclisinin deputatının toxunulmazlığına xitam verilməsi prosedurunu seçin:",
    answers: [
      "AR Milli Məclisinin deputatının toxunulmazlığına AR Milli Məclisinin təqdimatına əsasən AR Baş prokurorunun qərarı ilə xitam verilə bilər",
      "AR Milli Məclisinin deputatının toxunulmazlığına AR Baş prokurorunun təqdimatına əsasən AR Milli Məclisinin qərarı ilə xitam verilməlidir",
      "AR Milli Məclisinin deputatının toxunulmazlığına AR Baş prokurorunun təqdimatına əsasən AR Milli Məclisinin qərarı ilə xitam verilir",
      "AR Milli Məclisinin deputatının toxunulmazlığına yalnız AR Baş prokurorunun təqdimatına əsasən AR Milli Məclisinin qərarı ilə xitam verilə bilər",
    ],
    correct: 3, // D
  },
  {
    question: "36. AR Milli Məclisinin işinin təşkilinə aiddir:",
    answers: [
      "Öz iş qaydasını müəyyən edir və Milli Məclisin müvafiq orqanlarını yaradır, o cümlədən öz sədrini və onun müavinlərini seçir, komitələr və komissiyalar təşkil edir, Hesablama palatası yaradır",
      "Öz iş qaydasını müəyyən edir və Milli Məclisin orqanlarını yaradır, o cümlədən öz sədrini və onun müavinlərini seçir, komitələr və komissiyalar təşkil edir, Hesablama palatası yaradır",
      "Öz iş qaydasını müəyyən edir və Milli Məclisin müvafiq orqanlarını təşkil edir, o cümlədən öz sədrini və onun müavinlərini seçir, komitələr və komissiyalar yaradır, Hesablama palatası yaradır",
      "Öz iş qaydasını müəyyən edir və Milli Məclisin orqanlarını yaradır, o cümlədən öz sədrini və onun müavini seçir, komitələr və komissiyalar təşkil edir, Hesablama palatası yaradır",
    ],
    correct: 0, // A
  },
  {
    question:
      "37. Qanunlarda və AR Milli Məclisinin qərarlarında icra hakimiyyəti və məhkəmə orqanlarına:",
    answers: [
      "Tapşırıqlar nəzərdə tutula bilməz",
      "Konkret tapşırqlar verilə bilməz",
      "Konkret tapşıqırıqlar tutula bilməz",
      "Konkret tapşırıqlar nəzərdə tutula bilməz",
    ],
    correct: 3, // D
  },
];
// dəyişənlər
let currentIndex = 0;
let score = 0;
let time = 20;
let timer;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const timerEl = document.getElementById("timer");
const nextBtn = document.getElementById("next");
const resultEl = document.getElementById("result");
const scoreEl = document.getElementById("score");
const restartBtn = document.getElementById("restart");

// Başla
startQuiz();

function startQuiz() {
  // random sırala
  questions.sort(() => Math.random() - 0.5);
  currentIndex = 0;
  score = 0;
  resultEl.style.display = "none";
  nextBtn.style.display = "inline-block";
  loadQuestion();
}

function loadQuestion() {
  clearInterval(timer);
  time = 20;
  timerEl.textContent = time;
  nextBtn.disabled = true;
  answersEl.innerHTML = "";

  const q = questions[currentIndex];
  questionEl.textContent = q.question;

  q.answers.forEach((answer, i) => {
    const btn = document.createElement("button");
    btn.textContent = answer;
    btn.onclick = () => selectAnswer(btn, i);
    answersEl.appendChild(btn);
  });

  timer = setInterval(countdown, 1000);
}

function countdown() {
  time--;
  timerEl.textContent = time;
  if (time === 0) {
    clearInterval(timer);
    showCorrect();
    disableButtons();
    nextBtn.disabled = false;
  }
}

function selectAnswer(button, selected) {
  clearInterval(timer);
  disableButtons();

  const correctIndex = questions[currentIndex].correct;

  if (selected === correctIndex) {
    button.classList.add("correct");
    score++;
  } else {
    button.classList.add("wrong");
    showCorrect();
  }

  nextBtn.disabled = false;
}

function showCorrect() {
  const correctIndex = questions[currentIndex].correct;
  answersEl.children[correctIndex].classList.add("correct");
}

function disableButtons() {
  [...answersEl.children].forEach(btn => btn.disabled = true);
}

nextBtn.onclick = () => {
  currentIndex++;
  if (currentIndex < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
};

function showResult() {
  questionEl.textContent = "";
  answersEl.innerHTML = "";
  nextBtn.style.display = "none";
  timerEl.textContent = "";

  resultEl.style.display = "block";
  scoreEl.textContent = `Doğru cavablar: ${score} / ${questions.length}\nSəhv cavablar: ${questions.length - score}`;
}

restartBtn.onclick = () => startQuiz();