#![no_std]

use soroban_sdk::{contractimpl, Address, Env, Map, Symbol};

pub struct StreamingContract;

#[contractimpl]
impl StreamingContract {
    // Create a new payment stream
    pub fn create_stream(
        env: Env,
        sender: Address,
        recipient: Address,
        amount_per_second: i128,
        start_time: u64,
        end_time: u64,
    ) -> u64 {
        // Generate unique stream ID
        let stream_id = env.ledger().sequence();
        
        // Store stream data
        let streams: Map<u64, Stream> = env.storage().persistent().get(&Symbol::new(&env, "streams")).unwrap_or(Map::new(&env));
        
        let stream = Stream {
            sender: sender.clone(),
            recipient: recipient.clone(),
            amount_per_second,
            start_time,
            end_time,
            total_amount: 0,
            is_active: true,
        };
        
        streams.set(stream_id, stream);
        env.storage().persistent().set(&Symbol::new(&env, "streams"), &streams);
        
        stream_id
    }
    
    // Withdraw accumulated funds from a stream
    pub fn withdraw_from_stream(env: Env, stream_id: u64, amount: i128) -> i128 {
        let streams: Map<u64, Stream> = env.storage().persistent().get(&Symbol::new(&env, "streams"))
            .unwrap_or(Map::new(&env));
        
        let mut stream = streams.get(stream_id).unwrap_or_panic_with(&env, "Stream not found");
        
        let current_balance = Self::get_stream_balance(env.clone(), stream_id);
        
        // Ensure sufficient balance
        if current_balance < amount {
            panic!("Insufficient stream balance");
        }
        
        // Update total amount withdrawn
        stream.total_amount += amount;
        streams.set(stream_id, stream);
        env.storage().persistent().set(&Symbol::new(&env, "streams"), &streams);
        
        // In a real implementation, you would transfer tokens here
        amount
    }
    
    // Get current balance of a stream
    pub fn get_stream_balance(env: Env, stream_id: u64) -> i128 {
        let streams: Map<u64, Stream> = env.storage().persistent().get(&Symbol::new(&env, "streams"))
            .unwrap_or(Map::new(&env));
        
        let stream = streams.get(stream_id).unwrap_or_panic_with(&env, "Stream not found");
        
        let current_time = env.ledger().timestamp();
        
        if !stream.is_active || current_time < stream.start_time {
            return 0;
        }
        
        let elapsed_seconds = if current_time > stream.end_time {
            stream.end_time - stream.start_time
        } else {
            current_time - stream.start_time
        };
        
        let accrued = elapsed_seconds as i128 * stream.amount_per_second;
        accrued - stream.total_amount
    }
}

#[derive(Clone)]
pub struct Stream {
    sender: Address,
    recipient: Address,
    amount_per_second: i128,
    start_time: u64,
    end_time: u64,
    total_amount: i128,
    is_active: bool,
}

#[cfg(test)]
mod tests {
    use super::*;
    use soroban_sdk::testutils::{Address as _, Ledger as _};

    #[test]
    fn test_stream_creation() {
        let env = Env::default();
        let contract_id = env.register_contract(None, StreamingContract);
        let client = StreamingContractClient::new(&env, &contract_id);
        
        let sender = Address::generate(&env);
        let recipient = Address::generate(&env);
        
        let stream_id = client.create_stream(
            &sender,
            &recipient,
            &1000i128, // 1000 units per second
            &1000000,  // start time
            &2000000,  // end time
        );
        
        assert!(stream_id > 0);
    }
}
