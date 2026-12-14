import nodemailer from 'nodemailer';
import type { OrderRecord, WebsiteSettingsRecord } from '../src/types/shop.ts';

function formatPkrServer(amount: number): string {
  return `PKR ${Math.max(0, Math.round(amount)).toLocaleString('en-PK')}`;
}

export function isEmailNotificationConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST?.trim() &&
      process.env.SMTP_USER?.trim() &&
      process.env.SMTP_PASS?.trim()
  );
}

export async function sendOrderEmailNotifications(
  order: OrderRecord,
  settings: WebsiteSettingsRecord
): Promise<{ customerEmailSent: boolean; adminEmailSent: boolean }> {
  if (!isEmailNotificationConfigured()) {
    return { customerEmailSent: false, adminEmailSent: false };
  }

  const host = process.env.SMTP_HOST!.trim();
  const port = Number(process.env.SMTP_PORT || 587);
  const secure = process.env.SMTP_SECURE === 'true' || port === 465;
  const user = process.env.SMTP_USER!.trim();
  const pass = process.env.SMTP_PASS!.trim();
  const from = process.env.SMTP_FROM?.trim() || `FIZAH.KNITS <${user}>`;
  const adminTarget =
    process.env.ADMIN_NOTIFY_EMAIL?.trim() || settings.contactEmail || user;

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    auth: { user, pass },
  });

  const customerEmail = order.email || order.customer.email;
  const primaryPhone = order.primaryPhone || order.customer.primaryPhone || order.customer.phone;
  const whatsappPhone = order.whatsappPhone || order.customer.whatsappPhone || primaryPhone;
  const deliveryAddress =
    order.deliveryAddress || order.customer.deliveryAddress || order.customer.address;

  const itemLinesText = order.items
    .map(
      (it) =>
        `- ${it.name} (${it.selectedColor} · ${it.selectedSize}) x ${it.quantity}: ${formatPkrServer(
          it.price * it.quantity
        )}`
    )
    .join('\n');

  let customerEmailSent = false;
  let adminEmailSent = false;

  try {
    await transporter.sendMail({
      from,
      to: customerEmail,
      subject: `FIZAH.KNITS Order Received — ${order.orderNumber}`,
      text: [
        `Assalam-o-Alaikum ${order.customer.fullName},`,
        '',
        'Thank you for choosing FIZAH.KNITS! Your order has been successfully received.',
        'Our studio team will contact you shortly to confirm your handmade order.',
        '',
        `Order ID: ${order.orderNumber}`,
        `Order Status: ${order.status}`,
        `Payment Method: ${order.paymentMethod}`,
        `Preferred Contact: ${order.contactPreference || 'WhatsApp'}`,
        '',
        'Items Ordered:',
        itemLinesText,
        '',
        `Subtotal: ${formatPkrServer(order.subtotal)}`,
        order.discountAmount > 0
          ? `Discount: -${formatPkrServer(order.discountAmount)}`
          : null,
        `Delivery Charges: ${order.deliveryFee === 0 ? 'Free Shipping' : formatPkrServer(order.deliveryFee)}`,
        `Total Payable: ${formatPkrServer(order.total)}`,
        '',
        `Delivery Address: ${deliveryAddress}, ${order.customer.city}`,
        `Questions? WhatsApp ${settings.whatsappDisplayNumber} or reply to ${settings.contactEmail}.`,
      ]
        .filter((line): line is string => line !== null)
        .join('\n'),
    });
    customerEmailSent = true;
  } catch (err) {
    console.error(
      'Customer order confirmation email failed:',
      err instanceof Error ? err.message : err
    );
  }

  try {
    await transporter.sendMail({
      from,
      to: adminTarget,
      subject: `[New Order ${order.orderNumber}] ${order.customer.fullName} — ${formatPkrServer(order.total)}`,
      text: [
        `New Order Received on FIZAH.KNITS`,
        '',
        `Order ID: ${order.orderNumber}`,
        `Customer: ${order.customer.fullName}`,
        `Email: ${customerEmail}`,
        `Primary Phone: ${primaryPhone}`,
        `WhatsApp: ${whatsappPhone}`,
        `Preferred Contact: ${order.contactPreference || 'WhatsApp'}`,
        `City: ${order.customer.city}`,
        `Address: ${deliveryAddress}`,
        order.customer.notes ? `Instructions: ${order.customer.notes}` : null,
        '',
        `Payment Method: ${order.paymentMethod} (${order.paymentStatus})`,
        `Total Payable: ${formatPkrServer(order.total)}`,
        '',
        'Items:',
        itemLinesText,
      ]
        .filter((line): line is string => line !== null)
        .join('\n'),
    });
    adminEmailSent = true;
  } catch (err) {
    console.error(
      'Admin order notification email failed:',
      err instanceof Error ? err.message : err
    );
  }

  return { customerEmailSent, adminEmailSent };
}
