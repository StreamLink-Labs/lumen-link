'use client'

import { useState, useEffect } from 'react'
import { freighterApi } from '@stellar/freighter-api'

interface WalletState {
  isConnected: boolean
  publicKey: string | null
  isLoading: boolean
}

export default function WalletButton() {
  const [walletState, setWalletState] = useState<WalletState>({
    isConnected: false,
    publicKey: null,
    isLoading: true,
  })

  useEffect(() => {
    checkConnection()
  }, [])

  const checkConnection = async () => {
    try {
      const isConnected = await freighterApi.isConnected()
      const publicKey = isConnected ? await freighterApi.getPublicKey() : null
      
      setWalletState({
        isConnected,
        publicKey,
        isLoading: false,
      })
    } catch (error) {
      console.error('Error checking wallet connection:', error)
      setWalletState(prev => ({ ...prev, isLoading: false }))
    }
  }

  const connectWallet = async () => {
    try {
      setWalletState(prev => ({ ...prev, isLoading: true }))
      
      await freighterApi.connect()
      const publicKey = await freighterApi.getPublicKey()
      
      setWalletState({
        isConnected: true,
        publicKey,
        isLoading: false,
      })
    } catch (error) {
      console.error('Error connecting wallet:', error)
      setWalletState(prev => ({ ...prev, isLoading: false }))
    }
  }

  const disconnectWallet = () => {
    setWalletState({
      isConnected: false,
      publicKey: null,
      isLoading: false,
    })
  }

  const formatAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  if (walletState.isLoading) {
    return (
      <button
        disabled
        className="px-4 py-2 bg-gray-200 text-gray-500 rounded-lg font-medium cursor-not-allowed"
      >
        Loading...
      </button>
    )
  }

  if (walletState.isConnected && walletState.publicKey) {
    return (
      <div className="flex items-center space-x-3">
        <div className="hidden sm:block text-sm text-gray-600">
          {formatAddress(walletState.publicKey)}
        </div>
        <button
          onClick={disconnectWallet}
          className="px-4 py-2 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 transition-colors"
        >
          Disconnect
        </button>
      </div>
    )
  }

  return (
    <button
      onClick={connectWallet}
      className="px-4 py-2 bg-stellar-500 text-white rounded-lg font-medium hover:bg-stellar-600 transition-colors flex items-center space-x-2"
    >
      <svg
        className="w-5 h-5"
        fill="currentColor"
        viewBox="0 0 24 24"
      >
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
      </svg>
      <span>Connect Wallet</span>
    </button>
  )
}
