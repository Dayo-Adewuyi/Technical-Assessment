import type { TransferRequest, TransferResult } from "./types";
import { IdempotencyStore } from "./idempotency";
import { InMemoryLedger } from "./ledger";
import { validateAmount } from "./util";
import { DomainError } from "../../../../shared/errors";



//- Validate that source and destination wallets exist
// - Reject transfers with invalid amounts
// - Prevent insufficient balance
// - Use the idempotency key to prevent duplicate processing
// - Debit the source wallet
// - Credit the destination wallet
// - Return the same response for repeated idempotency keys
// - Keep the operation atomic within the in-memory modelj
export class TransferService {
  constructor(
    private readonly ledger: InMemoryLedger,
    private readonly idempotency: IdempotencyStore<TransferResult> = new IdempotencyStore()
  ) {}

  transfer(_request: TransferRequest): TransferResult {
    // TODO: Implement the transfer flow described in README.md.
    const { sourceWalletId, destinationWalletId, amountMinor, idempotencyKey } = _request;
    validateAmount(amountMinor);
    const existingResult = this.idempotency.get(idempotencyKey);
    if (existingResult) {
      return existingResult;
    }

  const sourceWallet = this.ledger.getWallet(sourceWalletId);
  const destinationWallet = this.ledger.getWallet(destinationWalletId);
  
  if (!sourceWallet || !destinationWallet) {
    throw new DomainError("Source or destination wallet does not exist.", "WALLET_NOT_FOUND");
  }

    if (sourceWallet.balanceMinor < amountMinor) {
      throw new DomainError("Insufficient balance in source wallet.", "INSUFFICIENT_BALANCE");
    }

    const transferId = `transfer_${Date.now()}`;
    this.ledger.debit(sourceWalletId, transferId, amountMinor);
    this.ledger.credit(destinationWalletId, transferId, amountMinor);
    
    const result: TransferResult = {
      transferId,
      sourceWalletId,
      destinationWalletId,
      amountMinor,
      status: "completed"
    };

    this.idempotency.set(idempotencyKey, result);
    return result;
  }
  
}
