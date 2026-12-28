import './Filters.scss'

// Repris de Sophie Bluel : le filtre actif est un état du parent (null = « Tous »)
type FiltersProps = {
    filter: string | null
    setFilter: (value: string | null) => void
    filters: { label: string; value: string }[]
}

const Filters = ({ filter, setFilter, filters }: FiltersProps) => {
    // « Tous » (valeur null) puis une option par filtre : une seule liste, un seul map
    const options = [
        { label: "Tous", value: null },
        ...filters,
    ]

    return (
        <div className="filters" role="group" aria-label="Filtrer les projets">
            {options.map((option) => (
                <button
                    type="button"
                    className={`filters__btn ${filter === option.value ? "filters__btn--active" : ""}`}
                    aria-pressed={filter === option.value}
                    key={option.label}
                    onClick={() => setFilter(option.value)}
                >{option.label}</button>
            ))}
        </div>
    )
}

export default Filters
