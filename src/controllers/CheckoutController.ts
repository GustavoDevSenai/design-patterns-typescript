import { CheckoutService } from "../services/CheckoutService.js";
import type { Request, Response } from "express";

const service = new CheckoutService();

export class CheckoutController {

    handle(req:Request, res: Response){
        const {paymentType, amount} = req.body

        service.checkout(paymentType, amount);

        return res.json({message: "Pagamento processado!"})
    }
}