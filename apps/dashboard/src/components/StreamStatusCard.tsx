'use client'

import { useState, useEffect } from 'react'

interface StreamData {
  streamId: string
  sender: string
  recipient: string
  amountPerSecond: number
  currentBalance: number
  totalAmount: number
  isActive: boolean
  startTime: Date
  endTime: Date
}

export default function StreamStatusCard() {
  const [streamData, setStreamData] = useState<StreamData | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate fetching stream data
    const fetchStreamData = () => {
      setIsLoading(true)
      
      // Mock data - replace with actual contract calls
      const mockStream: StreamData = {
        streamId: '12345',
        sender: 'GABC...XYZ',
        recipient: 'GDEF...ABC',
        amountPerSecond: 0.001,
        currentBalance: 0,
        totalAmount: 0,
        isActive: true,
        startTime: new Date(Date.now() - 60000), // Started 1 minute ago
        endTime: new Date(Date.now() + 300000), // Ends in 5 minutes
      }
      
      setStreamData(mockStream)
      setIsLoading(false)
    }

    fetchStreamData()

    // Simulate real-time balance updates
    const interval = setInterval(() => {
      if (streamData?.isActive) {
        const elapsedSeconds = (Date.now() - streamData.startTime.getTime()) / 1000
        const accrued = elapsedSeconds * streamData.amountPerSecond
        
        setStreamData(prev => prev ? {
          ...prev,
          currentBalance: accrued - prev.totalAmount,
        } : null)
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const formatBalance = (balance: number) => {
    return balance.toFixed(6)
  }

  const formatAddress = (address: string) => {
    return `${address.slice(0, 4)}...${address.slice(-4)}`
  }

  const formatTimeRemaining = (endTime: Date) => {
    const remaining = endTime.getTime() - Date.now()
    if (remaining <= 0) return 'Completed'
    
    const minutes = Math.floor(remaining / 60000)
    const seconds = Math.floor((remaining % 60000) / 1000)
    return `${minutes}m ${seconds}s`
  }

  if (isLoading) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 animate-pulse">
        <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
        <div className="space-y-3">
          <div className="h-3 bg-gray-200 rounded"></div>
          <div className="h-3 bg-gray-200 rounded w-3/4"></div>
          <div className="h-3 bg-gray-200 rounded w-1/2"></div>
        </div>
      </div>
    )
  }

  if (!streamData) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Stream Status</h3>
        <p className="text-gray-500">No active streams found</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-800">Stream Status</h3>
        <div className="flex items-center space-x-2">
          <div className={`w-2 h-2 rounded-full ${streamData.isActive ? 'bg-green-500' : 'bg-gray-400'}`}></div>
          <span className="text-sm text-gray-600">
            {streamData.isActive ? 'Active' : 'Inactive'}
          </span>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center py-3 border-b border-gray-100">
          <span className="text-sm text-gray-600">Stream ID</span>
          <span className="text-sm font-medium text-gray-900">#{streamData.streamId}</span>
        </div>

        <div className="flex justify-between items-center py-3 border-b border-gray-100">
          <span className="text-sm text-gray-600">From</span>
          <span className="text-sm font-medium text-gray-900">{formatAddress(streamData.sender)}</span>
        </div>

        <div className="flex justify-between items-center py-3 border-b border-gray-100">
          <span className="text-sm text-gray-600">To</span>
          <span className="text-sm font-medium text-gray-900">{formatAddress(streamData.recipient)}</span>
        </div>

        <div className="flex justify-between items-center py-3 border-b border-gray-100">
          <span className="text-sm text-gray-600">Rate</span>
          <span className="text-sm font-medium text-gray-900">{formatBalance(streamData.amountPerSecond)} XLM/s</span>
        </div>

        <div className="flex justify-between items-center py-3 border-b border-gray-100">
          <span className="text-sm text-gray-600">Current Balance</span>
          <span className="text-lg font-semibold text-green-600">
            {formatBalance(streamData.currentBalance)} XLM
          </span>
        </div>

        <div className="flex justify-between items-center py-3">
          <span className="text-sm text-gray-600">Time Remaining</span>
          <span className="text-sm font-medium text-gray-900">
            {formatTimeRemaining(streamData.endTime)}
          </span>
        </div>
      </div>

      <div className="mt-6 flex space-x-3">
        <button className="flex-1 px-4 py-2 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition-colors">
          Withdraw
        </button>
        <button className="flex-1 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-300 transition-colors">
          Details
        </button>
      </div>
    </div>
  )
}
