import { BoletoPayment } from "./BoletoPayment.js";
import { CreditCardPayment } from "./CreditCardPayment.js";
import type { Payment } from "./Payment.js";
import { PixPayment } from "./PixPayment.js";




export class PaymentFactory {
    

    static create(type:string):Payment{

        switch(type){
            case "pix":
                return new PixPayment();
            
            case "credit":
                return new CreditCardPayment()
            
            case "boleto":
                return new BoletoPayment()
            
            default:
                throw new Error("Metodo de pagamento invalido!")
        }

    }

}