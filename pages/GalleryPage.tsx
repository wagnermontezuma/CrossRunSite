
import React from 'react';
import PageWrapper from '../components/PageWrapper';

const mockImages = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  src: `https://picsum.photos/seed/crossrun${i}/600/600`,
  alt: `CrossRun activity photo ${i + 1}`,
}));

const GalleryPage: React.FC = () => {
  return (
    <PageWrapper title="Galeria">
        <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
            Capturando a energia, o suor e os sorrisos. Estes são os momentos que nos definem. Simulação do nosso feed do Instagram.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {mockImages.map(image => (
                <div key={image.id} className="group aspect-w-1 aspect-h-1 block w-full overflow-hidden rounded-lg bg-gray-800 focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 focus-within:ring-offset-background">
                    <img src={image.src} alt={image.alt} className="pointer-events-none object-cover group-hover:opacity-75 transition-opacity duration-300" />
                    <button type="button" className="absolute inset-0 focus:outline-none">
                        <span className="sr-only">View details for {image.alt}</span>
                    </button>
                </div>
            ))}
        </div>
    </PageWrapper>
  );
};

export default GalleryPage;
