import { useActionData } from "react-router";
import { useRef, useEffect } from "react";
import ContactForm from "~/components/ContactForm";

export default function Home() {
  const actionData = useActionData();
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    // Reset the form when actionData changes
    if (actionData?.success) {
      formRef.current?.reset();
    }
  }, [actionData]);

  return (
    <>
      <header className="flex justify-center items-center min-h-screen bg-yellow-500">
        <div>
          <h1 className="text-3xl md:text-5xl lg:text-7xl">
            Nova The Collective
          </h1>
        </div>
      </header>
      <section>
        <div className="grid md:grid-cols-2 m-2">
          <div className="flex flex-col">
            <div className="md:p-4">
              <h3 className="text-2xl text-center md:text-left md:text-3xl p-4 md:p-0">
                Get your Gig on
              </h3>
            </div>

            <div className="flex-1">
              <ul className="flex justify-center md:justify-start md:text-left gap-4 md:grid md:gap-0 md:grid-cols-1 md:h-full md:m-2 p-4 md:p-0">
                <li className="md:p-4">Events</li>
                <li className="md:p-4">Weddings</li>
                <li className="md:p-4">Reviews</li>
                <li className="md:p-4">Gigs</li>
              </ul>
            </div>
          </div>

          <div className="flex justify-center md:justify-end items-center">
            <ContactForm actionData={actionData} ref={formRef} />
          </div>
        </div>
      </section>

      <main></main>
      <footer></footer>
    </>
  );
}

import type { ActionFunctionArgs } from "react-router";

export async function action({ request }: ActionFunctionArgs) {
  const formData = await request.formData();
  const formEntry = Object.fromEntries(formData);

  const payload = {
    fields: [
      { name: "firstname", value: formEntry.firstname },
      { name: "email", value: formEntry.email },
      { name: "message", value: formEntry.message },
    ],
  };

  try {
    const response = await fetch(
      `https://api.hsforms.com/submissions/v3/integration/submit/146967651/7de42ad1-52ab-4c95-911b-293951b8a8e4`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
    );

    // Handle non-2xx responses explicitly
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return {
        success: false,
        status: response.status,
        error: errorData,
      };
    }

    const data = await response.json();
    return { success: true, data };
  } catch (err: any) {
    // Network error, unexpected failure, etc.
    return {
      success: false,
      status: 500,
      error: err.message || "Unexpected error",
    };
  }
}
