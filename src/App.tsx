import { useState, useEffect } from 'react';
import BobsBurgers from './components/BobsBurgers.tsx';
import styled from "styled-components";
import type {Character} from "./interfaces/Characters.ts";

const ParentDiv = styled.div`
    width: 100%;
    margin: auto;
    `

export default function App() {

    const[data, setData]=useState<Character[]>([]);

    useEffect(()=> {
        async function fetchData(){
            const raw = await fetch("https://bobsburgers-api.herokuapp.com/characters?limit=21");
            const chars = await raw.json();
            setData(chars)
        }
        fetchData()
            .then(()=> console.log("Data fetched"))
            .catch((e: Error)=> console.log("Error" + e + "fetching characters"));
    }, []);
    /*this is empty because I hard coded a limit to avoid too
    many from loading - I asked Professor Davoodi, and he told me I could leave this blank
    since the data length will never change*/

    return (
    <ParentDiv>
        <BobsBurgers data={data}/>
    </ParentDiv>
  )
}

