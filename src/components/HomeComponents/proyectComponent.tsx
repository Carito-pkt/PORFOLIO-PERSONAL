import type { ProyectType } from "../../types/proyectType"
import '../../styles/proyectComponet.css'

type ProyectItem = {
    items:ProyectType[]
}
export const ProyectComponet = ({ items }: ProyectItem) => {
    const left = items.slice(0, 2);
    const right = items.slice(2, 4);
    return (
        <div className="proyects__section">
            <div className="section_izq">
                {left.map((item) => (
                    <div className="izq__grap">
                        <img src={item.img} alt={item.title} />
                        <h4>{item.title}</h4>
                        <p>{item.description}</p>
                        <button className="gap__button_izq">Conoce más</button>
                    </div>
                ))}
            </div>
            <div className="section__dcha">
                {right.map((item)=>(
                    <div className="dcha__grap">
                        <img src={item.img} alt={item.title} />
                        <h4>{item.title}</h4>
                        <p>{item.description}</p>
                        <button className="gap__button_dcha">Conoce más</button>
                    </div>
                ))}
            </div>
        </div>
    )
}