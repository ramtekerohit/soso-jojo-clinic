export default function Footer() {
  return (
    <footer className="bg-gray-100 border-t mt-10">
      <div className="container mx-auto py-6 px-6 text-center text-gray-600">
        <p>&copy; {new Date().getFullYear()} Soso-Jojo Therapy Clinic. All rights reserved.</p>
      </div>
    </footer>
  );
}
