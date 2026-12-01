
import React, { useState } from "react";
import styled from "styled-components";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useGlobalContext } from "../../Context/globalContext";

function ExpenseForm() {
    const { addExpense, error, setError } = useGlobalContext();

    const [inputState, setInputState] = useState({
        title: "",
        amount: "",
        date: null,
        category: "",
        description: "",
    });

    const [formError, setFormError] = useState("");

    const { title, amount, date, category, description } = inputState;
    const handleInput = name => e => {
    setInputState(prev => ({
        ...prev,
        [name]: e.target.value
    }));

    setError("");
    setFormError("");
};


const handleSubmit = async e => {
    e.preventDefault();

    if (!title.trim()) {
        setFormError("Please enter an expense title.");
        return;
    }

    if (!amount || !Number.isFinite(Number(amount)) || Number(amount) < 0.01) {
        setFormError("Please enter an amount of at least ₹0.01.");
        return;
    }

    if (!(date instanceof Date) || isNaN(date.getTime())) {
        setFormError("Please select a valid date.");
        return;
    }

    if (!category) {
        setFormError("Please select an expense category.");
        return;
    }

    if (!description.trim()) {
        setFormError("Please enter a description.");
        return;
    }

    setFormError("");

    const success = await addExpense({
        ...inputState,
        title: title.trim(),
        amount: Number(amount),
        description: description.trim()
    });

    // Clear the form only when submission succeeds
    if (success === true) {
        setInputState({
            title: "",
            amount: "",
            date: null,
            category: "",
            description: "",
        });
    }
};


    return (
        <ExpenseFormStyled onSubmit={handleSubmit} noValidate>

            {(formError || error) && (
                <div className="error-message" role="alert">
                    <i className="fa-solid fa-circle-exclamation"></i>
                    {formError || error}
                </div>
            )}

            {/* Expense Title */}
            <div className="input-control">
                <label htmlFor="expense-title">
                    Expense Title <span>*</span>
                </label>

                <input
                    id="expense-title"
                    type="text"
                    name="title"
                    value={title}
                    placeholder="e.g. Groceries"
                    onChange={handleInput("title")}
                    required
                />
            </div>

            {/* Amount */}
            <div className="input-control">
                <label htmlFor="expense-amount">
                    Amount (₹) <span>*</span>
                </label>

                <div className="amount-input">
                    <span className="currency-symbol">₹</span>

                    <input
                        id="expense-amount"
                        type="number"
                        name="amount"
                        value={amount}
                        placeholder="Enter amount"
                        min="0.01"
                        step="0.01"
                        onChange={handleInput("amount")}
                        required
                    />
                </div>
            </div>

            {/* Transaction Date */}
            <div className="input-control">
                <label htmlFor="expense-date">
                    Transaction Date <span>*</span>
                </label>

                <DatePicker
                    id="expense-date"
                    selected={date}
                    placeholderText="DD/MM/YYYY"
                    dateFormat="dd/MM/yyyy"
                    onChange={selectedDate => {
                        setInputState(prev => ({
                            ...prev,
                            date: selectedDate
                        }));

                        setFormError("");
                        setError("");
                    }}
                    required
                />
            </div>

            {/* Expense Category */}
            <div className="input-control">
                <label htmlFor="expense-category">
                    Category <span>*</span>
                </label>

                <select
                    id="expense-category"
                    name="category"
                    value={category}
                    onChange={handleInput("category")}
                    required
                >
                    <option value="" disabled>
                        Select expense category
                    </option>

                    <option value="education">Education</option>
                    <option value="groceries">Groceries</option>
                    <option value="health">Health</option>
                    <option value="subscriptions">Subscriptions</option>
                    <option value="takeaways">Takeaways</option>
                    <option value="clothing">Clothing</option>
                    <option value="travelling">Travelling</option>
                    <option value="other">Other</option>
                </select>
            </div>

            {/* Description */}
            <div className="input-control">
                <label htmlFor="expense-description">
                    Description <span>*</span>
                </label>

                <textarea
                    id="expense-description"
                    name="description"
                    value={description}
                    placeholder="Enter expense description..."
                    rows="4"
                    onChange={handleInput("description")}
                    required
                />
            </div>

            {/* Submit Button */}
            <button type="submit" className="submit-btn">
                <i className="fa-solid fa-plus"></i>
                Add Expense
            </button>

        </ExpenseFormStyled>
    );
}

const ExpenseFormStyled = styled.form`
    display: flex;
    flex-direction: column;
    gap: 1.3rem;

    .input-control {
        display: flex;
        flex-direction: column;
        gap: 0.6rem;
        min-width: 0;
    }

    label {
        font-size: 0.85rem;
        font-weight: 600;
        color: #334155;

        span {
            color: #DC2626;
        }
    }

    input,
    textarea,
    select {
        width: 100%;
        box-sizing: border-box;
        font-family: inherit;
        font-size: 0.9rem;
        padding: 0.85rem 1rem;
        border: 1px solid #CBD5E1;
        border-radius: 10px;
        background: #F8FAFC;
        color: #0F172A;
        outline: none;
        transition: all 0.2s ease;

        &::placeholder {
            color: #94A3B8;
        }

        &:focus {
            background: #FFFFFF;
            border-color: #EF4444;
            box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.12);
        }
    }

    textarea {
        resize: vertical;
        min-height: 100px;
    }

    select {
        cursor: pointer;
    }

    .amount-input {
        position: relative;

        .currency-symbol {
            position: absolute;
            left: 1rem;
            top: 50%;
            transform: translateY(-50%);
            color: #64748B;
            font-weight: 600;
        }

        input {
            padding-left: 2rem;
        }
    }

    .react-datepicker-wrapper,
    .react-datepicker__input-container {
        width: 100%;
    }

    .react-datepicker-popper {
        z-index: 100;
    }

    .submit-btn {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.7rem;
        background: #DC2626;
        color: #FFFFFF;
        border: none;
        border-radius: 10px;
        padding: 0.95rem;
        font-family: inherit;
        font-size: 0.95rem;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.2s ease;

        &:hover {
            background: #B91C1C;
        }

        &:active {
            transform: scale(0.98);
        }

        &:focus-visible {
            outline: 2px solid #EF4444;
            outline-offset: 3px;
        }
    }

    .error-message {
        display: flex;
        align-items: center;
        gap: 0.6rem;
        background: #FEF2F2;
        color: #DC2626;
        border: 1px solid #FECACA;
        border-radius: 8px;
        padding: 0.9rem;
        font-size: 0.85rem;
    }
`;

export default ExpenseForm;
