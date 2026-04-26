// const b = "islom"

// console.log(b.concat("join"));
// console.log(b.trim().length)
// console.log(b.indexOf("m"))
// console.log(b.lastIndexOf("m"))
// console.log(b.slice(2, 5))
// console.log(b.slice(2))
// console.log(b.at(-4))
// console.log(b.charAt(3))

//    const myName = prompt("name kiriting")

//         let c = myName.trim()

//         let a = c.at(0).toUpperCase() + c.slice(1)

//         if(a.endsWith("jon")){
//             alert(a)
//         }else{
//             alert(a.concat("jon"))
//         }

// const karta = prompt("karta number kiriting");
// const number = karta.trim();
// if (number.length === 16) {
//     const boshi = number.slice(0, 4);
//     const oxiri = number.slice(12);
//     const yulduzBoshi = boshi.padEnd(8, "*");
//     const yulduzOxiri = oxiri.padStart(8, "*");
//     const formatKarta = yulduzBoshi + yulduzOxiri;
//     alert("karta qabul qilindi");
//     alert(formatKarta);
// } else {
//     alert("karta formati xato.");
// }       

// const pn = prompt('telefon number kiriting')
// if(pn.length === 13 && pn.startsWith("+")){
//     const bir = pn.slice(0, 4)
//     const ikki = pn.slice(4, 6)
//     const uch = pn.slice(6, 9)
//     const tort = pn.slice(9, 11)
//     const besh = pn.slice(11)
//     const format = `${bir} (${ikki}) ${uch}-${tort}-${besh}`
//     alert(format)
// }else{
//     alert("telefon number qabul qilinmadi")
// }


const randomSon = Math.round(Math.random() * 2);
const user = +prompt("dom don ziki korsating. quduq = 0, qaychi = 1, qogoz = 2");
let userHisob = 0;
let kamputerHisobi = 0;

if (randomSon == 0) {
    alert("kamputer quduq tanladi");
} else if (randomSon == 1) {
    alert("kamputer qaychi tanladi");
} else if (randomSon == 2) {
    alert("kamputer qogoz tanladi");
} else {
    alert("iltimos togri tanleng");
}

if (user == 0) {
    alert("siz quduq tanladingiz");
} else if (user == 1) {
    alert("siz qaychi tanladingiz");
} else if (user == 2) {
    alert("siz qogoz tanladingiz");
} else {
    alert("iltimos togri tanleng");
}

if (user == 0 && randomSon == 0) {
    userHisob++;
    kamputerHisobi++;
    alert("durrang");
    alert(`hisob: kam:${kamputerHisobi}-siz:${userHisob}`);
} else if (user == 1 && randomSon == 1) {
    userHisob++;
    kamputerHisobi++;
    alert("durrang");
    alert(`hisob: kam:${kamputerHisobi}-siz:${userHisob}`);
} else if (user == 2 && randomSon == 2) {
    userHisob++;
    kamputerHisobi++;
    alert("durrang");
    alert(`hisob: kam:${kamputerHisobi}-siz:${userHisob}`);
} else if (user == 0 && randomSon == 1) {
    userHisob++;
    alert("siz yutdingiz");
    alert(`hisob: kam:${kamputerHisobi}-siz:${userHisob}`);
} else if (user == 0 && randomSon == 2) {
    kamputerHisobi++;
    alert("kamputer yutdingiz");
    alert(`hisob: kam:${kamputerHisobi}-siz:${userHisob}`);
} else if (user == 1 && randomSon == 0) {
    kamputerHisobi++;
    alert("kamputer yutdingiz");
    alert(`hisob: kam:${kamputerHisobi}-siz:${userHisob}`);
} else if (user == 1 && randomSon == 2) {
    userHisob++;
    alert("siz yutdingiz");
    alert(`hisob: kam:${kamputerHisobi}-siz:${userHisob}`);
} else if (user == 2 && randomSon == 0) {
    userHisob++;
    alert("siz yutdingiz");
    alert(`hisob: kam:${kamputerHisobi}-siz:${userHisob}`);
} else if (user == 2 && randomSon == 1) {
    kamputerHisobi++;
    alert("kamputer yutdingiz");
    alert(`hisob: kam:${kamputerHisobi}-siz:${userHisob}`);
}















