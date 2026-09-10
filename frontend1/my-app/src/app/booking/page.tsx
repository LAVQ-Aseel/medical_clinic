import { Suspense } from "react";
import BookingForm from "./BookingForm";

export default function BookingPage() {
  return (
    <Suspense fallback={<p className="p-10 text-center">جاري التحميل...</p>}>
      <BookingForm />
    </Suspense>
  );
}
