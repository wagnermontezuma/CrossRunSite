
import React from 'react';
import PageWrapper from '../components/PageWrapper';

const OurStoryPage: React.FC = () => {
  return (
    <PageWrapper title="Nossa História">
        <div className="text-center text-lg leading-8 text-gray-300 space-y-6">
            <p>
                A CrossRun Team Six nasceu da paixão compartilhada por dois mundos: a intensidade do CrossFit e a resistência da corrida de rua. Em 2022, um pequeno grupo de amigos percebeu que, ao unir essas duas disciplinas, poderiam alcançar novos patamares de performance e, mais importante, construir uma comunidade forte e unida.
            </p>
            <p>
                Nossos valores são simples: <strong className="text-primary">superação</strong>, <strong className="text-accent">amizade</strong> e <strong className="text-white">consistência</strong>. Acreditamos que o verdadeiro crescimento acontece quando saímos da nossa zona de conforto, mas que essa jornada é muito mais gratificante quando temos companheiros para nos apoiar.
            </p>
             <p>
                Hoje, somos mais do que uma equipe de atletas. Somos uma família que celebra cada recorde pessoal, cada quilômetro percorrido e cada WOD completado. Se você busca um lugar para treinar, competir e, acima de tudo, fazer parte de algo maior, você encontrou seu lugar.
            </p>
        </div>
    </PageWrapper>
  );
};

export default OurStoryPage;
