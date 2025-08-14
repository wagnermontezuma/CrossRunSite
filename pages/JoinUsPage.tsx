
import React, { useState } from 'react';
import PageWrapper from '../components/PageWrapper';

const JoinUsPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      console.log('Form submitted:', formData);
      setSubmitted(true);
    } else {
      alert('Por favor, preencha todos os campos.');
    }
  };

  if (submitted) {
    return (
      <PageWrapper title="Obrigado!">
        <div className="text-center">
          <p className="text-lg text-gray-300">Sua mensagem foi enviada com sucesso. Entraremos em contato em breve!</p>
        </div>
      </PageWrapper>
    );
  }

  return (
    <PageWrapper title="Junte-se a Nós">
        <p className="text-center text-gray-400 mb-12 max-w-2xl mx-auto">
            Pronto para levar seu treino para o próximo nível? Preencha o formulário abaixo e venha fazer parte da família CrossRun.
        </p>
        <div className="mx-auto max-w-xl">
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="name" className="block text-sm font-semibold leading-6 text-typography">Nome Completo</label>
                    <div className="mt-2.5">
                        <input type="text" name="name" id="name" autoComplete="name" value={formData.name} onChange={handleChange}
                            className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 transition"
                        />
                    </div>
                </div>
                 <div>
                    <label htmlFor="email" className="block text-sm font-semibold leading-6 text-typography">Email</label>
                    <div className="mt-2.5">
                        <input type="email" name="email" id="email" autoComplete="email" value={formData.email} onChange={handleChange}
                            className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 transition"
                        />
                    </div>
                </div>
                <div>
                    <label htmlFor="message" className="block text-sm font-semibold leading-6 text-typography">Mensagem</label>
                    <div className="mt-2.5">
                        <textarea name="message" id="message" rows={4} value={formData.message} onChange={handleChange}
                            className="block w-full rounded-md border-0 bg-white/5 px-3.5 py-2 text-white shadow-sm ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-primary sm:text-sm sm:leading-6 transition"
                            placeholder="Conte-nos um pouco sobre você e seus objetivos."
                        />
                    </div>
                </div>
                <div className="mt-10">
                    <button type="submit"
                        className="block w-full rounded-md bg-primary px-3.5 py-2.5 text-center text-sm font-semibold text-background shadow-sm hover:bg-primary/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors"
                    >
                        Enviar Mensagem
                    </button>
                </div>
            </form>
        </div>
    </PageWrapper>
  );
};

export default JoinUsPage;
