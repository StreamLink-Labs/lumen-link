.PHONY: build-contract clean-contract test-contract

# Build the Soroban contract to Wasm
build-contract:
	cd contracts/streaming && cargo build --target wasm32-unknown-unknown --release
	@echo "Contract built to contracts/streaming/target/wasm32-unknown-unknown/release/streaming.wasm"

# Clean contract build artifacts
clean-contract:
	cd contracts/streaming && cargo clean

# Run contract tests
test-contract:
	cd contracts/streaming && cargo test

# Install Stellar CLI if not present
install-stellar-cli:
	@if ! command -v stellar &> /dev/null; then \
		echo "Installing Stellar CLI..."; \
		cargo install --locked stellar-cli; \
	else \
		echo "Stellar CLI already installed"; \
	fi

# Deploy contract (requires network configuration)
deploy-contract: build-contract
	stellar contract deploy contracts/streaming/target/wasm32-unknown-unknown/release/streaming.wasm

# Build all packages
build: build-contract

# Clean all
clean: clean-contract
