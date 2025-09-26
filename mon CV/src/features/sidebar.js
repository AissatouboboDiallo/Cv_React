import {createSlice} from '@reduxjs/toolkit'
import {nanoid} from 'nanoid'

const initialState={
    competences :[
    {
        id:nanoid(4),
        name:" React-redux ",
        type:"FrontEnd",
        favoris:3
    },
    {
        id:nanoid(4),
        name:" React ",
        type:"FrontEnd",
        favoris:4
    },
    {
        id:nanoid(4),
        name:" Django ",
        type:"BackEnd",
        favoris:4
    },
    {
        id:nanoid(4),
        name:" Python ",
        type:"BackEnd",
        favoris:3
    },
    {
        id:nanoid(4),
        name:" JavaScript ",
        type:"FrontEnd",
        favoris:4
    },
     {
        id:nanoid(4),
        name:" PHP ",
        type:"Backend",
        favoris:4
    },

    {
        id:nanoid(4),
        name:" Node.JS ",
        type:"BackEnd",
        favoris:3
    },
    {
        id:nanoid(4),
        name:" HTML / CSS ",
        type:"FrontEnd",
        favoris:5
    },
    {
        id:nanoid(4),
        name:" VsCode ",
        type:"Outils",
        favoris:5
    },
    ],
    langages :[
        {
        id:nanoid(4),
        name:" Français ",
        niveau:"Bien ",
    },
    {
        id:nanoid(4),
        name:" Anglais ",
        niveau:"Intermediaire",
    },
    {
        id:nanoid(4),
        name:" Poular ",
        niveau:"Bien ",
    },
    {
        id:nanoid(4),
        name:" sousou ",
        niveau:"Bien ",
    },

    ],
    contact :[
        {
        id:nanoid(4),
        value:" +224 625856136 ",
        url:"icons/telephone.png",
    },
    {
        id:nanoid(4),
        value:"aissatoubobo094@gmail.com",
        url:"icons/email.png",
    },
    {
        id:nanoid(4),
        value:" Guinée/Mamou ",
        url:"icons/localisateur.png",
    },
    {
        id:nanoid(4),
        value:"github.com/AissatouboboDiallo",
        url:"icons/github.png",
    },

    ],
}

export const variableSide = createSlice({
    name:"sideSlice",
    initialState,
    reducers:{
        addSide: (state, action) => {
            console.log( "Ajout");
            
        }
     }

})
export const {addSide} = variableSide.actions

export default variableSide.reducer