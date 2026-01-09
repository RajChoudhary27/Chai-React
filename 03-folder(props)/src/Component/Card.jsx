function Card(props) {
  return (
   <div className="card">
        <img src="https://plus.unsplash.com/premium_photo-1666901328734-3c6eb9b6b979?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="Card Image"/>

        <div class="card-content">
            <h2>{props.user}</h2>
            <p>
                This is a simple card design using HTML and CSS.
                You can use it for profile, product, blog, etc.
            </p>

            <button class="btn">Read More</button>
        </div>
    </div>
    
  )
}
export default Card

