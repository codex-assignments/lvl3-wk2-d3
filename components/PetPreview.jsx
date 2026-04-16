export default function PetPreview({pet}) {
    let description = "x"
    let petImg="x"

    if (pet === "Cat") {
        description = "Cats are calm and curious.";
        petImg="src/assets/cat.png"
    } else if (pet === "Bunny") {
        description = "Bunnies are fluffy and quiet.";
        petImg = "src/assets/bunny.png";
    } else {
        description = "Dogs are loyal and playful.";
        petImg = "src/assets/dog.png";
    }

    return (
        <>
            <div className="className">
                <h2>Preview</h2>
                <p>You picked: {pet}</p>
                <img src={petImg} alt={pet} />
                <p>{description}</p>
        </div>
        </>
    )
}