/**
 * 
 * @param {string} letters 
 * @param {number} data_index 
 * @param {number} index 
 */
export function Transcription(letters, data_index, index){
    const comp_index = index == 0 ?
    (5 - data_index) % 6 :
    index == 1 ? (data_index + 2) % 6 :
    index == 2 ? ((data_index*5) + 2) % 6:
    index == 3 ? (7 - data_index) % 6:
    (1 - data_index) % 2
    const result = `${index}${letters.split('')[comp_index]}`
    return result
}

/**
 * 
 * @param {string} letters 
 * @param {string} data_el
 * @param {Object[]} base
 */
export function Decription(letters, data_el,base){
    const list_el = data_el.split(``)
    const index=letters.split(``).findIndex(item => item === list_el[1])
    
    if (index === -1) return;
    const comp = list_el[0];
    const original_index = comp == 0?(5 - index) % 6:
    comp == 1 ?((index - 2) % 6 + 6) % 6 :
    comp == 2 ? ((5*(index - 2)) % 6 + 6 ) % 6:
    comp == 3 ? (7 - index) % 6 : (1 - index) % 2
    const result = base[comp].element.split(``)[original_index]
    return result
}