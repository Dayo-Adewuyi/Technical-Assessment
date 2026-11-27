import { DomainError } from "../../../../shared/errors";

const validateAmount = (amount: number): void => {
    if (amount <= 0) {
        throw new DomainError("Amount must be greater than zero", "INVALID_AMOUNT");
    }
}

    


export { validateAmount };