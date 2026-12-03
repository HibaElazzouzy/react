let root = ReactDOM.createRoot(document.getElementById('root'));

let version = React.version;
// JSX : JavaScript XML
let header =  <h1 className = "header"> 
   
    Chargement dynamique de contenue {version}
</h1>

console.log(header);

root.render(header);


