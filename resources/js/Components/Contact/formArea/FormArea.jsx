import style from './FormArea.module.scss';
import { useState, useEffect } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';

export default function ContactForm() {
    const [contact, setContact] = useState({
        name: '',
        email: '',
        whatsapp: '',
        interest: '',
        type: '',
        link: ''
    });

    const [showLinkInput, setShowLinkInput] = useState(false);

    // Captura o valor após o #
    useEffect(() => {
        const hashValue = window.location.hash.replace('#', '');
        setContact(prevContact => ({
            ...prevContact,
            type: hashValue || 'contato' // Define como 'contato' se não houver valor no hash
        }));

        // Exibe o campo de link apenas se o hash for 'talentos'
        if (hashValue == 'talentos') {
            setShowLinkInput(true);
        } else {
            setShowLinkInput(false);
        }
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setContact({
            ...contact,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // Faz a requisição POST com os dados do contato
            await axios.post('/api/contacts', contact);

            Swal.fire({
                icon: 'success',
                title: 'Contato enviado!',
                text: 'Seu contato foi enviado com sucesso.'
            }).then(() => {
                // Redireciona para a home após sucesso
                window.location.href = '/';
            });

        } catch (error) {
            Swal.fire({
                icon: 'error',
                title: 'Erro ao enviar!',
                text: 'Ocorreu um erro ao enviar seu contato. Tente novamente.'
            });
        }
    };

    return (
        <section className={`${style.Formulario} ${style.Telalogin}`}>
            <div className={style.Formarea2}>
                <img src="./BANNER-05.jpg" alt="" />
            </div>

            <form className={style.AreaContainerLogin} onSubmit={handleSubmit}>

                <img className={`${style.Imagemlogoformularios} ${style.loginlogo}`} src="./logo.png" alt="" />

                <div className={style.AreaTextoSupeiorLogin}>
                    <h1>Entre em contato com a gente</h1>
                    <p>Fale Conosco, preencha o formulário abaixo</p>
                </div>

                <label className={`${style.Formlabel} ${style.loginlabel}`} htmlFor="name">Nome</label>
                <input type="text" className={style.Frominput} name="name" placeholder="Insira seu nome" onChange={handleChange} value={contact.name} />

                <label className={`${style.Formlabel} ${style.loginlabel}`} htmlFor="email">E-mail</label>
                <input type="email" className={style.Frominput} name="email" placeholder="Insira seu e-mail" onChange={handleChange} value={contact.email} />

                <label className={`${style.Formlabel} ${style.loginlabel}`} htmlFor="whatsapp">WhatsApp</label>
                <input type="text" className={style.Frominput} name="whatsapp" placeholder="Insira seu WhatsApp" onChange={handleChange} value={contact.whatsapp} />

                <label className={`${style.Formlabel} ${style.loginlabel}`} htmlFor="interest">Interesse</label>
                <input type="text" className={style.Frominput} name="interest" placeholder="Insira seu interesse" onChange={handleChange} value={contact.interest} />

                {/* Campo "type" oculto */}
                <input type="hidden" name="type" value={contact.type} />

                {/* Exibir o campo de link apenas se o hash for 'talentos' */}
                {showLinkInput && (
                    <>
                        <label className={`${style.Formlabel} ${style.loginlabel}`} htmlFor="link">Link</label>
                        <input type="text" className={style.Frominput} name="link" placeholder="Insira o link (opcional)" onChange={handleChange} value={contact.link} />
                    </>
                )}

                <button className={style.Formbutton} type="submit">Enviar</button>
            </form>
        </section>
    );
}
