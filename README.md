# LumenLink

A real-time, continuous payment protocol built on Stellar that enables streaming payments with smart contracts.

## Overview

LumenLink revolutionizes how value moves on the Stellar network by allowing continuous, real-time payments instead of discrete transactions. Built with Soroban smart contracts and a modern web dashboard, it provides a seamless experience for creating and managing payment streams.

## Features

- **Real-time Streaming**: Continuous payments that update every second
- **Smart Contract Security**: Built on Stellar's Soroban platform
- **Modern Dashboard**: Intuitive Next.js interface for stream management
- **Wallet Integration**: Native support for Freighter and other Stellar wallets
- **Developer-Friendly**: Monorepo structure with TypeScript throughout

## Architecture

```
lumen-link/
apps/
  dashboard/          # Next.js frontend application
contracts/
  streaming/          # Soroban smart contracts
packages/
  shared/             # Shared TypeScript utilities
```

## Tech Stack

### Smart Contracts
- **Rust** - Systems programming language
- **Soroban SDK** - Stellar's smart contract platform
- **WebAssembly** - Contract compilation target

### Frontend
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first styling
- **@stellar/stellar-sdk** - Stellar network integration
- **@stellar/freighter-api** - Wallet connectivity

### Development Tools
- **Turborepo** - Monorepo build system
- **pnpm** - Package manager
- **Rust/Cargo** - Contract development

## Quick Start

### Prerequisites

- Node.js 18+ 
- pnpm 8+
- Rust stable toolchain
- Stellar CLI (optional for deployment)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd lumen-link
```

2. Install dependencies:
```bash
pnpm install
```

3. Build the entire project:
```bash
pnpm build
```

### Development

Start all services in development mode:
```bash
pnpm dev
```

This will start:
- Next.js dashboard at `http://localhost:3000`
- Contract watch mode for hot reloading

### Individual Commands

#### Smart Contracts
```bash
# Build contracts to Wasm
pnpm build:contracts

# Run contract tests
pnpm test:contracts

# Deploy contracts (requires Stellar CLI)
pnpm deploy:contracts
```

#### Frontend
```bash
# Start development server
pnpm dev:dashboard

# Build for production
pnpm build:dashboard

# Start production server
pnpm start:dashboard
```

## Contract Usage

### Creating a Stream

```rust
// In your contract call
StreamingContract::create_stream(
    env,
    sender_address,
    recipient_address,
    1000i128,           // 1000 units per second
    start_timestamp,
    end_timestamp
)
```

### Withdrawing from a Stream

```rust
// Withdraw accumulated funds
let amount = StreamingContract::withdraw_from_stream(
    env,
    stream_id,
    withdrawal_amount
);
```

### Checking Stream Balance

```rust
// Get current available balance
let balance = StreamingContract::get_stream_balance(env, stream_id);
```

## Frontend Usage

### Connecting Wallet

```typescript
import { freighterApi } from '@stellar/freighter-api';

// Connect wallet
await freighterApi.connect();
const publicKey = await freighterApi.getPublicKey();
```

### Stream Management

The dashboard provides:
- Stream creation interface
- Real-time balance monitoring
- Withdrawal functionality
- Transaction history

## Deployment

### Smart Contract Deployment

1. Build the contract:
```bash
make build-contract
```

2. Deploy to Stellar network:
```bash
make deploy-contract
```

### Frontend Deployment

1. Build the dashboard:
```bash
pnpm build:dashboard
```

2. Deploy the `apps/dashboard/out` directory to your hosting provider.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests: `pnpm test`
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Support

- **Documentation**: [Project docs link]
- **Issues**: [GitHub issues link]
- **Discord**: [Community Discord link]

---

Built with love for the Stellar ecosystem. Let's make streaming payments a reality!
