
import React, { useEffect } from "react";
import styled from "styled-components";
import { useGlobalContext } from "../../Context/globalContext";
import Form from "../Form/form";
import IncomeItem from "../IncomeItem/incomeitem";
import { formatCurrency } from "../../Utils/formatCurrency";

function Incomes() {
    const {
        incomes,
        getIncomes,
        deleteIncome,
        totalIncome
    } = useGlobalContext();

    useEffect(() => {
        getIncomes();
    }, []);

    return (
        <IncomesStyled>

            {/* Page Header */}
            <div className="page-header">
                <h1>Income Management</h1>
                <p>Track and manage your income sources.</p>
            </div>

            {/* Summary Cards */}
            <div className="summary-grid">

                <div className="summary-card">
                    <div className="summary-text">
                        <span>Total Income</span>
                        <h2>{formatCurrency(totalIncome())}</h2>
                        <p>All recorded income</p>
                    </div>

                    <div className="card-icon">
                        <i className="fa-solid fa-wallet"></i>
                    </div>
                </div>

                <div className="summary-card">
                    <div className="summary-text">
                        <span>Income Transactions</span>
                        <h2>{incomes.length}</h2>
                        <p>Total recorded transactions</p>
                    </div>

                    <div className="card-icon">
                        <i className="fa-solid fa-receipt"></i>
                    </div>
                </div>

            </div>

            {/* Income Content */}
            <div className="income-content">

                <div className="form-container">
                    <h2>Add New Income</h2>
                    <p className="subtitle">
                        Enter your income details below.
                    </p>

                    <Form />
                </div>

                <div className="incomes">
                    <div className="section-header">
                        <div>
                            <h2>Income History</h2>
                            <p className="subtitle">
                                View and manage your income records.
                            </p>
                        </div>

                        <span className="count">
                            {incomes.length} Records
                        </span>
                    </div>

                    {incomes.length === 0 ? (
                        <div className="empty-state">
                            <i className="fa-solid fa-wallet"></i>
                            <h3>No income records yet</h3>
                            <p>
                                Add your first income using the form.
                            </p>
                        </div>
                    ) : (
                        <div className="income-list">
                            {incomes.map((income) => {
                                const {
                                    _id,
                                    title,
                                    amount,
                                    date,
                                    category,
                                    description,
                                    type
                                } = income;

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
                                        indicatorColor="#059669"
                                        deleteItem={deleteIncome}
                                    />
                                );
                            })}
                        </div>
                    )}

                </div>
            </div>

        </IncomesStyled>
    );
}

const IncomesStyled = styled.div`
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
                color: #059669;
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
            background: #DCFCE7;
            color: #059669;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 1.4rem;
        }
    }

    .income-content {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1.4fr);
        gap: 1.5rem;
        align-items: start;
    }

    .form-container,
    .incomes {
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
        background: #ECFDF5;
        color: #047857;
        border-radius: 8px;
        padding: 0.5rem 0.8rem;
        font-size: 0.75rem;
        font-weight: 600;
    }

    .income-list {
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
        .income-content {
            grid-template-columns: minmax(0, 1fr);
        }
    }

    @media (max-width: 768px) {
        padding: 1rem;

        .summary-grid {
            grid-template-columns: minmax(0, 1fr);
        }

        .form-container,
        .incomes {
            padding: 1rem;
        }

        .page-header h1 {
            font-size: 1.5rem;
        }
    }
`;

export default Incomes;
