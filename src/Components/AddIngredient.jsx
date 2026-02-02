export default function AddIngredient() {
  const ingredients = ["Chicken", "Oregano", "Tomatoes"];
  const listIngredients = ingredients.map((ingredient) => (
    <li>{ingredient}</li>
  ));

  function handleSubmit(event) {
    event.preventDefault();
    alert("работает");
  }

  return (
    <>
      <main className="add-ingredient-inner">
        <form onSubmit={handleSubmit} className="add-ingredient-form">
          <input
            type="text"
            placeholder="например: сыр"
            aria-label="Добавить ингредиент"
            className="add-ingredient-input"
            name="ingredient"
          />
          <button className="add-ingredient-button">Добавить ингредиент</button>
        </form>
        <ul>{listIngredients}</ul>
      </main>
    </>
  );
}
