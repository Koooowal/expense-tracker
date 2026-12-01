
import React, { useEffect } from "react";
import styled from "styled-components";
import { useGlobalContext } from "../../Context/globalContext";
import ExpenseForm from "./expenseform";
import IncomeItem from "../IncomeItem/incomeitem";
import { formatCurrency } from "../../Utils/formatCurrency";

function Expenses() {
    const {
        expenses,
        getExpenses,
        deleteExpense,
        totalExpenses
    } = useGlobalContext();

    useEffect(() => {
        getExpenses();
    }, []);

    return (
        <ExpensesStyled>

            {/* Page Header */}
            <div className="page-header">
                <h1>Expense Management</h1>
                <p>Track and manage your daily spending.</p>
            </div>

            {/* Summary Cards */}
            <div className="summary-grid">

                <div className="summary-card">
                    <div className="summary-text">
                        <span>Total Expenses</span>
                        <h2>{formatCurrency(totalExpenses())}</h2>
                        <p>All recorded expenses</p>
                    </div>

                    <div className="card-icon">
                        <i className="fa-solid fa-credit-card"></i>
                    </div>
                </div>

                <div className="summary-card">
                    <div className="summary-text">
                        <span>Expense Transactions</span>
                        <h2>{expenses.length}</h2>
                        <p>Total recorded transactions</p>
                    </div>

                    <div className="card-icon">
                        <i className="fa-solid fa-receipt"></i>
                    </div>
                </div>

            </div>

            {/* Expense Content */}
            <div className="expense-content">

                <div className="form-container">
                    <h2>Add New Expense</h2>
                    <p className="subtitle">
                        Enter your expense details below.
                    </p>

                    <ExpenseForm />
                </div>

                <div className="expenses">
                    <div className="section-header">
                        <div>
                            <h2>Expense History</h2>
                            <p className="subtitle">
                                View and manage your expense records.
                            </p>
                        </div>

                        <span className="count">
                            {expenses.length} {expenses.length === 1
                                ? "Record"
                                : "Records"}
                        </span>
                    </div>

                    {expenses.length === 0 ? (
                        <div className="empty-state">
                            <i className="fa-solid fa-credit-card"></i>
                            <h3>No expense records yet</h3>
                            <p>
                                Add your first expense using the form.
                            </p>
                        </div>
                    ) : (
                        <div className="expense-list">
                            {expenses.map((expense) => {
                                const {
                                    _id,
                                    title,
                                    amount,
                                    date,
                                    category,
                                    description,
                                    type
                                } = expense;

                                return (
                                    <IncomeItem
                                        key={_id}
                                        id={_id}
                                        title={title}
                                        type={type}
                                        description={description}
                                        amount={amount}
                                        date={date}
                                        category={category}
                                        deleteItem={deleteExpense}
                                    />
                                );
                            })}
                        </div>
                    )}

                </div>
            </div>

        </ExpensesStyled>
    );
}

const ExpensesStyled = styled.div`
    padding: 2rem;
    min-height: 100%;
    background: #F8FAFC;
    color: #0F172A;

    .page-header {
        margin-bottom: 2rem;

        h1 {
            font-size: 1.9rem;
            font-weight: 700;
            color: #0F172A;
        }

        p {
            color: #64748B;
            font-size: 0.95rem;
            margin-top: 0.5rem;
        }
    }

    .summary-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 1.5rem;
        margin-bottom: 1.5rem;
    }

    .summary-card {
        background: #FFFFFF;
        border: 1px solid #E2E8F0;
        border-radius: 16px;
        padding: 1.5rem;
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 1rem;
        min-width: 0;
        box-shadow: 0 3px 12px rgba(15, 23, 42, 0.04);

        .summary-text {
            min-width: 0;

            span {
                font-size: 0.9rem;
                font-weight: 600;
                color: #64748B;
            }

            h2 {
                color: #DC2626;
                font-size: clamp(1.4rem, 2.5vw, 2.2rem);
                margin: 0.7rem 0;
                overflow-wrap: anywhere;
            }

            p {
                font-size: 0.8rem;
                color: #64748B;
            }
        }

        .card-icon {
            width: 48px;
            height: 48px;
            flex-shrink: 0;
            border-radius: 12px;
            background: #FEE2E2;
            color: #DC2626;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.4rem;
        }
    }

    .expense-content {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr);
        gap: 1.5rem;
        align-items: start;
    }

    .form-container,
    .expenses {
        background: #FFFFFF;
        border: 1px solid #E2E8F0;
        border-radius: 16px;
        padding: 1.5rem;
        min-width: 0;
        box-shadow: 0 3px 12px rgba(15, 23, 42, 0.04);

        h2 {
            color: #0F172A;
            font-size: 1.25rem;
            font-weight: 700;
        }
    }

    .subtitle {
        color: #64748B;
        font-size: 0.85rem;
        margin-top: 0.5rem;
        margin-bottom: 1.5rem;
    }

    .section-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        flex-wrap: wrap;
        gap: 0.75rem;
    }

    .count {
        background: #FEF2F2;
        color: #DC2626;
        border-radius: 8px;
        padding: 0.5rem 0.8rem;
        font-size: 0.75rem;
        font-weight: 600;
    }

    .expense-list {
        display: flex;
        flex-direction: column;
        gap: 1rem;
    }

    .empty-state {
        padding: 3rem 1rem;
        text-align: center;
        color: #64748B;

        i {
            font-size: 2.5rem;
            color: #CBD5E1;
            margin-bottom: 1rem;
        }

        h3 {
            color: #0F172A;
            font-size: 1.1rem;
            margin-bottom: 0.5rem;
        }

        p {
            font-size: 0.85rem;
        }
    }

    @media (max-width: 1200px) {
        .expense-content {
            grid-template-columns: minmax(0, 1fr);
        }
    }

    @media (max-width: 768px) {
        padding: 1rem;

        .summary-grid {
            grid-template-columns: minmax(0, 1fr);
        }

        .form-container,
        .expenses {
            padding: 1rem;
        }

        .page-header h1 {
            font-size: 1.5rem;
        }
    }
`;

export default Expenses;
