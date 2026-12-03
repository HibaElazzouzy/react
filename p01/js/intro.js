// 2 solutions natives pour la génération dynamique du contenue 

//let root = document.getElementById('root');

//Solution N° 1 :
/*
let version = '1.1';
root.innerHTML = `
    <h1 class = "header"> 
         Chargement dynamique de contenue ${version}
    </h1>
`
*/
//Solution N°2 :
let h1 = document.createElement('h1');
h1.textContent = `Chargement dynamique de contenue (Solution N° 2) ${version}`;
h1.className = 'header';
root.appendChild(h1);


