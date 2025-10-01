import { Trash2 } from "lucide-react";
import Btn from "./ui/Btn";

interface Props {
  OnIncrease: () => void;
  OnDecrease: () => void;
  qty: number;
}

const QtyBtn = ({ OnIncrease, OnDecrease, qty }: Props) => {
  return (
    <div className="flex gap-2 justify-center items-center">
      <Btn
        onClick={OnDecrease}
        label={
          qty === 1 ? <Trash2 className="w-5 h-5 text-white" /> : "-"
        }
        className={`w-12 h-10 font-bold ${
          qty === 1 ? "bg-red-700 hover:bg-red-800" : "bg-red-700 hover:bg-red-800"
        }`}
      />

      <p className="font-bold p-2">{qty}</p>

      <Btn
        onClick={OnIncrease}
        label="+"
        className="w-12 h-10 font-bold bg-green-700 hover:bg-green-800"
      />
    </div>
  );
};

export default QtyBtn;
