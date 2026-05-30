import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBookmark } from '@fortawesome/free-regular-svg-icons';
import { faUpload, faStar } from '@fortawesome/free-solid-svg-icons';
function Card(props)
{
   return(
      <div className="card">

        <div className="share">
           
               <FontAwesomeIcon icon={faUpload} />
        </div>

        <img src={props.user.image} alt="profile" className="profile-img"/>

        <h2>{props.user.name}</h2>
        <p className="role">{props.user.role}</p>

        <div className="tags">
            <span>{props.user.skills[0]}</span>
            <span>{props.user.skills[1]}</span>
        </div>

        <div className="stats">
            <div>
                <h3><FontAwesomeIcon icon={faStar} /> {props.user.rating}</h3>
                <p>Rating</p>
            </div>

            <div>
                <h3>{props.user.earned}</h3>
                <p>Earned</p>
            </div>

            <div>
                <h3>{props.user.rate}</h3>
                <p>Rate</p>
            </div>
        </div>

        <div className="buttons">
            <button className="contact-btn">Get in touch</button>

            <button className="bookmark-btn">
                <i className="fa-regular fa-bookmark">  <FontAwesomeIcon icon={faBookmark} /></i>
            </button>
        </div>

    </div>
   )
}
export default Card