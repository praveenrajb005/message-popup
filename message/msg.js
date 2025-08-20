const btn=document.getElementById("btn");
const txt=document.getElementById("text");
const pp=document.getElementById("kk");
btn.onclick= function(){
    if(txt.value>=18){
        pp.textContent="you are good to go!";
    }
    else{
        pp.textContent="you have no permit to access this site";
    }
}