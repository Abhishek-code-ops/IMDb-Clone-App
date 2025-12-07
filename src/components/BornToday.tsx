import { Celebrity } from '../data/mockData';

interface BornTodayProps {
  celebrities: Celebrity[];
}

export function BornToday({ celebrities }: BornTodayProps) {
  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-yellow-400">Born Today</h2>
        <button className="text-yellow-400 hover:underline">See all</button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {celebrities.map((celebrity) => (
          <div key={celebrity.id} className="text-center group cursor-pointer">
            <div className="relative overflow-hidden rounded-lg mb-2">
              <img
                src={celebrity.image}
                alt={celebrity.name}
                className="w-full aspect-[2/3] object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <h3 className="text-sm group-hover:text-yellow-400 transition">{celebrity.name}</h3>
            <p className="text-xs text-gray-400">{celebrity.age} years old</p>
          </div>
        ))}
      </div>
    </section>
  );
}
