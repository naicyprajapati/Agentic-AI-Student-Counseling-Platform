import os
import stripe
from fastapi import APIRouter, HTTPException, Request
from pydantic import BaseModel
from dotenv import load_dotenv

router = APIRouter(prefix="/payments", tags=["payments"])

# Load environment variables
load_dotenv()
stripe.api_key = os.getenv("STRIPE_SECRET_KEY")

class CheckoutSessionRequest(BaseModel):
    course_id: int
    course_name: str
    amount: int  # in USD
    success_url: str = "http://localhost:5173/dashboard?success=true"
    cancel_url: str = "http://localhost:5173/courses?canceled=true"

@router.post("/create-checkout-session")
async def create_checkout_session(req: CheckoutSessionRequest):
    try:
        # Create a new Stripe Checkout Session
        checkout_session = stripe.checkout.Session.create(
            payment_method_types=['card'],
            line_items=[
                {
                    'price_data': {
                        'currency': 'usd',
                        'product_data': {
                            'name': req.course_name,
                        },
                        'unit_amount': req.amount * 100,  # Stripe expects amount in cents
                    },
                    'quantity': 1,
                },
            ],
            mode='payment',
            success_url=req.success_url,
            cancel_url=req.cancel_url,
            metadata={
                "course_id": str(req.course_id)
            }
        )
        return {"id": checkout_session.id, "url": checkout_session.url}
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
