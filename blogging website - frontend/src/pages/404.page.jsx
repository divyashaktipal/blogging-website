import { Link } from 'react-router-dom';

const NotFoundPage = () => {
  return (
    <section className="h-cover flex items-center justify-center">
      <div className="text-center">
        <h1 className="font-gelasio text-9xl font-bold text-grey mb-4">404</h1>
        <p className="text-3xl font-bold mb-4">Page Not Found</p>
        <p className="text-dark-grey text-xl mb-8 max-w-md">
          Sorry, the page you're looking for doesn't exist. It might have been moved or deleted.
        </p>
        <Link
          to="/"
          className="inline-block bg-black text-white px-8 py-3 rounded-lg hover:bg-opacity-80 font-medium"
        >
          Back to Home
        </Link>
      </div>
    </section>
  );
};

export default NotFoundPage;
