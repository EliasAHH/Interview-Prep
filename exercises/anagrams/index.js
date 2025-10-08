const cleanString = (string) => {
    return word.replace(/[^\w]/g, '').toLowerCase()
}


const anagrams = (stringA, stringB) => {
    const cleanStringA = cleanString(stringA);
    const cleanStringB = cleanString(stringB);

    return stringA.split('').sort().join('') === stringB.split('').sort().join('')
}


// const anagrams = (stringA, stringB) => {
//     const cleanStringA = cleanString(stringA);
//     const cleanStringB = cleanString(stringB);

//     if (cleanStringA.length !== cleanStringB.length) return false; 

//     const charMapA = createCharMap(cleanStringA);
//     const charMapB = createCharMap(cleanStringB);

//     for (let char in charMapA) {
//         if (charMapA[char] !== charMapB[char]) return false
//     }

//     return true
// }


// const createCharMap = (string) => {
//     const charMap = {}
//     for (let char of string) {
//         charMap[char] = charMap[char] + 1 || 1
//     }
//     return charMap 
// }
