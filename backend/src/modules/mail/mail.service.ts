import { Injectable } from "@nestjs/common";

@Injectable()
export class MailService {
  async sendWelcome(email: string, name: string) {
    console.log("--------------------------------------------------");
    console.log(`[MAIL MOCK] Sending Welcome Email to: ${email}`);
    console.log(`Subject: Welcome to E-Store, ${name}!`);
    console.log(`Body: We are excited to have you on board.`);
    console.log("--------------------------------------------------");
  }

  async sendOrderConfirmation(email: string, orderId: string, total: number) {
    console.log("--------------------------------------------------");
    console.log(`[MAIL MOCK] Sending Order Confirmation to: ${email}`);
    console.log(`Subject: Order Confirmation #${orderId}`);
    console.log(`Body: Thank you for your order! Total: $${total.toFixed(2)}`);
    console.log("--------------------------------------------------");
  }

  async sendPasswordReset(email: string, token: string) {
    console.log("--------------------------------------------------");
    console.log(`[MAIL MOCK] Sending Password Reset to: ${email}`);
    console.log(`Subject: Reset Your Password`);
    console.log(
      `Body: Click here to reset your password: http://localhost:3000/reset-password?token=${token}`,
    );
    console.log("--------------------------------------------------");
  }
}
