import { forwardRef } from "react";
import { Form } from "react-router";

interface ContactFormProps {
  actionData?: {
    success?: boolean;
    error?: any;
  };
}

const ContactForm = forwardRef<HTMLFormElement, ContactFormProps>(
  ({ actionData }, ref) => {
    return (
      <>
        <Form ref={ref} method="post" className="ntc-form">
          {actionData?.success && (
            <div className="ntc-success">
              <p className="ntc-success-title">Message received.</p>
              <p className="ntc-success-msg">
                Thank you for reaching out. We'll be in touch shortly to discuss
                your event.
              </p>
            </div>
          )}

          {actionData?.success === false && (
            <div className="ntc-error">
              Something went wrong sending your message. Please try again or
              reach us directly on Instagram.
            </div>
          )}

          <div className="ntc-form-group">
            <label htmlFor="firstname" className="ntc-label">
              Your Name
            </label>
            <input
              id="firstname"
              name="firstname"
              type="text"
              className="ntc-input"
              placeholder="Jane Smith"
              required
            />
          </div>

          <div className="ntc-form-group">
            <label htmlFor="email" className="ntc-label">
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className="ntc-input"
              placeholder="jane@example.com"
              required
            />
          </div>

          <div className="ntc-form-group">
            <label htmlFor="message" className="ntc-label">
              Tell Us About Your Event
            </label>
            <textarea
              id="message"
              name="message"
              className="ntc-textarea"
              placeholder="Date, venue, type of event, any other details..."
              required
            />
          </div>

          <button type="submit" className="ntc-submit">
            Send Enquiry
          </button>
        </Form>
      </>
    );
  },
);

ContactForm.displayName = "ContactForm";

export default ContactForm;
