import type { Feature } from "../../types/project"
import "./Features.scss"

type FeaturesProps = {
    title: string
    features: Feature[]
}

// Les points forts du projet : une idée, une phrase, un écran en gros plan
const Features = ({ title, features }: FeaturesProps) => {
    return (
        <section className="features block" aria-labelledby="features-title">
            <h2 id="features-title" className="section_title">{title}</h2>
            <ul className="features_grid" role="list">
                {features.map((feature) => (
                    <li className="feature" key={feature.title}>
                        <div className="feature_text">
                            <h3 className="feature_title">{feature.title}</h3>
                            <p>{feature.text}</p>
                        </div>
                        <div className={`feature_screen ${feature.focus === "bottom" ? "feature_screen--bottom" : ""}`}>
                            <img src={feature.src} alt={feature.alt} width="645" height="1353" loading="lazy" />
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    )
}

export default Features
