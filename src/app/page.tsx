import Image from "next/image";

const Home = () => {
  return (
    <section className="text-center">
      <h2 className="text-3xl font-bold mb-4">Welcome to Homepage</h2>
      <p className="mb-6">This is a simple Next.js 15 + Tailwind project.</p>
      <div className="flex justify-center">
        <Image
          src="/front.jpg"
          alt="Front Image"
          width={600}
          height={400}
          className="rounded-lg shadow-md"
        />
      </div>
    </section>
  );
};

export default Home;
