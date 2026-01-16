import React from 'react'
import "./Main.css"
import logo from './rasmlar/sakra.png'

const Main = () => {
    return (
        <>
            <div className='main'>
                <div className='container'>
                    <div className='main__container'>
                        <ul className='main__list'>
                            <li className='main__item'>
                                <img className='main__img' src={logo} alt="" />
                            </li>
                            <li className='main_item1'>
                                <h1 className='main__title'>Спортивный клуб</h1>
                                <p className='main__text'>Imperdiet lorem ipsum, pulvinar aliquet sit ultricies in sit turpis. Ultricies erat pretium risus quam tincidunt non viverra porttitor. Sollicitudin enim nunc in nisi donec vel. Blandit mauris vitae amet aliquet ultrices mauris pellentesque. Non ipsum commodo, sit mi sit netus aenean nisl. ]Donec sit pellentesque enim, vestibulum. </p>
                                <h1 className='main__title1'>Ornare orci ut dictum nulla fames. </h1>
                                 <p className='main__text'>Euismod diam, vel venenatis bibendum sodales sem hendrerit vulputate sagittis. </p>
                                 <p className='main__text'>Nisl senectus sed malesuada donec. Interdum malesuada bibendum imperdiet elementum auctor vitae in. </p>
                                 <p className='main__text'>Quam purus ornare dictum pharetra. Sed viverra tellus sollicitudin urna, sagittis. </p>
                                 <p className='main__text'>Scelerisque urna senectus commodo, nam. Donec nibh tempus imperdiet nisi, tincidunt mus egestas nisl nullam.</p>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Main