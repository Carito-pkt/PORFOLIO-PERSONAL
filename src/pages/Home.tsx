import '../styles/homePage.css'
import personalImg from '../assets/personal.jpg'
import { ProyectComponet } from '../components/HomeComponents/proyectComponent'
import { ProyectData } from '../data/proyectData'

export const HomePage = () => {
    return (
        <div className="container__home">
            <div className="home__header">
                <h2 className="header__title">Hola, soy Carolina</h2>
                <p className="header__info">
                    Desarrolladora de software especializada en frontend, creando interfaces modernas, funcionales y <br />
                    centradas en la experiencia del usuario. Certificada en UX por Google
                </p>
                <img src={personalImg} alt="Fotografía personal" />
            </div>
            <div className="home__information">
                <h3  className='information__title'>Un poco <br />sobre mi</h3>
                <p className='information__text'>Soy Ingeniera de Software graduada de la Escuela Superior Politécnica de Chimborazo y apasionada por el <br />desarrollo frontend. Me gusta crear interfaces que no solo funcionen bien, sino que también se sientan <br /> agradables para los usuarios. En mi vida personal, amo los animales y disfruto mucho la pastelería, uno de mis <br /> hobbies, que me ayuda a relajarme y a mantener mi creatividad siempre activa.</p>
            </div>
            <div className="home__proyects">
                <ProyectComponet items={ProyectData}></ProyectComponet>
            </div>
        </div>
    )
}

export default HomePage; 