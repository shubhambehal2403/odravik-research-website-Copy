const toggle=document.querySelector(".menu-toggle");const nav=document.querySelector(".nav");toggle?.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation")});nav?.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");toggle?.setAttribute("aria-expanded","false")}));const year=document.querySelector("#year");if(year)year.textContent=String(new Date().getFullYear());
const enquiryForm=document.querySelector("#research-enquiry-form");
const ENQUIRY_ENDPOINT="https://script.google.com/macros/s/AKfycbyt1dWF3PW-8b9Lqg81fjiaZIZx9Q7UFmlbMoZAJ-Um7ktxvLvU9_aUOxEAGVzjPTPffA/exec";
enquiryForm?.addEventListener("submit",async(event)=>{
  event.preventDefault();
  if(!enquiryForm.reportValidity()) return;
  const submitButton=enquiryForm.querySelector('button[type="submit"]');
  const note=enquiryForm.querySelector(".form-note");
  const payload=Object.fromEntries(new FormData(enquiryForm).entries());
  if(submitButton){submitButton.disabled=true;submitButton.textContent="Sending enquiry…";}
  if(note) note.textContent="Sending your enquiry. Please wait…";
  try{
    await fetch(ENQUIRY_ENDPOINT,{
      method:"POST",
      mode:"no-cors",
      headers:{"Content-Type":"text/plain;charset=utf-8"},
      body:JSON.stringify(payload)
    });
    enquiryForm.reset();
    if(note) note.textContent="Your enquiry has been submitted. Thank you for contacting Odravik Research.";
    if(submitButton){submitButton.disabled=false;submitButton.innerHTML='Send research enquiry <span>↗</span>';}
  }catch(error){
    if(note) note.textContent="We couldn’t submit your enquiry. Please try again or email info@odravikresearch.com.";
    if(submitButton){submitButton.disabled=false;submitButton.innerHTML='Send research enquiry <span>↗</span>';}
  }
});
