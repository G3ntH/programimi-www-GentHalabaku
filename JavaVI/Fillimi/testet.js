
import { llogarit } from "./logjika.js";

// Testi 1: Rasti normal
console.log("Testi 1:", llogarit(4, 5, 25));

// Testi 2: Buxheti tejkalohet
console.log("Testi 2:", llogarit(4.5, 5, 20));

// Testi 3: Rasti kufitar
console.log("Testi 3:", llogarit(0.1, 3, 0.3));

// Testi 4: Çmimi negativ
console.log("Testi 4:", llogarit(-4, 2, 20));

// Testi 5: NaN
console.log("Testi 5:", llogarit(NaN, 2, 20));

// Testi 6: Numri i personave është zero
console.log("Testi 6:", llogarit(4, 0, 20));

// Testi 7: Numri i personave është më i madh se 5
console.log("Testi 7:", llogarit(4, 6, 20));

// Testi 8: Buxheti negativ
console.log("Testi 8:", llogarit(4, 2, -20));

// Testi 9: Buxheti është saktësisht i barabartë me totalin
console.log("Testi 9:", llogarit(4, 5, 20));
