const payment_intent = {
    id: "pi_1N0X2e2eZvKYlo2C0q3J4b5K",
    merchantId: "merchant_123",
    merchant_ref:"order_456",
    paymentMenthod: "CARD/TRANSFER",
    amountMinor: 100, //BIGINT
    currency: "USD",//NGN,
    status: "PENDING", //PENDING, COMPLETED, FAILED
    createdAt: new Date(),
    updatedAt: new Date(),
    version: 1

    //UNIQUE( merchant_Id, merchant_ref)
  };


const payment_attempt = {
    id: "pa_1N0X2e2eZvKYlo2C0q3J4b5K",
    paymentIntentId: "pi_1N0X2e2eZvKYlo2C0q3J4b5K",
    provider: "PAYSTACK", //PAYSTACK, STRIPE, FLUTTERWAVE
    provider_ref: "pay_1234567890",
    status: "PENDING", //PENDING, COMPLETED, FAILED
    createdAt: new Date(),
    updatedAt: new Date(),
    nextAttemptAt: new Date,

    //UNIQUE(provider, provider_ref)
}

const ledger_accounts = {
    id: "la_1N0X2e2eZvKYlo2C0q3J4b5K",//primary key
}