import { useParams } from "react-router-dom"
import data from "../../../data/projects.json"
import type { Project } from "../../types/project"
import Evolution from "../../components/Evolution/Evolution"
import Features from "../../components/Features/Features"
import Stats from "../../components/Stats/Stats"
import Iterations from "../../components/Iterations/Iterations"
import Error from "../Error/Error"
import "./ProjectPage.scss"

const projects: Project[] = data

// Les visiteurs qui ont demandé moins d'animations voient l'image fixe plutôt que la vidéo
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

const ProjectPage = () => {
    // L'id vient de l'adresse : /projet/kasa donne { id: "kasa" }
    const { id } = useParams()
    const project = projects.find((p) => p.id === id)

    // Adresse tapée à la main ou projet supprimé : on affiche la 404 dans le gabarit
    if (!project) {
        return <Error />
    }


    const sections = [
        { title: "Contexte", text: project.context },
        { title: "Objectifs", text: project.objectives },
        // Rubrique facultative : le tableau vide n'ajoute aucune ligne
        ...(project.role ? [{ title: "Mon rôle", text: project.role }] : []),
        { title: "Stack technique", text: project.stack },
        { title: "Compétences développées", text: project.skills },
        { title: "Résultats et impact", text: project.results },
        { title: "Perspectives d'amélioration", text: project.improvements },
    ]

    return (
        <>
            {/* React 19 place cette balise dans le <head> ; une seule chaîne, d'où le template literal */}
            <title>{`${project.title} — Projet ${project.category} | Raphaël Grondin`}</title>

            <section className="project_hero" aria-labelledby="project-title">
                <div className="project_hero_text">
                    <span className="tag code">
                        {project.code} · {project.category} · {project.year}
                    </span>
                    <h1 id="project-title" className="project_title">{project.title}</h1>
                    <p className="project_tagline">{project.tagline}</p>
                    <ul className="project_logos" role="list">
                        {project.logos.map((logo) => (
                            <li className="tag" key={logo.name}>
                                <img className="logo" src={logo.src} alt="" width="20" height="20" />
                                {logo.name}
                            </li>
                        ))}
                    </ul>
                    <div className="project_links">
                        {project.links.demo && (
                            <a className="project_link project_link--primary" href={project.links.demo} target="_blank" rel="noreferrer">
                                Voir la démo<span className="sr_only"> (nouvel onglet)</span>
                            </a>
                        )}
                        {project.links.github && (
                            <a className="project_link" href={project.links.github} target="_blank" rel="noreferrer">
                                Code sur GitHub<span className="sr_only"> (nouvel onglet)</span>
                            </a>
                        )}
                    </div>
                    {project.links.note && <p className="project_links_note">{project.links.note}</p>}
                </div>

                <div className="project_media">
                    {project.video && !reduceMotion ? (
                        // controls : la vidéo dure un peu plus de 5 s et démarre seule,
                        // il faut pouvoir la mettre en pause (WCAG 2.2.2)
                        <video
                            src={project.video}
                            poster={project.cover}
                            autoPlay
                            muted
                            playsInline
                            controls
                            aria-label={`Présentation animée du projet ${project.title}`}
                        />
                    ) : (
                        <img src={project.cover} alt={`Écrans du projet ${project.title}`} />
                    )}
                </div>
            </section>

            {/* Blocs facultatifs : seules les fiches qui ont ces données les affichent */}
            {project.stats && <Stats stats={project.stats} />}
            {project.evolution && <Evolution {...project.evolution} />}
            {project.features && <Features {...project.features} />}

            <section className="project_sections block" aria-label="Description du projet">
                {sections.map((section) => (
                    <div className="project_section" key={section.title}>
                        <h2 className="project_section_title">{section.title}</h2>
                        <p>{section.text}</p>
                    </div>
                ))}
            </section>

            {project.iterations && <Iterations iterations={project.iterations} />}

            {project.captures.length > 0 && (
                <section className="project_captures block" aria-labelledby="captures-title">
                    <h2 id="captures-title" className="section_title">Captures d'écran</h2>
                    <div className="project_captures_grid">
                        {project.captures.map((capture) => (
                            <img key={capture.src} src={capture.src} alt={capture.alt} loading="lazy" />
                        ))}
                    </div>
                </section>
            )}

            {project.photoCredits && (
                <p className="project_photo_credit">
                    Photos des écrans, recadrées :{" "}
                    {project.photoCredits.map((credit, index) => (
                        <span key={credit.url}>
                            {index > 0 && " ; "}
                            <a href={credit.url} target="_blank" rel="noreferrer">
                                « {credit.title} »<span className="sr_only"> (nouvel onglet)</span>
                            </a> par {credit.author}, <a href={credit.licenseUrl} target="_blank" rel="noreferrer">
                                {credit.license}<span className="sr_only"> (nouvel onglet)</span>
                            </a>
                        </span>
                    ))}.
                </p>
            )}
        </>
    )
}

export default ProjectPage
