"use strict";
// const ad = prompt("adinizi daxil edin");
// const soyad = prompt("Soyadinizi daxil edin");
// let mesaj = (`Xos geldiniz ${ad} ${soyad}`)
// console.log(mesaj);

// If else calismalari

//1. İstifadəçidən yaşını al, əgər 18-dən böyükdürsə “Sən böyüksən” yaz, yoxdursa “Sən hələ uşaqsan” yaz.


// const yas = prompt("Yaşınızı daxil edin")
// if(yas>=18){
//     console.log("Sən Böyüksən");
// }else{
//     console.log("Sən hələ uşaqsan"); 
// }
// ------------------------------------------------------------------------------------

//2. İstifadəçidən iki ədəd al və böyüyünü ekrana yaz.


// const a = prompt("Birinci reqem")
// const b = prompt("Ikinci reqem")

// if(a>b){
//     console.log(a); 
// }else if(b>a){
//     console.log(b);
// }else{
//     console.log("reqem daxil edin");
// }

// -----------------------------------------------------------------------------------
// 3.İstifadəçidən bir ədəd al və müsbət, mənfi və ya sıfır olduğunu yoxla.


// const reqem = prompt("reqem yazin")
// if(reqem>0){
//     console.log("Musbet");
// }else if(reqem<0){
//     console.log("Menfi");
// }else if(reqem == 0){
//     console.log("Sifira beraberdi");
// }else{
//     console.log("reqem daxil edin");   
// }
// ---------------------------------------------------------------------------------------
// 4.İstifadəçidən parol al, əgər “0476”-ə bərabərdirsə “Giriş uğurlu” yaz, əks halda “Yanlış parol” yaz.


// const pin = prompt("Parolu daxil edin")
// if(pin == "0476"){
//     console.log("Giris ugurlu");
// }else{
//     console.log("Yeniden cehd edin");
    
// }
// ----------------------------------------------------------------------------------------
// 5.Bir ədəd daxil et, əgər cüt ədəddirsə “Cüt ədəd”, təkdirsə “Tək ədəd” yaz.


// const number = prompt("Eded daxil edin")
// if(number % 2===0){
//     console.log("Cut ededdir");
// }else if(number % 2===1){
//     console.log("Tek ededdir");
// }else{
//     console.log("Reqem daxil edin");
    
// }
// --------------------------------------------------------------------------------------------
// Switch case tapsirirqlari

// 6.İstifadəçidən həftənin gününü soruş, switch-case ilə uyğun olaraq “Bazar ertəsi”, “Çərşənbə axşamı” və s. yaz.


// const day = prompt("Necenci gundu?");
// switch(day){
//     case "1":
//         console.log("Bazar Ertesi");
//         break;
//     case "2":
//         console.log("Cersenbe axsami");
//         break;
//     case "3":
//         console.log("Cersenbe");
//         break;
//     case "4":
//         console.log("Cume axsami");
//         break;
//     case "5":
//         console.log("Cume");
//         break;
//     case "6":
//         console.log("Senbe");
//         break;
//     case "7":
//         console.log("Bazar");
//         break;
//     default:
//         console.log("Dogru gun daxil edin");   
// }
// --------------------------------------------------------------------------------------------
// 7.İstifadəçidən 1-12 arası rəqəm al, həmin ayın adını yazdır.


// const month = prompt("Hansi ay?");
// switch(month){
//     case "1":
//         console.log("Yanvar");
//         break;
//     case "2":
//         console.log("Fevral");
//         break;
//     case "3":
//         console.log("Mart");
//         break;
//     case "4":
//         console.log("Aprel");
//         break;
//     case "5":
//         console.log("May");
//         break;
//     case "6":
//         console.log("Iyun");
//         break;
//     case "7":
//         console.log("Iyul");
//         break;
//     case "8":
//         console.log("Avqust");
//         break;
//     case "9":
//         console.log("Sentyabr");
//         break;
//     case "10":
//         console.log("Oktyabr");
//         break;
//     case "11":
//         console.log("Noyabr");
//         break;
//     case "12":
//         console.log("Dekabr");
//         break;
//     default:
//         console.log("Dogru ay  daxil edin");
// }
// ---------------------------------------------------------------------------------------
// 8.İstifadəçidən rəqəm al (1-7), əgər 6 və ya 7-dirsə “Həftəsonu” yaz, qalanlarında “İş günü”.


