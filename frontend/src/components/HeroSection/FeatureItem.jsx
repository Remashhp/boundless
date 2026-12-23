import "./FeatureItem.css";

function FeatureItem ({icon , title , description}) {
    return(
            <div className="feature-item">

     <h3> {title}</h3>
     <b> {description}
        <img src={icon} alt={title} />
     </b>


         </div>

    )



}

export default FeatureItem;