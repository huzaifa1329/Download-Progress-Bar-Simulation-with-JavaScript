let btn=document.getElementById("download");
let progressBar=document.querySelector(".bar");
let percentage=document.querySelector("#percentage");
let progress=0;
let interval;
btn.addEventListener("click",()=>{
    if (interval)
        return;
    btn.innerText="Downloading...";
    progress=0;
    interval=setInterval(()=>{
        if(progress>=100){
            clearInterval(interval);
            interval=null;
            btn.innerText="Download Complete";
            return;
        }
        progress++;
        progressBar.style.width=progress+"%";
        percentage.innerText=progress+"%";
    },50);
});