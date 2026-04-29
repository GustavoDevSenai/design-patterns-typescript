import { PaymentFactory } from "../payments/PaymentFactory.js";

export class CheckoutService {

    checkout(type: string, amount: number){
        const payment = PaymentFactory.create(type)
        payment.pay(amount)
    }
}