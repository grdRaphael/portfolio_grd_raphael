import type { Stat } from "../../types/project"
import "./Stats.scss"

// Les chiffres clés d'un projet : une liste de définitions (le chiffre, puis ce qu'il mesure)
const Stats = ({ stats }: { stats: Stat[] }) => {
    return (
        <dl className="stats" aria-label="Le projet en chiffres">
            {stats.map((stat) => (
                <div className="stat" key={stat.label}>
                    <dt>{stat.label}</dt>
                    <dd>{stat.value}</dd>
                </div>
            ))}
        </dl>
    )
}

export default Stats
