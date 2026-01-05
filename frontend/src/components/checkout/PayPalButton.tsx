"use client";

import { PayPalScriptProvider, PayPalButtons } from "@paypal/react-paypal-js";
import { useAuthStore } from "@/store/useAuthStore";
import { useCartStore } from "@/store/useCartStore";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface PayPalButtonProps {
    amount: number;
    currency?: string;
    address: {
        address: string;
        city: string;
        postalCode: string;
        country: string;
    };
}

export function PayPalButton({ amount, currency = "USD", address }: PayPalButtonProps) {
    const { token } = useAuthStore();
    const { clearCart } = useCartStore();
    const router = useRouter();

    const initialOptions = {
        clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || "test",
        currency: currency,
        intent: "capture",
    };

    const createOrder = async (data: any, actions: any) => {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/payments/create-order`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    amount: amount,
                    currency: currency,
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to create order");
            }

            const order = await response.json();
            return order.id;
        } catch (error: any) {
            console.error("Create Order Error:", error);
            toast.error(error.message);
            throw error;
        }
    };

    const onApprove = async (data: any, actions: any) => {
        try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/payments/capture-order`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({
                    orderId: data.orderID,
                    address: address, // Send address
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "Failed to capture order");
            }

            const details = await response.json();
            toast.success("Payment successful!");
            clearCart();
            router.push(`/checkout/success?orderId=${details.dbOrderId}`);
        } catch (error: any) {
            console.error("Capture Order Error:", error);
            toast.error(error.message);
        }
    };

    return (
        <PayPalScriptProvider options={initialOptions}>
            <PayPalButtons
                createOrder={createOrder}
                onApprove={onApprove}
                style={{ layout: "vertical" }}
            />
        </PayPalScriptProvider>
    );
}
