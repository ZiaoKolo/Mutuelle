import { IoIosArrowRoundForward } from "react-icons/io";
import '../App.css';
export default function Card() {
  return (
    <div className="w-[357px] h-[449px] rounded-[15px] image">
      <h3>Particulier</h3>
      <p>Faites le choix d’une complémentaire santé qui vous ressemble</p>
      <div>
        <h5>Découvrir les offres</h5>
        <IoIosArrowRoundForward size={24} />
      </div>
    </div>
  );
}
