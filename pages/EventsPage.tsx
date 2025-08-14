
import React, { useState, useMemo } from 'react';
import type { Event } from '../types';
import PageWrapper from '../components/PageWrapper';
import { useAuth } from '../contexts/AuthContext';

const mockEvents: Event[] = [
  { id: '1', title: 'Treino de Força (WOD)', date: '2025-08-15T19:00:00', location: 'Box Central', description: 'Foco em levantamento de peso e técnica.', type: 'Treino' },
  { id: '2', title: 'Corrida Noturna 5k', date: '2025-08-17T20:00:00', location: 'Parque da Cidade', description: 'Corrida leve para soltar as pernas.', type: 'Corrida' },
  { id: '3', title: 'Treino de Resistência (Metcon)', date: '2025-08-22T19:00:00', location: 'Box Central', description: 'Desafie seu cardio e resistência.', type: 'Treino' },
  { id: '4', title: 'Simulado de Competição', date: '2025-08-29T09:00:00', location: 'Box Central', description: 'Teste suas habilidades em um ambiente de competição amigável.', type: 'Treino' },
  { id: '5', title: 'Maratona da Independência', date: '2025-09-07T07:00:00', location: 'Centro Histórico', description: 'Evento oficial da cidade. Vamos correr juntos!', type: 'Corrida' },
];

const EventCard: React.FC<{ event: Event }> = ({ event }) => {
  const { isLoggedIn } = useAuth();
  const [isAttending, setIsAttending] = useState(false);
  const eventDate = new Date(event.date);

  const handleAttendClick = () => {
    if (isLoggedIn) {
      setIsAttending(!isAttending);
    } else {
      alert('Você precisa fazer login para confirmar presença!');
    }
  };

  return (
    <div className="bg-gray-900/50 p-6 rounded-lg border border-gray-800 shadow-lg shadow-black/20 hover:border-primary/50 transition-all duration-300">
      <div className="flex justify-between items-start">
        <div>
          <span className={`inline-block px-2 py-1 text-xs font-semibold rounded-full ${event.type === 'Treino' ? 'bg-primary/20 text-primary' : 'bg-accent/20 text-accent'}`}>
            {event.type}
          </span>
          <h3 className="font-rajdhani text-2xl font-bold mt-2 text-white">{event.title}</h3>
        </div>
        <div className="text-right flex-shrink-0">
          <p className="font-rajdhani text-3xl font-bold text-primary">{eventDate.toLocaleDateString('pt-BR', { day: '2-digit' })}</p>
          <p className="text-sm text-gray-400 -mt-1">{eventDate.toLocaleDateString('pt-BR', { month: 'short' }).toUpperCase()}</p>
        </div>
      </div>
      <p className="text-sm text-gray-500 mt-2">{eventDate.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })} @ {event.location}</p>
      <p className="mt-4 text-gray-300">{event.description}</p>
      <div className="mt-6">
        <button 
          onClick={handleAttendClick}
          className={`w-full py-2.5 px-4 text-sm font-semibold rounded-md transition-all duration-300 ${
            isAttending
            ? 'bg-green-500/80 text-white cursor-default'
            : isLoggedIn
            ? 'bg-primary text-background hover:bg-primary/80'
            : 'bg-gray-600 text-gray-300 cursor-not-allowed'
          }`}
          disabled={!isLoggedIn && !isAttending}
        >
          {isAttending ? 'Presença Confirmada' : 'Vou Participar'}
        </button>
      </div>
    </div>
  );
};

const EventsPage: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Treino' | 'Corrida'>('All');
  
  const filteredEvents = useMemo(() => {
    if (filter === 'All') return mockEvents;
    return mockEvents.filter(event => event.type === filter);
  }, [filter]);

  const buttonClasses = (f: typeof filter) => `px-4 py-2 text-sm font-semibold rounded-md transition-colors ${filter === f ? 'bg-primary text-background' : 'bg-gray-800 text-typography hover:bg-gray-700'}`;
  
  return (
    <PageWrapper title="Nossos Próximos Eventos">
        <div className="flex justify-center gap-4 mb-12">
            <button onClick={() => setFilter('All')} className={buttonClasses('All')}>Todos</button>
            <button onClick={() => setFilter('Treino')} className={buttonClasses('Treino')}>Treinos</button>
            <button onClick={() => setFilter('Corrida')} className={buttonClasses('Corrida')}>Corridas</button>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
            {filteredEvents.map(event => (
                <EventCard key={event.id} event={event} />
            ))}
        </div>
    </PageWrapper>
  );
};

export default EventsPage;
