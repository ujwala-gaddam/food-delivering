import emailjs from "@emailjs/browser";
emailjs.init("nsGVNcOBqVdyUuWCJ");
export const sendOrderEmail = async (order: any) => {
  return await emailjs.send(
    "service_acvqdgo",
    "template_x1mw2zd",
    order,
    "nsGVNcOBqVdyUuWCJ"
  );
};