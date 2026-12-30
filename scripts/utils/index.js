
/**
 * Recupere un formulaire sur le dom
 * @param {string} id 
 * @returns {HTMLFormElement|null}
 */
export function SelectedForm(id){
    return document.getElementById(id)
}

/**
 * recupere un element du dom en fonction de sa class ou son identifiant
 * @param {*} class_ 
 * @returns {HTMLElement | null}
 */
export function SelectedElement(class_){
    return document.querySelector(class_)
}