function Card(props)
{
   return(
    <div className="card">
        <div>
            <img src=""></img>
        </div>
        <div class="card-data">
            <h2>{props.user}</h2>
            <h2>{props.conct}</h2>
            <h2>{props.mail}</h2>
        </div>
    </div>
   )
}
export default Card