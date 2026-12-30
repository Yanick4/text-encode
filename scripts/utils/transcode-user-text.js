import { letters } from "./constantes.js";
import { Decription, Transcription } from "./core.js";

/**
 * 
 * @param {string} user_data 
 * @param {Object[]} base 
 */
export function TranscriptUserData(user_data, base){
    let encoded = ``
    for (const element of user_data) {
        if (/\s+/.test(element)){
            encoded+=`k`
            continue
        }
        for (const el of base) {
            const index = el.element.split(``).findIndex(item => item === element);
            if (index !== -1){
                encoded += Transcription(letters,index, el.index)
            }
        }
    }
    return encoded
}
/**
 * 
 * @param {string} encrypted 
 * @param {Object[]} base 
 */
export function DecriptUserData(encrypted, base){
    let clear_data= ``
    encrypted.split(`k`).forEach(item=>{
        const single_list = []
        for(let i= 0 ; i<item.length; i ++){
            const data = item.slice((i*2), (i+1)*2)
            single_list.push(data)
        }
        for (const element of single_list) {
            if (element.trim()){
                clear_data += Decription(letters,element,base)
            }
        }
        clear_data+=` `
    })
    return clear_data
}