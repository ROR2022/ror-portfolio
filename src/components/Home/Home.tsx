import Image from "next/image"
import React from 'react'
import Link from 'next/link'
import ScrollReveal from '@/components/ScrollReveal/ScrollReveal'
import TechBadge from '@/components/TechBadge/TechBadge'
import { dataLinks } from '@/assets/dataLinks'
import { FaGithub, FaLinkedin } from 'react-icons/fa'

const mainStack = [
  "React", "TypeScript", "Next.js", "Node.js", "Java / Spring Boot",
  "GraphQL", "AWS", "Azure",
]

const cvLink = dataLinks.find((link) => link.icon === "cv")?.link ?? "#"
const githubLink = dataLinks.find((link) => link.icon === "github")?.link ?? "#"
const linkedinLink = dataLinks.find((link) => link.icon === "linkedin")?.link ?? "#"

const Home = () => {
  return (
    <section id="hero" className="container mx-auto px-4 py-12 md:py-20 w-full md:w-3/4 min-h-[85vh] flex flex-col justify-center">
      <ScrollReveal>
        <span className="inline-block font-mono text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-cyan-300 mb-4">
          Disponible para proyectos remotos
        </span>
      </ScrollReveal>

      <ScrollReveal delay={0.1}>
        <h1 className="font-display text-4xl md:text-6xl font-bold gradient-text mb-4">
          Full-Stack Developer
        </h1>
      </ScrollReveal>

      <ScrollReveal delay={0.2}>
        <p className='text-lg md:text-xl text-zinc-300 max-w-2xl'>
          9+ años construyendo portales B2B enterprise, APIs e integraciones complejas
          con React, Next.js, Node.js, Java/Spring Boot y arquitecturas cloud (AWS/Azure).
        </p>
      </ScrollReveal>

      <ScrollReveal delay={0.3}>
        <div className='flex flex-wrap gap-2 my-6'>
          {mainStack.map((tech) => (
            <TechBadge key={tech} label={tech} />
          ))}
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.4}>
        <div className='flex flex-col sm:flex-row items-center gap-4 mt-2'>
          <Link href='/projects'
            className='bg-gradient-to-r from-indigo-500 to-cyan-500 hover:opacity-90 text-white font-semibold py-2.5 px-6 rounded-lg transition-opacity'
          >
            Ver Proyectos
          </Link>
          <Link href='/contact'
            className='glass-card text-white font-semibold py-2.5 px-6'
          >
            Contactar
          </Link>
          <a href={cvLink} target='_blank' rel='noopener noreferrer'
            className='text-zinc-300 hover:text-white underline underline-offset-4 text-sm'
          >
            Descargar CV
          </a>
          <div className='flex gap-3 text-xl text-zinc-400'>
            <a href={githubLink} target='_blank' rel='noopener noreferrer' aria-label='GitHub' className='hover:text-white transition-colors'>
              <FaGithub />
            </a>
            <a href={linkedinLink} target='_blank' rel='noopener noreferrer' aria-label='LinkedIn' className='hover:text-white transition-colors'>
              <FaLinkedin />
            </a>
          </div>
        </div>
      </ScrollReveal>

      <ScrollReveal delay={0.5}>
        <div className='flex justify-center md:justify-start mt-12'>
          <div className='p-1 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500'>
            <Image
              src='/rorProfile1.jpg'
              alt='Ramiro Ocampo'
              width={160}
              height={160}
              className='rounded-full border-4 border-zinc-950'
              style={{ objectFit: 'cover' }} />
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}

export default Home