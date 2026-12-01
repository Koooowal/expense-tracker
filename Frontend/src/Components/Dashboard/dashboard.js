
import React, { useEffect } from "react";
import styled from "styled-components";
import Chart from "../Chart/chart";
import History from "../History/history";
import { useGlobalContext } from "../../Context/globalContext";
import { formatCurrency } from "../../Utils/formatCurrency";

function Dashboard() {
    const {
        totalExpenses,
        incomes,
        expenses,
        totalIncome,
        totalBalance,
        getIncomes,
        getExpenses
    } = useGlobalContext();

    useEffect(() => {
        getIncomes();
        getExpenses();
    }, []);

    const income = totalIncome();
    const expense = totalExpenses();
    const balance = totalBalance();

    const savingsRate = income > 0
        ? ((income - expense) / income) * 100
        : 0;

    return (
        <DashboardStyled>

            {/* Dashboard Header */}
            <div className="dashboard-header">
                <div>
                    <h1>Financial Overview</h1>
                    <p>Track your income, expenses and savings.</p>
                </div>

                <div className="status">
                    <span></span>
                    Financial Dashboard
                </div>
            </div>

            {/* Summary Cards */}
            <div className="summary-grid">

                <div className="summary-card income">
                    <div className="card-top">
                        <span>Total Income</span>
                        <div className="card-icon">
                            <i className="fa-solid fa-arrow-trend-up"></i>
                        </div>
                    </div>
                    <h2>{formatCurrency(income)}</h2>
                    <p>All recorded income</p>
                </div>

                <div className="summary-card expense">
                    <div className="card-top">
                        <span>Total Expenses</span>
                        <div className="card-icon">
                            <i className="fa-solid fa-arrow-trend-down"></i>
                        </div>
                    </div>
                    <h2>{formatCurrency(expense)}</h2>
                    <p>All recorded expenses</p>
                </div>

                <div className="summary-card balance">
                    <div className="card-top">
                        <span>Total Balance</span>
                        <div className="card-icon">
                            <i className="fa-solid fa-wallet"></i>
                        </div>
                    </div>
                    <h2 className={balance < 0 ? "negative" : ""}>
                        {formatCurrency(balance)}
                    </h2>
                    <p>Available balance</p>
                </div>

                <div className="summary-card savings">
                    <div className="card-top">
                        <span>Savings Rate</span>
                        <div className="card-icon">
                            <i className="fa-solid fa-piggy-bank"></i>
                        </div>
                    </div>
                    <h2 className={savingsRate < 0 ? "negative" : ""}>
                        {income > 0 ? `${savingsRate.toFixed(1)}%` : "N/A"}
                    </h2>
                    <p>Percentage of income saved</p>
                </div>

            </div>

            {/* Charts and Financial Summary */}
            <div className="analytics-grid">

                <div className="panel chart-panel">
                    <h2>Income vs Expenses</h2>
                    <p className="subtitle">
                        Overview of your financial activity
                    </p>

                    <div className="chart-wrapper">
                        <Chart />
                    </div>
                </div>

                <div className="panel financial-summary">
                    <h2>Financial Summary</h2>
                    <p className="subtitle">
                        Your income and spending distribution
                    </p>

                    <div className="progress-section">

                        <div className="progress-label">
                            <span>Income</span>
                            <strong>{formatCurrency(income)}</strong>
                        </div>

                        <div className="progress-track">
                            <div
                                className="progress-income"
                                style={{
                                    width: income + expense > 0
                                        ? `${income / (income + expense) * 100}%`
                                        : "0%"
                                }}
                            />
                        </div>

                        <div className="progress-label">
                            <span>Expenses</span>
                            <strong>{formatCurrency(expense)}</strong>
                        </div>

                        <div className="progress-track">
                            <div
                                className="progress-expense"
                                style={{
                                    width: income + expense > 0
                                        ? `${expense / (income + expense) * 100}%`
                                        : "0%"
                                }}
                            />
                        </div>

                    </div>

                    <div className="net-balance">
                        <span>Net Balance</span>
                        <h2>{formatCurrency(balance)}</h2>
                    </div>

                </div>
            </div>

            {/* Transaction History and Statistics */}
            <div className="bottom-grid">

                <div className="panel history-panel">
                    <History />
                </div>

                <div className="panel statistics-panel">
                    <h2>Transaction Statistics</h2>
                    <p className="subtitle">
                        Minimum and maximum recorded amounts
                    </p>

                    <h3>Income</h3>

                    <div className="stat-row">
                        <span>Minimum</span>
                        <strong>
                            {formatCurrency(
                                incomes.length > 0
                                    ? Math.min(...incomes.map(item => item.amount))
                                    : 0
                            )}
                        </strong>
                    </div>

                    <div className="stat-row">
                        <span>Maximum</span>
                        <strong>
                            {formatCurrency(
                                incomes.length > 0
                                    ? Math.max(...incomes.map(item => item.amount))
                                    : 0
                            )}
                        </strong>
                    </div>

                    <h3>Expenses</h3>

                    <div className="stat-row">
                        <span>Minimum</span>
                        <strong>
                            {formatCurrency(
                                expenses.length > 0
                                    ? Math.min(...expenses.map(item => item.amount))
                                    : 0
                            )}
                        </strong>
                    </div>

                    <div className="stat-row">
                        <span>Maximum</span>
                        <strong>
                            {formatCurrency(
                                expenses.length > 0
                                    ? Math.max(...expenses.map(item => item.amount))
                                    : 0
                            )}
                        </strong>
                    </div>

                </div>
            </div>

        </DashboardStyled>
    );
}