// const hefte = prompt("Heftenin hansi gunudur?");
// switch(hefte){
//     case "1":
//         console.log("Is gunu");
//         break;
//     case "2":
//         console.log("Is gunu");
//         break;
//     case "3":
//         console.log("Is gunu");
//         break;
//     case "4":
//         console.log("Is gunu");
//         break;
//     case "5":
//         console.log("Is gunu");
//         break;
//     case "6":
//         console.log("Qeyri-is gunu");
//         break;
//     case "7":
//         console.log("Qeyri-is gunu");
//         break;
//     default:
//         console.log("Duzgun gunu elave edin");  
// }
// ----------------------------------------------------------------------------------------------

// 9.İstifadəçidən meyvə adı al (alma, armud, portağal), switch-case ilə qiymətini göstər.


// const fruit = prompt("Hansi meyve?");
// switch(fruit){
//     case "alma":
//         console.log("1.50₼/kilosu");
//         break;
//     case "armud":
//         console.log("1.00₼/kilosu");
//         break;
//     case "portagal":
//         console.log("2.50₼/kilosu");
//         break;
//     case "ciyelek":
//         console.log("4.00₼/kilosu");
//         break;
//     case "saftali":
//         console.log("2.50₼/kilosu");
//         break;
//     default:
//         console.log("Stokda bitib");
// }
// -----------------------------------------------------------------------------------------------------

// 10.Switch-case ilə kalkulyator et: istifadəçi iki ədəd və əməliyyat (+, -, *, /) seçir və cavabı göstər.


// const num1 = prompt("Birinci eded");
// const num2 = prompt("Ikinci eded");
// const netice = prompt ("Operatoru secin");

// switch(netice){
//     case "toplama":
//         console.log("Cavab:" + (num1 + num2));
//         break;
//     case "cixma":
//         console.log("Cavab:" + (num1 - num2));
//         break;
//     case "bolme":
//         console.log("Cavab:"+ (num1 / num2));
//         break;
//     case "vurma":
//         console.log("Cavab:" + (num1 * num2));
//         break;
//     case "quvvet":
//         console.log("Cavab:" + (num1 ** num2));
//     default:
//         console.log("operator elave edin");
// }
// ------------------------------------------------------------------------------------------------------
// Logical operators calisma:

// 11.İstifadəçidən yaş və vəsiqə olub-olmadığını soruş. Yaşı 18-dən böyük və vəsiqəsi varsa, “Maşın sürə bilərsən” yaz.

// const yas = prompt("Yasiniz necedir?");
// const vesiqe = confirm("Suruculuk vesiqeniz varmi?")
// if(yas>=18 && vesiqe){
//     console.log("Masin sure bilersen");
// }else{
//     console.log("masin sure bilmersen");
// }
// --------------------------------------------------------------------------------------------------------
// 12.İstifadəçidən hava dərəcəsini soruş. Əgər -3-dən kiçik və ya 40-dan böyükdürsə, “Hava təhlükəlidir” yaz.


// const hava = prompt("Hava nece derecedir?");

// if(hava< -3 || hava> 40 ){
//     console.log("Hava elverisli deyil");
// }else if(hava> -3 || hava< 40 ){
//     console.log("Hava elverislidir");
// }
// else{
//     console.log("Derece elave edin");
// }
// --------------------------------------------------------------------------------------------------------------
// 13.İstifadəçidən iki boolean (true/false) dəyər al və yalnız hər ikisi true olduqda “Hər ikisi doğrudur” yaz.

// const a = confirm ("0 falsydir?");
// const b = confirm("-3 truthydir?");
// if(a && b){
//     console.log("ikiside duzdur");
    
// }else if(!a && b){
//     console.log("a sehvdir");
    
// }else if(a && !b){
//     console.log("b sehvdir");
    
// }else{
//     console.log("ikiside sehvdir");
// }
// ---------------------------------------------------------------------------------------------------------------

