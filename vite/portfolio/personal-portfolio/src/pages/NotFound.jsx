import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="site-container flex min-h-[65vh] flex-col items-start justify-center py-16">
      <p className="font-bold text-violet-500">
        404 · PAGE NOT FOUND
      </p>

      <h1 className="mt-3 text-4xl font-black">
        Looks like a wrong turn.
      </h1>

      <p className="mt-3 muted">
        The page you are looking for doesn't exist.
      </p>

      <Link className="primary-button mt-6" to="/">
        Back home
      </Link>
    </div>
  );
}