const DashboardStyled = styled.div`
    padding: 2rem;
    min-height: 100%;
    background: #F8FAFC;
    color: #0F172A;

    .dashboard-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        flex-wrap: wrap;
        gap: 1rem;
        margin-bottom: 2rem;

        h1 {
            font-size: 1.9rem;
            font-weight: 700;
            color: #0F172A;
        }

        p {
            color: #64748B;
            font-size: 0.95rem;
            margin-top: 0.4rem;
        }

        .status {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            background: #ECFDF5;
            color: #047857;
            padding: 0.6rem 1rem;
            border-radius: 8px;
            font-size: 0.8rem;
            font-weight: 600;

            span {
                width: 8px;
                height: 8px;
                border-radius: 50%;
                background: #10B981;
            }
        }
    }

    .summary-grid {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 1.2rem;
        margin-bottom: 1.5rem;
    }

    .summary-card {
        background: #FFFFFF;
        border: 1px solid #E2E8F0;
        border-radius: 16px;
        padding: 1.25rem;
        min-width: 0;
        box-shadow: 0 3px 12px rgba(15, 23, 42, 0.04);
        transition: transform 0.2s ease;

        &:hover {
            transform: translateY(-3px);
        }

        .card-top {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 0.5rem;
            margin-bottom: 1rem;

            span {
                color: #64748B;
                font-size: 0.85rem;
                font-weight: 600;
            }
        }

        .card-icon {
            width: 36px;
            height: 36px;
            flex-shrink: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 10px;
            font-size: 1rem;
        }

        h2 {
            font-size: clamp(1.1rem, 1.8vw, 1.8rem);
            font-weight: 700;
            overflow-wrap: anywhere;
        }

        p {
            font-size: 0.75rem;
            color: #64748B;
            margin-top: 0.5rem;
        }
    }

    .income, .savings {
        h2 {
            color: #059669;
        }

        .card-icon {
            background: #DCFCE7;
            color: #059669;
        }
    }

    .expense {
        h2 {
            color: #DC2626;
        }

        .card-icon {
            background: #FEE2E2;
            color: #DC2626;
        }
    }

    .balance {
        h2 {
            color: #2563EB;
        }

        .card-icon {
            background: #DBEAFE;
            color: #2563EB;
        }
    }

    .summary-card h2.negative {
        color: #DC2626;
    }

    .analytics-grid,
    .bottom-grid {
        display: grid;
        grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr);
        gap: 1.5rem;
        margin-bottom: 1.5rem;
        align-items: start;
    }

    .panel {
        background: #FFFFFF;
        border: 1px solid #E2E8F0;
        border-radius: 16px;
        padding: 1.5rem;
        min-width: 0;
        box-shadow: 0 3px 12px rgba(15, 23, 42, 0.04);

        h2 {
            font-size: 1.2rem;
            font-weight: 700;
            color: #0F172A;
        }

        .subtitle {
            color: #64748B;
            font-size: 0.8rem;
            margin-top: 0.4rem;
            margin-bottom: 1.5rem;
        }
    }

    .chart-wrapper {
        position: relative;
        min-width: 0;
        overflow: hidden;
    }

    .chart-wrapper > div {
        background: transparent;
        border: none;
        box-shadow: none;
        padding: 0;
        max-width: 100%;
    }

    .progress-section {
        margin-top: 2rem;
    }

    .progress-label {
        display: flex;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 0.5rem;
        margin-bottom: 0.7rem;
        font-size: 0.85rem;

        span {
            color: #64748B;
        }
    }

    .progress-track {
        height: 12px;
        background: #F1F5F9;
        border-radius: 20px;
        overflow: hidden;
        margin-bottom: 1.5rem;
    }

    .progress-income {
        height: 100%;
        background: #10B981;
        border-radius: 20px;
    }

    .progress-expense {
        height: 100%;
        background: #EF4444;
        border-radius: 20px;
    }

    .net-balance {
        background: #F1F5F9;
        padding: 1.2rem;
        border-radius: 12px;
        margin-top: 2rem;

        span {
            color: #64748B;
            font-size: 0.8rem;
        }

        h2 {
            color: #0F172A;
            font-size: 1.6rem;
            margin-top: 0.5rem;
        }
    }

    .history-panel {
        .history-item {
            background: #F8FAFC;
            border: 1px solid #E2E8F0;
            border-radius: 10px;
            box-shadow: none;
            gap: 0.75rem;
            flex-wrap: wrap;
        }
    }

    .statistics-panel {
        h3 {
            font-size: 0.9rem;
            color: #64748B;
            margin: 1.2rem 0 0.5rem;
        }
    }

    .stat-row {
        display: flex;
        justify-content: space-between;
        gap: 0.5rem;
        padding: 0.9rem 0;
        border-bottom: 1px solid #F1F5F9;
        font-size: 0.9rem;

        span {
            color: #64748B;
        }

        strong {
            color: #0F172A;
        }
    }

    @media (max-width: 1400px) {
        .summary-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }
    }

    @media (max-width: 1000px) {
        .analytics-grid,
        .bottom-grid {
            grid-template-columns: minmax(0, 1fr);
        }
    }

    @media (max-width: 600px) {
        padding: 1rem;

        .summary-grid {
            grid-template-columns: minmax(0, 1fr);
        }

        .dashboard-header h1 {
            font-size: 1.5rem;
        }

        .panel {
            padding: 1rem;
        }
    }
`;

export default Dashboard;
