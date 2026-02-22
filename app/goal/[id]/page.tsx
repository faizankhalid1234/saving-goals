'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'

interface Entry {
  id: string
  type: 'credit' | 'debit'
  amount: number
  note?: string
  date: string
  isActive: boolean
}

interface Goal {
  id: string
  name: string
  targetAmount: number
  endDate: string
  entries: Entry[]
}

export default function GoalDetailPage() {
  const router = useRouter()
  const params = useParams()
  const goalId = params.id as string

  const [goal, setGoal] = useState<Goal | null>(null)
  const [currency, setCurrency] = useState('USD')
  const [entryType, setEntryType] = useState<'credit' | 'debit'>('credit')
  const [entryAmount, setEntryAmount] = useState('')
  const [entryNote, setEntryNote] = useState('')
  const [sortOrder, setSortOrder] = useState<'new' | 'old'>('new')

  useEffect(() => {
    const curr = localStorage.getItem('currency') || 'USD'
    setCurrency(curr)

    const savedGoals = localStorage.getItem('goals')
    if (savedGoals) {
      const goals: Goal[] = JSON.parse(savedGoals)
      const foundGoal = goals.find(g => g.id === goalId)
      if (foundGoal) {
        setGoal(foundGoal)
      } else {
        router.push('/dashboard')
      }
    } else {
      router.push('/dashboard')
    }
  }, [goalId, router])

  const addEntry = (e: React.FormEvent) => {
    e.preventDefault()
    if (!entryAmount || !goal) return

    const newEntry: Entry = {
      id: Date.now().toString(),
      type: entryType,
      amount: parseFloat(entryAmount),
      note: entryNote,
      date: new Date().toISOString().split('T')[0],
      isActive: true
    }

    const updatedGoal = {
      ...goal,
      entries: [...goal.entries, newEntry]
    }

    const savedGoals = localStorage.getItem('goals')
    if (savedGoals) {
      const goals: Goal[] = JSON.parse(savedGoals)
      const updatedGoals = goals.map(g => g.id === goalId ? updatedGoal : g)
      localStorage.setItem('goals', JSON.stringify(updatedGoals))
      setGoal(updatedGoal)
    }

    setEntryAmount('')
    setEntryNote('')
  }

  const toggleEntryActive = (entryId: string) => {
    if (!goal) return

    const updatedGoal = {
      ...goal,
      entries: goal.entries.map(e => 
        e.id === entryId ? { ...e, isActive: !e.isActive } : e
      )
    }

    const savedGoals = localStorage.getItem('goals')
    if (savedGoals) {
      const goals: Goal[] = JSON.parse(savedGoals)
      const updatedGoals = goals.map(g => g.id === goalId ? updatedGoal : g)
      localStorage.setItem('goals', JSON.stringify(updatedGoals))
      setGoal(updatedGoal)
    }
  }

  const deleteEntry = (entryId: string) => {
    if (!goal) return

    const updatedGoal = {
      ...goal,
      entries: goal.entries.filter(e => e.id !== entryId)
    }

    const savedGoals = localStorage.getItem('goals')
    if (savedGoals) {
      const goals: Goal[] = JSON.parse(savedGoals)
      const updatedGoals = goals.map(g => g.id === goalId ? updatedGoal : g)
      localStorage.setItem('goals', JSON.stringify(updatedGoals))
      setGoal(updatedGoal)
    }
  }

  const exportEntries = () => {
    if (!goal) return

    const csv = [
      ['Type', 'Amount', 'Date', 'Note', 'Status'].join(','),
      ...goal.entries.map(e => [
        e.type,
        e.amount,
        e.date,
        (e.note || '').replace(/"/g, '""'),
        e.isActive ? 'Active' : 'Inactive'
      ].join(','))
    ].join('\n')

    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${goal.name}-entries.csv`
    a.click()
    URL.revokeObjectURL(url)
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

  if (!goal) {
    return <div className="min-h-screen bg-[#15181b] flex items-center justify-center text-white">Loading...</div>
  }

  const sortedEntries = [...goal.entries].sort((a, b) => {
    const dateA = new Date(a.date).getTime()
    const dateB = new Date(b.date).getTime()
    return sortOrder === 'new' ? dateB - dateA : dateA - dateB
  })

  return (
    <div className="min-h-screen bg-[#15181b] pb-32">
      {/* Header */}
      <header className="px-6 py-4 flex justify-between items-start border-b border-gray-800">
        <div>
          <h1 className="text-3xl font-bold text-[#51d798] mb-1">Saving Goal</h1>
          <p className="text-sm text-gray-300">Track your progress, reach your dreams</p>
        </div>
        <Link href="/dashboard" className="text-gray-300 hover:text-white text-sm">
          ← Back to Dashboard
        </Link>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        {/* Entries Section */}
        <div className="bg-[#1e2329] rounded-2xl p-6 mb-8">
          <h2 className="text-xl font-bold text-white mb-6">Entries</h2>
          
          {/* Entry Form */}
          <form onSubmit={addEntry} className="space-y-4 mb-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-gray-300 mb-2">Type</label>
                <select
                  value={entryType}
                  onChange={(e) => setEntryType(e.target.value as 'credit' | 'debit')}
                  className="w-full bg-[#15181b] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#51d798]"
                >
                  <option value="credit">Credit</option>
                  <option value="debit">Debit</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-gray-300 mb-2">Amount</label>
                <input
                  type="number"
                  value={entryAmount}
                  onChange={(e) => setEntryAmount(e.target.value)}
                  placeholder="0"
                  min="0"
                  step="0.01"
                  required
                  className="w-full bg-[#15181b] border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#51d798]"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-2">Note (optional)</label>
              <input
                type="text"
                value={entryNote}
                onChange={(e) => setEntryNote(e.target.value)}
                placeholder="Add a note..."
                className="w-full bg-[#15181b] border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#51d798]"
              />
            </div>
            <button
              type="submit"
              className="bg-[#51d798] text-white font-semibold px-6 py-3 rounded-lg hover:bg-[#45c589] transition-colors"
            >
              Add
            </button>
          </form>

          {/* Sort and Export */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm text-gray-300 mb-2">Date</label>
              <select
                value={sortOrder}
                onChange={(e) => setSortOrder(e.target.value as 'new' | 'old')}
                className="w-full bg-[#15181b] border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#51d798]"
              >
                <option value="new">Date (new first)</option>
                <option value="old">Date (old first)</option>
              </select>
            </div>
            <div className="flex items-end">
              <button
                onClick={exportEntries}
                className="w-full bg-[#51d798] text-white font-semibold px-6 py-3 rounded-lg hover:bg-[#45c589] transition-colors"
              >
                Export
              </button>
            </div>
          </div>

          {/* Entries List */}
          <div className="space-y-3">
            {sortedEntries.length === 0 ? (
              <p className="text-gray-400 text-center py-8">No entries yet. Add your first entry above.</p>
            ) : (
              sortedEntries.map((entry) => (
                <div
                  key={entry.id}
                  className={`bg-[#15181b] border rounded-lg p-4 flex justify-between items-center ${
                    entry.isActive ? 'border-[#51d798]' : 'border-gray-700 opacity-60'
                  }`}
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <span className={`px-3 py-1 rounded text-sm font-semibold ${
                        entry.type === 'credit' 
                          ? 'bg-green-900/30 text-[#51d798]' 
                          : 'bg-red-900/30 text-red-400'
                      }`}>
                        {entry.type === 'credit' ? '+' : '-'}{formatCurrency(entry.amount)}
                      </span>
                      <span className="text-gray-400 text-sm">{formatDate(entry.date)}</span>
                    </div>
                    {entry.note && (
                      <p className="text-gray-300 text-sm">{entry.note}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => toggleEntryActive(entry.id)}
                      className={`px-3 py-1 rounded text-sm ${
                        entry.isActive
                          ? 'bg-[#51d798] text-white'
                          : 'bg-gray-700 text-gray-300'
                      }`}
                    >
                      {entry.isActive ? 'Active' : 'Inactive'}
                    </button>
                    <button
                      onClick={() => deleteEntry(entry.id)}
                      className="text-red-400 hover:text-red-300"
                    >
                      <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                </div>
              ))
            )}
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
