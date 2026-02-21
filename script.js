var word = prompt("Ma'noligaplar yozing:").trim();
word = word.split(",");

for (var i = 0; i < word.length; i++) {
    word[i] = word[i].trim();
    
    if (word[i] === "") {
        word.splice(i, 1);
        i--; 
    }
}
console.log(word);