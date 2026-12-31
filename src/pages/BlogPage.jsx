import { useEffect } from 'react'
import Navbar from '../components/Navbar'
import FooterSection from '../components/FooterSection'
import { TransitionLink } from '../components/PageTransitionContext'
import { formatDate, posts } from '../data/posts'

export default function BlogPage() {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <main className="min-h-screen w-full bg-white text-black overflow-x-hidden">
      <Navbar />
      <div className="px-4 sm:px-8 md:px-12 lg:px-16 max-w-[1440px] mx-auto pt-28 sm:pt-36 md:pt-40 pb-20 md:pb-32">
        <h1 className="font-clash font-medium text-4xl sm:text-6xl lg:text-7xl leading-[1] tracking-tight">Blog</h1>
        <p className="font-sans text-base sm:text-lg text-neutral-700 leading-relaxed max-w-2xl mt-6">
          Plain answers to the questions people ask before they hire a designer.
        </p>
        <ul className="mt-14 md:mt-20 border-t border-neutral-200">
          {posts.map((post) => (
            <li key={post.slug} className="border-b border-neutral-200">
              <TransitionLink to={`/blog/${post.slug}`} className="group grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10 items-center py-8 md:py-10">
                <img
                  src={`/blog/${post.slug}/cover-800.jpg`}
                  alt=""
                  width="800"
                  height="600"
                  className="md:col-span-5 w-full h-auto rounded-xl"
                />
                <div className="md:col-span-7">
                  <time dateTime={post.published} className="font-sans text-sm text-neutral-600">{formatDate(post.published)}</time>
                  <h2 className="font-clash font-medium text-2xl sm:text-4xl tracking-tight text-balance mt-2 group-hover:text-[#FF3D3D] transition-colors">{post.title}</h2>
                  <p className="font-sans text-base text-neutral-700 leading-relaxed max-w-xl mt-3">{post.summary}</p>
                </div>
              </TransitionLink>
            </li>
          ))}
        </ul>
      </div>
      <FooterSection />
    </main>
  )
}
