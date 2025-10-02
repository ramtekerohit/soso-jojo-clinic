import Header from "../components/Header"
import Footer from "../components/Footer"

export default function Team() {
  return (
    <>
      <Header />
      <main className="p-8">
        <h1 className="text-2xl font-bold">Meet Our Team</h1>
        <p className="mt-4 text-gray-600">
          Our licensed therapists and counselors are passionate about guiding patients towards mental and emotional well-being.
        </p>
      </main>
      <Footer />
    </>
  )
}
