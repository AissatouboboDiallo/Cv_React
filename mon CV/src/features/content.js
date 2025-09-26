import {createSlice} from '@reduxjs/toolkit'
import {nanoid}  from 'nanoid'

const initialState = [
    {
        id:nanoid(4),
        name:'Profil',
        url:'iconsContent/people.png',
        content:'Étudiante en 4ᵉ année de Génie Informatique, passionnée par le développement web et les technologies innovantes, je me distingue par ma créativité et ma rigueur. Curieuse et autonome, j’aime transformer des idées en solutions digitales performantes et accessibles. Mon parcours académique m’a permis d’acquérir de solides bases en conception de sites web dynamiques, bases de données et gestion de projets. Ambitieuse, je cherche à mettre mes compétences au service de projets freelance, tout en continuant à évoluer dans un environnement stimulant.'
    },
    {
        id:nanoid(4),
        name:'Experiences',
        url:'iconsContent/experiencePro.png',
        content:[
            {
                id:nanoid(4),
                nameEntreprise:"Fata School",
                statut:'Ambassadrice LBA, Fata School',
                date:'PRESENT - 2023',
                experienceAcquises:[
                    "Lauréate trois fois consécutives, récompensée par des prix d’excellence.",
                    " Être ambassadrice d'une association comme Fata m'a permis de développer des compétences clés en leadership, communication et gestion de projet, renforçant ainsi significativement mon attractivité et mes chances de recrutement dans le secteur professionnel.",
                ] ,
                type:'stage'
            },
           
          
            
        ]
    },
    {
        id:nanoid(4),
        name:'Education',
        url:'iconsContent/education.png',
        content:[
             {
                id:nanoid(4),
                niveau:"Gagnante",
                date:"Janvier - 2025",
                type:"Laureat_prix",
                institution:"Chez Fata School ",
                recompense:"Récompensée d'un prix de 1.500.000 FG ",
                mention:"excellente",
            },
            {
                id:nanoid(4),
                niveau:"Gagnante",
                date:"Janvier - 2024",
                type:"Laureat_prix",
                institution:"Chez Fata School ",
                recompense:"Ordinateur portable marque lenovo",
                mention:"excellente",
            },
            {
                id:nanoid(4),
                niveau:"Lauréate",
                date:"Juin - 2023",
                type:"Laureat_prix",
                institution:"Chez Fata School ",
                recompense:"Ambassadrice LBA Fata",
                mention:"excellente",
            },
            {
                id:nanoid(4),
                niveau:"Lauréate Miss Mathématique",
                date:"Janvier - 2022",
                type:"Laureat_prix",
                institution:"Ministère de l'enseignement pré-Universitaire ",
                recompense:"Satisfecit de participation au concours nationale",
                mention:"Bien",
            },
             {
                id:nanoid(4),
                niveau:"Intelligence Artificielle (basic)",
                date:"septembre - 2024",
                type:"Formation",
                institution:"Orange Digital Center Guinée  ",
                recompense:"Attestation de participation ",
            },
           {
                id:nanoid(4),
                niveau:"Gestion de Bases de Données ",
                date:"Novembre - 2024",
                type:"Formation",
                institution:"Orange Digital Center Guinée  ",
                recompense:"Attestation de participation ",
            },
           
            
            {
                id:nanoid(4),
                niveau:"Université",
                date:"2023-2025",
                type:"parcours",
                institution:"Institut Supérieur de Technologie de Mamou",
                mention:" Bien"
            },
            {
                id:nanoid(4),
                niveau:"Lycée",
                date:"2019-2022",
                type:"parcours",
                institution:"ecole/Elhadj Cherif-kè",
                mention:"Assez Bien"
            },
            {
                id:nanoid(4),
                niveau:"collège",
                type:"parcours",
                date:"2014-2018",
                institution:"ecole/Elhadj Cherif-kè",
                mention:"Bien"
            },
            {
                id:nanoid(4),
                niveau:"Primaire",
                type:"parcours",
                date:"2008-2014",
                institution:"ecole/Elhadj Cherif-kè",
                mention:" Bien",
            },
            
            
        ]
    }
]

export const contentState = createSlice({
    name:'contentState',
    initialState,
})

export default contentState.reducer