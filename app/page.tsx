import Image from 'next/image';
import Link from 'next/link';

export default function HomePage() {
  // Array of features to generate the cards dynamically
  const features = [
    {
      href: '/search',
      icon: '🔍',
      title: 'Search Recipes',
      description: 'Find the perfect recipe by searching with ingredients, diets, or keywords.',
    },
    {
      href: '/planner',
      icon: '🗓️',
      title: 'Meal Planner',
      description: 'Create personalized weekly meal plans to achieve your nutritional goals.',
    },
    {
      href: '/assistant',
      icon: '🤖',
      title: 'AI Assistant',
      description: 'Use our AI Chatbot to get suggestions and build your plans conversationally.',
    }
  ];

  return (
    <div className="flex flex-col items-center justify-center p-8 text-center">
      {/* Logo Section */}
      <div className="mb-8 flex flex-col items-center justify-center">
        <Image
          src="/logo/logo-192x192.png"
          alt="My Meal Planner Logo"
          width={120}
          height={120}
          className="rounded-lg shadow-lg"
          priority
        />
        <h1 className="mt-6 text-5xl font-bold text-primary">
          My Meal Planner
        </h1>
        <p className="mt-4 max-w-xl text-lg text-secondary">
          Welcome! Discover recipes and create personalized meal plans to fit your lifestyle.
          Choose one of the tools below to get started.
        </p>
      </div>

      {/* Feature Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8 w-full max-w-5xl">
        {features.map((feature) => (
          <Link href={feature.href} key={feature.title}>
            <div className="flex flex-col items-center p-6 rounded-xl border border-gray-700 h-full
                            bg-gray-800/50 hover:bg-gray-700/50 transition-colors duration-200 cursor-pointer">
              <span className="text-5xl">{feature.icon}</span>
              <h2 className="mt-4 text-2xl font-bold text-accent">{feature.title}</h2>
              <p className="mt-2 text-secondary">{feature.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
