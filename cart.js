// cart pprogram in js 

let cart = 100;
let dis;
if (cart < 50){
    console.log("no discount appiled");
}else if (cart < 100){
    dis = cart - (cart * 0.1)
    console.log("your 10% disscoount apppied ");
}
else if (cart < 200){
    dis = cart - (cart * 0.2)
    console.log("your 20% discount is appied ");
}
else if (cart < 400){
    dis = cart - (cart * 0.4)
    console.log("your 40% discount id appied");
}else{
    console.log("not appied");
}
console.log(dis);