// 14.İstifadəçidən bir ədəd al. Əgər 10 ilə 50 arasında deyil (!) isə “Aralıqda deyil” yaz.

// const eded = prompt("eded secin");

// if(eded>10 && eded<50){
//     console.log("Araliqdadir");
    
// }else if(!eded>10 || !eded<50){
//     console.log("araliqda deyil");
// }
// else{
//     console.log("eded elave edin");
// }
// -----------------------------------------------------------------------------------------------------------------

// 15.Üç ədəd daxil et və yalnız hamısı müsbət olduqda “Hamısı müsbətdir” yaz.


// const num1 = prompt("birinci eded");
// const num2 = prompt("ikinci eded");
// const num3 = prompt("ucuncu eded");
 
// if(num1>0 && num2>0 && num3>0){
//     console.log("hamsi musbetdir");
// }else if(num1<0 && num2<0 && num3<0){
//     console.log("Hamsi menfidir");
// }
// else if(num1<0){
//     console.log("birinci eded menfidir");
// }else if(num2<0){
//     console.log("ikinci eded menfidir");
// }else if(num3<0){
//     console.log("ucuncu eded menfidir");
// }else{
//     console.log("hamsi menfidir");
// }
// -----------------------------------------------------------------------------------------------------------------

// 16.İstifadəçidən ədəd al və ++ operatoru ilə bir vahid artırıb yazdır.

// let number = prompt("eded daxil edin");
// let finaleded = ++number;
// console.log(finaleded);
// -------------------------------------------------------------------------------------------------------------------

// 17.Eyni ədədi -- ilə azaldıb yazdır.


// let number = prompt("Ededi daxil edin");
// let finaleded = --number;
// console.log(finaleded);
// --------------------------------------------------------------------------------------------------------------------
// 18.İstifadəçidən ədəd al və 2-ə vurub yaz.


// const reqem = prompt ("ededi daxil edin");
// let netice = reqem * 2;
// console.log(netice);
// ----------------------------------------------------------------------------------------------------------------------
// 19.Ədədi 2-yə böl və /= operatoru ilə nəticəni yaz.

// const eded = prompt("ededi daxil edin");
// let netice = eded / 2;
// console.log(netice);
// -----------------------------------------------------------------------------------------------------------------------
// 20.İstifadəçidən iki ədəd al və % operatoru ilə qalıq tap.

// const num1 = prompt("birinci eded");
// const num2 = prompt("ikinci eded");

// let netice = num1 % num2;
// console.log(netice);
// ----------------------------------------------------------------------------------------------------------------------
// 21.İstifadəçidən temperatur al. Əgər 20-dən kiçikdirsə “Soyuq”, 20-30 arasıdırsa “Normal”, 30-dan böyükdürsə “İsti” yaz.


// const temp = prompt("Temperatur ne qederdi?");
// if(temp<20){
//     console.log("Soyuq");
    
// }else if(temp>20 && temp<30){
//     console.log("Normal");
    
// }else if(temp>30){
//     console.log("Isti");
    
// }else{
//     console.log("Temperatur elave edin");
    
// }
// -------------------------------------------------------------------------------------------------------------------------

// 22.İstifadəçidən ədəd al və əgər həm 2-yə, həm 3-ə bölünürsə “Həm 2, həm 3-ə bölünür” yaz.

// const eded = prompt("Ededi yazin");

// if(eded % 2 == 0 && eded % 3 == 0){
//     console.log("Eded hem 2ye hemde 3e bolunur");
// }else if(eded % 2 != 0 && eded % 3 != 0){
//     console.log("Eded ne 2ye ne de 3e bolunur");
// }else if(eded % 2 == 0){
//     console.log("Eded 2ye bolunur amma 3e bolunmur");
// }else if(eded % 3 == 0){
//     console.log("Eded 3e bolunur amma 2ye bolunmur");
// }else{
//     console.log("Eded daxil edin");
// }
// -----------------------------------------------------------------------------------------------------------------------
// 23.İstifadəçidən bir ay adı al və həmin ayın neçə gün olduğunu yazdır (fevral – 28).

