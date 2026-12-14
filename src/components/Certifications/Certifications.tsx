import React from 'react'
import BasicCard from '../BasicCard/BasicCard';
import ScrollReveal from '@/components/ScrollReveal/ScrollReveal';
import { dataCertifications } from '@/assets/dataProjects';

const headerText = `Formación continua en React.js, Node.js, Next.js, AWS y metodologías ágiles, con disponibilidad para colaborar de forma remota con equipos nacionales e internacionales.`;

const Certifications = () => {
  return (
    <div style={{width:'90vw'}} className='ms-auto me-auto mt-5 mb-10'>
        <ScrollReveal>
          <p className='text-sm text-zinc-400 text-center max-w-2xl mx-auto'>
              {headerText}
          </p>
        </ScrollReveal>
        <div>
            <ScrollReveal>
              <h3 className='text-center font-display text-4xl gradient-text my-6'>Certifications</h3>
            </ScrollReveal>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 items-stretch gap-6 mb-5'>
                {dataCertifications.map((dataCard, index) => (
                    <ScrollReveal key={dataCard.id} delay={(index % 3) * 0.1} className='h-full'>
                      <BasicCard dataCard={dataCard} />
                    </ScrollReveal>
                ))}
            </div>
        </div>
    </div>
  )
}

export default Certifications