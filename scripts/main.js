console.log("main connected");

// first main function

function loadCategroies() {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((res) => displayCategories(res.data)); //categories
}

// second function

function loadWordsByLevels(id) {
  fetch(`https://openapi.programming-hero.com/api/level/${id}`)
    .then((res) => res.json())
    .then((res) => displayWordsByLevels(res.data)); // words
}



// third function

const loadWordByDetails = (wordId) =>{

  // console.log(wordId);

  const url = `https://openapi.programming-hero.com/api/word/${wordId}`;

  fetch(url)
  .then((res) => res.json())
  .then((res) =>displayWordByDetails(res.data))
  .catch((error) => console.log(error));


}

// object of category api
// {
//     "id": 101,
//     "level_no": 1,
//     "lessonName": "Basic Vocabulary"
// }

// first display categories

function displayCategories(categories) {
  //   console.log(categories);

  const categoryContainer = document.getElementById("category-container");

  // using loop
  for (let cat of categories) {
    // console.log(cat);

    // createing element
    const categoryDiv = document.createElement("div");
    categoryDiv.innerHTML = `
    <button
   class="flex px-4 py-3 font-semibold items-center text-[#422AD5] border border-[#422AD5] rounded
  hover:bg-[#422AD5] hover:text-white transition duration-300">

  <img
    class="object-contain"
    src="assets/fa-book-open.png"
    alt=""
  >
  lesson-${cat.level_no}
</button>
    `;

    // select button of each lessons
    const button = categoryDiv.querySelector("button");

    button.addEventListener("click", function () {
      // console.log(cat.level_no);

      const id = cat.level_no;

      loadWordsByLevels(id);
    });

    // append element
    categoryContainer.append(categoryDiv);
  }
}

// second display level by words
function displayWordsByLevels(words) {
  const wordContainer = document.getElementById("word-container");
  // console.log(wordContainer);

  wordContainer.innerHTML = "";

  for (let word of words) {

    // console.log(word);
    const wordCard = document.createElement("div");

    wordCard.innerHTML = `
  <div class="bg-white rounded-lg  p-20 flex flex-col items-center text-center mx-7 my-7">

    <h2 class="text-2xl font-bold mb-3">${word.word}</h2>

    <p class="text-lg mb-2">${word.meaning}</p>

    <p class="text-gray-500 mb-8">${word.pronunciation}</p>

    <div class="flex justify-between items-center w-full mt-auto">

        <button class="btn btn-circle" onclick = "loadWordByDetails('${word.id}') ">
            <img src="assets/fi-sr-info.png" alt="Information">
        </button>

        <button class="btn btn-circle">
            <img src="assets/fi-sr-volume.png" alt="Volume">
        </button>

    </div>

</div>
        

    `;
       

    wordContainer.append(wordCard);
  }
}


// third function display

const displayWordByDetails = (word) => {

  console.log(word);

  document.getElementById("video_details").showModal();
  const detailsContainer = document.getElementById("details-container");

  detailsContainer.innerHTML=`

  <div class =" pl-2 py-2 border border-1 border-[#EDF7FF] rounded-xl  ">
  <h2 class ="">${word.word}</h2>
  <p class = "">Meaning : ${word.meaning}</p>
  <p class = "">Pronunciation : ${word.pronunciation}</p>
  <h2 class="">Example</h2>
  <p class>${word.sentence}</p>
  <h2 class="">সমার্থক শব্দ গুলো</h2>
  <p class ="" >${word.synonyms}</p>
  </div>

  `;


}





loadCategroies();
