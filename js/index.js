// let x = "MomenElgamesy";
// let output = "";
// for (let i = 0; i < x.length; i++) {
//   let y = x[i];
//   if (x[i] === x[i].toUpperCase()) {
//     output += x[i].toLocaleLowerCase();
//   } else {
//     output += x[i].toLocaleUpperCase();
//   }
// }
// console.log(output);

// let x = "momen abdelkader abdelaziz elgamasy";
// let output = "";
// let split = x.split(" ");

// for (let i = 0; i < split.length; i++) {
//     let y = split[i];
//     if(y[0] === y[0].toLocaleLowerCase()) {
//         output += y[0].toLocaleUpperCase() + y.slice(1) +" ";
//     }
// }
// console.log(output);

function filterLongWords(words, minLength) {
    return words.filter((word) =>{
        return word.length > minLength;
    })
}

console.log(filterLongWords(["Apple", "dog", "elephant", "Umbrella", "cat", "Ice", "owl"], 3));
