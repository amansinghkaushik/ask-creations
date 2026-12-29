import { TransitionLink } from '../components/PageTransitionContext'

export default function NotFoundPage() {
  return (
    <main className="min-h-screen w-full bg-black text-white flex flex-col items-center justify-center gap-6 px-6 text-center">
      <h1 className="font-clash font-semibold text-4xl sm:text-6xl tracking-tight">Page not found</h1>
      <p className="font-sans text-sm sm:text-base text-neutral-400">
        This page does not exist or has moved.
      </p>
      <div className="flex gap-6 font-clash font-semibold text-xs uppercase tracking-[0.16em]">
        <TransitionLink to="/" className="hover:text-[#FF3D3D] transition-colors">Home</TransitionLink>
        <TransitionLink to="/projects" className="hover:text-[#FF3D3D] transition-colors">Projects</TransitionLink>
        <TransitionLink to="/contact" className="hover:text-[#FF3D3D] transition-colors">Contact</TransitionLink>
      </div>
    </main>
  )
}
