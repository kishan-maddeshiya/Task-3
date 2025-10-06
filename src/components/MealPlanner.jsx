import React, { useState, useEffect } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

import "../styles/global.css";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

const MealPlanner = ({ recipes }) => {
  const [plan, setPlan] = useState({});

  useEffect(() => {
    const savedPlan = JSON.parse(localStorage.getItem("mealPlan")) || {};
    setPlan(savedPlan);
  }, []);

  const onDragEnd = (result) => {
    const { destination, source, draggableId } = result;
    if (!destination) return;

    const updatedPlan = { ...plan };
    const recipeId = parseInt(draggableId.split("-")[0]); // handle id from day list
    const recipe = recipes.find((r) => r.id === recipeId);

    if (source.droppableId === "recipes-pool") {
      // Drag from pool to a day
      const day = destination.droppableId;
      if (!updatedPlan[day]) updatedPlan[day] = [];
      updatedPlan[day].splice(destination.index, 0, recipe);
    } else {
      // Drag within/between days
      const fromDay = source.droppableId;
      const toDay = destination.droppableId;
      const movedRecipe = updatedPlan[fromDay].splice(source.index, 1)[0];
      if (!updatedPlan[toDay]) updatedPlan[toDay] = [];
      updatedPlan[toDay].splice(destination.index, 0, movedRecipe);
    }

    setPlan(updatedPlan);
    localStorage.setItem("mealPlan", JSON.stringify(updatedPlan));
  };

  const removeRecipe = (day, idx) => {
    const updatedDay = plan[day].filter((_, i) => i !== idx);
    const updatedPlan = { ...plan, [day]: updatedDay };
    setPlan(updatedPlan);
    localStorage.setItem("mealPlan", JSON.stringify(updatedPlan));
  };

  const clearAll = () => {
    setPlan({});
    localStorage.removeItem("mealPlan");
  };

  return (
    <>
      <div style={{ margin: "10px 20px" }}>
        <button className="clear-btn" onClick={clearAll}>Clear All</button>
      </div>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="meal-planner">
          {/* Recipes Pool */}
          <div className="recipes-pool">
            <h3>Recipes</h3>
            <Droppable droppableId="recipes-pool" isDropDisabled={true} isCombineEnabled={false}>
              {(provided) => (
                <div ref={provided.innerRef} {...provided.droppableProps}>
                  {recipes.map((recipe, index) => (
                    <Draggable key={recipe.id} draggableId={recipe.id.toString()} index={index}>
                      {(provided) => (
                        <div
                          className="recipe-card-small"
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                        >
                          {recipe.title}
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </div>

          {/* Calendar */}
          <div className="calendar">
            {days.map((day) => (
              <Droppable droppableId={day} key={day} isCombineEnabled={false}>
                {(provided) => (
                  <div className="day-column" ref={provided.innerRef} {...provided.droppableProps}>
                    <h4>{day}</h4>
                    {plan[day]?.map((recipe, idx) => (
                      <Draggable
                        key={recipe.id + "-" + idx}
                        draggableId={recipe.id + "-" + idx}
                        index={idx}
                      >
                        {(provided) => (
                          <div
                            className="recipe-card-small"
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                          >
                            {recipe.title}
                            <button
                              className="remove-btn"
                              onClick={() => removeRecipe(day, idx)}
                            >
                              ✖
                            </button>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                )}
              </Droppable>
            ))}
          </div>
        </div>
      </DragDropContext>
    </>
  );
};

export default MealPlanner;
