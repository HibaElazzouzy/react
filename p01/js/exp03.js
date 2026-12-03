let root = ReactDOM.createRoot(document.getElementById('root'));

// JSX : JavaScript XML
function header() {  
    let version = React.version;
    return (
    <h1 className = "header"> 
        Chargement dynamique de contenue via React {version}
    </h1>
    )
}

root.render(header());
