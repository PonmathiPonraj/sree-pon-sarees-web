import React from 'react';
import { Container } from 'react-bootstrap';

const ReturnPolicy: React.FC = () => {
  return (
    <section className="section-padding">
      <Container>
        <h1 className="mb-4">Return & Exchange Policy</h1>
        <div className="legal-content">
          <h2>1. Returns</h2>
          <p>
            We want you to be completely satisfied with your purchase. If you're not satisfied, you may return most
            items within 7 days of delivery for a refund or exchange.
          </p>

          <h2>2. Eligibility for Returns</h2>
          <p>To be eligible for a return, your item must be:</p>
          <ul>
            <li>Unworn, unused, and in its original condition</li>
            <li>In the original packaging with all tags attached</li>
            <li>Accompanied by the original receipt or proof of purchase</li>
          </ul>

          <h2>3. Non-Returnable Items</h2>
          <p>The following items cannot be returned or exchanged:</p>
          <ul>
            <li>Items marked as "Final Sale" or "Non-Returnable"</li>
            <li>Personalized or made-to-order items</li>
            <li>Items that have been worn, washed, or altered</li>
            <li>Gift cards</li>
          </ul>

          <h2>4. Return Process</h2>
          <ol>
            <li>Contact our customer service to initiate a return</li>
            <li>Package the item securely in its original packaging</li>
            <li>Include the original receipt or proof of purchase</li>
            <li>Ship the item to the address provided by our customer service</li>
          </ol>

          <h2>5. Refunds</h2>
          <p>
            Once we receive your return, we will inspect it and notify you of the status of your refund.
            Refunds will be processed to the original payment method within 5-7 business days.
          </p>

          <h2>6. Exchanges</h2>
          <p>
            We currently do not offer direct exchanges. To exchange an item, please return the original item
            for a refund and place a new order for the desired item.
          </p>

          <h2>7. Damaged or Defective Items</h2>
          <p>
            If you receive a damaged or defective item, please contact us within 48 hours of delivery.
            We will arrange for a return and provide a replacement or refund.
          </p>

          <h2>8. Contact Us</h2>
          <p>
            For any questions about our return policy, please contact us at:
            <br />
            Email: sreeponsarees2011@gmail.com
            <br />
            Phone: +91 90805 45394
          </p>

          <p className="mt-4">Last Updated: October 30, 2025</p>
        </div>
      </Container>
    </section>
  );
};

export default ReturnPolicy;
