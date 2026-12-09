import type { FieldError, UseFormRegisterReturn } from 'react-hook-form';
export function Field({label,error,required=true,children}:{label:string;error?:FieldError;required?:boolean;children:React.ReactNode}){return <label className="field"><span>{label}{required&&<b aria-hidden="true"> *</b>}</span>{children}{error&&<small role="alert">{error.message}</small>}</label>}
export const inputProps=(register:UseFormRegisterReturn,error?:FieldError)=>({...register,'aria-invalid':!!error});
