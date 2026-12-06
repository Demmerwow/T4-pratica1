import React from 'react';

function CardCurso({ titulo, descricao, duracao, turno, imagem }) {
    return (
        <article className="card">
            <img src={imagem} alt={`Curso de ${titulo}`} />
            <h3>{titulo}</h3>
            <p>{descricao}</p>
            <p style={{ color: '#e63946', marginTop: '0.5rem', fontSize: '0.85rem' }}>
                {duracao} | {turno}
            </p>
        </article>
    );
}

export default CardCurso;