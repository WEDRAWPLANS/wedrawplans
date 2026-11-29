import {useEffect,useRef,useState,type ReactNode} from "react";

/** Retain the existing form, inputs and handler; only stage the presentation.
 * Both field groups stay mounted so FormData and controlled input state are intact.
 */
export default function QuoteSteps({first,second}:{first:ReactNode;second:ReactNode}){
 const [step,setStep]=useState(1);
 const initial=useRef<HTMLDivElement>(null);
 const nextButton=useRef<HTMLButtonElement>(null);
 const contact=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const postcode=initial.current?.querySelector<HTMLInputElement>('input[name="postcode"],input[id="postcode"]');
  if(postcode){
   postcode.pattern=step===1?"[A-Za-z]{1,2}[0-9][A-Za-z0-9]?(?:\\\\s*[0-9][A-Za-z]{2})?":"[A-Za-z]{1,2}[0-9][A-Za-z0-9]?\\\\s*[0-9][A-Za-z]{2}";
   postcode.title=step===1?"Enter a UK outward or full postcode":"Enter your full property postcode before submitting";
  }
 },[step]);
 function next(){
  const controls=Array.from(initial.current?.querySelectorAll<HTMLInputElement|HTMLSelectElement|HTMLTextAreaElement>("input,select,textarea")||[]);
  for(const field of controls)if(!field.reportValidity())return;
  setStep(2);
  requestAnimationFrame(()=>contact.current?.querySelector<HTMLElement>("input:not([type=hidden]),textarea,select")?.focus());
 }
 function back(){
  setStep(1);
  requestAnimationFrame(()=>nextButton.current?.focus());
 }
 return <div data-quote-steps="true" className="space-y-3" onKeyDown={e=>{if(step===1&&e.key==="Enter"&&e.target instanceof HTMLInputElement){e.preventDefault();next();}}}>
  <p className="text-xs font-semibold text-teal-800" aria-live="polite">Step {step} of 2 · {step===1?"Your project":"Your contact details"}</p>
  <div ref={initial} className="space-y-3">{first}{step===2&&<p className="text-xs text-slate-600">Please complete your full property postcode above before sending.</p>}</div>
  {step===1&&<button ref={nextButton} type="button" onClick={next} className="w-full rounded-full bg-[#236f7b] px-5 py-3 text-sm font-bold text-white">Continue to your contact details →</button>}
  <div ref={contact} hidden={step===1} className={step===1?"hidden":"space-y-3"}>{second}</div>
  {step===2&&<button type="button" className="text-sm font-semibold text-teal-800 underline" onClick={back}>Back to project details</button>}
 </div>;
}
