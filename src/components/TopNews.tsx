import { NewsItem } from '../data/mockData';

interface TopNewsProps {
  news: NewsItem[];
}

export function TopNews({ news }: TopNewsProps) {
  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-yellow-400">Top News</h2>
        <button className="text-yellow-400 hover:underline">See all news</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {news.map((item) => (
          <div key={item.id} className="flex gap-4 bg-[#1a1a1a] rounded-lg overflow-hidden hover:bg-[#222] transition cursor-pointer">
            <img
              src={item.image}
              alt={item.title}
              className="w-32 h-32 object-cover"
            />
            <div className="flex-1 p-4">
              <span className="text-xs text-yellow-400 uppercase">{item.category}</span>
              <h3 className="mt-1 mb-2 line-clamp-2 hover:text-yellow-400 transition">
                {item.title}
              </h3>
              <p className="text-xs text-gray-400">{item.date}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
