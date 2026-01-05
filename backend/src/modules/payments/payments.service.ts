import { Injectable, InternalServerErrorException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import axios from "axios";
import { PrismaService } from "../../prisma/prisma.service";

@Injectable()
export class PaymentsService {
  private readonly paypalApiUrl: string;
  private readonly clientId: string;
  private readonly clientSecret: string;

  constructor(
    private configService: ConfigService,
    private prisma: PrismaService,
  ) {
    this.paypalApiUrl =
      this.configService.get<string>("PAYPAL_API_URL") ||
      "https://api-m.sandbox.paypal.com";
    this.clientId = this.configService.get<string>("PAYPAL_CLIENT_ID");
    this.clientSecret = this.configService.get<string>("PAYPAL_CLIENT_SECRET");
  }

  private async getAccessToken(): Promise<string> {
    try {
      const auth = Buffer.from(
        `${this.clientId}:${this.clientSecret}`,
      ).toString("base64");
      const response = await axios.post(
        `${this.paypalApiUrl}/v1/oauth2/token`,
        "grant_type=client_credentials",
        {
          headers: {
            Authorization: `Basic ${auth}`,
            "Content-Type": "application/x-www-form-urlencoded",
          },
        },
      );
      return response.data.access_token;
    } catch (error) {
      console.error(
        "Failed to get PayPal access token",
        error.response?.data || error.message,
      );
      throw new InternalServerErrorException(
        "Failed to authenticate with payment provider",
      );
    }
  }

  async createPaymentOrder(amount: number, currency: string = "USD") {
    const accessToken = await this.getAccessToken();

    try {
      const response = await axios.post(
        `${this.paypalApiUrl}/v2/checkout/orders`,
        {
          intent: "CAPTURE",
          purchase_units: [
            {
              amount: {
                currency_code: currency,
                value: amount.toFixed(2),
              },
            },
          ],
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
        },
      );

      return response.data;
    } catch (error) {
      console.error(
        "Failed to create PayPal order",
        error.response?.data || error.message,
      );
      throw new InternalServerErrorException("Failed to create payment order");
    }
  }

  async capturePayment(orderId: string) {
    const accessToken = await this.getAccessToken();

    try {
      const response = await axios.post(
        `${this.paypalApiUrl}/v2/checkout/orders/${orderId}/capture`,
        {},
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
        },
      );

      return response.data;
    } catch (error) {
      console.error(
        "Failed to capture PayPal order",
        error.response?.data || error.message,
      );
      throw new InternalServerErrorException("Failed to capture payment");
    }
  }
}
