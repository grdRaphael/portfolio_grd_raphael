import type { Stage } from "../../types/project"
import "./Evolution.scss"

type EvolutionProps = {
    title: string
    intro: string
    stages: Stage[]
}

// Les grandes versions d'un projet, de la première à celle d'aujourd'hui.
// Une liste ordonnée (ol) : l'ordre des étapes fait partie du sens
const Evolution = ({ title, intro, stages }: EvolutionProps) => {
    return (
        <section className="evolution block" aria-labelledby="evolution-title">
            <div className="evolution_header">
                <h2 id="evolution-title" className="section_title">{title}</h2>
                <p>{intro}</p>
            </div>

            <ol className="evolution_stages" role="list">
                {stages.map((stage) => (
                    <li className={`stage stage--${stage.theme}`} key={stage.label}>
                        <div className="stage_text">
                            <p className="stage_label code">{stage.label} · {stage.period}</p>
                            <h3 className="stage_title">{stage.title}</h3>
                            <p>{stage.text}</p>
                            <p className="stage_lesson">
                                <strong>{stage.lesson.title}</strong> {stage.lesson.text}
                            </p>
                        </div>
                        <div className="stage_screens">
                            {stage.screens.map((screen) => (
                                <img key={screen.src} src={screen.src} alt={screen.alt} width="645" height="1353" loading="lazy" />
                            ))}
                        </div>
                    </li>
                ))}
            </ol>
        </section>
    )
}

export default Evolution
