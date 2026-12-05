//Representing bits and bytes in JS
const x = 0;
//console.log(x);
/*
### UInt8Array
A better way to represent an array of bytes is to use a `UInt8Array` in JS
*/

let bytes = new Uint8Array([0, 255, 127, 128]);
// console.log(bytes)

let bytess = new Uint8Array([0, 2020, 233, 222, 148]);
// console.log(bytess);
/*
this is 32 bits key which is convert in string just for e.g. Base58 to strigng
3fМnnvРМQtZТpVWNwAaDLRd66istCKEiw62uchenBQk5dnXMQ8n8PfNNF6JuSJWAeHvYi4vyEoMsJuwd5F7MZMxo
*/

/*
### Assignment -
What do you think happens to the first element here? Does it throw an error?
*/
let uint8Arr = new Uint8Array([0, 255, 127, 128]);
uint8Arr[1] = 300;
console.log(uint8Arr);
