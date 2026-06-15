import { type ReactNode } from "react";

const FormCard = ({ children }: { children: ReactNode }) => {
  return <div className="card-shadow p-4 rounded-3xl m-4">{children}</div>;
};

export default FormCard;
