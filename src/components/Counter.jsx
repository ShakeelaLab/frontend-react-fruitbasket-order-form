import "./Counter.css"

function Counter({ fruit, name, fruitCount, onChange, className }) {
    return (
        <section className={`inner-container ${className || ""}`}>
            <div className="inner-item">
                <h2>{fruit}</h2>
            </div>
            <div className="inner-button">
                <button
                    type="button"
                    onClick={() => onChange(name, fruitCount > 0 ? fruitCount - 1 : 0)}
                >
                    -
                </button>
                <p>{fruitCount}</p>
                <button
                    type="button"
                    onClick={() => onChange(name, fruitCount + 1)}
                >
                    +
                </button>
            </div>
        </section>
    );
}

export default Counter;