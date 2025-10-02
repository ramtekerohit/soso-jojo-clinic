import Header from "../components/Header"
import Footer from "../components/Footer"

export default function Home() {
  return (
    <>
      <Header />
      <main className="p-8">
        <h1 className="text-3xl font-bold">Welcome to Soso-Jojo Therapy Clinic</h1>
        <p className="mt-4 text-gray-600">
          Your journey to wellness starts here. Explore our therapies, meet our expert team, and book appointments online.
        </p>
      </main>
      <Footer />
    </>
  )
}
