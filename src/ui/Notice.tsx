import { Link } from "react-router-dom";
export default function Notice({ message }: { message: string }) {
  return (
    <div className="wrap py-24 text-center">
      <h1 className="title mb-8">{message}</h1>
      <Link className="action" to="/">
        Back to home
      </Link>
    </div>
  );
}
