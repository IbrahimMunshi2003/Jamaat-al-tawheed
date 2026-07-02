import emailjs from "@emailjs/browser";

export const sendNotificationEmail = async (data) => {
  return emailjs.send(
    import.meta.env.VITE_EMAILJS_SERVICE_ID,
    import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
    {
      name: data.name,
      email: data.email,
      phone: data.phone,
      subject: data.subject,
      message: data.message,
      year: new Date().getFullYear(),
    },
    import.meta.env.VITE_EMAILJS_PUBLIC_KEY
  );
};