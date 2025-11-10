import ChocoCards from "./ChocoCards";
import chocolates from "./chocoData";

const ChocoList = () => {
  return (
    <div className="choco_container">
      {chocolates.map((candy, index) => (
        <ChocoCards key={index} chocolates={candy} />
      ))}
    </div>
  );
};

export default ChocoList;
