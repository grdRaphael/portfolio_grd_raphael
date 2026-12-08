import type { Iteration } from "../../types/project"
import "./Iterations.scss"

type IterationsProps = {
    iterations: Iteration[]
}

// Les choix de design d'un projet : le constat, la décision, puis les images avant et après
const Iterations = ({ iterations }: IterationsProps) => {
    return (
        <section className="iterations block" aria-labelledby="iterations-title">
            <h2 id="iterations-title" className="section_title">Mes choix de design</h2>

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
                            <h4 className="iteration_label">Le constat</h4>
                            <p>{iteration.problem}</p>
                            <h4 className="iteration_label">Ma décision</h4>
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