// const ay = prompt("Ayin adini yazin");
// switch(ay){
//     case "yanvar":
//         console.log("31 gun");
//         break;
//     case "fevral":
//         console.log("28 gun");
//         break;
//     case "mart":
//         console.log("31 gun");
//         break;
//     case "aprel":
//         console.log("30 gun");
//         break;
//     case "may":
//         console.log("31 gun");
//         break;
//     case "iyun":
//         console.log("30 gun");
//         break;
//     case "iyul":
//         console.log("31 gun");
//         break;
//     case "avqust":
//         console.log("31 gun");
//         break;
//     case "sentyabr":
//         console.log("30 gun");
//         break;
//     case "oktyabr":
//         console.log("31 gun");
//         break;
//     case "noyabr":
//         console.log("30 gun");
//         break;
//     case "dekabr":
//         console.log("31 gun");
//         break;
//     default:
//         console.log("Dogru ayi qeyd edin");
// }
// -----------------------------------------------------------------------------------------

// 24.Üç ədəd al və ən böyüyünü tap.


// const num2 = +prompt("ikinci eded");
// const num1 = +prompt("birinci eded");
// const num3 = +prompt("ucuncu eded");
// if(num1>num2 && num1>num3){
//     console.log(`${num1} en boyuk ededdir`);
// }else if(num2>num1 && num2>num3){
//     console.log(`${num2} en boyuk ededdir`);
// }else if(num3>num1 && num3>num2){
//     console.log(`${num3} en boyuk ededdir`);
// }else{
//     console.log("eded elave edin");
    
// }
// ------------------------------------------------------------------------------------------
// 25.Bir ədəd al və 1-dən 10-a qədərdir və ya deyil – yoxla.

// const num = prompt("eded elave edin");

// if(num>=1 && num<=10){
//     console.log("eded uygundur");

// }else if(num < 1 || num > 10){
//     console.log("eded uygun deyil");
    
// }
// else{
//     console.log("eded elave edin");
// }
// ------------------------------------------------------------------------------------------

// 26.İstifadəçidən ad al. Əgər ad “Ali” və ya “Vali”dirsə, “Salam dostum” yaz.

// const ad = prompt("adi daxil edin");
// switch(ad){
//     case "Ali":
//         console.log("Salam dostum");
//         break;
//     case "Vali":
//         console.log("Salam Dostum");
//         break;
//     default:
//         console.log("Salam"); 
// }
// -----------------------------------------------------------------------------------------

// 27.İstifadəçidən rəqəm al və əgər müsbətdirsə bir vahid artır, mənfidirsə bir vahid azalt.


// const num = +prompt("eded elave edin");
// if(num>0){
//     console.log(num+1 );

// }else if(num<0){
//     console.log(num-1);
// }else{
//     console.log("eded elave edin");
// }
// -----------------------------------------------------------------------------------------

// 28.Bir ədəd al və yalnız cüt və 10-dan böyükdürsə yazdır.


// const num = prompt("eded yazin");
// if(num%2==0 && num>10){
//     console.log(num);

// }else{

// }
// -------------------------------------------------------------------------------------------
// 29.İstifadəçidən imtahan balı al. 90+ A, 80+ B, 70+ C, 60+ D, 60-dan az F yaz.

// const point = +prompt("Baliniz ne qederdi?");
// if(point>=90 && point<=100){
//     console.log("A");
    
// }else if(point>=80 && point<90){
//     console.log("B");
    
// }else if(point>=70 && point<80){
//     console.log("C");
    
// }else if(point>=60 && point<70){
//     console.log("D");
    
// }else if(point<60 && point>=0){
//     console.log("F");
    
// }else{
//     console.log("bal elave edin");
// }
// ----------------------------------------------------------------------------------------------

// 30.İstifadəçidən iki boolean dəyər al və yalnız biri true olduqda “Yalnız biri doğrudur” yaz.

// const a = confirm("yasiniz 18 ve daha coxdu?");
// const b = confirm("en az 1 il praktikaniz var?");

// if(a && b){
//     console.log("Uygundur");
// }else if(!a && b){
//     console.log("Yas uygun deyil");
// }else if (a && !b){
//     console.log("Praktika azdir");
// }else{
//     console.log("Uygun deyil");
// }
// ------------------------------------------------------------------------------------------