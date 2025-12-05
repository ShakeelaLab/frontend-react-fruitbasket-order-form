import React from "react";
import "./Form.css"

function Form({
                  formState,
                  handleChange,
                  name,
                  label,
                  type = "text",
                  minimum,
                  options = [],
                  variant = "input",
                  labelClassName,
                  wrapperClassName = "input-group",
                  inputClassName
              }) {
    return (
        <div className={wrapperClassName}>
            {variant === "input" && (
                <>
                    <label htmlFor={name} className={labelClassName}>
                        {label}
                    </label>
                    <input
                        type={type}
                        id={name}
                        name={name}
                        value={formState[name]}
                        onChange={handleChange}
                        min={minimum}
                    />
                </>
            )}

            {variant === "select" && (
                <label className={labelClassName} htmlFor={name}>
                    {label}
                    <select
                        id={name}
                        name={name}
                        value={formState[name]}
                        onChange={handleChange}
                    >
                        {options.map(opt => (
                            <option key={opt.value} value={opt.value}>
                                {opt.label}
                            </option>
                        ))}
                    </select>
                </label>
            )}

            {variant === "textarea" && (
                <>
                    <label htmlFor={name} className={labelClassName}>
                        {label}
                    </label>
                    <textarea
                        id={name}
                        name={name}
                        value={formState[name]}
                        onChange={handleChange}
                    />
                </>
            )}

            {variant === "checkbox" && (
                <>
                    <input
                        type="checkbox"
                        id={name}
                        name={name}
                        checked={formState[name]}
                        onChange={handleChange}
                        className={inputClassName}
                    />
                    <label className={labelClassName} htmlFor={name}>
                        {label}
                    </label>
                </>
            )}


            {variant === "radio" && (
                <>
                    {options.map(opt => (
                        <React.Fragment key={opt.value}>
                            <input
                                className="checkbox-input radio-button"
                                type="radio"
                                id={opt.value}
                                name={name}
                                value={opt.value}
                                checked={formState[name] === opt.value}
                                onChange={handleChange}
                            />
                            <label htmlFor={opt.value}>{opt.label}</label>
                        </React.Fragment>
                    ))}
                </>
            )}
        </div>
    );
}

export default Form;
