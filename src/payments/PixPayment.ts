import type { Payment } from "./Payment.js";


export class PixPayment implements Payment {
    pay(amount: number): void {
        console.log(`Pagamento PIX realizado: R$ ${amount}`)
    }

}