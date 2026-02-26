
function middleCharacter(s){
    let length = s.length
    let middleIndex = Math.floor(length/2)
    if(length % 2 === 0){
        return s[middleIndex - 1] + s[middleIndex]
    } else {
        return s[middleIndex]
    }
}