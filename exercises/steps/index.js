function steps(n) {

    for (let i = 1; i <= n; i++) {
       // add a space based on steps - what i is 
       // example steps = 4  4-1 would be 3 and that's how many steps should be added.
          console.log('#'.repeat(i) + ' '.repeat(n - i))
       }
    }

    // recursion 

// function steps(n, row = 0, stair = " ") {
//     if (n === row ) {
//         return;
//     }

//     if (n === stair.length) {
//         console.log(stair);
//         return steps(n, row + 1)
//     }

//     if( stair.length <= row) {
//         stair += '#'
//     } else {
//         stair += ' '
//     }
//     return steps(n, row, stair)
// }