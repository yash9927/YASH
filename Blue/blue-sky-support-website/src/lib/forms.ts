import { company } from '../data/company';
export type SubmitResult={sent:boolean;message:string};
let pending=false;
export async function submitForm(kind:string,data:Record<string,unknown>):Promise<SubmitResult>{
  if(pending) throw new Error('A submission is already in progress.');
  if(!company.formEndpoint) return {sent:false,message:'Online submission is not connected yet. Your details have not been sent or stored. Please use the configured contact details once published.'};
  pending=true;
  try { const response=await fetch(company.formEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind,...data})}); if(!response.ok) throw new Error('The enquiry could not be sent. Please review your details and try again.'); return {sent:true,message:'Your enquiry has been sent. The team can now review your requirement.'}; } finally {pending=false;}
}
