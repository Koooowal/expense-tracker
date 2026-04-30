import React, { useState } from "react";
import styled from "styled-components";
import {InnerLayout} from "../../Styles/layout";
import Chart from "../Chart/chart";
import {useGlobalContext} from "../../Context/globalContext";
import {dollar} from "../../Utils/icons";
import {useEffect} from "react";
import History from "../History/history";
function Dashboard() {
    const {
        totalExpenses,
        incomes,
        expenses,
        totalIncome,
        totalBalance,
        getIncomes,
        getExpenses,
        budget,
        monthlyExpense,
        setMonthlyBudget,
        getMonthlyBudget,
        getMonthlyExpenses,
        getBudgetUsagePercentage,
        getRemainingBudget,
        isBudgetWarning,
        isBudgetExceeded
    } = useGlobalContext()

    const [budgetInput, setBudgetInput] = useState('')
    const [showBudgetForm, setShowBudgetForm] = useState(false)

    const now = new Date()
    const currentMonth = now.getMonth() + 1
    const currentYear = now.getFullYear()

    const monthNames = ['一月', '二月', '三月', '四月', '五月', '六月', '七月', '八月', '九月', '十月', '十一月', '十二月']
    const currentMonthName = monthNames[currentMonth - 1]

    useEffect(() => {
        getIncomes()
        getExpenses()
        getMonthlyBudget(currentMonth, currentYear)
        getMonthlyExpenses(currentMonth, currentYear)
    }, [])

    const handleSetBudget = async (e) => {
        e.preventDefault()
        const amount = parseFloat(budgetInput)
        if (isNaN(amount) || amount < 0) {
            return
        }
        await setMonthlyBudget(currentMonth, currentYear, amount)
        setBudgetInput('')
        setShowBudgetForm(false)
    }

    const getBudgetStatusClass = () => {
        if (isBudgetExceeded()) return 'exceeded'
        if (isBudgetWarning()) return 'warning'
        return 'normal'
    }

    const getProgressBarClass = () => {
        if (isBudgetExceeded()) return 'progress-bar exceeded'
        if (isBudgetWarning()) return 'progress-bar warning'
        return 'progress-bar'
    }

    const renderBudgetSection = () => {
        if (!budget) {
            return (
                <div className="budget-card no-budget">
                    <h3>{currentMonthName}预算</h3>
                    {!showBudgetForm ? (
                        <button className="set-budget-btn" onClick={() => setShowBudgetForm(true)}>
                            设置本月预算
                        </button>
                    ) : (
                        <form onSubmit={handleSetBudget} className="budget-form">
                            <div className="input-group">
                                <span className="currency">{dollar}</span>
                                <input
                                    type="number"
                                    value={budgetInput}
                                    onChange={(e) => setBudgetInput(e.target.value)}
                                    placeholder="输入预算金额"
                                    min="0"
                                    step="0.01"
                                    autoFocus
                                />
                            </div>
                            <div className="form-actions">
                                <button type="submit" className="submit-btn">确认</button>
                                <button
                                    type="button"
                                    className="cancel-btn"
                                    onClick={() => setShowBudgetForm(false)}
                                >
                                    取消
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            )
        }

        const percentage = getBudgetUsagePercentage()
        const remaining = getRemainingBudget()
        const displayPercentage = Math.min(percentage, 100)

        return (
            <div className={`budget-card ${getBudgetStatusClass()}`}>
                <div className="budget-header">
                    <h3>{currentMonthName}预算</h3>
                    <button
                        className="edit-budget-btn"
                        onClick={() => {
                            setBudgetInput(budget.amount.toString())
                            setShowBudgetForm(true)
                        }}
                        title="修改预算"
                    >
                        ✏️
                    </button>
                </div>

                {showBudgetForm && (
                    <form onSubmit={handleSetBudget} className="budget-form edit-form">
                        <div className="input-group">
                            <span className="currency">{dollar}</span>
                            <input
                                type="number"
                                value={budgetInput}
                                onChange={(e) => setBudgetInput(e.target.value)}
                                placeholder="输入预算金额"
                                min="0"
                                step="0.01"
                                autoFocus
                            />
                        </div>
                        <div className="form-actions">
                            <button type="submit" className="submit-btn">确认</button>
                            <button
                                type="button"
                                className="cancel-btn"
                                onClick={() => setShowBudgetForm(false)}
                            >
                                取消
                            </button>
                        </div>
                    </form>
                )}

                {!showBudgetForm && (
                    <>
                        {isBudgetExceeded() && (
                            <div className="alert alert-danger">
                                ⚠️ 警告：已超出预算！请控制支出。
                            </div>
                        )}
                        {isBudgetWarning() && !isBudgetExceeded() && (
                            <div className="alert alert-warning">
                                ⚠️ 提醒：已使用预算的 {percentage.toFixed(1)}%，请注意控制支出。
                            </div>
                        )}

                        <div className="budget-stats">
                            <div className="stat-item">
                                <span className="stat-label">预算总额</span>
                                <span className="stat-value">{dollar} {budget.amount}</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-label">本月已支出</span>
                                <span className="stat-value spent">{dollar} {monthlyExpense}</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-label">剩余额度</span>
                                <span className={`stat-value remaining ${remaining < 0 ? 'negative' : ''}`}>
                                    {dollar} {remaining < 0 ? `-${Math.abs(remaining)}` : remaining}
                                </span>
                            </div>
                        </div>

                        <div className="progress-container">
                            <div className="progress-labels">
                                <span>使用进度</span>
                                <span>{percentage.toFixed(1)}%</span>
                            </div>
                            <div className="progress-bg">
                                <div
                                    className={getProgressBarClass()}
                                    style={{ width: `${displayPercentage}%` }}
                                />
                            </div>
                        </div>
                    </>
                )}
            </div>
        )
    }

    return (
        <DashboardStyled>
            <InnerLayout>
                <h2>All Transactions</h2>
                
                {renderBudgetSection()}

                <div className="stats-con">
                    <div className="chart-con">
                        <Chart/>
                        <div className="amount-con">
                            <div className="income">
                                <h2>Total Income</h2>
                                <p>
                                    {dollar} {totalIncome()}
                                </p>
                            </div>
                            <div className="expense">
                                <h2>Total Expense</h2>
                                <p>
                                    {dollar} {totalExpenses()}
                                </p>
                            </div>
                            <div className="balance">
                                <h2>Total Balance</h2>
                                <p>
                                    {dollar} {totalBalance()}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="history-con">
                        <History/>
                        <h2 className="salary-title">Min<span>Salary</span>Max</h2>
                        <div className="salary-item">
                            <p>
                                ${Math.min(...incomes.map(item => item.amount))}
                            </p>
                            <p>
                                ${Math.max(...incomes.map(item => item.amount))}
                            </p>
                        </div>
                        <h2 className="salary-title">Min<span>Expense</span>Max</h2>
                        <div className="salary-item">
                            <p>
                                ${Math.min(...expenses.map(item => item.amount))}
                            </p>
                            <p>
                                ${Math.max(...expenses.map(item => item.amount))}
                            </p>
                        </div>
                    </div>
                </div>
            </InnerLayout>
        </DashboardStyled>
    )
}

const DashboardStyled = styled.div`
    .budget-card {
        background: #FCF6F9;
        border: 2px solid #FFFFFF;
        box-shadow: 0px 1px 15px rgba(0, 0, 0, 0.06);
        border-radius: 20px;
        padding: 1.5rem;
        margin-bottom: 2rem;
        
        &.no-budget {
            text-align: center;
            padding: 2rem;
        }
        
        &.warning {
            border-color: #FFA500;
        }
        
        &.exceeded {
            border-color: #FF0000;
            box-shadow: 0px 1px 15px rgba(255, 0, 0, 0.2);
        }
        
        .budget-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1rem;
            
            h3 {
                margin: 0;
                color: var(--primary-color);
                font-size: 1.3rem;
            }
            
            .edit-budget-btn {
                background: none;
                border: none;
                font-size: 1.2rem;
                cursor: pointer;
                padding: 0.2rem 0.5rem;
                border-radius: 8px;
                transition: background 0.2s;
                
                &:hover {
                    background: rgba(0, 0, 0, 0.05);
                }
            }
        }
        
        .set-budget-btn {
            background: var(--color-accent);
            color: white;
            border: none;
            padding: 0.8rem 1.5rem;
            border-radius: 12px;
            font-size: 1rem;
            cursor: pointer;
            transition: all 0.2s;
            
            &:hover {
                background: #E0507A;
                transform: translateY(-1px);
            }
        }
        
        .budget-form {
            display: flex;
            flex-direction: column;
            gap: 1rem;
            margin-top: 1rem;
            
            &.edit-form {
                margin-top: 0;
                margin-bottom: 1rem;
            }
            
            .input-group {
                display: flex;
                align-items: center;
                background: white;
                border: 2px solid rgba(34, 34, 96, 0.1);
                border-radius: 12px;
                padding: 0 1rem;
                
                .currency {
                    font-size: 1.5rem;
                    color: var(--primary-color);
                    margin-right: 0.5rem;
                }
                
                input {
                    flex: 1;
                    border: none;
                    outline: none;
                    padding: 0.8rem 0;
                    font-size: 1.1rem;
                    color: var(--primary-color);
                    background: transparent;
                    
                    &::placeholder {
                        color: rgba(34, 34, 96, 0.3);
                    }
                }
            }
            
            .form-actions {
                display: flex;
                gap: 1rem;
                justify-content: flex-end;
                
                .submit-btn {
                    background: var(--color-green);
                    color: white;
                    border: none;
                    padding: 0.6rem 1.2rem;
                    border-radius: 8px;
                    font-size: 0.95rem;
                    cursor: pointer;
                    transition: all 0.2s;
                    
                    &:hover {
                        background: #388E00;
                    }
                }
                
                .cancel-btn {
                    background: transparent;
                    color: var(--primary-color);
                    border: 2px solid rgba(34, 34, 96, 0.2);
                    padding: 0.6rem 1.2rem;
                    border-radius: 8px;
                    font-size: 0.95rem;
                    cursor: pointer;
                    transition: all 0.2s;
                    
                    &:hover {
                        border-color: rgba(34, 34, 96, 0.4);
                        background: rgba(0, 0, 0, 0.02);
                    }
                }
            }
        }
        
        .alert {
            padding: 1rem;
            border-radius: 12px;
            margin-bottom: 1rem;
            font-weight: 600;
            
            &.alert-warning {
                background: #FFF3E0;
                color: #E65100;
                border: 1px solid #FFB74D;
            }
            
            &.alert-danger {
                background: #FFEBEE;
                color: #B71C1C;
                border: 1px solid #EF5350;
            }
        }
        
        .budget-stats {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 1rem;
            margin-bottom: 1.5rem;
            
            .stat-item {
                text-align: center;
                padding: 1rem;
                background: white;
                border-radius: 12px;
                
                .stat-label {
                    display: block;
                    font-size: 0.85rem;
                    color: var(--primary-color3);
                    margin-bottom: 0.3rem;
                }
                
                .stat-value {
                    font-size: 1.4rem;
                    font-weight: 700;
                    color: var(--primary-color);
                    
                    &.spent {
                        color: var(--color-accent);
                    }
                    
                    &.remaining {
                        color: var(--color-green);
                        
                        &.negative {
                            color: var(--color-delete);
                        }
                    }
                }
            }
        }
        
        .progress-container {
            .progress-labels {
                display: flex;
                justify-content: space-between;
                margin-bottom: 0.5rem;
                font-size: 0.9rem;
                color: var(--primary-color2);
            }
            
            .progress-bg {
                height: 12px;
                background: rgba(34, 34, 96, 0.1);
                border-radius: 6px;
                overflow: hidden;
                
                .progress-bar {
                    height: 100%;
                    background: var(--color-green);
                    border-radius: 6px;
                    transition: width 0.3s ease;
                    
                    &.warning {
                        background: #FFA500;
                    }
                    
                    &.exceeded {
                        background: var(--color-delete);
                    }
                }
            }
        }
    }

    .stats-con{
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        gap: 2rem;
        .chart-con{
            grid-column: 1 / 4;
            height: 400px;
            .amount-con{
                display: grid;
                grid-template-columns: repeat(4, 1fr);
                gap: 2rem;
                margin-top: 2rem;
                .income, .expense{
                    grid-column: span 2;
                }
                .income, .expense, .balance{
                    background: #FCF6F9;
                    border: 2px solid #FFFFFF;
                    box-shadow: 0px 1px 15px rgba(0, 0, 0, 0.06);
                    border-radius: 20px;
                    padding: 1rem;
                    p{
                        font-size: 2.5rem;
                        font-weight: 700;
                    }
                }

                .balance{
                    grid-column: 2 / 4;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    p{
                        color: var(--color-green);
                        opacity: 0.6;
                        font-size: 3rem;
                    }
                }
            }
        }

        .history-con{
            grid-column: 4 / -1;
            h2{
                margin: 1rem 0;
                display: flex;
                align-items: center;
                justify-content: space-between;
            }
            .salary-title{
                font-size: 1.2rem;
                span{
                    font-size: 1.8rem;
                }
            }
            .salary-item{
                background: #FCF6F9;
                border: 2px solid #FFFFFF;
                box-shadow: 0px 1px 15px rgba(0, 0, 0, 0.06);
                padding: 1rem;
                border-radius: 20px;
                display: flex;
                justify-content: space-between;
                align-items: center;
                p{
                    font-weight: 600;
                    font-size: 1.6rem;
                }
            }
        }
    }
`;

export default Dashboard