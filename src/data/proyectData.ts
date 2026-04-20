import type { ProyectType } from "../types/proyectType";
import museoArte from '../assets/museoArte.jpg'
import porfolioMovil from '../assets/porfolioApp.avif'
import porfolioWeb from '../assets/portolioWeb.jpg'
import desing from '../assets/designs.jpg'

export const ProyectData: ProyectType[] = [
    {
        img: museoArte,
        title: 'Museo y arte',
        description: 'Diseño en Figma de una aplicación móvil para la reserva de citas en un museo.'
    },
    {
        img: porfolioMovil,
        title: 'Portafolio móvil',
        description: 'Diseño en Figma de una aplicación móvil para mi portafolio personal, enfocada en la experiencia del usuario.'
    },
    {
        img: desing,
        title: 'Diseños',
        description: 'Diseños diversos enfocados en el aprendizaje y aplicación de la teoría del color.'
    },
    {
        img: porfolioWeb,
        title: 'Portafolio Web',
        description: 'Aplicación web de portafolio personal desarrollada en React, enfocada en una experiencia intuitiva y un diseño moderno.'
    }
]