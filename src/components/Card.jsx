export default function Card() {
  const data = [
    {
      title: "UI Design",
      desc: "Create modern and clean interfaces.",
      img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    },
    {
      title: "Web Development",
      desc: "Build responsive and dynamic websites.",
      img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    },
    {
      title: "React Projects",
      desc: "Master components, hooks, and APIs.",
      img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085",
    },
  ];

  return (
    <div className="p-10 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-10">Our Services</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {data.map((item, index) => {
          return (
            <div
              key={index}
              className="bg-white shadow-lg rounded-xl overflow-hidden"
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-46 object-cover"
              />

              <div className="p-5">
                <h2 className="text-xl font-bold">{item.title}</h2>
                <p className="text-gray-600 mt-2">{item.desc}</p>

                <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                  Read More
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
