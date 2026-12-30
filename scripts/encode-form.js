import { SelectedElement, SelectedForm } from "./utils/index.js";
import { DecriptUserData, TranscriptUserData } from "./utils/transcode-user-text.js";

export function EncodeAndDecodeData(base, form_id,context){
    const form = SelectedForm(form_id)
    const select_result_box= context === `ENCODE`? SelectedElement(`#encode-result`):
    SelectedElement(`#decode-result`)
    
    if (!form ) throw new Error(`No form selected`);
    if (!select_result_box) throw new Error(`No reult box found`)
    form.addEventListener(`submit`,e=>{
        e.preventDefault()
        const formData= new FormData(form)
        const data = Object.fromEntries(formData)
        const final = context === `ENCODE`?
        TranscriptUserData(data.input,base):DecriptUserData(data.input,base)
        const p = select_result_box.querySelector(`p`)
        p.textContent=final
        p.style.color=`green`
        p.style.fontSize = `20px`
        p.style.fontWeight = `bold`
        // encode-result
    })
}