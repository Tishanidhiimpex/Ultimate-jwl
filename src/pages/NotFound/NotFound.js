import Button from '../../components/common/Button/Button';

export default function NotFound() {
  return (
    <section className="flex flex-col items-center gap-4 px-6 py-[120px] text-center">
      <span className="font-heading text-8xl leading-none text-accent">404</span>
      <h1 className="text-4xl">Page Not Found</h1>
      <p className="mb-3 text-white/55">The page you are looking for doesn't exist or has been moved.</p>
      <Button to="/">Back to Home</Button>
    </section>
  );
}
