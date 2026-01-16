import React from 'react'
import logo from "./imeges/Logotip.svg"
import "./Header.css"
import axios from 'axios';

const Header = () => {

    const { useState } = React;

    const [showContact, setShowContact] = useState(false);

    const [name, setName] = useState("");
    const [surname, setSurname] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");

    const sendMessage = (e) => {
        e.preventDefault();
        const token = "7963606582:AAEv_vopmm4_YC6Tz1zYlyLPrgEBRbm9RFI";
        const chat_id = "8085252809";
        const url = `https://api.telegram.org/bot${token}/sendMessage`;
        const text = `ismi: ${name}\n familiyasi: ${surname} \n telefoni: ${phone} \n emaili: ${email} `;
        axios.post(url, {
            chat_id: chat_id,
            text: text,

        }).then(() => {
            alert("Muvaffaqiyatli yuborildi ✅")
            setName("");
            setSurname("");
            setPhone("");
            setEmail("");
        }).catch(() => {
            alert("Xatolik yuz berdi , iltimos qayta urunib ko'ring ❌")
            console.log("Nimadur xato !");

        })
    }

    return (
        <>
            <div className='header'>
                <div className='container'>
                    <div className='header__container'>
                        <ul className='header__list'>
                            <li className='header__item'>
                                <img src={logo} alt="asosiy_logo" />
                            </li>
                            <li className='header__item1'>
                                <a className='header__link' href="#">Главная</a>
                                <a className='header__link' href="#">O клубе</a>
                                <a className='header__link' href="#">Typниpы</a>
                                <a className='header__link' href="#">Услуги</a>
                                <a className='header__link' href="#">Детский теннис</a>
                                <a className='header__link' href="#">Галерея</a>
                                <a className='header__link' href="#">Цены</a>
                                <a className='header__link' href="#">Контакты</a>

                            </li>
                            <li className='header__item2'>
                                <i className="fa-brands fa-youtube icon"></i>
                                <i className='fab fa-weebly icon'></i>
                                <button
                                    className="header__btn"
                                    onClick={() => setShowContact(true)}
                                >
                                    связаться c нами
                                </button>
                            </li>

                        </ul>

                    </div>
                </div>
            </div>
            <div className='container'>
                <form onSubmit={sendMessage}>

                    {showContact && (

                        <li className="header_item_contact">

                            <span>
                                <h1 className="header__h1">Введите ваши данные</h1>

                                <button
                                    type="button"
                                    className="x-btn"
                                    onClick={() => setShowContact(false)} > <i class="fa-brands fa-x-twitter"></i> </button>
                            </span>

                            <span>
                                <label className="header_labal">Введите ваше имя</label>
                                <input
                                    className="heaedr_inp"
                                    type="text"
                                    placeholder="Ismingizni qoldiring"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                />
                            </span>

                            <span>
                                <label className="header_labal">Введите вашу фамилию</label>
                                <input
                                    className="heaedr_inp"
                                    type="text"
                                    placeholder="Familiyangizni qoldiring"
                                    value={surname}
                                    onChange={(e) => setSurname(e.target.value)}
                                    required
                                />

                            </span>

                            <span>
                                <label className="header_labal">Введите ваш номер телефона</label>
                                <input
                                    className="heaedr_inp"
                                    type="tel"
                                    placeholder="Nomeringizni qoldiring"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    required
                                />
                            </span>

                            <span>
                                <label className="header_labal">Введите адрес электронной почты</label>
                                <input
                                    className="heaedr_inp"
                                    type="email"
                                    placeholder="Emailingizni qoldiring"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </span>

                            <span>
                                <a className="header__link_contact" href="tel:+998958871509">
                                    +998 (95) 887-15-09 <i class="fa-brands fa-viber"></i>
                                </a>

                                <button className="header__btn1" type="submit">
                                    Oтправлять ⨠
                                </button>
                            </span>

                        </li>

                    )}

                </form>
            </div>
            <div className='hero'>
                <div className='container'>
                    <div className='hero__container'>
                        <ul className='hero__list'>
                            <li className='hero__item'>
                                <h1 className='hero__title'>Петербургский <br /> теннисный клуб <br /> имени M.A. Пасечникова</h1>
                                <span className='hero__span'>
                                    <button className='hero__btn'>▶</button>
                                    <h1 className='hero__title1'>Посмотрите видео <br /> о нашем клубе</h1>
                                </span>
                            </li>
                            
                        </ul>
                        <ul className='hero__list1'>
                            <li className='hero__item1'>
                                <p className='hero__text'>Услуги</p>
                                <h1 className='hero__title2'>Аренда корта</h1>
                            </li>
                            <li className='hero__item1'>
                                <p className='hero__text'>Услуги</p>
                                <h1 className='hero__title2'>Детский теннис</h1>
                            </li>
                            <li className='hero__item1'>
                                <p className='hero__text'>Услуги</p>
                                <h1 className='hero__title2'>Сборы команд</h1>
                            </li>
                            <li className='hero__item1'>
                                <p className='hero__text'>Услуги</p>
                                <h1 className='hero__title2'>Расписание</h1>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className='section'>
                <div className='container'>
                    <div className='section__container'>
                        <ul className='section__list'>
                            <li className='section__item'>
                                <h1 className='section__title'>5 летних <br />грунтовых кортов</h1>
                            </li>
                             <li className='section__item1'>
                                <h1 className='section__title'>Зал с покрытием <br /> “Искусственная трава”</h1>
                            </li>
                             <li className='section__item2'>
                                <h1 className='section__title'>Зал с покрытием <br />“Хард”</h1>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Header