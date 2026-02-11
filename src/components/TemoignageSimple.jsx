
const imgPaul = "https://www.francemutuelle.fr/wp-content/uploads/2025/03/shutterstock_1039587133-e1741697641398-297x300.jpg";

export default function TemoignageSimple() {
  return (
    <section className="w-full bg-[#F5F0EB] py-16 px-4">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-10">
        <img
          src={imgPaul}
          alt="Paul"
          className="w-40 h-40 object-cover rounded-xl mb-6 md:mb-0 md:mr-10"
        />
        <div>
          <blockquote className="text-4xl font-light text-[#E8611A] leading-tight mb-8">
            “Ils ont été là quand on a eu besoin d’eux. On ne peut pas demander mieux à une mutuelle. Merci.”
          </blockquote>
          <div className="text-lg text-gray-700 font-medium">Paul</div>
        </div>
      </div>
    </section>
  );
}
