export default function AuthorCard({name,photo,yearBorn,country,technology}){
    let path = '/images/authors/'
    return(
        <div className="card">
            <img src={`${path}${photo}`} alt=""/>
            <div><span>{name}</span></div>
            (<span>{yearBorn}</span>)
            <div>
            <span>{country} </span>
    
        </div>
        <div>
            <span>{technology}</span>
        </div>
        </div>
    )
}
