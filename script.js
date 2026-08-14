const opening=document.getElementById("opening");
const page=document.getElementById("page");
const openInvite=document.getElementById("openInvite");

document.body.style.overflow="hidden";

openInvite.addEventListener("click",()=>{
  opening.classList.add("closed");
  setTimeout(()=>{
    opening.style.display="none";
    page.classList.remove("is-hidden");
    document.body.style.overflow="auto";
    revealAll();
  },850);
});

/* Sayfadaki yazı ve bölümler aşağı indikçe yumuşak şekilde görünür. */
const reveals=[...document.querySelectorAll(".reveal")];
const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
},{threshold:.13,rootMargin:"0px 0px -40px 0px"});

function revealAll(){reveals.forEach(el=>observer.observe(el));}

/* Geri sayım */
const target=new Date("2026-09-04T19:00:00+03:00").getTime();
function countdown(){
 const d=target-Date.now();
 if(d<=0){["days","hours","minutes","seconds"].forEach(id=>document.getElementById(id).textContent="00");return}
 document.getElementById("days").textContent=String(Math.floor(d/86400000)).padStart(3,"0");
 document.getElementById("hours").textContent=String(Math.floor(d/3600000)%24).padStart(2,"0");
 document.getElementById("minutes").textContent=String(Math.floor(d/60000)%60).padStart(2,"0");
 document.getElementById("seconds").textContent=String(Math.floor(d/1000)%60).padStart(2,"0");
}
countdown();setInterval(countdown,1000);

/* Google Calendar */
document.getElementById("calendarBtn").addEventListener("click",()=>{
 const url="https://calendar.google.com/calendar/render?action=TEMPLATE"+
 "&text="+encodeURIComponent("İrem & Taha — Davet")+
 "&dates=20260904T190000/20260904T220000"+
 "&details="+encodeURIComponent("İrem & Taha'nın daveti.")+
 "&location="+encodeURIComponent("İnci Davet Evi");
 window.open(url,"_blank","noopener");
});

/* LCV: ad + kişi sayısı + katılım durumu */
const form=document.getElementById("rsvpForm");
const message=document.getElementById("formMessage");
form.addEventListener("submit",async e=>{
 e.preventDefault();
 const name=document.getElementById("name").value.trim();
 const guestCount=document.getElementById("guestCount").value;
 const attendance=document.querySelector('input[name="attendance"]:checked')?.value;
 if(!name||!guestCount||!attendance)return;

 const button=form.querySelector(".submit");
 button.disabled=true;button.textContent="Gönderiliyor...";
 message.textContent="Yanıtınız iletiliyor...";

 const data=new FormData();
 data.append("name",name);
 data.append("Kişi sayısı",guestCount);
 data.append("Katılım",attendance);
 data.append("_subject",`İrem & Taha — LCV | ${name} | ${guestCount} kişi`);
 data.append("_template","table");
 data.append("_captcha","true");

 try{
   const res=await fetch("https://formsubmit.co/ajax/ssselincaggglayan0@gmail.com",{
     method:"POST",headers:{Accept:"application/json"},body:data
   });
   const result=await res.json();
   if(!res.ok||result.success!=="true")throw new Error();
   form.reset();
   button.textContent="Yanıtınız alındı ✓";
   message.textContent="Teşekkür ederiz. Yanıtınız başarıyla iletildi. 🤎";
 }catch(err){
   button.disabled=false;button.textContent="Yanıtı gönder";
   message.textContent="Gönderilemedi. Lütfen tekrar deneyin.";
 }
});
