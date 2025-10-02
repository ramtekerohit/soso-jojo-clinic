import Header from "../components/Header"
import Footer from "../components/Footer"

export default function About() {
  return (
    <>
      <Header />
      <main className="p-8">
        <h1 className="text-2xl font-bold">About Us</h1>
        <p className="mt-4 text-gray-600">
          We are a professional behavioral therapy clinic dedicated to helping individuals and families 
          through personalized counseling and evidence-based therapies.
        </p>
      </main>
      <Footer />
    </>
  )
}
  