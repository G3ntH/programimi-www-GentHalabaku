# Java VI — Planifiko një pasdite me 20 euro

## Çfarë mëson

Tipa, kushte, funksione, numra dhe raste kufitare.

Referencë tematike: kap. 8 të librit. Shembulli është i krijuar për këtë kurs.

## Skenari

Ndërto logjikën e një kalkulatori që tregon nëse aktivitetet e një grupi futen në buxhet.

## Kërkesat për studentin

1. Shkruaj funksionin llogarit(cmimi, persona, buxheti), pa varësi nga DOM.
2. Prano vetëm numra të fundëm; cmimi dhe buxheti >=0; persona numër i plotë 1–5. Në hyrje të pavlefshme kthe {ok:false,error:...}.
3. Për hyrje valide kthe {ok:true,total,mbetja,brenda}; brenda është true edhe kur total === buxheti.
4. Shndërro eurot në centë me Math.round para shumëzimit dhe krahasimit; mos përdor toFixed si vlerë numerike.
5. Shkruaj teste për normal, kufi, tejkalim, hyrje negative dhe NaN. UI është opsionale këtë javë.

## Rastet e pranimit

- [x] llogarit(4,5,20) → total 20, mbetja 0, brenda true.
- [x] llogarit(4.5,5,20) → total 22.5, mbetja -2.5, brenda false.
- [x] llogarit(0.1,3,0.3) → total 0.3, mbetja 0; persona=0 ose NaN → ok false.




## Reflektim individual

Çfarë dallimi ka mes 0, "0", null dhe NaN?


## Reflektim individual

### Çfarë dallimi ka mes 0, "0", null dhe NaN?

- **0** është numër (number) dhe përfaqëson vlerën zero.
- **"0"** është tekst (string), sepse është i vendosur brenda thonjëzave.
- **null** tregon mungesën e një vlere të caktuar.
- **NaN** (Not a Number) është një vlerë speciale që paraqitet kur një operacion matematikor nuk prodhon një numër të vlefshëm.

Shembull:

```javascript
console.log(typeof 0);       // number
console.log(typeof "0");     // string
console.log(typeof null);    // object
console.log(typeof NaN);     // number
```

Këto vlera dallojnë nga njëra-tjetra dhe duhet të trajtohen me kujdes gjatë validimit të të dhënave.

