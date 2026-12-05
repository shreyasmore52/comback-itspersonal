/*
  Bytes => 0 - 255
  Bit => 0,1
  How Strings represent in binary
   -> - Encodings -- Ascii is a first charecter set use between computers on internate
   - every bytes which between 0 to 255 which represent some charecter
    - ' 26 -- alphabets lowercase
        26 -- alphabets uppercase
        10 -- numbers
        the rest of the values represent something else
        e.g.
          Shreyas in bytes -> 01010011 01101000 01110010 01100101 01111001 01100001 01110011
          Shreyas in Ascii -> 83 104 114 101 121 97 115
      '
*/

// Practice to make Bytes to Ascii

function bytesToascii(byteArray) {
	return byteArray.map(byte => String.fromCharCode(byte)).join('');
}

// use example here
// const bytes = [83,104,114,101,121,97,115]; // Shreyas
// const asciiString = bytesToascii(bytes);
//console.log(asciiString);

// UInt8Array to ascii
function bytesToAscii(byteArray) {
  return new TextDecoder().decode(byteArray);
}

// Example usage:
//const bytes = new Uint8Array([72, 101, 108, 108, 111]); // Corresponds to "Hello"
//const asciiString = bytesToAscii(bytes);
// console.log(asciiString); // Output: "Hello"

// Ascii to bytes
function asciiTobytes(asciiStr) {
  const byteArray = [];
  for (let i = 0; i < asciiString.length; i++) {
    byteArray.push(asciiString.charCodeAt(i));
  }
  return byteArray;
}

// const ascii = 'Shreyas';
// const byteArray = asciiTobytes(ascii);
// console.log(byteArray);

// Ascii to UInt8Array
 function asciiToBytes(asciiString) {
  return new Uint8Array([...asciiString].map(char => char.charCodeAt(0)));
}

// Example usage:
const ascii = "Hello";
const byteArray = asciiToBytes(ascii);
console.log(byteArray); // Output: Uint8Array(5) [72, 101, 108, 108, 111]
