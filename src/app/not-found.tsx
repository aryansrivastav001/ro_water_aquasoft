import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container py-24 flex flex-col items-center text-center">
      <h2 className="font-bold text-5xl text-[#075985]">404</h2>
      <p className="mt-4 text-xl font-bold text-[#414141]">Page Not Found</p>
      <p className="mt-2 text-[#414141]">
        The page you are looking for does not exist.
      </p>
      <Link
        href="/"
        className="mt-6 bg-[#075985] text-white font-bold rounded-[10px] py-2 px-6 hover:bg-sky-800"
      >
        Go Back Home
      </Link>
    </div>
  );
}
