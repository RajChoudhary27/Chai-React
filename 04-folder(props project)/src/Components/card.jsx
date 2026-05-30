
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

        <img src="https://i.pravatar.cc/150?img=5" alt="profile" className="profile-img"/>

        <h2>{props.user}</h2>
        <p className="role">Product designer</p>

        <div className="tags">
            <span>Figma</span>
            <span>UX Design</span>
        </div>

        <div className="stats">
            <div>
                <h3><FontAwesomeIcon icon={faStar} /> 4.5</h3>
                <p>Rating</p>
            </div>

            <div>
                <h3>$15K+</h3>
                <p>Earned</p>
            </div>

            <div>
                <h3>$80/hr</h3>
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