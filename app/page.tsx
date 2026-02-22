'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function LoginPage() {
  const [currency, setCurrency] = useState('USD')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email && password.length >= 6) {
      // Store user email in localStorage
      localStorage.setItem('userEmail', email)
      localStorage.setItem('currency', currency)
      router.push('/dashboard')
    }
  }

  return (
    <div className="min-h-screen bg-[#15181b]">
      {/* Header */}
      <header className="px-6 py-4 flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-[#51d798] mb-1">Saving Goal</h1>
          <p className="text-sm text-gray-300">Track your progress, reach your dreams</p>
        </div>
        <div className="flex items-center gap-3">
          <label className="text-sm text-gray-300">Currency</label>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="bg-[#1e2329] border border-gray-700 rounded-lg px-4 py-2 text-white text-sm focus:outline-none focus:border-[#51d798] cursor-pointer"
          >
            <option value="USD">USD - US Dollar</option>
            <option value="EUR">EUR - Euro</option>
            <option value="GBP">GBP - British Pound</option>
            <option value="PKR">PKR - Pakistani Rupee</option>
            <option value="INR">INR - Indian Rupee</option>
          </select>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex items-center justify-center min-h-[calc(100vh-200px)] px-6 pb-32">
        <div className="w-full max-w-md bg-[#1e2329] rounded-2xl p-8 shadow-2xl">
          {/* Icon */}
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 rounded-full flex items-center justify-center">
              <svg
                width="48"
                height="48"
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-[#51d798]"
              >
                <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="2" opacity="0.3" />
                <path
                  d="M24 14v20M14 24h20"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  opacity="0.6"
                />
                <circle cx="24" cy="24" r="8" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>
          </div>

          {/* Welcome Message */}
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">Welcome back</h2>
            <p className="text-sm text-gray-300">
              Sign in or create an account to sync your goals across devices.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label className="block text-sm text-gray-300 mb-2">Email</label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-gray-400"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full bg-[#15181b] border border-gray-700 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#51d798] transition-colors"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-sm text-gray-300 mb-2">Password</label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-gray-400"
                  >
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
                  required
                  minLength={6}
                  className="w-full bg-[#15181b] border border-gray-700 rounded-lg pl-10 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#51d798] transition-colors"
                />
              </div>
            </div>

            {/* Continue Button */}
            <button
              type="submit"
              className="w-full bg-[#51d798] text-white font-semibold py-3 rounded-lg hover:bg-[#45c589] transition-colors focus:outline-none focus:ring-2 focus:ring-[#51d798] focus:ring-offset-2 focus:ring-offset-[#1e2329]"
            >
              Continue
            </button>
          </form>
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
