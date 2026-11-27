import { useId } from 'react'

function Select({
    label,
    options,
    className="",
    ...props
}
){
    const id=useId()
    return (
        <div>
            {label && <label htmlFor={id}>{label}</label>}
            <select id={id} className={className} {...props}>
                {options?.map((option) => (
                    <option key={option.value} value={option.value}>{option.label}</option>
                ))}
            </select>
        </div>
    )
}

export default Select