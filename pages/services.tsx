import Header from "../components/Header"
import Footer from "../components/Footer"

export default function Services() {
  return (
    <>
      <Header />
      <main className="p-8">
        <h1 className="text-2xl font-bold">Our Therapies</h1>
        <ul className="mt-4 list-disc pl-5 text-gray-700">
          <li>Cognitive Behavioral Therapy (CBT)</li>
          <li>Family & Relationship Counseling</li>
          <li>Stress & Anxiety Management</li>
          <li>Child & Adolescent Therapy</li>
        </ul>
      </main>
      <Footer />
    </>
  )
}
