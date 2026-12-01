
import React from "react";
import styled from "styled-components";
import {
    calender, comment, trash, money, freelance,
    stocks, users, bitcoin, card, yt, piggy,
    book, food, medical, tv, takeaway, clothing, circle
} from "../../Utils/icons";

import { dateFormat } from "../../Utils/dateFormat";
import { formatCurrency } from "../../Utils/formatCurrency";

function IncomeItem({
    id,
    title,
    amount,
    date,
    category,
    description,
    deleteItem,
    type
}) {
    const isExpense = type === "expense";

    const categoryIcon = () => {
        switch (category) {
            case "salary": return money;
            case "freelancing": return freelance;
            case "investments": return stocks;
            case "stocks": return users;
            case "bitcoin": return bitcoin;
            case "bank": return card;
            case "youtube": return yt;
            case "other": return piggy;
            default: return money;
        }
    };

    const expenseCatIcon = () => {
        switch (category) {
            case "education": return book;
            case "groceries": return food;
            case "health": return medical;
            case "subscriptions": return tv;
            case "takeaways": return takeaway;
            case "clothing": return clothing;
            case "travelling": return freelance;
            case "other": return circle;
            default: return card;
        }
    };

    const handleDelete = () => {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${title}"?`
        );

        if (confirmed) {
            deleteItem(id);
        }
    };

    return (
        <IncomeItemStyled $isExpense={isExpense}>

            <div className="transaction-header">

                <div className="icon">
                    {isExpense
                        ? expenseCatIcon()
                        : categoryIcon()}
                </div>

                <div className="transaction-info">
                    <h3>{title}</h3>

                    <span className="category">
                        {category || "Uncategorized"}
                    </span>
                </div>

                <div className="amount">
                    {isExpense ? "-" : "+"}
                    {formatCurrency(amount)}
                </div>

            </div>

            <div className="transaction-details">

                <div className="detail">
                    {calender}
                    <span>{dateFormat(date)}</span>
                </div>

                {description && (
                    <div className="detail description">
                        {comment}
                        <span>{description}</span>
                    </div>
                )}

            </div>

            <div className="transaction-footer">

                <span className="transaction-type">
                    {isExpense ? "Expense" : "Income"}
                </span>

                <button
                    type="button"
                    className="delete-btn"
                    onClick={handleDelete}
                    aria-label={`Delete ${title}`}
                >
                    {trash}
                    Delete
                </button>

            </div>

        </IncomeItemStyled>
    );
}

const IncomeItemStyled = styled.div`
    width: 100%;
    box-sizing: border-box;
    background: #FFFFFF;
    border: 1px solid #E2E8F0;
    border-radius: 14px;
    padding: 1.2rem;
    color: #0F172A;
    box-shadow: 0 3px 12px rgba(15, 23, 42, 0.04);
    transition: all 0.2s ease;

    &:hover {
        border-color: #CBD5E1;
        box-shadow: 0 5px 18px rgba(15, 23, 42, 0.07);
    }

    .transaction-header {
        display: flex;
        align-items: center;
        gap: 1rem;
        flex-wrap: wrap;
    }

    .icon {
        width: 48px;
        height: 48px;
        flex-shrink: 0;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;

        background: ${props =>
            props.$isExpense ? "#FEE2E2" : "#DCFCE7"};

        color: ${props =>
            props.$isExpense ? "#DC2626" : "#059669"};

        i {
            font-size: 1.4rem;
            color: inherit;
        }
    }

    .transaction-info {
        flex: 1;
        min-width: 0;

        h3 {
            font-size: 1.05rem;
            font-weight: 700;
            color: #0F172A;
            margin-bottom: 0.35rem;
            overflow-wrap: anywhere;
        }

        .category {
            font-size: 0.8rem;
            color: #64748B;
            text-transform: capitalize;
        }
    }

    .amount {
        font-size: 1.25rem;
        font-weight: 700;
        overflow-wrap: anywhere;

        color: ${props =>
            props.$isExpense ? "#DC2626" : "#059669"};
    }

    .transaction-details {
        display: flex;
        flex-direction: column;
        gap: 0.8rem;
        margin-top: 1.2rem;
        padding-bottom: 1rem;

        .detail {
            display: flex;
            align-items: flex-start;
            gap: 0.6rem;
            color: #64748B;
            font-size: 0.85rem;

            i {
                color: #94A3B8;
                flex-shrink: 0;
            }

            span {
                min-width: 0;
                overflow-wrap: anywhere;
            }
        }
    }

    .transaction-footer {
        border-top: 1px solid #E2E8F0;
        padding-top: 1rem;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
    }

    .transaction-type {
        padding: 0.4rem 0.75rem;
        border-radius: 6px;
        font-size: 0.75rem;
        font-weight: 600;

        background: ${props =>
            props.$isExpense ? "#FEF2F2" : "#ECFDF5"};

        color: ${props =>
            props.$isExpense ? "#DC2626" : "#047857"};
    }

    .delete-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        border: 1px solid #FECACA;
        border-radius: 8px;
        padding: 0.6rem 0.9rem;
        background: #FEF2F2;
        color: #DC2626;
        font-family: inherit;
        font-size: 0.8rem;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.2s ease;

        &:hover {
            background: #DC2626;
            border-color: #DC2626;
            color: #FFFFFF;
        }

        &:focus-visible {
            outline: 2px solid #DC2626;
            outline-offset: 2px;
        }
    }

    @media (max-width: 600px) {
        .amount {
            width: 100%;
            padding-top: 0.5rem;
        }

        .transaction-header {
            gap: 0.75rem;
        }
    }
`;

export default IncomeItem;
