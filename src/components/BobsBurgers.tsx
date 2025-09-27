import styled from "styled-components";
import type {Character} from "../interfaces/Characters.ts";

/*Background Styling*/
const BackgroundDiv=styled.div`
    display: flex;
    flex-flow: row wrap;
    justify-content: space-evenly;
    padding: 3%;
    margin: 0 8%;
    background-color: #fcdd60;
    border: 8px ridge darkred;
`
;

/*Background styling for each character*/
const CharacterDiv = styled.div<{gender: string}>`
    display: flex;
    flex-direction: column;
    justify-content: center;
    background-color: ${(props) =>(props.gender === "Male" ? "#9ac7e8" : "#f172a9")};
    color: ${(props) => (props.gender === "Male" ? "black" : "white")};
    text-align: center;
    max-width: 23%;
    margin: 1%;
    padding: 2%;
    border: 5px solid brown;
    font: calc(2px + 1vw) "Comic Sans MS";
    `

;

export default function BobsBurgers(props:{data: Character[]}) {
    return (
        <BackgroundDiv>
            {
                props.data.map((character) =>
                <CharacterDiv key={character.id} gender={character.gender}>
                    <h3>Name: {character.name}</h3>
                    <p>{character.age === null ? "Age: unknown" : "Age: " + character.age}</p>
                    <p>{character.hair === null ? "Hair Color: unknown" : "Hair Color: " + character.hair}</p>
                    <p>{character.occupation === undefined ? "Occupation: unknown" : "Occupation: " + character.occupation}</p>
                    <img src={character.image} alt={`${character.name} Profile Picture`} />
                </CharacterDiv>
                )
            }
        </BackgroundDiv>
    );
}