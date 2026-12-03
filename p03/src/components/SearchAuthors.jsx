import { useEffect, useState } from "react";

import getAllAuthors from "../services/author.service";
import AuthorCard from "./AuthorCard";

export default function SearchAuthors() {
    const [authors, setAuthors] = useState([]);
    const [keyword, setKeyword] = useState({ name: '', techno: 'java' });

    useEffect(() => {
        getAllAuthors()
        .then(data => setAuthors(data));
    }, []);

    const result = authors.filter(a =>
        (a.name.toLowerCase().includes(keyword.name))&&
        (a.techno.toLowerCase().includes(keyword.techno))
    );

    const list = result.map(a => <AuthorCard key={a.id} {...a} />);
    function changehandler(event) {
        let inputname = event.target.name;
        let inputvalue = event.target.value.toLowerCase();
    
        console.log(inputname + ' : ' + inputvalue);
        setKeyword(kw => ({...kw,[inputname] : inputvalue}))
    }
    return (
        <div className="search-authors">
            <h1>Recherche d'auteurs</h1>
            <fieldset>
                <legend>Données recherchées</legend>
                <div>
                    <label>Nom de l'auteur : </label>
                    <input type="text" size="25" id="name" name="name" onChange={changehandler}  />
                </div>

                <div>
                    <label>Technologie : </label>
                    <input type="text" size="25" id="techno" name="techno" onChange={changehandler}/>
                </div>
            </fieldset>
            <div className="authors-list">
                {list}
            </div>
        </div>
    );
}