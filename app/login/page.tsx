"use client"

import React, { useState } from 'react'

const Login = () => {
  const [phoneNumber, setPhoneNumber] = useState('')
  const [otp, setOtp] = useState('')
  const [isOtpSent, setIsOtpSent] = useState(false)
  const [darkMode, setDarkMode] = useState(false)

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault()
    if (phoneNumber.length > 0) {
      console.log('Sending OTP to:', phoneNumber)
      setIsOtpSent(true)
    }
  }

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Verifying OTP:', otp)
    if (otp.length === 6) {
      const token = `demo-${phoneNumber}-${Date.now()}`
      localStorage.setItem('token', token)
      localStorage.setItem('phone', phoneNumber)
      try {
        const res = await fetch(
          `/api/bookings?phone=${encodeURIComponent(phoneNumber)}`,
          { cache: 'no-store' }
        )
        const data = await res.json()
        if (res.ok && data?.booking) {
          localStorage.setItem('airport_booking', JSON.stringify(data.booking))
        }
      } catch {
        // Ignore fetch errors and proceed to profile
      }
      window.location.href = '/profile'
    }
  }

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 transition-colors duration-500
      ${darkMode ? 'bg-gray-950' : 'bg-gradient-to-br from-blue-50 to-purple-100'}`}
    >
      {/* Dark/Light Mode Toggle */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className={`absolute top-6 right-6 p-3 rounded-full shadow-lg transition-all duration-300
          ${darkMode
            ? 'bg-yellow-400 text-gray-900 hover:bg-yellow-300'
            : 'bg-gray-800 text-yellow-300 hover:bg-gray-700'
          }`}
        aria-label="Toggle Dark Mode"
      >
        {darkMode ? (
          // Sun Icon
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
          </svg>
        ) : (
          // Moon Icon
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
          </svg>
        )}
      </button>

      {/* Login Card */}
      <div className={`w-full max-w-md rounded-2xl shadow-2xl p-8 transition-all duration-500
        ${darkMode
          ? 'bg-gray-900 border border-gray-800'
          : 'bg-white border border-gray-100'
        }`}
      >
        {/* Logo / Icon */}
        <div className="flex justify-center mb-6">
          <div className={`w-16 h-16 rounded-full flex items-center justify-center
            ${darkMode
              ? 'bg-blue-600/20 text-blue-400'
              : 'bg-blue-100 text-blue-600'
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
          </div>
        </div>

        {/* Title */}
        <h2 className={`text-2xl font-bold text-center mb-2 transition-colors duration-300
          ${darkMode ? 'text-white' : 'text-gray-800'}`}
        >
          Welcome Back
        </h2>
        <p className={`text-center mb-8 transition-colors duration-300
          ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}
        >
          {isOtpSent
            ? 'Enter the verification code we sent to your phone'
            : 'Sign in with your phone number'
          }
        </p>

        {/* Form */}
        <form
          className="flex flex-col gap-5"
          onSubmit={isOtpSent ? handleVerifyOtp : handleSendOtp}
        >
          {/* Phone Number Input */}
          <div className="flex flex-col gap-2">
            <label className={`text-sm font-semibold transition-colors duration-300
              ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
            >
              Phone Number
            </label>
            <input
              type="tel"
              placeholder="01XXXXXXXXX"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              disabled={isOtpSent}
              required
              className={`rounded-xl px-4 py-3 text-sm outline-none transition-all duration-300
                border focus:ring-2
                ${darkMode
                  ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500 focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50'
                  : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:ring-blue-400 focus:border-blue-400 disabled:opacity-50'
                }`}
            />
          </div>

          {/* OTP Input - shown after sending */}
          {isOtpSent && (
            <div className="flex flex-col gap-2 animate-fadeIn">
              {/* Test OTP */}
              <div
                className={`inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-semibold
                  ${darkMode ? 'bg-gray-800 text-gray-200' : 'bg-gray-100 text-gray-700'}`}
              >
                Demo code: 101010
              </div>
              <label className={`text-sm font-semibold transition-colors duration-300
                ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}
              >
                Verification Code
              </label>
              <input
                type="text"
                placeholder="Enter 6-digit code"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                maxLength={6}
                required
                className={`rounded-xl px-4 py-3 text-sm outline-none tracking-[0.5em] text-center
                  text-lg font-bold transition-all duration-300 border focus:ring-2
                  ${darkMode
                    ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500 focus:ring-blue-500 focus:border-blue-500'
                    : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:ring-blue-400 focus:border-blue-400'
                  }`}
              />
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3 rounded-xl text-white font-semibold text-sm
              bg-gradient-to-r from-blue-500 to-purple-600
              hover:from-blue-600 hover:to-purple-700
              active:scale-[0.98] transition-all duration-300
              shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40"
          >
            {isOtpSent ? '✓ Verify Code' : '→ Send Verification Code'}
          </button>

          {/* Resend OTP */}
          {isOtpSent && (
            <button
              type="button"
              onClick={() => {
                setIsOtpSent(false)
                setOtp('')
              }}
              className={`text-sm text-center transition-colors duration-300
                ${darkMode
                  ? 'text-gray-400 hover:text-blue-400'
                  : 'text-gray-500 hover:text-blue-600'
                }`}
            >
              Didn&apos;t receive the code? <span className="font-semibold underline">Resend</span>
            </button>
          )}
        </form>

        {/* Footer */}
        <p className={`text-xs text-center mt-8 transition-colors duration-300
          ${darkMode ? 'text-gray-600' : 'text-gray-400'}`}
        >
          By continuing, you agree to our{' '}
          <a href="#" className="underline hover:text-blue-500">Terms of Service</a>{' '}
          and{' '}
          <a href="#" className="underline hover:text-blue-500">Privacy Policy</a>
        </p>
      </div>
    </div>
  )
}

export default Login
