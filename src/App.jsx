import React from "react";
import './App.css'
import Counter from "./components/Counter.jsx";
import Form from "./components/Form.jsx";

function App() {

    const [formState, setFormState] = React.useState({
        firstname: "",
        lastname: "",
        age: 0,
        zipcode: "",
        delivery: "every-week",
        moment: "day",
        message: "",
        conditions: false,
    });

    function handleSubmit(event) {
        event.preventDefault();
        console.log("Formulier data:", formState);
        console.log("Fruitmand:", fruitState);
    }


    function handleChange(event) {
        const changedFieldName = event.target.name;
        const newValue = event.target.type === "checkbox" ? event.target.checked : event.target.value;

        setFormState({
            ...formState,
            [changedFieldName]: newValue,
        });
    }
    const [fruitState, setFruitState] = React.useState({
        strawberries: 0,
        bananas: 0,
        apples: 0,
        kiwis: 0,
    });

    function handleFruitChange(name, newValue) {
        setFruitState({
            ...fruitState,
            [name]: newValue,
        });
    }

    function resetButton() {
        setFruitState({
            strawberries: 0,
            bananas: 0,
            apples: 0,
            kiwis: 0,
        });
    }


    return (
        <>
            <h1>Fruitmand bezorgservice</h1>
            <div className="outer-container">
                <Counter
                    fruit="🍓 Aardbeien"
                    name="strawberries"
                    fruitCount={fruitState.strawberries}
                    onChange={handleFruitChange}
                    className="strawberry"
                />

                <Counter
                    fruit="🍌 Bananen"
                    name="bananas"
                    fruitCount={fruitState.bananas}
                    onChange={handleFruitChange}
                />

                <Counter
                    fruit="🍏 Appels"
                    name="apples"
                    fruitCount={fruitState.apples}
                    onChange={handleFruitChange}
                />

                <Counter
                    fruit="🥝 Kiwi's"
                    name="kiwis"
                    fruitCount={fruitState.kiwis}
                    onChange={handleFruitChange}
                    className="kiwi"
                />
                <button className="reset-button"
                        onClick={resetButton}>Reset
                </button>
                <form onSubmit={handleSubmit}>
                    <Form
                        name="firstname"
                        label="Voornaam"
                        type="text"
                        formState={formState}
                        handleChange={handleChange}
                    />
                    <Form
                        name="lastname"
                        label="Achternaam"
                        type="text"
                        formState={formState}
                        handleChange={handleChange}
                    />
                    <Form
                        name="age"
                        label="Leeftijd"
                        type="number"
                        minimum="0"
                        formState={formState}
                        handleChange={handleChange}
                    />
                    <Form
                        name="zipcode"
                        label="Postcode"
                        type="text"
                        formState={formState}
                        handleChange={handleChange}
                    />
                    <Form
                        name="delivery"
                        label="Bezorgfrequentie"
                        variant="select"
                        options={[
                            {
                                value: "every-week",
                                label: "iedere week"
                            },
                            {
                                value: "every-other-week",
                                label: "om de week"
                            },
                            {
                                value: "every-month",
                                label: "iedere maand"
                            }
                        ]}
                        formState={formState}
                        handleChange={handleChange}
                        labelClassName="delivery-box"
                        wrapperClassName="input-group"
                    />
                    <Form
                        formState={formState}
                        handleChange={handleChange}
                        name="moment"
                        variant="radio"
                        options={[
                            {
                                value: "day",
                                label: "Overdag"
                            },
                            {
                                value: "night",
                                label: "’s Avonds"
                            }
                        ]}
                    />
                    <Form
                        formState={formState}
                        handleChange={handleChange}
                        name="message"
                        label="Opmerking"
                        variant="textarea"
                    />
                    <Form
                        formState={formState}
                        handleChange={handleChange}
                        name="conditions"
                        label="Akkoord met de algemene voorwaarden"
                        variant="checkbox"
                        labelClassName="conditions"
                        inputClassName="checkbox-input"
                    />
                    <div className="submit-group">
                        <button
                            className="form-button"
                            type="submit">Verzend
                        </button>
                    </div>
                </form>
            </div>

        </>
    )
}

export default App
