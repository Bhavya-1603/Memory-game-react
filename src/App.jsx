import { useState, useEffect } from "react";
import Card from "./components/Card";
import cardImages from "./data/cards";
import "./App.css";

function App() {

    const [cards, setCards] = useState([]);
    const [turns, setTurns] = useState(0);

    const [choiceOne, setChoiceOne] = useState(null);
    const [choiceTwo, setChoiceTwo] = useState(null);

    const [disabled, setDisabled] = useState(false);

    function shuffleCards() {

        const shuffled = [...cardImages, ...cardImages]
            .sort(() => Math.random() - 0.5)
            .map(card => ({
                ...card,
                id: Math.random(),
                matched: false
            }));

        setCards(shuffled);

        setTurns(0);

        setChoiceOne(null);

        setChoiceTwo(null);
    }

    function handleChoice(card) {

        choiceOne
            ? setChoiceTwo(card)
            : setChoiceOne(card);
    }

    function resetTurn() {

        setChoiceOne(null);

        setChoiceTwo(null);

        setTurns(prev => prev + 1);

        setDisabled(false);
    }

    useEffect(() => {

        if (choiceOne && choiceTwo) {

            setDisabled(true);

            if (choiceOne.src === choiceTwo.src) {

                setCards(prev =>
                    prev.map(card =>
                        card.src === choiceOne.src
                            ? { ...card, matched: true }
                            : card
                    )
                );

                resetTurn();

            } else {

                setTimeout(() => {
                    resetTurn();
                }, 1000);

            }

        }

    }, [choiceOne, choiceTwo]);

    useEffect(() => {

        shuffleCards();

    }, []);

    return (

        <div className="App">

            <h1>Memory Game</h1>

            <button onClick={shuffleCards}>
                New Game
            </button>

            <h2>Turns : {turns}</h2>

            <div className="grid">

                {cards.map(card => (

                    <Card
                        key={card.id}
                        card={card}
                        handleChoice={handleChoice}
                        flipped={
                            card === choiceOne ||
                            card === choiceTwo ||
                            card.matched
                        }
                        disabled={disabled}
                    />

                ))}

            </div>

        </div>

    );

}

export default App;