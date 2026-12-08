import type { Iteration } from "../../types/project"
import "./Iterations.scss"

type IterationsProps = {
    iterations: Iteration[]
}

// Les exemples avant / après d'un projet : ma remarque, le problème, la solution, puis les deux images
const Iterations = ({ iterations }: IterationsProps) => {
    return (
        <section className="iterations block" aria-labelledby="iterations-title">
            <h2 id="iterations-title" className="section_title">Avant / après</h2>

            {iterations.map((iteration) => {
                const images = [
                    { label: "Avant", ...iteration.before },
                    { label: "Après", ...iteration.after },
                ]

                // Sur mobile, deux images en largeur côte à côte seraient trop petites : on les empile
                const isLandscape = iteration.width > iteration.height

                return (
                    <article className="iteration" key={iteration.title}>
                        <div className="iteration_text">
                            <h3 className="iteration_title">{iteration.title}</h3>
                            <blockquote className="iteration_quote">
                                {/* \u00a0 : espace insécable, le guillemet ne se retrouve jamais seul en fin de ligne */}
                                <p>{`«\u00a0${iteration.quote}\u00a0»`}</p>
                            </blockquote>
                            <h4 className="iteration_label">Ce qui n'allait pas</h4>
                            <p>{iteration.problem}</p>
                            <h4 className="iteration_label">Ce qui a changé</h4>
                            <p>{iteration.change}</p>
                        </div>

                        <div className={`iteration_images ${isLandscape ? "iteration_images--landscape" : ""}`}>
                            {images.map((image) => (
                                <figure key={image.src}>
                                    <img
                                        src={image.src}
                                        alt={image.alt}
                                        width={iteration.width}
                                        height={iteration.height}
                                        loading="lazy"
                                    />
                                    <figcaption className="code">{image.label} · {image.version}</figcaption>
                                </figure>
                            ))}
                        </div>
                    </article>
                )
            })}
        </section>
    )
}

export default Iterations
