import { Link, Outlet, useNavigate } from "react-router-dom";

export default function BioblioLayout(){
    let navigate = useNavigate();
    return(
       <div className="biblio-layout">
            <header>
                <h1>Gestion de bibliothèque</h1>
                <nav>
                    <Link to=".">Home</Link>
                    <Link to="authors">Liste des auteurs</Link>
                    <Link to="search">Recherche</Link>   {/* ← AJOUT */}
                    <button onClick={() => navigate("new-author")}> Nouvel auteur</button>
                </nav>
            </header>
            <main>
                <Outlet />
            </main>
            <footer>
                
            </footer>
       </div>
    )
   
}