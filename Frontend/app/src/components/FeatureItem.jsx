export const FeatureItem = ({ img, imgAlt, title, text }) => {
    return (
        <div className="feature-item" key={title}>
            <img
                src={img}
                alt={imgAlt}
                className="feature-icon"
            />
            <h3 className="feature-item-title">
                {title}
            </h3>
            <p>
               {text}
            </p>
        </div>
    )
}