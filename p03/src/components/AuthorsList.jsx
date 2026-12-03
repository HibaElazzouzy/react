import { useEffect, useState } from "react";
import getAllAuthors from "../services/author.service";
import AuthorCard from "./AuthorCard";

export default function AuthorsLis(){
    let [authors, setAuthors] =useState([]);
    useEffect(()=> {
        getAllAuthors()
         .then(data => setAuthors(data));
                
    },[])

    let list = authors.map(a => <AuthorCard key={a.id} {...a}/>)
    return (
        <div className="authors-list">
            {list}
        </div>
    )

}