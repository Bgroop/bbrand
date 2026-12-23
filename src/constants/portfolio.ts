import Osorno from '@public/images/portfolio-slider/Alemana Osorno.jpg';
import Andes from '@public/images/portfolio-slider/Andes.jpg';
import Clini from '@public/images/portfolio-slider/clini.jpg';
import Nea from '@public/images/portfolio-slider/NEA.jpg';
import Azozio from '@public/images/portfolio-slider/Azozio.jpg';
import Estusalud from '@public/images/portfolio-slider/Estusalud.jpg';
import Mirada from '@public/images/portfolio-slider/mirada.webp';

import ClinicaOsornoMini from '@public/images/portfolio-slider/alemana-miniatura.webp';
import AndesMini from '@public/images/portfolio-slider/Andes-min.webp'
import CliniMini from '@public/images/portfolio-slider/clini-miniatura.webp'
import NeaMini from '@public/images/portfolio-slider/nea-miniatura.webp'
import AzozioMini from '@public/images/portfolio-slider/azozio-mini.webp'
import EstusaludMini from '@public/images/portfolio-slider/estusalud-miniatura.webp'
import MiradaMini from '@public/images/portfolio-slider/mirada-mini.png'




export const portfolioSeed = [
    {
        name: 'Clínica Alemana Osorno',
        position: 'top',
        img: Osorno,
        imgMobile: ClinicaOsornoMini,
        description: 'Lorem ipsum.',
        url: '/portafolio/clinicaOsorno'
    },
    {
        name: 'Andes Salud',
        position: 'top',
        img: Andes,
        imgMobile: AndesMini,
        description: 'Lorem ipsum.',
        url: '/portafolio/andes'
    },
    {
        name: 'Clini',
        position: 'bottom',
        img: Clini,
        imgMobile: CliniMini,
        description: 'Lorem ipsum.',
        url: '/portafolio/clini'

    },
    {
        name: 'NEA',
        position: 'top',
        img: Nea,
        imgMobile: NeaMini,
        description: 'Lorem ipsum.',
        url: '/portafolio/nea'
    },
    {
        name: 'Azozio',
        position: 'bottom',
        img: Azozio,
        imgMobile: AzozioMini,
        description: 'Lorem ipsum.',
        url: '/portafolio/azozio'
    },
    {
        name: 'Estusalud',
        position: 'top',
        img: Estusalud,
        imgMobile: EstusaludMini,
        description: 'Lorem ipsum.',
        url: '/portafolio/estusalud'

    },
    {
        name: 'Clínica Mirada Austral',
        position: 'bottom',
        img: Mirada,
        imgMobile: MiradaMini,
        description: 'Lorem ipsum.',
        url: '/portafolio/mirada'
    }
]