function getCount(str) {
    let vowels = ["a", "e", "i", "o", "u"]
    let total = 0
    str = str.toLowerCase()
    for (let i = 0; i < str.length; i++) {
        if (vowels.includes(str[i])) {
            total += 1
        }

    }
    return total
}