'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

interface Goal {
  id: string
  name: string
  targetAmount: number
  endDate: string
  entries: Entry[]
}

interface Entry {
  id: string
  type: 'credit' | 'debit'
  amount: number
  note?: string
  date: string
  isActive: boolean
}

export default function DashboardPage() {
  const router = useRouter()
  const [userEmail, setUserEmail] = useState('')
  const [currency, setCurrency] = useState('USD')
  const [goals, setGoals] = useState<Goal[]>([])
  const [goalName, setGoalName] = useState('')
  const [targetAmount, setTargetAmount] = useState('')
  const [endDate, setEndDate] = useState('')

  useEffect(() => {
    const email = localStorage.getItem('userEmail')
    const curr = localStorage.getItem('currency') || 'USD'
    if (!email) {
      router.push('/')
      return
    }
    setUserEmail(email)
    setCurrency(curr)
    
    // Load goals from localStorage
    const savedGoals = localStorage.getItem('goals')
    if (savedGoals) {
      setGoals(JSON.parse(savedGoals))
    }
  }, [router])

  const createGoal = (e: React.FormEvent) => {
    e.preventDefault()
    if (!goalName || !targetAmount || !endDate) return

    const newGoal: Goal = {
      id: Date.now().toString(),
      name: goalName,
      targetAmount: parseFloat(targetAmount),
      endDate: endDate,
      entries: []
    }

    const updatedGoals = [...goals, newGoal]
    setGoals(updatedGoals)
    localStorage.setItem('goals', JSON.stringify(updatedGoals))
    
    setGoalName('')
    setTargetAmount('')
    setEndDate('')
  }

  const deleteGoal = (id: string) => {
    const updatedGoals = goals.filter(g => g.id !== id)
    setGoals(updatedGoals)
    localStorage.setItem('goals', JSON.stringify(updatedGoals))
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount)
  }

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  const calculateProgress = (goal: Goal) => {
    const activeEntries = goal.entries.filter(e => e.isActive)
    const activeTotal = activeEntries.reduce((sum, e) => {
      return sum + (e.type === 'credit' ? e.amount : -e.amount)
    }, 0)
    
    const progress = goal.targetAmount > 0 ? Math.min(100, (activeTotal / goal.targetAmount) * 100) : 0
    return { activeTotal, progress }
  }

  return (
    <div className="min-h-screen bg-[#15181b] pb-32">
      {/* Header */}
      <header className="px-6 py-4 flex justify-between items-start border-b border-gray-800">
        <div>
          <h1 className="text-3xl font-bold text-[#51d798] mb-1">Saving Goal</h1>
          <p className="text-sm text-gray-300">Track your progress, reach your dreams</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <label className="text-sm text-gray-300">Currency</label>
            <select
              value={currency}
              onChange={(e) => {
                setCurrency(e.target.value)
                localStorage.setItem('currency', e.target.value)
              }}
              className="bg-[#1e2329] border border-gray-700 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-[#51d798] cursor-pointer"
            >
              <option value="USD">USD - US Dollar</option>
              <option value="EUR">EUR - Euro</option>
              <option value="GBP">GBP - British Pound</option>
              <option value="PKR">PKR - Pakistani Rupee</option>
              <option value="INR">INR - Indian Rupee</option>
            </select>
          </div>
          <div className="flex items-center gap-2 text-gray-300 text-sm">
            <span>{userEmail}</span>
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 9L2 5h8L6 9z" fill="currentColor" />
            </svg>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        {/* New saving goal */}
        <div className="bg-[#1e2329] rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-bold text-white mb-6">New saving goal</h2>
          <form onSubmit={createGoal} className="space-y-4">
            <div>
              <label className="block text-sm text-gray-300 mb-2">Goal name</label>
              <input
                type="text"
                value={goalName}
                onChange={(e) => setGoalName(e.target.value)}
                placeholder="e.g. Vacation fund"
                required
                className="w-full bg-[#15181b] border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#51d798]"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-300 mb-2">Target amount</label>
                <input
                  type="number"
                  value={targetAmount}
                  onChange={(e) => setTargetAmount(e.target.value)}
                  placeholder="0"
                  min="0"
                  step="0.01"
                  required
                  className="w-full bg-[#15181b] border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#51d798]"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-2">End date</label>
                <div className="relative">
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    required
                    className="w-full bg-[#15181b] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#51d798]"
                  />
                </div>
              </div>
            </div>
            <button
              type="submit"
              className="bg-[#51d798] text-white font-semibold px-6 py-3 rounded-lg hover:bg-[#45c589] transition-colors"
            >
              Create goal
            </button>
          </form>
        </div>

        {/* Your goals */}
        <div>
          <h2 className="text-xl font-bold text-white mb-6">Your goals</h2>
          <div className="space-y-6">
            {goals.map((goal) => {
              const { activeTotal, progress } = calculateProgress(goal)
              const circumference = 2 * Math.PI * 50
              const offset = circumference - (progress / 100) * circumference

              return (
                <div key={goal.id} className="bg-[#1e2329] rounded-2xl p-6">
                  {/* Goal Header */}
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">{goal.name}</h3>
                      <p className="text-sm text-gray-400">
                        Target {formatCurrency(goal.targetAmount)} by {formatDate(goal.endDate)}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button className="text-gray-400 hover:text-white">
                        <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button onClick={() => deleteGoal(goal.id)} className="text-gray-400 hover:text-red-400">
                        <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Progress Circle */}
                  <div className="flex justify-center mb-6">
                    <div className="relative w-32 h-32">
                      <svg className="transform -rotate-90" width="128" height="128">
                        <circle
                          cx="64"
                          cy="64"
                          r="50"
                          stroke="#2a2d35"
                          strokeWidth="8"
                          fill="none"
                        />
                        <circle
                          cx="64"
                          cy="64"
                          r="50"
                          stroke="#51d798"
                          strokeWidth="8"
                          fill="none"
                          strokeDasharray={circumference}
                          strokeDashoffset={offset}
                          strokeLinecap="round"
                          className="transition-all duration-500"
                        />
                      </svg>
                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <div className="text-3xl font-bold text-[#51d798]">{progress.toFixed(0)}%</div>
                        <div className="text-xl font-bold text-white">{formatCurrency(goal.targetAmount)}</div>
                        <div className="text-xs text-gray-400">OF TARGET</div>
                      </div>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="text-center mb-6">
                    <p className="text-white mb-2">Grand total: {formatCurrency(activeTotal)}</p>
                    <div className="flex justify-center gap-4 text-sm">
                      <span className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-[#51d798]"></span>
                        Active {formatCurrency(activeTotal)} · {progress.toFixed(1)}%
                      </span>
                      <span className="flex items-center gap-1 text-gray-400">
                        <span className="w-2 h-2 rounded-full bg-gray-600"></span>
                        Inactive {formatCurrency(0)} · 0.0%
                      </span>
                    </div>
                  </div>

                  {/* Entries Section */}
                  <div className="border-t border-gray-700 pt-6">
                    <Link href={`/goal/${goal.id}`}>
                      <button className="w-full bg-[#51d798] text-white font-semibold py-3 rounded-lg hover:bg-[#45c589] transition-colors">
                        View Entries
                      </button>
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="fixed bottom-0 left-0 right-0 bg-[#1e2329] border-t border-gray-800 py-6">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-center text-gray-300 text-sm mb-4">GET IN TOUCH</p>
          <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-300 mb-4">
            <a href="mailto:faizankhalid1234@gmail.com" className="hover:text-[#51d798] transition-colors">
              faizankhalid1234@gmail.com
            </a>
            <a href="tel:03029655325" className="hover:text-[#51d798] transition-colors">
              +92 302 9655325
            </a>
            <a href="https://www.linkedin.com/in/faizankhalid1234" target="_blank" rel="noopener noreferrer" className="hover:text-[#51d798] transition-colors">
              LinkedIn
            </a>
            <a href="https://github.com/faizankhalid1234" target="_blank" rel="noopener noreferrer" className="hover:text-[#51d798] transition-colors">
              GitHub
            </a>
            <a href="https://faizankhalid1234.github.io" target="_blank" rel="noopener noreferrer" className="hover:text-[#51d798] transition-colors">
              Portfolio
            </a>
          </div>
          <p className="text-center text-gray-400 text-xs">
            © 2026 Saving Goal. Developed by <span className="text-[#51d798] font-semibold">Faizan Khalid</span>. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  )
}
