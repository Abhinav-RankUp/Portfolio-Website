import Contact from "../models/Contact.js";
import { sendContactNotification } from "../utils/sendContactNotification.js";

const allowedFields = ["name", "email", "subject", "message"];

export async function createContact(request, response, next) {
  try {
    if (
      !request.body ||
      typeof request.body !== "object" ||
      Array.isArray(request.body)
    ) {
      return response
        .status(400)
        .json({
          success: false,
          message: "Please submit valid contact details.",
        });
    }

    const unexpectedFields = Object.keys(request.body).filter(
      (field) => !allowedFields.includes(field),
    );
    if (unexpectedFields.length > 0) {
      return response
        .status(400)
        .json({
          success: false,
          message: "The request contains unsupported fields.",
        });
    }

    const values = {};
    for (const field of allowedFields) {
      if (typeof request.body[field] !== "string") {
        return response
          .status(400)
          .json({
            success: false,
            message: `Please provide a valid ${field}.`,
          });
      }
      values[field] = request.body[field].trim();
    }

    const contact = await Contact.create(values);

    try {
      await sendContactNotification(contact);
      contact.emailNotificationSent = true;
      await contact.save();
      return response.status(201).json({
        success: true,
        message:
          "Thanks! Your message has been saved and an email notification has been sent.",
      });
    } catch (emailError) {
      console.error(
        `Contact saved, but notification email failed: ${emailError.message}`,
      );
      return response.status(201).json({
        success: true,
        emailNotificationSent: false,
        message:
          "Your message was saved successfully. Email notification could not be sent right now.",
      });
    }
  } catch (error) {
    if (error.name === "ValidationError") {
      const message =
        Object.values(error.errors)[0]?.message ||
        "Please check the submitted details.";
      return response.status(400).json({ success: false, message });
    }
    if (error.code === 11000) {
      return response
        .status(409)
        .json({
          success: false,
          message: "This message has already been submitted.",
        });
    }
    return next(error);
  }
}
