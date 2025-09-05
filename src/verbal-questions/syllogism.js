const syllogism = {
  1: [
    { question: "All dogs are animals. All animals are living beings. Conclusion?", options: ["All dogs are living beings", "Some animals are dogs", "All living beings are animals", "None"], answer: "All dogs are living beings" },
    { question: "Some books are pens. All pens are pencils. Conclusion?", options: ["Some books are pencils", "All books are pencils", "Some pencils are books", "None"], answer: "Some books are pencils" },
    { question: "All roses are flowers. Some flowers are red. Conclusion?", options: ["All roses are red", "Some roses are flowers", "Some flowers are roses", "None"], answer: "Some flowers are roses" },
    { question: "Some cats are animals. All animals are humans. Conclusion?", options: ["Some cats are humans", "All cats are humans", "Some humans are cats", "None"], answer: "Some cats are humans" },
    { question: "All cars are vehicles. All vehicles are machines. Conclusion?", options: ["All cars are machines", "Some machines are cars", "All machines are cars", "None"], answer: "All cars are machines" },
    { question: "All apples are fruits. Some fruits are sweet. Conclusion?", options: ["Some apples are sweet", "All fruits are apples", "Some fruits are apples", "None"], answer: "Some fruits are apples" },
    { question: "Some boys are students. All students are players. Conclusion?", options: ["Some boys are players", "All boys are players", "Some players are boys", "None"], answer: "Some boys are players" },
    { question: "All teachers are intelligent. Some intelligent are doctors. Conclusion?", options: ["Some teachers are doctors", "All intelligent are teachers", "Some intelligent are teachers", "None"], answer: "None" },
    { question: "All chairs are furniture. Some furniture are wooden. Conclusion?", options: ["Some chairs are wooden", "Some wooden are chairs", "All chairs are wooden", "None"], answer: "None" },
    { question: "All birds can fly. Some birds are parrots. Conclusion?", options: ["Some parrots can fly", "All parrots can fly", "Some birds are parrots", "None"], answer: "Some parrots can fly" }
  ],
  2: [
    { question: "Some men are soldiers. All soldiers are brave. Conclusion?", options: ["Some men are brave", "All men are brave", "Some brave are men", "None"], answer: "Some men are brave" },
    { question: "All mobiles are electronics. Some electronics are useful. Conclusion?", options: ["All mobiles are useful", "Some mobiles are useful", "Some useful are mobiles", "None"], answer: "Some mobiles are useful" },
    { question: "Some girls are students. All students are dancers. Conclusion?", options: ["Some girls are dancers", "All girls are dancers", "Some dancers are girls", "None"], answer: "Some girls are dancers" },
    { question: "All dogs are faithful. Some faithful are humans. Conclusion?", options: ["Some dogs are humans", "Some humans are dogs", "None", "Some faithful are dogs"], answer: "Some faithful are dogs" },
    { question: "All fruits are healthy. All apples are fruits. Conclusion?", options: ["All apples are healthy", "Some healthy are apples", "All fruits are apples", "None"], answer: "All apples are healthy" },
    { question: "All flowers are plants. Some plants are green. Conclusion?", options: ["Some flowers are green", "All plants are flowers", "Some plants are flowers", "None"], answer: "Some plants are flowers" },
    { question: "Some boys are tall. All tall are strong. Conclusion?", options: ["Some boys are strong", "All boys are strong", "Some strong are boys", "None"], answer: "Some boys are strong" },
    { question: "All fish are aquatic. Some aquatic are mammals. Conclusion?", options: ["Some fish are mammals", "Some mammals are aquatic", "All aquatic are fish", "None"], answer: "Some mammals are aquatic" },
    { question: "Some teachers are strict. All strict are feared. Conclusion?", options: ["Some teachers are feared", "All teachers are feared", "Some feared are teachers", "None"], answer: "Some teachers are feared" },
    { question: "All pens are tools. Some tools are machines. Conclusion?", options: ["Some pens are machines", "Some machines are pens", "None", "Some tools are pens"], answer: "Some tools are pens" }
  ],
  3: [
    { question: "All men are mortal. Socrates is a man. Conclusion?", options: ["Socrates is mortal", "Socrates is immortal", "All mortals are Socrates", "None"], answer: "Socrates is mortal" },
    { question: "All squares are rectangles. All rectangles are quadrilaterals. Conclusion?", options: ["All squares are quadrilaterals", "All quadrilaterals are squares", "Some rectangles are squares", "None"], answer: "All squares are quadrilaterals" },
    { question: "All books are readable. Some readable are interesting. Conclusion?", options: ["Some books are interesting", "Some interesting are books", "None", "All books are interesting"], answer: "None" },
    { question: "Some cats are black. All black are cute. Conclusion?", options: ["Some cats are cute", "All cats are cute", "Some cute are cats", "None"], answer: "Some cats are cute" },
    { question: "All rivers flow. Some rivers are long. Conclusion?", options: ["Some rivers are long", "All rivers are long", "Some long are rivers", "None"], answer: "Some rivers are long" },
    { question: "Some students are smart. All smart are successful. Conclusion?", options: ["Some students are successful", "All students are successful", "Some successful are students", "None"], answer: "Some students are successful" },
    { question: "All tigers are animals. Some animals are dangerous. Conclusion?", options: ["Some tigers are dangerous", "Some animals are tigers", "All animals are tigers", "None"], answer: "Some animals are tigers" },
    { question: "Some fruits are tasty. All tasty are expensive. Conclusion?", options: ["Some fruits are expensive", "All fruits are expensive", "Some expensive are fruits", "None"], answer: "Some fruits are expensive" },
    { question: "All roads are paths. Some paths are narrow. Conclusion?", options: ["Some roads are narrow", "Some paths are roads", "None", "All roads are narrow"], answer: "Some paths are roads" },
    { question: "All boys are humans. All humans are living beings. Conclusion?", options: ["All boys are living beings", "All living beings are boys", "Some living beings are boys", "None"], answer: "All boys are living beings" }
  ]
};

export default syllogism;

