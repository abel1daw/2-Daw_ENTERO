let phrases = [
  { phrase: "Hyper Text Markup Language" },
  { phrase: "Cascading Style Sheets" },
  { phrase: "Object Oriented Programming" },
  { phrase: "Structured Query Language" }
];

function generateAcronyms(arr) {
  return arr.map(obj => {
    let acronym = obj.phrase.split(" ").map(word => word[0].toUpperCase()).join("");
    return { ...obj, acronym };
  });
}

let phrasesWithAcronyms = generateAcronyms(phrases);

let thephrase = phrasesWithAcronyms.filter(obj => obj.phrase.split(" ").length > 3);

console.log(phrasesWithAcronyms);
console.log(thephrase);
