import { EncodeAndDecodeData } from "./encode-form.js"
import {SplitAlfa} from "./utils/split-alha.js"
window.addEventListener(`DOMContentLoaded`,()=>{
    const data = SplitAlfa()
    EncodeAndDecodeData(data, `encode-form`, `ENCODE`)
    EncodeAndDecodeData(data, `decode-form`, `DECODE`)
})