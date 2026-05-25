const bcrypt = require("bcrypt");


const password = "Hritik@1234";

async function Hashing(){
// hashcode +salt
// console.time("hash");
const salt = await bcrypt.genSalt(10);
const haspass = await bcrypt.hash(password,salt);


const ans = await bcrypt.compare(password,haspass);
console.log(ans);

// console.timeEnd("hash")
// console.log(salt);
// console.log(haspass);
}

Hashing();


// $2b$10$Dls9EltO4jfj6SiKZ.TYa.  --> salt
// $2b$10$PfAcyHNvK05.hbTNnH2w/um.KAsac0AUM5JAXDqg5ZcfInHZ3aJP.

// 2- shows version of bcrypt and 10 shows number of rounds and aage ka salt hota hai 

// here 10 shows 2^10 times the bcrypt algotrithm runs
// Algorithm  ---> hashcode



// $2b$10$EBBDivo8YT0oP.DydlG05eIPQbixxUuqUuhnJY/hphuZvgpxzhGKu
// $2b$10$pbrkUk1Mn/6PZ12x5feixunntYqUMY31a5ALR9KLxiqA6huR5fxiq

// gives new hashcode at evry time if there is a same pass;