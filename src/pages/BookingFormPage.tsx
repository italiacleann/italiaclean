import { BookingForm } from "@/components/booking/BookingForm";
import { SEOHead } from "@/components/SEOHead";

const BookingFormPage = () => {
  return (
    <>
      <SEOHead
        title="Book a Cleaning Service | Italia Clean Cleaning"
        description="Book your professional cleaning service with Italia Clean. Get an instant quote and schedule your clean today."
        path="/booking"
      />
            <BookingForm />
          </>
  );
};

export default BookingFormPage;
