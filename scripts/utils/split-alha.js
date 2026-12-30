const alpha = `abcdefghijklmnopqrstuvwxyz`
const maj_alpha = `ABCDEFGHIJKLMNOPQRSTUVWXYZ`

export function SplitAlfa(){
    let size = alpha.length
    let rest = size % 6
    let round = Math.trunc(size / 6)
    if (rest >0) round += 1
    let data = []
    for(let i = 0; i < round ; i ++){
        const dat=alpha.slice((i*6), (i+1)*6)

        data.push({
            element:dat,
            index:i
        })
    }
    for(let i = 0; i < round ; i ++){
        const dat=maj_alpha.slice((i*6), (i+1)*6)

        data.push({
            element:dat,
            index:data.length
        })
    }
    return data
}

