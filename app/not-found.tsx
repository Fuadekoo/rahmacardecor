import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import NotFoundMessage from "./(site)/not-found";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex-1"><NotFoundMessage /></main>
      <Footer />
    </>
  );
}
