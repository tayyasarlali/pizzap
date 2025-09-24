import Image from "next/image";

export default function HomePage() {
  return (
    <main className="p-6 text-center">
      <h1 className="mb-4 text-3xl font-bold">Delicious Food Recipes</h1>

      {/* Recipe Image */}
      <Image 
        src="/pizza.jpg" 
        alt="Tasty Pizza" 
        width={500} 
        height={300} 
        className="mx-auto rounded-xl shadow-lg"
      />

      <p className="mt-4">
        Welcome to our food recipes website! Yahan aapko tasty aur easy recipes milengi.
      </p>
    </main>
  );
}
