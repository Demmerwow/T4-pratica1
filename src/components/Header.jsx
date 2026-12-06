import React from 'react';

function Header() {
    return (
        <header className="main-header">
            <div className="logo">
                IAS <span>// ARKHAM LABS</span>
            </div>
            <nav>
                <ul className="nav-links">
                    <li><a href="#inicio">Início</a></li>
                    <li><a href="#cursos">Cursos</a></li>
                    <li><a href="#professores">Professores</a></li>
                    <li><a href="#contato">Contato</a></li>
                </ul>
            </nav>
        </header>
    );
}

export default Header;