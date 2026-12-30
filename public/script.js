const toggle=document.querySelector(".menu-toggle");const nav=document.querySelector(".nav");toggle?.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation")});nav?.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");toggle?.setAttribute("aria-expanded","false")}));const year=document.querySelector("#year");if(year)year.textContent=String(new Date().getFullYear());
const enquiryForm=document.querySelector("#research-enquiry-form");
enquiryForm?.addEventListener("submit",(event)=>{
  event.preventDefault();
  if(!enquiryForm.reportValidity()) return;
  const data=new FormData(enquiryForm);
  const name=String(data.get("name")||"").trim();
  const email=String(data.get("email")||"").trim();
  const company=String(data.get("company")||"").trim();
  const enquiryType=String(data.get("enquiryType")||"").trim();
  const details=String(data.get("details")||"").trim();
  const subject=encodeURIComponent("Research Enquiry — "+name+(company?" | "+company:""));
  const body=encodeURIComponent(
    "Name: "+name+"\n"+
    "Business email: "+email+"\n"+
    "Company / Organisation: "+(company||"Not provided")+"\n"+
    "Research requirement: "+enquiryType+"\n\n"+
    "Details:\n"+details
  );
  window.location.href="mailto:contact@odravikresearch.com?subject="+subject+"&body="+body;
});
