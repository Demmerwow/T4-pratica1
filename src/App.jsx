import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import CardCurso from './components/CardCurso';
import CardProfessor from './components/CardProfessor';

function App() {
    // Dados dos Cursos
    const cursos = [
        {
            titulo: 'Técnico em Informática',
            descricao: 'Formação para desenvolvimento de sistemas, manutenção e suporte técnico.',
            duracao: '2 anos',
            turno: 'Vespertino',
            imagem: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=500'
        },
        {
            titulo: 'Técnico em Enfermagem',
            descricao: 'Atuação em hospitais e clínicas com foco no cuidado humanizado.',
            duracao: '3 anos',
            turno: 'Matutino',
            imagem: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=500'
        },
        {
            titulo: 'Licenciatura em Computação',
            descricao: 'Formação de professores para o ensino de informática e inclusão digital.',
            duracao: '4 anos',
            turno: 'Noturno',
            imagem: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500'
        }
    ];

    // Dados dos Professores
    const professores = [
        {
            nome: 'Harleen Quinzel',
            titulacao: 'Doutora em Psicologia Educacional',
            disciplina: 'Desenvolvimento Humano e Práticas Pedagógicas',
            imagem: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500'
        },
        {
            nome: 'Jonathan Crane',
            titulacao: 'Doutor em Neurociência',
            disciplina: 'Psicologia da Aprendizagem e Métodos de Pesquisa',
            imagem: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500'
        },
        {
            nome: 'Selina Kyle',
            titulacao: 'Mestre em Serviço Social',
            disciplina: 'Ética, Cidadania e Projetos Comunitários',
            imagem: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500'
        }
    ];

    return (
        <>
            <Header />
            <main>
                {/* Hero */}
                <section id="inicio">
                    <h1>Educação que<br />transforma <span>Gotham.</span></h1>
                    <p style={{ color: '#8a8a9a', maxWidth: '70ch' }}>
                        O Instituto Arkham do Saber é referência em educação inclusiva e humanizada. 
                        Onde antes havia medo, hoje há conhecimento.
                    </p>
                </section>

                {/* Cursos */}
                <section id="cursos">
                    <h2>Nossos Cursos</h2>
                    <div className="grid">
                        {cursos.map((curso, index) => (
                            <CardCurso
                                key={index}
                                titulo={curso.titulo}
                                descricao={curso.descricao}
                                duracao={curso.duracao}
                                turno={curso.turno}
                                imagem={curso.imagem}
                            />
                        ))}
                    </div>
                </section>

                {/* Professores */}
                <section id="professores">
                    <h2>Corpo Docente</h2>
                    <div className="grid">
                        {professores.map((professor, index) => (
                            <CardProfessor
                                key={index}
                                nome={professor.nome}
                                titulacao={professor.titulacao}
                                disciplina={professor.disciplina}
                                imagem={professor.imagem}
                            />
                        ))}
                    </div>
                </section>

                {/* Contato */}
                <section id="contato">
                    <h2>Fale Conosco</h2>
                    <p style={{ color: '#8a8a9a' }}>
                        Entre em contato pelo e-mail: <strong>contato@ihs.gotham.edu</strong>
                    </p>
                </section>
            </main>
            <Footer />
        </>
    );
}

export default App;