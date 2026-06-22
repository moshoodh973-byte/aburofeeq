// components/Categories.jsx
const categories = [
  { name: "Rice", img: "/Rice.jpg" },
  { name: "Beans", img: "/Beans.jpg" },
  { name: "Snacks", img: "/snack.jpg" },
  { name: "Drinks", img: "/soft drinks.jpg" },
  { name: "Baking", img: "/baking.jpg" },
];

export default function Categories() {
  return (
    <section className="p-10">
      <h3 className="text-xl font-semibold mb-6">Browse Categories</h3>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
        {categories.map((cat) => (
          <div key={cat.name} className="text-center">
            <img
              src={cat.img}
              className="w-24 h-24 mx-auto rounded-full object-cover"
            />
            <p className="mt-2 text-sm">{cat.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}